# 공공 API 연동 및 데이터 품질 검수보고서

12월 5일 운영본과 최근 자동 수집 후보를 대조했다. 운영 저장소의 수집 기록은 11월 25일 기준 21개 범위다. 11월 30일 자동 수집은 29개 범위를 시도했고 28개가 응답을 처리했다. 심평원 오산 정신건강의학과 조회는 공급 서버의 연결 풀 자원 부족으로 코드 99를 반환했다. 교육 협력기관 자료는 1,621건을 수신해 지역·채택 조건을 통과한 항목이 0건이었다.

수집 작업은 매주 월요일 06시(한국시간)로 예약되어 있다. 11월 30일 실행 결과는 변경 후보 PR에 있으며 기관·서비스 원장에 자동 반영되지 않는다. 표는 범위별 수치이며 같은 원천을 여러 범위에서 조회하므로 합계는 고유 기관 수로 해석할 수 없다. 12월 5일 시점의 인증키 유효성과 당일 실시간 접수 가능 여부는 확인하지 못했다.

[11월 30일 예약 수집 실행](https://github.com/daily-jh/osansegyo-welfare-resources/actions/runs/46340842568) · [자동 수집 후보 PR #115](https://github.com/daily-jh/osansegyo-welfare-resources/pull/115)

| 수집 범위 | 수신 | 채택 | 응답 결과 |
|---|---:|---:|---|
| ssis-local:osan | 22 | 22 | 성공 |
| ssis-local:gyeonggi | 694 | 63 | 성공 |
| ssis-national:national | 461 | 67 | 성공 |
| ssis-national:national-care | 461 | 21 | 성공 |
| nmc-emergency:osan | 1 | 1 | 성공 |
| hira-mental-clinic:osan | — | — | 공급 서버 오류 99 |
| kyci-safetynet-center:osan | 602 | 2 | 성공 |
| kyci-safetynet-center:gyeonggi | 602 | 95 | 성공 |
| mohw-mind-voucher:osan | 1053 | 2 | 성공 |
| mogef-youth-shelter:gyeonggi | 139 | 33 | 성공 |
| knise-special-ed-center:osan | 197 | 1 | 성공 |
| mcst-public-library:osan | 1296 | 7 | 성공 |
| knpa-police-station:osan | 259 | 1 | 성공 |
| moj-probation-office:gyeonggi | 58 | 9 | 성공 |
| mois-disaster-psych:gyeonggi | 17 | 1 | 성공 |
| goe-school-link-partners:osan | 1621 | 0 | 성공 |
| std-local-child-center:osan | 9 | 9 | 성공 |
| std-teen-training-fclt:osan | 3 | 3 | 성공 |
| mogef-sunflower-center:gyeonggi | 40 | 6 | 성공 |
| nmc-hospital-osan:osan | 263 | 11 | 성공 |
| mogef-youth-indep-center:gyeonggi | 13 | 3 | 성공 |
| nmc-emergency:near-suwon | 9 | 9 | 성공 |
| nmc-emergency:near-hwaseong | 5 | 5 | 성공 |
| nmc-emergency:near-pyeongtaek | 6 | 6 | 성공 |
| nmc-emergency:gyeonggi | 97 | 9 | 성공 |
| mohw-mind-voucher:near | 1053 | 38 | 성공 |
| nmc-hospital-osan:near-suwon | 1794 | 56 | 성공 |
| nmc-hospital-osan:near-hwaseong | 1052 | 24 | 성공 |
| nmc-hospital-osan:near-pyeongtaek | 716 | 13 | 성공 |
