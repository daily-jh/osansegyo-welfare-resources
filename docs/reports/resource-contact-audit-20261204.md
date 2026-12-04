# 복지자원 등록정보 품질 점검 · 2026-12-04

원본 174기관·472서비스 전수 누락 집계(기존 홈페이지 70, 주소 31, 전화 29, 하나 이상 102). 9기관 공식 공개자료 일부 보완. 실제 이용 가능성 미확인. 기사와 신청 링크 혼동 방지를 위해 모든 기존 서비스 source_url을 '사업 자료·근거 확인'으로 표시. 기관 공식 안내·등록 근거·연락처 근거 분리. 공개 정정 제보에 공식 홈페이지/사업공고 항목 추가.

API 저장본 2026-11-25 기준 21개 수집 실행 중 심평원 코드99 1건 오류. API fuzzy match는 가평군 상담센터→오산시 상담센터 오매칭 등 확인: 자동 덮어쓰기 금지. 동일명 후보도 관할·주소·기관유형 대조 후 승인. 새일센터 API https://www.data.go.kr/data/15078160/openapi.do 는 문서상 전화·기관명·시군구 지원, 실제 키 호출 미검증. 개별 공식 검색 174개 전체는 아직 미완료. 주소 비공개 쉼터·전국 전화상담은 주소 미기재 사유 별도 검토.

- 오산여성새로일하기센터: https://saeil.mogef.go.kr/hom/info/search.do?page=11 · 경기도청 별도 안내번호 031-8024-9866 (https://www.gg.go.kr/contents/contents.do?ciIdx=817&menuId=1910). 중앙 공식 목록 대표번호 우선.
- 햇살마루도서관: https://www.data.go.kr/data/15013117/standard.do
- 오산시육아종합지원센터: https://www.gg.go.kr/contents/contents.do?ciIdx=987139&menuId=266113
- 오산중앙청소년문화의집: https://www.data.go.kr/data/15129449/standard.do
- 꿈빛나래청소년문화의집: https://www.data.go.kr/data/15129449/standard.do
- 경기도 자립지원전담기관 희망너울: https://ggjarip.or.kr/
- 경기도노동권익센터: https://labor.gg.go.kr/
- 스마트쉼센터: https://www.iapc.or.kr/kor/index.do
- 오산경찰서: https://ggpolice.go.kr/main/html.do?menu=HC44

새일센터 기존 기사(참고): https://gninews.co.kr/news/article.html?no=853734. 현재 모집 여부 미확인. 공식 온라인 상담: https://saeil.mogef.go.kr/hom/onlineCnslt/onlineCnsltAgre.do

## 2차 공식 안내 보완

17기관 추가 확인(누계 26기관 일부 항목). 홈페이지·공식 안내 누락 48개, 주소 29개, 대표·문의전화 21개, 하나 이상 80개. 서비스 공식 안내/상담/신청/공고를 ID별 근거·확인일과 별도 등록하는 data/service-links.json 추가. 실제 접수 가능 보증 아님. 새일센터 API 명세 후보 등록(비활성, 키·응답 미검증). API 기관 매칭 시 확인된 시·군 충돌 배제 및 주소/홈페이지 차이 후보 표시. 과거 수집본은 원본 보존; 다음 수집 시 재계산.

- 경기도정신건강복지센터: https://www.mentalhealth.or.kr/ / https://www.gg.go.kr/contents/contents.do?ciIdx=987035&menuId=1534188
- 수원시정신건강복지센터(성인): https://www.suwonmental.org/ / https://www.gg.go.kr/contents/contents.do?ciIdx=987035&menuId=1534188 · 수원시 통합 홈페이지, 경기도청 센터별 전화 확인.
- 수원시아동청소년정신건강복지센터: https://www.suwonmental.org/ / https://www.gg.go.kr/contents/contents.do?ciIdx=987035&menuId=1534188 · 수원시 통합 홈페이지, 경기도청 센터별 전화 확인.
- 수원시노인정신건강복지센터: https://www.suwonmental.org/ / https://www.gg.go.kr/contents/contents.do?ciIdx=987035&menuId=1534188 · 수원시 통합 홈페이지, 경기도청 센터별 전화 확인.
- 수원시행복정신건강복지센터: https://www.suwonmental.org/ / https://www.gg.go.kr/contents/contents.do?ciIdx=987035&menuId=1534188 · 수원시 통합 홈페이지, 경기도청 센터별 전화 확인.
- 화성시정신건강복지센터: https://www.hsmind.or.kr/
- 화성시아동청소년정신건강복지센터: https://www.hsmindstep.or.kr/ / https://www.gg.go.kr/contents/contents.do?ciIdx=987035&menuId=1534188
- 평택시정신건강복지센터: https://www.pyeongtaek.go.kr/health/mainChm.do?mId=0801000000 / https://www.gg.go.kr/contents/contents.do?ciIdx=987035&menuId=1534188
- 수원시청소년상담복지센터: https://www.syf.or.kr/web/page.do?menuIdx=1207 / https://www.suwon.go.kr/sw-www/deptHome/dep_edu/culture02_02/culture02_02_03.jsp · 수원시청·재단 공식 안내 상담대표번호 우선; 기존 API 031-218-0444와 구분.
- 수원시학교밖청소년지원센터: https://www.syf.or.kr/web/page.do?menuIdx=676 / https://www.suwon.go.kr/sw-www/deptHome/dep_edu/culture02_02/culture02_02_03.jsp
- 화성시청소년상담복지센터: https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare4/Welfare4_4.jsp
- 화성시학교밖청소년지원센터: https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare4/Welfare4_5.jsp
- 평택시청소년상담복지센터: https://pt1318.co.kr/
- 평택시학교밖청소년지원센터: https://www.pyf.or.kr/web/lay1/S1T29C40/contents.do
- 경기도학교밖청소년지원센터: http://www.gdream.or.kr / https://www.gg.go.kr/contents/contents.do?ciIdx=987307&menuId=1534154 · 경기도청 공식 기관 안내에 등록된 홈페이지. 직접 접속/HTTPS 전환 재확인 필요.
- 수원보호관찰소: https://www.cpo.go.kr/jsp/comm/OfficeContact.jsp · 법무부 관할보호관찰소 연락처. 오산시 관할 여부는 별도 확인.
- 경기 재난심리회복지원센터: https://www.redcross.or.kr/recovery/main.do / https://safekorea.go.kr/safekorea-kor/dspo/dpsy/prsy/psychologicalRecoverySupportYard.do?menuSn=80 · 국민안전24 최신 공개 안내 전화. 기존 API 031-230-1624와 차이 있으므로 실제 연결 확인.

## 3차 공식 기관 안내 보완

25기관 추가(누계 51기관 일부 항목). 공식 홈페이지·안내 누락 34개, 전화 10개, 주소 29개, 하나 이상 56개. 자체 홈페이지 없는 경우 심평원 개별 기관 안내 사용. 기존 전화는 확인하지 않은 경우 변경하지 않음. 전화상담·통합안내의 물리주소는 일괄 추정하지 않음.

- 대한법률구조공단: 132 / https://moj.go.kr/cvs/2728/subview.do
- 경기남부장애인권익옹호기관: 031-287-1134 / https://nise.go.kr/onmam/front/M0000099/agency/list.do
- 함께하는 사랑밭: 02-2612-4400 / https://www.withgo.or.kr/etc/contact.do
- 하트-하트재단: 02-430-2000 / https://www.heart-heart.org/
- 아이들과미래재단: 02-843-8478 / https://www.fyf.or.kr/
- 경기도재활공학서비스연구지원센터: 031-295-7363 / https://www.atrac.or.kr/company/location.html
- 한국장애인재단: 02-6399-6237 / https://kfpd.org/index.php
- 한국여성재단: 02-336-6364 / https://womenfund.or.kr/contact
- 한국심장재단: 02-414-5321 / https://www.heart.or.kr/
- 한국희귀·난치성질환연합회: 02-714-5522 / https://www.kord.or.kr/index.php
- 한국사회보장정보원 복지로: 1566-0313 / https://www.bokjiro.go.kr/ssis-tbu/twatwa/wlfareNw/selectWlfareNwSubMain.do?dmMnuParam=MTWAT00081
- 서울어린이병원: https://www.osanchildren.com/
- 웰봄병원: https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkOTkkMzgxOTYxIzExIyQxIyQ3IyQ4OSQyNjE0ODEjNDEjJDEjJDgjJDgz · 심평원 공식 기관정보(자체 홈페이지 미확인)
- 삼성본병원: https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkOTkkMzgxOTYxIzExIyQyIyQ3IyQwMCQyNjEyMjIjNDEjJDEjJDgjJDgz · 심평원 공식 기관정보(자체 홈페이지 미확인)
- 버팀병원: https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=31209581 · 심평원 공식 기관정보(자체 홈페이지 미확인)
- 송호욱병원: https://shwhospital.com/
- 가톨릭대학교 성빈센트병원: https://paldal.suwon.go.kr/submain_view.asp?menuid=sub031201 · 팔달구 공식 목록 홈페이지, 직접 접속 재확인 필요
- 동수원병원: https://www.dswhosp.co.kr/
- 윌스기념병원: https://paldal.suwon.go.kr/submain_view.asp?menuid=sub031201 · 팔달구 공식 목록 홈페이지, 직접 접속 재확인 필요
- 수원덕산병원: https://www.swdeoksanmc.com/
- 굿모닝병원: https://www.goodmhospital.co.kr/app/hospital/tel.php
- 평택성모병원: https://www.ptsm.co.kr/
- 박병원: 1800-6119 / https://www.parkmedical.co.kr/ · 병원 공식 대표전화, 기존 031-666-2600과 구분
- 박애병원: https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkODkkMzgxMzUxIzExIyQxIyQzIyQ3MiQyNjEyMjIjNDEjJDEjJDQjJDgz · 심평원 공식 목록 홈페이지, 직접 접속 재확인 필요
- 화성중앙종합병원: https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkODkkMzgxMzUxIzExIyQxIyQzIyQxMyQyNjE4MzIjNzEjJDEjJDgjJDgz · 심평원 공식 목록 홈페이지, 직접 접속 재확인 필요
