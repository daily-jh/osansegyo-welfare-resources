#!/usr/bin/env python3
"""복지자원 근거 주소 점검: 기관·서비스에 적힌 공식 주소를 모두 열어 보고 바뀐 곳을 표시한다.

자료(data/*.csv)는 바꾸지 않는다. 결과는 사람이 다시 확인할 목록이다.
- 열리지 않음(4xx·5xx·연결 실패), 다른 주소로 옮겨짐, 종료·마감 표현, 서비스 이름이 쪽에 없음을 표시한다.
- 쪽 글의 지문(hash)을 남겨, 다음 점검 때 내용이 바뀐 주소를 찾는다(--previous).
- 열린다고 해서 운영 중이라는 뜻은 아니다. 검증 완료는 사람이 확인했을 때만 적는다.

  python scripts/source_monitor.py --out docs/source-monitor/latest.json
  python scripts/source_monitor.py --out new.json --previous docs/source-monitor/latest.json --summary summary.md
"""
import argparse, concurrent.futures as cf, csv, hashlib, html, json, re, ssl, sys, time
import urllib.error, urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import quote, urlsplit

ROOT = Path(__file__).resolve().parent.parent
UA = 'Mozilla/5.0 (compatible; welfare-resource-link-check/1.0)'
END_WORDS = ['사업이 종료', '사업 종료', '운영 종료', '운영을 종료', '서비스 종료', '서비스를 종료', '폐지되었',
             '접수 마감', '모집 마감', '마감되었습니다', '운영 중단', '운영을 중단', '잠정 중단']
GONE_WORDS = ['페이지를 찾을 수 없', '존재하지 않는 페이지', '삭제된 게시물', '삭제되었거나', '잘못된 접근',
              '요청하신 페이지', '게시물이 존재하지', '해당 게시물이 없', 'page not found', '404 not found']
STOP = {'지원', '사업', '서비스', '운영', '연계', '상담', '프로그램', '확인', '및', '등', '안내', '센터'}


def read(name):
    with open(ROOT / 'data' / name, encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))


def targets():
    """주소 → 그 주소를 근거로 쓰는 기관·서비스 목록."""
    orgs = {o['org_id']: o for o in read('organizations.csv')}
    by_url = {}

    def add(url, item):
        url = (url or '').strip()
        if url.startswith('http'):
            by_url.setdefault(url, []).append(item)

    for o in orgs.values():
        for col in ('홈페이지', '근거URL'):
            add(o.get(col), {'type': 'org', 'id': o['org_id'], 'name': o['기관명'], 'region': o.get('범주', '')})
    for s in read('services.csv'):
        o = orgs.get(s['org_id'], {})
        add(s.get('source_url'), {'type': 'service', 'id': s['service_id'], 'name': s['서비스명'],
                                  'org': o.get('기관명', ''), 'region': o.get('범주', ''),
                                  'next_check_on': s.get('next_check_on', '')})
    for items in by_url.values():  # 같은 항목이 두 칸에 같은 주소를 쓰면 한 번만
        seen, keep = set(), []
        for it in items:
            if (it['type'], it['id']) not in seen:
                seen.add((it['type'], it['id']))
                keep.append(it)
        items[:] = keep
    return by_url


def page_text(raw, ctype):
    charset = 'utf-8'
    m = re.search(r'charset=([\w-]+)', ctype or '', re.I) or re.search(rb'charset=["\']?([\w-]+)', raw[:3000], re.I)
    if m:
        charset = m.group(1).decode() if isinstance(m.group(1), bytes) else m.group(1)
    try:
        doc = raw.decode(charset, 'replace')
    except LookupError:
        doc = raw.decode('utf-8', 'replace')
    title = re.search(r'<title[^>]*>(.*?)</title>', doc, re.S | re.I)
    body = re.sub(r'(?is)<(script|style|noscript)[^>]*>.*?</\1>', ' ', doc)
    body = re.sub(r'(?s)<[^>]+>', ' ', body)
    body = re.sub(r'\s+', ' ', html.unescape(body)).strip()
    return (html.unescape(title.group(1)).strip()[:120] if title else ''), body


def fetch(url, timeout):
    ctx = ssl.create_default_context()
    last = None
    for attempt, verify in ((1, True), (2, False)):  # 공공기관 인증서 사슬 누락이 잦아 두 번째는 검증 없이 본다(읽기만)
        if not verify:
            ctx = ssl._create_unverified_context()
        safe_url = quote(url, safe=":/?#[]@!$&'()*+,;=%~")  # 한글 경로
        req = urllib.request.Request(safe_url, headers={'User-Agent': UA, 'Accept-Language': 'ko-KR,ko;q=0.9'})
        try:
            with urllib.request.urlopen(req, timeout=timeout, context=ctx) as r:
                raw = r.read(1_500_000)
                title, text = page_text(raw, r.headers.get('Content-Type', ''))
                return {'status': r.status, 'final_url': r.geturl(), 'title': title, 'text': text,
                        'tls_unverified': not verify}
        except urllib.error.HTTPError as e:
            return {'status': e.code, 'final_url': url, 'title': '', 'text': '', 'error': f'HTTP {e.code}'}
        except Exception as e:  # 연결 실패·시간 초과·인증서
            last = f'{type(e).__name__}: {str(e)[:120]}'
            if 'CERTIFICATE' not in last.upper():
                break
    return {'status': 0, 'final_url': url, 'title': '', 'text': '', 'error': last}


def words(name):
    name = re.sub(r'\(.*?\)|「|」|·|/|,', ' ', name)
    return [w for w in re.split(r'\s+', name) if len(w) >= 2 and w not in STOP]


def judge(url, res, items):
    text = res.get('text', '')
    low = text.lower()
    flags = []
    if res['status'] == 0:
        flags.append('연결 실패')
    elif res['status'] >= 400:
        flags.append(f'열리지 않음({res["status"]})')
    if res['status'] and res['status'] < 400:
        a, b = urlsplit(url), urlsplit(res['final_url'])
        if a.netloc != b.netloc:
            flags.append('다른 누리집으로 옮겨짐')
        elif a.path.rstrip('/') != b.path.rstrip('/') and b.path in ('', '/', '/index.do', '/main.do'):
            flags.append('첫 화면으로 돌아감')
        gone = [w for w in GONE_WORDS if w in low]
        if gone or len(text) < 80:
            flags.append('내용 없음·삭제 표시' if gone else '글이 거의 없음(자동 열람 막힘 가능)')
    ends = sorted({w for w in END_WORDS if w in text})
    per = []
    for it in items:
        if it['type'] != 'service' or not text:
            continue
        ws = words(it['name'])
        hit = [w for w in ws if w in text]
        if ws and not hit:
            per.append(it['id'])
    return flags, ends, per


def run(by_url, workers, timeout, previous):
    prev = {}
    if previous and Path(previous).exists():
        prev = {r['url']: r for r in json.load(open(previous, encoding='utf-8')).get('urls', [])}
    out = []
    t0 = time.time()
    with cf.ThreadPoolExecutor(workers) as ex:
        futs = {ex.submit(fetch, u, timeout): u for u in by_url}
        for f in cf.as_completed(futs):
            u = futs[f]
            res = f.result()
            flags, ends, missing = judge(u, res, by_url[u])
            digest = hashlib.sha256(res['text'].encode()).hexdigest()[:16] if res['text'] else ''
            p = prev.get(u)
            changed = bool(p and p.get('hash') and digest and p['hash'] != digest)
            out.append({'url': u, 'status': res['status'], 'final_url': res['final_url'], 'title': res['title'],
                        'error': res.get('error', ''), 'length': len(res['text']), 'hash': digest,
                        'changed_since_previous': changed, 'flags': flags, 'end_words': ends,
                        'name_missing': missing, 'items': by_url[u]})
    # 국외 서버에서는 같은 누리집에 몰려 시간 초과가 나는 일이 잦다: 연결 실패만 동시 접속을 줄여 한 번 더 연다.
    retry = [r for r in out if r['status'] == 0]
    if retry:
        with cf.ThreadPoolExecutor(max(2, workers // 3)) as ex:
            futs = {ex.submit(fetch, r['url'], timeout): r for r in retry}
            for f in cf.as_completed(futs):
                r, res = futs[f], f.result()
                if res['status'] == 0:
                    r['retried'] = True
                    continue
                flags, ends, missing = judge(r['url'], res, r['items'])
                digest = hashlib.sha256(res['text'].encode()).hexdigest()[:16] if res['text'] else ''
                p = prev.get(r['url'])
                r.update({'status': res['status'], 'final_url': res['final_url'], 'title': res['title'],
                          'error': res.get('error', ''), 'length': len(res['text']), 'hash': digest,
                          'changed_since_previous': bool(p and p.get('hash') and digest and p['hash'] != digest),
                          'flags': flags, 'end_words': ends, 'name_missing': missing, 'retried': True})
    out.sort(key=lambda r: r['url'])
    return out, round(time.time() - t0)


def summary(rows, secs, day):
    n = len(rows)
    bad = [r for r in rows if any(f.startswith(('연결', '열리지')) for f in r['flags'])]
    moved = [r for r in rows if any('옮겨' in f or '첫 화면' in f for f in r['flags'])]
    empty = [r for r in rows if any('내용 없음' in f or '거의 없음' in f for f in r['flags'])]
    ends = [r for r in rows if r['end_words']]
    miss = [r for r in rows if r['name_missing']]
    chg = [r for r in rows if r['changed_since_previous']]
    lines = [f'# 복지자원 근거 주소 점검 · {day}', '',
             f'- 주소 {n}개 · {secs}초 · 열리지 않음 {len(bad)} · 옮겨짐 {len(moved)} · 내용 없음 {len(empty)} · '
             f'종료·마감 표현 {len(ends)} · 서비스 이름 없음 {len(miss)} · 지난 점검 뒤 바뀜 {len(chg)}',
             '- 열린다고 운영 중이라는 뜻은 아닙니다. 표시된 곳은 공식 자료로 다시 확인합니다.',
             '- GitHub 서버(국외)에서 열기 때문에 국내 접속만 허용하는 누리집은 시간 초과·403으로 보일 수 있습니다. 시간 초과·403만으로 없어졌다고 보지 않습니다.', '']

    def sec(title, rs, extra):
        lines.append(f'## {title} ({len(rs)})')
        for r in rs[:200]:
            who = ', '.join(f"{i['id']} {i['name']}" for i in r['items'][:3])
            lines.append(f"- {r['url']} · {extra(r)} · {who}")
        lines.append('')

    sec('열리지 않음', bad, lambda r: r['error'] or r['status'])
    sec('옮겨짐', moved, lambda r: r['final_url'])
    sec('내용 없음·자동 열람 막힘', empty, lambda r: f"{r['length']}자 {r['title']}")
    sec('종료·마감 표현', ends, lambda r: '/'.join(r['end_words']))
    sec('서비스 이름이 쪽에 없음', miss, lambda r: ' '.join(r['name_missing']))
    if chg:
        sec('지난 점검 뒤 내용 바뀜', chg, lambda r: r['title'])
    return '\n'.join(lines)


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument('--out', required=True)
    p.add_argument('--previous')
    p.add_argument('--summary')
    p.add_argument('--workers', type=int, default=12)
    p.add_argument('--timeout', type=int, default=20)
    p.add_argument('--limit', type=int, default=0, help='시험용: 앞의 N개 주소만')
    a = p.parse_args(argv)
    by_url = targets()
    if a.limit:
        by_url = dict(list(by_url.items())[:a.limit])
    rows, secs = run(by_url, a.workers, a.timeout, a.previous)
    day = datetime.now(timezone(timedelta(hours=9))).strftime('%Y-%m-%d %H:%M KST')
    Path(a.out).parent.mkdir(parents=True, exist_ok=True)
    for r in rows:  # 쪽 글 자체는 저장하지 않는다(저작권·용량)
        r.pop('text', None)
    json.dump({'checked_at': day, 'seconds': secs, 'urls': rows}, open(a.out, 'w', encoding='utf-8'),
              ensure_ascii=False, indent=1)
    md = summary(rows, secs, day)
    if a.summary:
        Path(a.summary).write_text(md, encoding='utf-8')
    print(md.split('\n\n')[0] + '\n' + md.split('\n')[2])
    return 0


if __name__ == '__main__':
    sys.exit(main())
