# 복지자원 근거 주소 점검

`scripts/source_monitor.py`가 기관·서비스에 적힌 공식 주소(약 580개)를 모두 열어 보고 다시 확인할 곳을 표시합니다. 자료(`data/`)는 바꾸지 않습니다.

- `latest.json`: 주소별 응답 코드·옮겨간 주소·쪽 제목·글 지문(hash)·표시 항목. 다음 점검 때 지문이 바뀐 주소를 찾는 데 씁니다.
- `summary.md`: 사람이 읽는 요약(열리지 않음·옮겨짐·내용 없음·종료·마감 표현·서비스 이름 없음·지난 점검 뒤 바뀜).

읽는 법
- GitHub 서버는 국외에 있어, 국내 접속만 허용하는 누리집(경기도청·복지관 등)은 시간 초과·403으로 보일 수 있습니다. 시간 초과·403만으로 없어졌다고 판단하지 않습니다.
- 복지로(bokjiro.go.kr) 상세 쪽은 화면을 자바스크립트로 그려 '글이 거의 없음'으로 보입니다. 이 사업들은 공공 API 주간 수집(`public-api-refresh.yml`)이 따로 대조합니다.
- 표시된 곳은 공식 자료를 직접 열어 확인한 뒤 `data/services.csv`의 `verified_on`·`next_check_on`과 `data/verification_log.csv`를 고칩니다. 검증 완료는 사람이 확인했을 때만 적습니다.

다시 돌리기: 작업 브랜치에서 `review/source-monitor/RUN` 파일을 바꿔 푸시하거나, 워크플로가 main에 들어간 뒤에는 Actions 화면의 Run workflow를 누릅니다.
