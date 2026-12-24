import copy, hashlib, json, shutil, sys, tempfile, unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))
import public_api_refresh as p  # noqa: E402

NOW = '2026-11-24T21:00:00+09:00'


def xml(items, total=None):
    body = ''.join('<servList>' + ''.join(f'<{k}>{v}</{k}>' for k, v in i.items()) + '</servList>' for i in items)
    return (f'<response><header><resultCode>0</resultCode></header><body><totalCount>{total or len(items)}</totalCount>'
            f'{body}</body></response>').encode('utf-8')


class PublicApiRefresh(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp())
        (self.tmp / 'data').mkdir()
        for name in ('organizations.csv', 'services.csv', 'contacts.csv'):
            shutil.copy(ROOT / 'data' / name, self.tmp / 'data' / name)
        self.fx = self.tmp / 'fx'
        self.fx.mkdir()
        self.config = json.loads((ROOT / 'data/public-api-sources.json').read_text(encoding='utf-8'))

    def tearDown(self):
        shutil.rmtree(self.tmp)

    def write(self, name, raw):
        (self.fx / name).write_bytes(raw)

    def fixtures_ok(self):
        self.write('ssis-local-osan-p1.xml', xml([
            {'servId': 'L1', 'servNm': '청소년 심리상담', 'sggNm': '오산시', 'ctpvNm': '경기도', 'servDgst': '상담'},
            {'servId': 'L2', 'servNm': '오산시 청소년 교통비 지원', 'sggNm': '오산시', 'ctpvNm': '경기도', 'servDgst': '교통비'},
        ]))
        self.write('ssis-local-gyeonggi-p1.xml', xml([
            {'servId': 'G1', 'servNm': '경기도 청년 마음건강 지원', 'sggNm': '', 'ctpvNm': '경기도', 'servDgst': '심리상담'},
            {'servId': 'G2', 'servNm': '수원시 출산축하금', 'sggNm': '수원시', 'ctpvNm': '경기도', 'servDgst': '현금'},
            {'servId': 'G3', 'servNm': '(파주시)무연고 사망자 장례비 지원', 'sggNm': '', 'ctpvNm': '경기도', 'bizChrDeptNm': '경기도 파주시 복지정책국 노인장애인과'},
            {'servId': 'G4', 'servNm': '정신질환자 치료지원사업', 'sggNm': '', 'ctpvNm': '경기도', 'bizChrDeptNm': '경기도 안양시 보건소'},
            {'servId': 'G5', 'servNm': '경기도 청소년복지시설 퇴소청소년 자립정착금 지급', 'sggNm': '', 'ctpvNm': '경기도', 'bizChrDeptNm': '경기도 미래평생교육국 청소년과'},
        ]))
        self.write('ssis-national-national-p1.xml', xml([
            {'servId': 'N1', 'servNm': '자립준비청년 자립수당', 'servDgst': '보호종료 청년 지원', 'jurMnofNm': '보건복지부'},
            {'servId': 'N2', 'servNm': '농지연금', 'servDgst': '고령 농업인 노후', 'jurMnofNm': '농식품부'},
            {'servId': 'N3', 'servNm': '석면피해구제급여', 'servDgst': '석면 피해자 의료비', 'jurMnofNm': '환경부'},
            {'servId': 'N4', 'servNm': '보훈가족 심리재활서비스 지원', 'servDgst': '심리 상담', 'jurMnofNm': '국가보훈부'},
        ]))

    def test_osan_required_gyeonggi_province_level_and_national_representative_only(self):
        self.fixtures_ok()
        status, payload, failures = p.run(self.config, self.tmp, NOW, fixtures=self.fx, env={})
        self.assertEqual(failures, [])                          # 보조 수집(응급의료기관) 실패는 필수 실패가 아님
        self.assertTrue(status['runs']['nmc-emergency:osan']['lastError'])
        names = {r['name']: r for r in payload['items']}
        self.assertEqual(names['청소년 심리상담']['change'], '기존과 일치')
        self.assertEqual(names['청소년 심리상담']['match_id'], 'SVC-00023')
        self.assertIn(names['오산시 청소년 교통비 지원']['change'], ['신규 후보', '비슷한 항목 있음'])  # 실제 DB에 경기도 교통비 사업이 들어와 비슷한 항목으로 잡힐 수 있음
        self.assertIn('경기도 청년 마음건강 지원', names)
        self.assertNotIn('수원시 출산축하금', names)          # 시군구 사업은 경기도 수집에서 제외
        self.assertIn('자립준비청년 자립수당', names)
        self.assertIn('independence', names['자립준비청년 자립수당']['area'])
        self.assertNotIn('농지연금', names)                    # 전국은 대표 영역만
        self.assertNotIn('석면피해구제급여', names)            # '피해자'만으로는 대표 영역 아님
        self.assertNotIn('보훈가족 심리재활서비스 지원', names)  # 제외 낱말
        self.assertNotIn('(파주시)무연고 사망자 장례비 지원', names)  # 경기도 수집의 시·군 사업
        self.assertNotIn('정신질환자 치료지원사업', names)
        self.assertIn('경기도 청소년복지시설 퇴소청소년 자립정착금 지급', names)
        self.assertEqual(status['runs']['ssis-local:osan']['lastSuccessAt'], NOW)
        self.assertTrue(status['runs']['ssis-local:osan']['required'])

    def test_national_care_region_keeps_care_items_only(self):
        """돌봄통합 영역(national-care)은 노인·장애인 돌봄 사업을 받되, 청소년 대표 영역(national)은 그대로."""
        self.fixtures_ok()
        care = [
            {'servId': 'C1', 'servNm': '노인맞춤돌봄서비스', 'servDgst': '일상생활 지원', 'jurMnofNm': '보건복지부'},
            {'servId': 'C2', 'servNm': '장기요양 재택의료센터 시범사업', 'servDgst': '방문진료', 'jurMnofNm': '보건복지부'},
            {'servId': 'C3', 'servNm': '농지연금', 'servDgst': '고령 농업인 노후', 'jurMnofNm': '농식품부'},
            {'servId': 'C4', 'servNm': '참전유공자 재가복지', 'servDgst': '재가 서비스', 'jurMnofNm': '국가보훈부'},
        ]
        self.write('ssis-national-national-care-p1.xml', xml(care))
        self.write('ssis-national-national-p1.xml', xml(care[:2]))
        status, payload, failures = p.run(self.config, self.tmp, NOW, fixtures=self.fx, env={})
        rows = [(r['region'], r['name'], r['area']) for r in payload['items']]
        care_names = {n for reg, n, a in rows if reg == 'national-care'}
        self.assertEqual(care_names, {'노인맞춤돌봄서비스', '장기요양 재택의료센터 시범사업'})
        self.assertTrue(all(a == 'care' for reg, n, a in rows if reg == 'national-care'))
        self.assertFalse([n for reg, n, a in rows if reg == 'national'])   # 청소년 대표 영역 수집에는 들어가지 않음
        self.assertEqual(status['runs']['ssis-national:national-care']['lastSuccessAt'], NOW)

    def test_exclude_words_drop_non_resident_programs(self):
        """2026-11-25 재실행: 종사자 장기근속비(경기)·어업활동지원·학교우유급식(전국 돌봄통합)은 주민 돌봄 서비스가 아니라 후보에서 뺀다."""
        self.fixtures_ok()
        self.write('ssis-local-gyeonggi-p1.xml', xml([
            {'servId': 'G7', 'servNm': '경기도 장애인자립지원과 사회복지 종사자 장기근속비', 'sggNm': '', 'ctpvNm': '경기도', 'bizChrDeptNm': '경기도 복지국 장애인자립지원과'},
            {'servId': 'G8', 'servNm': '경기남부청소년자립지원관', 'sggNm': '', 'ctpvNm': '경기도', 'bizChrDeptNm': '경기도 평생교육국 청소년과'},
        ]))
        self.write('ssis-national-national-care-p1.xml', xml([
            {'servId': 'C5', 'servNm': '어업활동지원', 'servDgst': '요양 중 어업인', 'jurMnofNm': '해양수산부'},
            {'servId': 'C6', 'servNm': '학교우유급식', 'servDgst': '영양 지원', 'jurMnofNm': '농림축산식품부'},
            {'servId': 'C7', 'servNm': '긴급돌봄 지원사업', 'servDgst': '일시 돌봄', 'jurMnofNm': '보건복지부'},
        ]))
        status, payload, failures = p.run(self.config, self.tmp, NOW, fixtures=self.fx, env={})
        names = {r['name'] for r in payload['items']}
        self.assertNotIn('경기도 장애인자립지원과 사회복지 종사자 장기근속비', names)
        self.assertIn('경기남부청소년자립지원관', names)
        self.assertNotIn('어업활동지원', names)
        self.assertNotIn('학교우유급식', names)
        self.assertIn('긴급돌봄 지원사업', names)

    def test_source_tables_are_never_modified(self):
        self.fixtures_ok()
        before = {f: hashlib.sha256((self.tmp / 'data' / f).read_bytes()).hexdigest() for f in ('organizations.csv', 'services.csv', 'contacts.csv')}
        status, payload, _ = p.run(self.config, self.tmp, NOW, fixtures=self.fx, env={})
        p.write_outputs(self.tmp, status, payload)
        after = {f: hashlib.sha256((self.tmp / 'data' / f).read_bytes()).hexdigest() for f in before}
        self.assertEqual(before, after)
        csv_text = (self.tmp / 'docs/public-api/candidates.csv').read_text(encoding='utf-8-sig')
        self.assertNotIn('기존과 일치', csv_text)
        self.assertNotIn('확인완료', csv_text)

    def test_missing_key_is_recorded_and_required_run_fails(self):
        status, payload, failures = p.run(self.config, self.tmp, NOW, env={})
        self.assertIn('ssis-local:osan', failures)
        self.assertIn('DATA_GO_KR_KEY', status['runs']['ssis-local:osan']['lastError'])
        self.assertNotIn('lastSuccessAt', status['runs']['ssis-local:osan'])

    def test_key_is_redacted_from_errors_and_outputs(self):
        secret = 'SeCrEt+Key/123=='

        def boom(source, params, key):
            raise OSError('failed url https://x?serviceKey=' + key)

        status, payload, _ = p.run(self.config, self.tmp, NOW, env={'DATA_GO_KR_KEY': secret}, fetcher=boom)
        p.write_outputs(self.tmp, status, payload)
        for f in ('status.json', 'candidates.json', 'candidates.csv'):
            self.assertNotIn(secret, (self.tmp / 'docs/public-api' / f).read_text(encoding='utf-8-sig'))
        self.assertIn('***', status['runs']['ssis-local:osan']['lastError'])

    def test_failed_run_keeps_previous_candidates(self):
        self.fixtures_ok()
        status, payload, _ = p.run(self.config, self.tmp, NOW, fixtures=self.fx, env={})
        p.write_outputs(self.tmp, status, payload)
        (self.fx / 'ssis-local-osan-p1.xml').unlink()           # 다음 실행에서 오산 응답 없음
        status2, payload2, failures2 = p.run(self.config, self.tmp, '2026-12-01T21:00:00+09:00', fixtures=self.fx, env={})
        self.assertIn('ssis-local:osan', failures2)
        self.assertIn('오산시 청소년 교통비 지원', {r['name'] for r in payload2['items']})
        self.assertEqual(status2['runs']['ssis-local:osan']['lastSuccessAt'], NOW)

    def test_time_budget_skips_remaining_runs_and_keeps_previous(self):
        # 2026-12-14: 느린 기관 서버 때문에 작업이 15분 제한에 걸려 아무것도 저장되지 않았다. 한도를 넘으면 남은 수집은 실패로 적고 끝낸다.
        self.fixtures_ok()
        status, payload, _ = p.run(self.config, self.tmp, NOW, fixtures=self.fx, env={})
        p.write_outputs(self.tmp, status, payload)
        ticks = iter([0, 1000] + [1000] * 500)          # 시작 직후 이미 한도(60초)를 넘긴 것처럼
        status2, payload2, failures2 = p.run(self.config, self.tmp, '2026-12-14T09:20:00+09:00', fixtures=self.fx, env={},
                                             budget=60, clock=lambda: next(ticks))
        self.assertIn('ssis-local:osan', failures2)
        self.assertIn('시간 한도', status2['runs']['ssis-local:osan']['lastError'])
        self.assertEqual(status2['runs']['ssis-local:osan']['lastSuccessAt'], NOW)
        self.assertIn('오산시 청소년 교통비 지원', {r['name'] for r in payload2['items']})

    def test_required_run_goes_first_and_network_failure_is_retried_once(self):
        # 2026-12-21: 느린 서버가 시간을 다 쓰는 동안 필수(오산) 수집이 접속 시간 초과로 실패했다 → 필수 먼저, 접속 실패는 한 번 더.
        import urllib.error
        order, calls = [], {}
        ok = xml([{'servId': 'L1', 'servNm': '청소년 심리상담', 'sggNm': '오산시', 'ctpvNm': '경기도', 'servDgst': '상담'}])

        def fetch(source, params, key):
            rid = source['id']
            order.append(rid)
            calls[rid] = calls.get(rid, 0) + 1
            if rid == 'ssis-local' and calls[rid] == 1:
                raise urllib.error.URLError('timed out')
            if rid == 'ssis-local':
                return ok
            raise ValueError('not under test')
        status, _, failures = p.run(self.config, self.tmp, NOW, env={'DATA_GO_KR_KEY': 'test', 'GG_OPENAPI_KEY': 'test'},
                                    fetcher=fetch, odcloud_getter=lambda url: (_ for _ in ()).throw(ValueError('no odcloud')))
        self.assertEqual(order[0], 'ssis-local', 'required 오산 run is collected first')
        self.assertNotIn('ssis-local:osan', failures)
        state = status['runs']['ssis-local:osan']
        self.assertEqual(state['lastError'], '')
        self.assertEqual(state['retried'], '다시 시도해 성공')

    def test_network_failure_twice_stays_failed_and_keeps_first_error(self):
        import urllib.error

        def fetch(source, params, key):
            raise urllib.error.URLError('timed out')
        status, _, failures = p.run(self.config, self.tmp, NOW, env={'DATA_GO_KR_KEY': 'test', 'GG_OPENAPI_KEY': 'test'},
                                    fetcher=fetch, odcloud_getter=lambda url: (_ for _ in ()).throw(ValueError('no odcloud')))
        self.assertIn('ssis-local:osan', failures)
        self.assertEqual(status['runs']['ssis-local:osan']['retried'], '다시 시도했지만 실패')

    def test_api_error_payload_is_failure_not_empty_success(self):
        self.fixtures_ok()
        self.write('ssis-local-osan-p1.xml', b'<OpenAPI_ServiceResponse><cmmMsgHeader><returnReasonCode>30</returnReasonCode>'
                   b'<returnAuthMsg>SERVICE_KEY_IS_NOT_REGISTERED_ERROR</returnAuthMsg></cmmMsgHeader></OpenAPI_ServiceResponse>')
        status, _, failures = p.run(self.config, self.tmp, NOW, fixtures=self.fx, env={})
        self.assertIn('ssis-local:osan', failures)
        self.assertIn('SERVICE_KEY_IS_NOT_REGISTERED', status['runs']['ssis-local:osan']['lastError'])

    def test_hira_retries_same_page_once_and_reports_provider_message(self):
        from unittest.mock import Mock, patch
        source = next(s for s in self.config['sources'] if s['id'] == 'hira-mental-clinic')
        cfg = dict(self.config, sources=[source])
        error = b'<response><header><resultCode>99</resultCode><resultMsg>provider unavailable</resultMsg></header></response>'
        ok = '<response><body><item><yadmNm>시험의원</yadmNm><addr>경기도 오산시</addr></item></body></response>'.encode()
        for second in (ok, error):
            fetch = Mock(side_effect=[error, second])
            with patch('time.sleep'):
                status, _, _ = p.run(cfg, self.tmp, NOW, env={'DATA_GO_KR_KEY':'test'}, fetcher=fetch)
            self.assertEqual(fetch.call_count, 2)
            self.assertEqual(*fetch.call_args_list)
            state = status['runs']['hira-mental-clinic:osan']
            if second == ok:
                self.assertEqual(state['received'], 1)
                self.assertEqual(state['lastError'], '')
            else:
                self.assertIn('99 provider unavailable', state['lastError'])
                self.assertNotIn('lastSuccessAt', state)

    def test_facility_source_flags_phone_difference_and_filters_address(self):
        cfg = copy.deepcopy(self.config)
        src = next(s for s in cfg['sources'] if s['id'] == 'mogef-youth-counsel')
        src.update(enabled=True, endpoint='https://example.invalid/api', itemPath='item',
                   regionRuns=[{'region': 'osan', 'params': {}}],
                   fields={'name': 'fcltyNm', 'address': 'rdnmadr', 'phone': 'telno'})
        cfg['sources'] = [src]
        self.write('mogef-youth-counsel-osan-p1.json', json.dumps({'response': {'body': {'items': {'item': [
            {'fcltyNm': '오산시청소년상담복지센터', 'rdnmadr': '경기도 오산시 오산로278번길 3', 'telno': '031-000-0000'},
            {'fcltyNm': '수원시청소년상담복지센터', 'rdnmadr': '경기도 수원시 팔달구', 'telno': '031-111-1111'},
        ]}}}}, ensure_ascii=False).encode('utf-8'))
        src['itemPath'] = 'items'
        status, payload, failures = p.run(cfg, self.tmp, NOW, fixtures=self.fx, env={})
        self.assertEqual(failures, [])
        self.assertEqual(len(payload['items']), 1)
        row = payload['items'][0]
        self.assertEqual(row['change'], '정보 다름')
        self.assertEqual(row['match_id'], '6dff4fa866')
        self.assertIn('전화', row['field_diffs'])

    def test_odcloud_resolves_latest_release_path(self):
        doc = {'host': 'api.odcloud.kr', 'basePath': '/api', 'paths': {
            '/1/v1/uddi:old': {'get': {'summary': '쉼터 현황_20230930'}},
            '/1/v1/uddi:new': {'get': {'summary': '쉼터 현황_20260904'}},
            '/1/v1/uddi:mid': {'get': {'summary': '쉼터 현황_20250331'}}}}
        src = {'odcloud': '1/v1', 'endpoint': 'https://api.odcloud.kr/api/1/v1/uddi:saved'}
        self.assertEqual(p.resolve_odcloud(src, getter=lambda u: json.dumps(doc).encode()), 'https://api.odcloud.kr/api/1/v1/uddi:new')
        def boom(u):
            raise OSError('down')
        self.assertEqual(p.resolve_odcloud(src, getter=boom), src['endpoint'])   # 안내를 못 읽으면 저장된 주소

    def test_odcloud_facilities_osan_and_gyeonggi_without_overlap(self):
        cfg = copy.deepcopy(self.config)
        src = next(s for s in cfg['sources'] if s['id'] == 'kyci-safetynet-center')
        cfg['sources'] = [src]
        rows = [
            {'기관명': '오산시청소년상담복지센터', '기관분류': '청소년상담복지센터', '주소': '경기도 오산시 오산로 1', '자세한주소': '3층',
             '전화번호': '031-000-0000', '주중근무시작': '09:00', '주중근무종료': '18:00'},
            {'기관명': '부천시 일시청소년쉼터', '기관분류': '청소년쉼터', '주소': '경기도 부천시 길주로 1', '자세한주소': '비어있음',
             '전화번호': '032-000-0000', '주중근무시작': '00:00', '주중근무종료': '24:00'},
            {'기관명': '서울시청소년상담복지센터', '기관분류': '청소년상담복지센터', '주소': '서울특별시 중구', '전화번호': '02'},
        ]
        raw = json.dumps({'totalCount': 3, 'data': rows}, ensure_ascii=False).encode('utf-8')
        self.write('kyci-safetynet-center-osan-p1.json', raw)
        self.write('kyci-safetynet-center-gyeonggi-p1.json', raw)
        status, payload, failures = p.run(cfg, self.tmp, NOW, fixtures=self.fx, env={})
        fac = payload['_facilities']
        self.assertEqual(len(fac['groups']), 1)
        items = fac['groups'][0]['items']
        self.assertEqual([(i['region'], i['name']) for i in items],
                         [('osan', '오산시청소년상담복지센터'), ('gyeonggi', '부천시 일시청소년쉼터')])  # 오산은 한 번만, 띄어 쓴 시 이름도 남김
        self.assertEqual(items[0]['address'], '경기도 오산시 오산로 1 3층')
        self.assertEqual(items[0]['hours'], '09:00~18:00')
        self.assertEqual(items[1]['address'], '경기도 부천시 길주로 1')          # '비어있음'은 버림
        p.write_outputs(self.tmp, status, payload)
        self.assertTrue((self.tmp / 'docs/public-api/facilities.json').exists())
        self.assertNotIn('_facilities', json.loads((self.tmp / 'docs/public-api/candidates.json').read_text(encoding='utf-8')))

    def test_near_cities_split_from_gyeonggi_and_deduplicated(self):
        """지역 범주 5단계: 경기 목록 속 수원·화성·평택 주소는 '인근 시'로, 시별 수집과 겹치면 한 번만."""
        cfg = copy.deepcopy(self.config)
        src = next(s for s in cfg['sources'] if s['id'] == 'kyci-safetynet-center')
        src['regionRuns'] = [{'region': 'gyeonggi', 'params': {}}, {'region': 'near', 'key': 'near-suwon', 'params': {}}]
        cfg['sources'] = [src]
        rows = [
            {'기관명': '수원시청소년상담복지센터', '기관분류': '청소년상담복지센터', '주소': '경기도 수원시 팔달구 1', '전화번호': '031-1'},
            {'기관명': '평택시청소년쉼터', '기관분류': '청소년쉼터', '주소': '경기도 평택시 1', '전화번호': '031-2'},
            {'기관명': '부천시청소년쉼터', '기관분류': '청소년쉼터', '주소': '경기도 부천시 1', '전화번호': '032-1'},
            {'기관명': '오산시청소년상담복지센터', '기관분류': '청소년상담복지센터', '주소': '경기도 오산시 1', '전화번호': '031-0'},
        ]
        raw = json.dumps({'totalCount': 4, 'data': rows}, ensure_ascii=False).encode('utf-8')
        self.write('kyci-safetynet-center-gyeonggi-p1.json', raw)
        self.write('kyci-safetynet-center-near-suwon-p1.json', raw)
        status, payload, failures = p.run(cfg, self.tmp, NOW, fixtures=self.fx, env={})
        self.assertIn('kyci-safetynet-center:near-suwon', status['runs'])
        items = payload['_facilities']['groups'][0]['items']
        self.assertEqual([(i['region'], i['city'], i['name']) for i in items],
                         [('near', '수원시', '수원시청소년상담복지센터'), ('near', '평택시', '평택시청소년쉼터'), ('gyeonggi', '', '부천시청소년쉼터')])
        self.assertTrue(all(r['run'] for r in payload['items']))
        # 다음 실행에서 경기 수집만 실패해도, 경기 수집으로 받은 인근 시 항목은 한 번만 이어받음
        p.write_outputs(self.tmp, status, payload)
        (self.fx / 'kyci-safetynet-center-gyeonggi-p1.json').unlink()
        status2, payload2, _ = p.run(cfg, self.tmp, NOW, fixtures=self.fx, env={})
        names = [i['name'] for i in payload2['_facilities']['groups'][0]['items']]
        self.assertEqual(sorted(names), sorted(set(names)))

    def test_region_config_has_five_tiers(self):
        order = [t['id'] for t in self.config['regionTiers']['order']]
        self.assertEqual(order, ['osan', 'near', 'gyeonggi', 'national-public', 'national-private'])
        self.assertEqual(self.config['regions']['near']['cities'], ['수원시', '화성시', '평택시'])
        keys = [p.run_key(s, r) for s in self.config['sources'] for r in s['regionRuns']]
        self.assertEqual(len(keys), len(set(keys)), '수집 이름이 겹치지 않음')
        ssis = next(s for s in self.config['sources'] if s['id'] == 'ssis-local')
        self.assertNotIn('near', [r['region'] for r in ssis['regionRuns']])   # 다른 시 주민 전용 사업은 모으지 않음

    def test_probe_redacts_key(self):
        import contextlib, io
        secret = 'PROBE-SECRET-1'
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            p.probe(['https://example.invalid/x?Q0=a'], secret, fetcher=lambda s, prm, k: ('echo ' + k + ' ' + s['endpoint']).encode())
        self.assertNotIn(secret, buf.getvalue())
        self.assertIn('example.invalid', buf.getvalue())

    def test_probe_uses_gg_key_for_gyeonggi_data_dream(self):
        import contextlib, io
        seen = []
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            p.probe(['https://openapi.gg.go.kr/Sample?SIGUN_NM=x'], 'DATA-KEY', gg_key='GG-KEY',
                    fetcher=lambda s, prm, k: seen.append((s['keyParam'], k, prm.get('pIndex'))) or b'ok GG-KEY')
        self.assertEqual(seen, [('KEY', 'GG-KEY', '1')])
        self.assertNotIn('GG-KEY', buf.getvalue())

    def test_matching_levels(self):
        rows = [{'서비스명': '경기도형 긴급복지(무한돌봄)'}, {'서비스명': '자립준비청년 지원'}, {'서비스명': '긴급복지지원 상담'}]
        hit, sc = p.best('경기도형 긴급복지 지원사업', rows, '서비스명')
        self.assertEqual(hit['서비스명'], '경기도형 긴급복지(무한돌봄)')     # 괄호·흔한 낱말 빼고 같음
        hit, sc = p.best('자립준비청년 자립수당 지급', rows, '서비스명')
        self.assertIsNone(hit)                                          # 상위 사업과 하위 수당은 같은 것으로 보지 않음
        hit, sc = p.best('긴급복지 생계지원', rows, '서비스명', p.NEAR_RATIO)
        self.assertEqual(hit['서비스명'], '긴급복지지원 상담')              # '비슷한 항목 있음'으로 사람이 보게 함
        self.assertLess(sc, p.MATCH_RATIO)

    def test_facility_matching_keeps_cities_separate(self):
        org={'org_id':'osan','기관명':'오산시청소년상담복지센터','범주':'오산시','address':'경기도 오산시 오산로 1','홈페이지':''}
        rec={'kind_of_source':'facility','source':'test','region':'gyeonggi','name':'가평군청소년상담복지센터','address':'경기도 가평군 청평면 은고개로 39','phone':'031-000-0000'}
        result=p.compare([rec],([org],[],{}))[0]
        self.assertEqual(result['change'],'신규 후보')
        self.assertEqual(result['match_id'],'')
        self.assertTrue(p.compatible_facility(dict(rec,region='osan',address='경기도 오산시 오산로 1'),org))

    def test_config_contract(self):
        regions = self.config['regions']
        self.assertTrue(regions['osan']['required'])
        self.assertEqual(regions['osan']['sggNm'], '오산시')
        self.assertTrue(regions['national']['representativeOnly'])
        ids = [s['id'] for s in self.config['sources']]
        self.assertEqual(len(ids), len(set(ids)))
        for s in self.config['sources']:
            self.assertIn(s['kind'], ('service', 'facility'))
            self.assertTrue(s['keyEnv'].isupper())
            for r in s['regionRuns']:
                self.assertIn(r['region'], regions)
            if s['enabled']:
                self.assertTrue(s['endpoint'].startswith('https://'))
        required_osan = [s for s in self.config['sources'] if s['enabled'] and s.get('required') and any(r['region'] == 'osan' for r in s['regionRuns'])]
        self.assertTrue(required_osan, '필수 오산 수집이 하나 이상 켜져 있어야 함')


if __name__ == '__main__':
    unittest.main()
