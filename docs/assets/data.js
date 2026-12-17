/* © 2026 오산세교종합사회복지관 김지훈 팀장. All rights reserved. */
window.WELFARE_DATA = {
  "date": "2026-12-17",
  "schemaVersion": 2,
  "tiers": [
    {
      "id": "osan",
      "label": "오산시"
    },
    {
      "id": "near",
      "label": "인근 시",
      "cities": [
        "수원시",
        "화성시",
        "평택시"
      ]
    },
    {
      "id": "gyeonggi",
      "label": "경기도"
    },
    {
      "id": "national-public",
      "label": "전국 공공"
    },
    {
      "id": "national-private",
      "label": "전국 민간"
    }
  ],
  "note": "기존 자료 정리일이며, 기관·사업별 실제 운영 확인일과 다릅니다. 연계 전 최신 공식 공고를 확인해 주세요.",
  "taxonomy": {
    "version": 1,
    "target": [
      "영유아",
      "아동",
      "청소년",
      "청년",
      "중장년",
      "노인",
      "가족·한부모",
      "다문화",
      "위기가구",
      "1인가구",
      "장애인",
      "질환",
      "기관·실무자"
    ],
    "need": [
      "소득·생계",
      "주거",
      "의료·건강",
      "정신건강",
      "돌봄",
      "교육",
      "고용·자립",
      "법률·금융",
      "안전·권리보호",
      "지역참여·자원봉사",
      "가족지원",
      "사례관리"
    ],
    "form": [
      "현금",
      "현물",
      "서비스 제공",
      "상담",
      "정보 제공",
      "시설 이용"
    ],
    "intake": [
      "직접 방문",
      "전화",
      "온라인",
      "동 행정복지센터 경유",
      "협력기관 추천",
      "공모"
    ],
    "legacy_need_map": {
      "경제·긴급": [
        "소득·생계"
      ],
      "사례관리": [
        "사례관리"
      ],
      "가족·아동": [
        "가족지원"
      ],
      "교육·청소년": [
        "교육"
      ],
      "보건·의료": [
        "의료·건강"
      ],
      "정신건강": [
        "정신건강"
      ],
      "주거": [
        "주거"
      ],
      "돌봄·생활": [
        "돌봄"
      ],
      "장애인": [],
      "노인": [],
      "취업·자립": [
        "고용·자립"
      ],
      "법률·금융": [
        "법률·금융"
      ],
      "지역협력": [
        "지역참여·자원봉사"
      ]
    },
    "note": "기존 지원분야·지원대상 원문에서 옮긴 검색용 분류. 자격·관할·운영 확인을 뜻하지 않음. 복합 분야는 세부 서비스 확인 후 수동 보완."
  },
  "organizations": [
    {
      "id": "b45bc16582",
      "name": "오산세교종합사회복지관",
      "level": "오산시",
      "kind": "종합사회복지관",
      "summary": "지역주민과 복합적인 위기가구를 위한 통합사례관리·가족복지·지역조직화 서비스.",
      "site": "https://www.osgwc.or.kr/",
      "phone": "031-290-8501",
      "source": "https://www.osgwc.or.kr/",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "1권역: 신장1동·신장2동·세마동",
      "services": [
        {
          "id": "SVC-00001",
          "name": "사례관리 및 서비스 연계",
          "category": "사례관리",
          "target": "복합적 어려움을 겪는 지역주민",
          "description": "초기상담·욕구사정·사례계획·지역자원 연계",
          "method": "복지관 상담",
          "operation": "기관 문의",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [],
            "need": [
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osgwc.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00002",
          "name": "가족기능 강화",
          "category": "가족·아동",
          "target": "아동·청소년·가족",
          "description": "가족관계·양육·가족지원 등 프로그램",
          "method": "복지관 사업별 상담",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "가족지원"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osgwc.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00003",
          "name": "지역사회 돌봄 및 주민지원",
          "category": "돌봄·생활",
          "target": "지역 내 취약계층",
          "description": "지역 욕구에 따른 생활지원·자원연계",
          "method": "복지관 상담",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osgwc.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00004",
          "name": "주민조직화·자원개발",
          "category": "지역협력",
          "target": "지역주민·자원봉사자",
          "description": "지역주민 참여 활동 및 복지자원 개발",
          "method": "복지관 담당부서",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [],
            "need": [
              "지역참여·자원봉사"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osgwc.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-b45bc16582",
        "owner_type": "organization",
        "owner_id": "b45bc16582",
        "dept": "",
        "phone": "031-290-8501",
        "fax": "031-290-8529",
        "email": "osgwc8501@daum.net",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osgwc.or.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 수청로 192, 세교복지타운 4층",
      "addressSource": "https://job.gg.go.kr/empmn/desEntDtl.do?bizrno=1398261636",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "기관 위치와 건물 층수 대조"
    },
    {
      "id": "36cf6918f3",
      "name": "오산종합사회복지관",
      "level": "오산시",
      "kind": "종합사회복지관",
      "summary": "오산시 지역주민 대상 종합복지관.",
      "site": "https://osanwelfare.co.kr/",
      "phone": "031-378-2740",
      "source": "https://osanwelfare.co.kr/",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "2권역: 남촌동·중앙동",
      "services": [
        {
          "id": "SVC-00005",
          "name": "통합사례관리",
          "category": "사례관리",
          "target": "위기·취약가구",
          "description": "상담, 사례관리 및 지역자원 조정",
          "method": "복지관 상담",
          "operation": "기관 문의",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://osanwelfare.co.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00006",
          "name": "가족·아동청소년 프로그램",
          "category": "가족·아동",
          "target": "지역 아동·가족",
          "description": "가족복지·아동청소년 프로그램",
          "method": "복지관 사업별 상담",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "가족·한부모"
            ],
            "need": [
              "가족지원"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://osanwelfare.co.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00007",
          "name": "지역사회보호·주민조직화",
          "category": "돌봄·생활",
          "target": "취약계층·지역주민",
          "description": "생활지원·주민참여·후원 연계",
          "method": "복지관 사업별 상담",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://osanwelfare.co.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-36cf6918f3",
        "owner_type": "organization",
        "owner_id": "36cf6918f3",
        "dept": "",
        "phone": "031-378-2740",
        "fax": "031-688-1298",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://osanwelfare.co.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 현충로 104",
      "addressSource": "https://together.kakao.com/fundraisings/teams/3780",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "본관 주소; 분관은 오산시 송로 11"
    },
    {
      "id": "2097512abd",
      "name": "오산남부종합사회복지관",
      "level": "오산시",
      "kind": "종합사회복지관",
      "summary": "오산시 남부지역 주민을 위한 사례관리와 지역복지사업.",
      "site": "https://www.ossw.or.kr/home/",
      "phone": "031-376-6193~6",
      "source": "https://www.ossw.or.kr/home/",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "3권역: 대원1동·대원2동·초평동",
      "services": [
        {
          "id": "SVC-00008",
          "name": "사례관리",
          "category": "사례관리",
          "target": "복합적 욕구가 있는 가구",
          "description": "복지상담, 사례관리 및 지원체계 연계",
          "method": "복지관 상담",
          "operation": "기관 문의",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [],
            "need": [
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.ossw.or.kr/home/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00009",
          "name": "아동·가족서비스",
          "category": "가족·아동",
          "target": "아동·청소년·가족",
          "description": "가족기능 강화와 돌봄·교육 프로그램",
          "method": "복지관 상담",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "가족지원",
              "돌봄",
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.ossw.or.kr/home/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00010",
          "name": "지역사회보호·나눔",
          "category": "돌봄·생활",
          "target": "지역 취약계층",
          "description": "일상생활지원·후원·지역자원 연계",
          "method": "복지관 사업별 상담",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.ossw.or.kr/home/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-2097512abd",
        "owner_type": "organization",
        "owner_id": "2097512abd",
        "dept": "",
        "phone": "031-376-6193~6",
        "fax": "031-376-6287",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.ossw.or.kr/home/",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 오산로132번길 28-5",
      "addressSource": "https://pf.kakao.com/_xgxixezxb",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "복지관 공식 채널 주소; 일부 안내자료의 29-5와 달라 공식 표기 채택"
    },
    {
      "id": "438b636f15",
      "name": "오산시 동 행정복지센터",
      "level": "오산시",
      "kind": "공공기관",
      "summary": "이전 통합 안내 ID입니다. 현재 검색에서는 중앙동·대원1동·대원2동·남촌동·신장1동·신장2동·세마동·초평동을 각각 제공합니다.",
      "site": "https://www.osan.go.kr/main.do",
      "phone": "",
      "source": "https://www.osan.go.kr/main.do",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "",
      "status": "미확인",
      "jurisdiction": "",
      "services": [],
      "contact": {
        "contact_id": "CON-438b636f15",
        "owner_type": "organization",
        "owner_id": "438b636f15",
        "dept": "동별 연락처는 개별 기관 안내에서 확인",
        "phone": "",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/csc/contents.do?mId=0100000000",
        "verified_on": "2026-10-22"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "통합 8개 동 안내용 기존 ID: 개별 동 행정복지센터의 등록 주소로 연결해야 하므로 하나의 방문주소를 입력하지 않음 · 첨부된 주소 표기는 단일 기관의 지도 위치로 사용하지 않음."
    },
    {
      "id": "259715c9f4",
      "name": "오산시청",
      "level": "오산시",
      "kind": "공공기관",
      "summary": "오산시 시책·복지사업·돌봄서비스의 담당 행정기관.",
      "site": "https://www.osan.go.kr/",
      "phone": "031-8036-8036",
      "source": "https://www.osan.go.kr/",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00015",
          "name": "복지위기가구 관련부서 연계",
          "category": "사례관리",
          "target": "복합 위기가구",
          "description": "지역 내 부서·동·민간기관 간 자원조정",
          "method": "시청 담당부서 문의",
          "operation": "상시 상담",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "사례관리"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00017",
          "name": "누구나돌봄 지역 접수·연계",
          "category": "돌봄·생활",
          "target": "돌봄 공백이 있는 주민",
          "description": "경기도 누구나돌봄의 시군 접수·서비스 연계",
          "method": "동 행정복지센터 및 담당부서 문의",
          "operation": "지역 운영 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [],
            "need": [
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001909",
          "name": "공공치료기관 이용 아동 재활치료비 지원",
          "category": "보건·의료",
          "target": "장애인 등(세부 자격은 공식 안내 확인)",
          "description": "공공치료기관 이용아동 치료비 지원",
          "method": "신청방법: 방문. 담당: 경기도 오산시 복지교육국 노인장애인과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "장애인",
              "질환"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001909&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00001909) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004253",
          "name": "보완적 출산장려지원 (첫째아이 이상 출산지원금 지급)",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "출산율 제고 및 다자녀가정의 경제적 부담 경감",
          "method": "신청방법: 방문. 담당: 경기도 오산시 복지교육국 가족보육과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-13). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아"
            ],
            "need": [
              "소득·생계",
              "의료·건강",
              "법률·금융",
              "가족지원"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004253&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00004253) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003657",
          "name": "보완적 출산장려지원 (출산축하용품)",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "저출산 극복을 위한 출산장려 지원",
          "method": "신청방법: 방문. 담당: 경기도 오산시 복지교육국 가족보육과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-13). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아"
            ],
            "need": [
              "소득·생계",
              "의료·건강",
              "법률·금융"
            ],
            "form": [
              "현물"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003657&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003657) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003679",
          "name": "보훈수당 및 보훈대상 사망위로금 지급",
          "category": "경제·긴급",
          "target": "보훈대상자 등(세부 자격은 공식 안내 확인)",
          "description": "국가보훈대상자 예우 및 지원",
          "method": "신청방법: 방문. 담당: 경기도 오산시 복지교육국 희망복지과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-10-13). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [],
            "need": [
              "소득·생계",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003679&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003679) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003680",
          "name": "어린이집 입학준비금 지원",
          "category": "경제·긴급",
          "target": "한부모·조손,  저소득 등(세부 자격은 공식 안내 확인)",
          "description": "관내 어린이집을 이용 중인 법정저소득층 자녀에게 입학금을 지원함으로써 저소득층의 경제적 부담 완화 및 안정된 보육환경 조성",
          "method": "신청방법: 인터넷. 담당: 경기도 오산시 복지교육국 가족보육과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-22). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "아동",
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "돌봄",
              "교육",
              "법률·금융"
            ],
            "form": [],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003680&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003680) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004759",
          "name": "오산시 미취업청년과 중소기업상생사업",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "경기도 소재 중소기업에 고용증대 효과 및 지역경제 활성화에 기여 관내 만 39세 이하의 미취업 청년의 실업 해소",
          "method": "담당: 경기도 오산시 경제문화국 민생경제과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-04). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청년"
            ],
            "need": [
              "소득·생계",
              "고용·자립",
              "법률·금융"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004759&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00004759) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006191",
          "name": "오산시 청년 및 신혼부부 주택임차 보증금 대출이자 지원사업",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "오산시 청년 및 신혼부부의 주택임차 보증금 대출이자를 지원함으로 주거비 부담 완화, 안정된 정주여건 조성, 출산 장려, 경제적 자립 지원, 타지역 유출 방지 등을 위한 목적",
          "method": "신청방법: E-mail. 담당: 경기도 오산시 도시주택국 주택과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-27). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "청년",
              "가족·한부모"
            ],
            "need": [
              "소득·생계",
              "주거",
              "의료·건강",
              "고용·자립"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006191&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00006191) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005934",
          "name": "오산시 초등학교 입학축하금 지원",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "초등학생의 입학을 축하하고 행복한 학교생활 시작에 꼭 필요한 가방, 학용품, 학습용 도서 등 물품 구입할 수 있도록 지원하여 교육의 공공성 강화 및 오산시 미래 인재 양성과 학생 간의 차별 없는 보편적 교육복지 실현 목적 무상교복(체육복)을 지원하는 중 고등학교 신입생에 비해 초등학교 신입생에 대한 교육복지 혜택은 다자녀 가정에만 대상이 제한되어있어, 교육복지의 형평성 제고를 위하여 초등학교 신입생 대상 보편적 지원으로 확대 필요",
          "method": "신청방법: 인터넷,  방문. 담당: 경기도 오산시 복지교육국 평생교육과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-10). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "소득·생계",
              "교육",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005934&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00005934) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005917",
          "name": "오산시 화장장려금 지원",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "오산시 관내에 화장시설이 없어 타 지역 화장시설을 이용하는 오산시민이 인근 지역에 비해 상대적으로 고비용의 화장료로 이용하여 경제적인 부담을 완화하고 장묘문화의 개선을 도모하고자 화장장려금을 지원합니다.",
          "method": "신청방법: 방문. 담당: 경기도 오산시 복지교육국 노인장애인과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [],
            "need": [
              "소득·생계",
              "법률·금융",
              "안전·권리보호"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005917&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00005917) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001023",
          "name": "장애인활동지원 시추가지원",
          "category": "경제·긴급",
          "target": "장애인 등(세부 자격은 공식 안내 확인)",
          "description": "혼자서 일상생활과 사회생활을 하기 어려운 장애인에게 국도비사업으로 활동지원급여를 제공하고 있으나, 서비스시간 부족으로 어려움을 겪고 있어 시 자체적으로 추가시간을 제공하여 장애인의 자립생활을 지원하고 그 가족의 부담을 줄이기 위함",
          "method": "신청방법: 방문. 담당: 경기도 오산시 복지교육국 노인장애인과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "가족·한부모",
              "장애인"
            ],
            "need": [
              "소득·생계",
              "고용·자립",
              "가족지원"
            ],
            "form": [],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001023&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00001023) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003786",
          "name": "재해 이재민 구호물품 지원",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "재해를 입은 이재민과 재해가 예상되는 일시대피자에 대해 구호를 실시함으로써 이재민과 일시대피자 보호와 생활안정 도모",
          "method": "담당: 경기도 오산시 복지교육국 희망복지과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-10-13). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "안전·권리보호"
            ],
            "form": [
              "현물"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003786&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003786) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003787",
          "name": "재해 이재민·행려자 보호(행려자 응급구료비, 행려자 귀항여비, 무연고사망자 장례비 지원)",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "행려자에게 귀향여비 및 무연고 사망자의 장제비용 지원",
          "method": "담당: 경기도 오산시 복지교육국 희망복지과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-19). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "법률·금융",
              "안전·권리보호"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003787&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003787) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003788",
          "name": "저소득 한부모가정 아동발달 지원계좌 지원",
          "category": "경제·긴급",
          "target": "한부모·조손 등(세부 자격은 공식 안내 확인)",
          "description": "저소득 한부모가족 자녀의 자립을 위한 경제적 지원",
          "method": "신청방법: 방문. 담당: 경기도 오산시 복지교육국 가족보육과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "고용·자립",
              "법률·금융",
              "가족지원"
            ],
            "form": [],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003788&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003788) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003789",
          "name": "저소득 한부모가정 지원 (연료비)",
          "category": "경제·긴급",
          "target": "한부모·조손 등(세부 자격은 공식 안내 확인)",
          "description": "저소득 한부모가족 및 국민기초수급자 한부모가족 1가구당 연1회 연료비 지원",
          "method": "담당: 경기도 오산시 복지교육국 가족보육과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "법률·금융",
              "가족지원"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003789&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003789) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001024",
          "name": "저소득 한부모가정 초·중·고등학생  체험학습비 지원",
          "category": "경제·긴급",
          "target": "한부모·조손 등(세부 자격은 공식 안내 확인)",
          "description": "저소득한부모가정의 교육비 부담을 경감",
          "method": "담당: 경기도 오산시 복지교육국 가족보육과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "교육",
              "법률·금융",
              "가족지원"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001024&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00001024) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00002992",
          "name": "저소득 한부모가족 대학등록금 지원",
          "category": "경제·긴급",
          "target": "한부모·조손 등(세부 자격은 공식 안내 확인)",
          "description": "한부모가족 자녀들의 학습 의욕을 고취시켜 대학교육의 기회를 제공",
          "method": "신청방법: 방문. 담당: 경기도 오산시 복지교육국 가족보육과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청년",
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "교육",
              "법률·금융",
              "가족지원"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00002992&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00002992) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001044",
          "name": "저소득 한부모가족 안경 구입비 지원",
          "category": "경제·긴급",
          "target": "한부모·조손 등(세부 자격은 공식 안내 확인)",
          "description": "저소득 한부모가족의 건강한 생활을 위한 안경구입에 대한 경제적 지원",
          "method": "신청방법: 방문. 담당: 경기도 오산시 복지교육국 가족보육과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "의료·건강",
              "법률·금융",
              "가족지원"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001044&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00001044) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00002993",
          "name": "저소득층 성인여성 위생용품 지급",
          "category": "보건·의료",
          "target": "한부모·조손,  장애인,  저소득 등(세부 자격은 공식 안내 확인)",
          "description": "저소득 성인여성 (만25~50세)에게 위생용품(생리대)을 지급하여 경제적 부담 경감을 통한 생활안정 지원 및 여성의 건강과 인권을 증진하고자 함.",
          "method": "신청방법: 방문,  우편. 담당: 경기도 오산시 복지교육국 가족보육과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "가족·한부모",
              "위기가구",
              "장애인"
            ],
            "need": [
              "의료·건강",
              "가족지원"
            ],
            "form": [
              "현물"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00002993&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00002993) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00002994",
          "name": "중증장애인 택시요금 할인카드 지원",
          "category": "경제·긴급",
          "target": "장애인 등(세부 자격은 공식 안내 확인)",
          "description": "중증장애인들에게 택시요금 할인지원 사업을 통해 중증장애인의 교통비 부담을 경감하고, 이동권을 보장함으로서 사회활동 참여와 자립생활을 기회를 제공함으로서 삶의 질 향상에 기어코자 함.",
          "method": "신청방법: 방문. 담당: 경기도 오산시 복지교육국 노인장애인과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "장애인"
            ],
            "need": [
              "소득·생계",
              "고용·자립",
              "법률·금융"
            ],
            "form": [
              "현물"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00002994&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00002994) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004700",
          "name": "청년 면접합격 응원세트",
          "category": "취업·자립",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "청년 구직활동 지원 및 경제적 부담 완화",
          "method": "신청방법: 인터넷. 담당: 경기도 오산시 경제문화국 민생경제과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-31). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청년"
            ],
            "need": [
              "고용·자립"
            ],
            "form": [
              "현물"
            ],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004700&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00004700) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003881",
          "name": "홍익일자리사업추진",
          "category": "경제·긴급",
          "target": "다문화·탈북민,  보훈대상자,  한부모·조손 등(세부 자격은 공식 안내 확인)",
          "description": "저소득 실업자에게 한시적인 일자리 창출로 최소한의 생계를 보장하여 참여자가 새로운 직장을 구할 수 있는 기회를 제공",
          "method": "신청방법: 방문. 담당: 경기도 오산시 경제문화국 기업일자리과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-06-27). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "가족·한부모",
              "다문화",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "고용·자립",
              "법률·금융",
              "가족지원"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003881&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003881) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003763",
          "name": "청각장애아동재활치료비",
          "category": "경제·긴급",
          "target": "장애인 등(세부 자격은 공식 안내 확인)",
          "description": "청각장애인의 재활치료 지원으로 의료비 부담 경감 및 사회, 경제 활동 활성화 도모.",
          "method": "신청방법: 방문. 담당: 경기도 오산시 복지교육국 노인장애인과. 오산시 사업은 시 담당부서 또는 주소지 행정복지센터에 문의.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "장애인",
              "질환"
            ],
            "need": [
              "소득·생계",
              "의료·건강",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003763&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003763) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-CARE26-011",
          "name": "의료·요양 통합돌봄 총괄·문의(희망복지과 통합돌봄팀)",
          "category": "돌봄·생활",
          "target": "오산시 주민 중 노쇠·장애·질병·사고로 의료·요양·돌봄 복합 지원이 필요한 사람(65세 이상 등)과 연계 기관",
          "description": "오산시 통합돌봄 총괄. 지역계획, 통합지원협의체·통합지원회의, 오산형 특화사업, 5313(오산일상) 돌봄·중간집, 장애인 의료·요양 통합돌봄, 대상자 발굴·모니터링, 담당자 교육, 평가·실적 관리.",
          "method": "주민 신청은 주소지 동 행정복지센터. 기관 연계·사업 문의는 희망복지과 통합돌봄팀(팀장 031-8036-7392, 동별 담당은 연락처 참고).",
          "operation": "오산시청 누리집 직원/업무 검색(통합돌봄)으로 팀 구성·전화·업무 확인(2026-11-25).",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "노인",
              "장애인",
              "질환"
            ],
            "need": [
              "돌봄",
              "의료·건강",
              "사례관리"
            ],
            "form": [
              "상담",
              "정보 제공"
            ],
            "intake": [
              "전화",
              "동 행정복지센터 경유"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/search/search.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "오산시청 누리집 직원/업무 검색 화면 확인(이름 제외, 부서·전화·업무만 수록)",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [
            {
              "contact_id": "CON-SVC-CARE26-011",
              "owner_type": "service",
              "owner_id": "SVC-CARE26-011",
              "dept": "희망복지과 통합돌봄팀 팀장",
              "phone": "031-8036-7392",
              "fax": "",
              "email": "",
              "hours": "",
              "note": "통합돌봄 업무 총괄·협의체·통합지원회의",
              "source_url": "https://www.osan.go.kr/search/search.jsp",
              "verified_on": "2026-11-25"
            },
            {
              "contact_id": "CON-SVC-CARE26-011B",
              "owner_type": "service",
              "owner_id": "SVC-CARE26-011",
              "dept": "희망복지과 통합돌봄팀",
              "phone": "031-8036-7395",
              "fax": "",
              "email": "",
              "hours": "",
              "note": "통합돌봄 시스템 운영 총괄·5313(오산일상) 돌봄·퇴원환자 연계(동 담당: 대원1동·대원2동·남촌동)",
              "source_url": "https://www.osan.go.kr/search/search.jsp",
              "verified_on": "2026-11-25"
            },
            {
              "contact_id": "CON-SVC-CARE26-011C",
              "owner_type": "service",
              "owner_id": "SVC-CARE26-011",
              "dept": "희망복지과 통합돌봄팀",
              "phone": "031-8036-7393",
              "fax": "",
              "email": "",
              "hours": "",
              "note": "지역계획·협의체·담당자 교육·5313 중간집·평가(동 담당: 중앙동·세마동)",
              "source_url": "https://www.osan.go.kr/search/search.jsp",
              "verified_on": "2026-11-25"
            },
            {
              "contact_id": "CON-SVC-CARE26-011D",
              "owner_type": "service",
              "owner_id": "SVC-CARE26-011",
              "dept": "희망복지과 통합돌봄팀",
              "phone": "031-8036-7394",
              "fax": "",
              "email": "",
              "hours": "",
              "note": "장애인 의료·요양 통합돌봄·대상자 발굴·모니터링(동 담당: 신장1동·신장2동·초평동·세마동)",
              "source_url": "https://www.osan.go.kr/search/search.jsp",
              "verified_on": "2026-11-25"
            }
          ],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-259715c9f4",
        "owner_type": "organization",
        "owner_id": "259715c9f4",
        "dept": "",
        "phone": "031-8036-8036",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 성호대로 141",
      "addressSource": "https://www.osancouncil.go.kr/kr/member/active?district=%EB%82%98",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "오산시청 본청"
    },
    {
      "id": "953caa9fe6",
      "name": "오산시아동보호전문기관",
      "level": "오산시",
      "kind": "아동보호",
      "summary": "아동학대 관련 피해아동 보호와 사례관리 유관기관.",
      "site": "https://osan.gcps.or.kr/",
      "phone": "031-8077-9610",
      "source": "https://osan.gcps.or.kr/gnosan/json/branchinfo",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00018",
          "name": "피해아동·가족 사례관리",
          "category": "가족·아동",
          "target": "학대피해아동·가족",
          "description": "상담, 재학대 예방 및 가족기능 회복 관련 서비스",
          "method": "아동학대 신고 112 / 유관기관 협업",
          "operation": "기관 문의",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "가족·한부모"
            ],
            "need": [
              "가족지원",
              "안전·권리보호"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00019",
          "name": "아동학대 예방 및 유관기관 협력",
          "category": "교육·청소년",
          "target": "학교·아동복지 유관기관",
          "description": "예방교육 및 사례협력(기관별 운영사업 확인)",
          "method": "담당기관 문의",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "기관·실무자"
            ],
            "need": [
              "교육",
              "안전·권리보호"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-953caa9fe6",
        "owner_type": "organization",
        "owner_id": "953caa9fe6",
        "dept": "",
        "phone": "031-8077-9610",
        "fax": "031-8077-9621",
        "email": "osan@gnk.or.kr",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://osan.gcps.or.kr/gnosan/json/branchinfo",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 경기대로 105, 503호",
      "addressSource": "https://www.ezenedu.com/practice/practice04.do?pageIndex=473",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "2026 실습기관 공시 주소"
    },
    {
      "id": "6b509a4355",
      "name": "오산시가족센터",
      "level": "오산시",
      "kind": "가족지원",
      "summary": "다양한 가족의 기능 회복과 가족서비스를 제공하는 지역기관.",
      "site": "https://osan.familynet.or.kr/center/index.do",
      "phone": "031-372-1335",
      "source": "https://osan.familynet.or.kr/center/lay1/program/S295T315C321/center_info/view.do",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00020",
          "name": "가족상담·관계증진",
          "category": "가족·아동",
          "target": "양육·가족관계 어려움 가구",
          "description": "가족상담, 관계증진 프로그램",
          "method": "오산시가족센터 상담",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "가족·한부모"
            ],
            "need": [
              "가족지원"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.familynet.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00021",
          "name": "한부모·다문화가족 지원",
          "category": "가족·아동",
          "target": "한부모·다문화 등 다양한 가족",
          "description": "자녀양육, 한국어교육, 가족교육·자조모임 등",
          "method": "센터 사업별 신청",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "가족·한부모",
              "다문화"
            ],
            "need": [
              "가족지원",
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.familynet.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00022",
          "name": "아이돌봄서비스 연계",
          "category": "돌봄·생활",
          "target": "아이돌봄 이용 대상 가구",
          "description": "정부 아이돌봄서비스 정보·신청 안내",
          "method": "센터 또는 아이돌봄서비스 신청",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [],
            "need": [
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.familynet.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-6b509a4355",
        "owner_type": "organization",
        "owner_id": "6b509a4355",
        "dept": "",
        "phone": "031-372-1335",
        "fax": "031-378-9767",
        "email": "happycenter@empas.com",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://osan.familynet.or.kr/center/lay1/program/S295T315C321/center_info/view.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 청학로 80, 남촌동복합청사 2층",
      "addressSource": "https://osan.familynet.or.kr/center/lay1/program/S295T315C321/center_info/view.do",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "가족센터 공식 오시는길"
    },
    {
      "id": "6dff4fa866",
      "name": "오산시청소년상담복지센터",
      "level": "오산시",
      "kind": "청소년상담",
      "summary": "청소년 심리정서 문제와 위기상황 지원을 위한 청소년상담 네트워크.",
      "site": "https://www.osan1318.or.kr/1318/main.do",
      "phone": "031-372-4004",
      "source": "https://www.osan1318.or.kr/1318/main.do",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00023",
          "name": "청소년 심리상담",
          "category": "정신건강",
          "target": "9~24세 청소년",
          "description": "개인·집단상담 등 심리정서 지원",
          "method": "센터 상담 또는 청소년전화 1388",
          "operation": "기관 문의",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "정신건강"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.cyber1388.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00024",
          "name": "청소년안전망·청소년동반자 연계",
          "category": "교육·청소년",
          "target": "위기청소년",
          "description": "지역사회 위기청소년 발굴·서비스 연계",
          "method": "센터 상담·1388",
          "operation": "기관 문의",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "청소년",
              "위기가구"
            ],
            "need": [
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.cyber1388.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-N24-004",
          "name": "심리위기 예방·개입·회복 통합지원(자해 예방)",
          "category": "정신건강",
          "target": "협약 학교 학생(2026년 보도 기준 6개교) 및 자해·자살 고위험 청소년",
          "description": "학급 단위 자해 예방 프로그램, 고위험군 개인·집단·가족 상담, 위기개입·사례관리. 2026년 사회복지공동모금회 배분 사업(언론 보도).",
          "method": "학교 위기학생 발굴 후 센터 의뢰(031-372-4004). 협약 외 학교 참여 가능 여부는 센터 확인",
          "operation": "언론 보도로 존재 확인, 공식 안내 미열람. 연계 전 센터에 직접 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "정신건강",
              "안전·권리보호",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "협력기관 추천",
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.vision21.kr/news/article.html?no=572249",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-N24-005",
          "name": "1388청소년지원단 위기청소년 발견·연계",
          "category": "교육·청소년",
          "target": "오산시 위기청소년",
          "description": "지역 약국·의료기관·상담센터·학원 등 민간 위원(2026년 7월 13명 위촉)이 위기청소년을 발견하면 상담·의료·복지 기관으로 연계. 위원별 지원 내용은 다름.",
          "method": "청소년상담복지센터(031-372-4004) 또는 1388로 연계 요청",
          "operation": "언론 보도로 존재 확인, 공식 안내 미열람. 연계 전 센터에 직접 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "위기가구"
            ],
            "need": [
              "사례관리",
              "안전·권리보호"
            ],
            "form": [
              "정보 제공",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.ajunews.com/view/20260724134429563",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-6dff4fa866",
        "owner_type": "organization",
        "owner_id": "6dff4fa866",
        "dept": "",
        "phone": "031-372-4004",
        "fax": "031-373-7740",
        "email": "osan1318@hanmail.net",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan1318.or.kr/1318/main.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 오산로278번길 3, 2층",
      "addressSource": "https://www.hi1318.or.kr/base/contents/view?contentsNo=40&menuLevel=3&menuNo=26",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "경기도청소년상담복지센터의 현장기관 목록"
    },
    {
      "id": "d0f9a938bd",
      "name": "오산시학교밖청소년지원센터 꿈드림",
      "level": "오산시",
      "kind": "청소년지원",
      "summary": "학교 밖 청소년의 학업·자립·진로 지원.",
      "site": "https://www.osan1318.or.kr/1318/main.do",
      "phone": "031-372-4004",
      "source": "https://www.osan.go.kr/depart/contents.do?mId=0405020000",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00025",
          "name": "검정고시·학업복귀 지원",
          "category": "교육·청소년",
          "target": "학교 밖 청소년",
          "description": "검정고시 지원, 학습 및 진학 연계",
          "method": "꿈드림 상담",
          "operation": "기관 문의",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.kdream.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00026",
          "name": "진로·취업·자립지원",
          "category": "취업·자립",
          "target": "학교 밖 청소년",
          "description": "진로탐색, 직업체험·자립지원",
          "method": "꿈드림 상담",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "고용·자립"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.kdream.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-d0f9a938bd",
        "owner_type": "organization",
        "owner_id": "d0f9a938bd",
        "dept": "청소년상담복지센터 통합 안내",
        "phone": "031-372-4004",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/depart/contents.do?mId=0405020000",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 오산로278번길 3, 2층",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EC%98%A4%EC%82%B0%EC%8B%9C%ED%95%99%EA%B5%90%EB%B0%96%EC%B2%AD%EC%86%8C%EB%85%84%EC%A7%80%EC%9B%90%EC%84%BC%ED%84%B0%20%EA%BF%88%EB%93%9C%EB%A6%BC%20%EA%B2%BD%EA%B8%B0%EB%8F%84%20%EC%98%A4%EC%82%B0%EC%8B%9C%20%EC%98%A4%EC%82%B0%EB%A1%9C278%EB%B2%88%EA%B8%B8%203%2C%202%EC%B8%B5",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "청소년상담복지센터와 건물 공유 여부 및 꿈드림 접수 장소 방문 전 확인"
    },
    {
      "id": "b89fdc14c6",
      "name": "오산시정신건강복지센터",
      "level": "오산시",
      "kind": "보건·의료",
      "summary": "지역사회 정신건강 증진 및 정신질환 사례관리 연계기관.",
      "site": "https://www.osmh.or.kr/",
      "phone": "031-374-8680",
      "source": "https://www.osmh.or.kr/",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "운영중",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00027",
          "name": "정신건강 상담·사례관리",
          "category": "정신건강",
          "target": "정신건강 어려움이 있는 주민",
          "description": "정신건강 상담, 사례관리 및 전문서비스 연계",
          "method": "센터 상담",
          "operation": "기관 문의",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [],
            "need": [
              "정신건강"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00028",
          "name": "아동청소년 정신건강 연계",
          "category": "정신건강",
          "target": "만 18세 이하 아동·청소년과 보호자, 유관기관",
          "description": "정서·행동 선별검사와 상담, 정서행동특성검사 2차 검사 연계, 이동상담, 등록 사례관리(지속상담·보호자 상담·지역자원 연계), 초등 사회기술훈련, 부모-자녀 소통 프로그램, 찾아가는 교육·교사 교육.",
          "method": "센터 대표전화 031-374-8680 내선 1(아동청소년)",
          "operation": "공식 사업안내 확인. 현재 대기·등록 여부는 센터 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "정신건강",
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.osmh.or.kr/Business",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공식 사업안내 원문에서 대상·사업 범위 확인; 현재 접수·대기 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00029",
          "name": "자살예방 상담 연계",
          "category": "정신건강",
          "target": "자살위험·정서적 위기가 있는 주민",
          "description": "자살예방 상담 및 위기대응체계 연계",
          "method": "긴급 시 112·119 / 자살예방상담전화 109",
          "operation": "상시 상담",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "정신건강"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-N24-002",
          "name": "자살 시도자·유족 지원과 위기 대응",
          "category": "정신건강",
          "target": "오산시 거주 자살 생각·시도자, 자살유족",
          "description": "고위험군 사례관리, 자살 응급 위기 대응 지원, 자살유족 지원, 치료비 지원. 생명지킴이 양성·생애주기별 자살예방교육 운영. 24시간 위기상담은 109.",
          "method": "센터 031-374-8680 내선 2(자살예방센터). 즉시 위험은 112·119, 24시간 상담 109",
          "operation": "공식 사업안내 확인. 치료비 지원은 예산 소진 시 마감.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "청년",
              "중장년",
              "노인",
              "위기가구"
            ],
            "need": [
              "정신건강",
              "사례관리",
              "안전·권리보호"
            ],
            "form": [
              "상담",
              "서비스 제공",
              "현금"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.osmh.or.kr/Business",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공식 사업안내 원문에서 대상·사업 범위 확인; 치료비 예산·현재 접수 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-N24-003",
          "name": "경기도 청(소)년 마인드케어 외래진료비 지원",
          "category": "정신건강",
          "target": "만 15~34세 (정신건강 외래진료가 필요한 청소년·청년)",
          "description": "정신건강의학과 외래진료비를 연 36만원까지 지원. 예산 소진 시 지원 불가. 세부 소득·서류 요건은 센터 확인.",
          "method": "센터 031-374-8680 내선 4(정신건강증진·청년마인드케어)",
          "operation": "공식 사업안내 확인. 예산 잔여·서류는 센터 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "청년"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.osmh.or.kr/Business",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공식 사업안내 원문에서 연령·한도 확인; 예산 잔여·서류 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-b89fdc14c6",
        "owner_type": "organization",
        "owner_id": "b89fdc14c6",
        "dept": "내선 1 아동청소년 · 2 자살예방센터 · 4 정신건강증진(청년마인드케어)",
        "phone": "031-374-8680",
        "fax": "031-373-8680",
        "email": "osmh1998@naver.com",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osmh.or.kr/Business",
        "verified_on": "2026-11-24"
      },
      "address": "경기도 오산시 경기동로 59, 오산시보건소 2층",
      "addressSource": "https://www.osan1365.or.kr/board/board.php?orderby=DESC&p=2&table=mn01_04_02",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "오산시자원봉사센터 시설 안내"
    },
    {
      "id": "72c103f3f5",
      "name": "오산시보건소",
      "level": "오산시",
      "kind": "보건·의료",
      "summary": "지역주민 건강증진과 공공보건서비스.",
      "site": "https://www.osan.go.kr/depart/contents.do?mId=0502070000",
      "phone": "031-8036-6036",
      "source": "https://www.osan.go.kr/depart/contents.do?mId=0502070000",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00030",
          "name": "예방접종·모자보건",
          "category": "보건·의료",
          "target": "지원대상 시민",
          "description": "예방접종, 임산부·영유아 건강관련 서비스",
          "method": "보건소 안내",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [],
            "need": [
              "의료·건강"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00031",
          "name": "방문건강관리 및 만성질환 관리",
          "category": "보건·의료",
          "target": "건강취약계층",
          "description": "방문건강관리·건강증진 프로그램",
          "method": "보건소 상담",
          "operation": "대상·운영 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [
            {
              "contact_id": "CON-SVC-00031",
              "owner_type": "service",
              "owner_id": "SVC-00031",
              "dept": "건강증진과 지역보건팀",
              "phone": "031-8036-6684",
              "fax": "",
              "email": "",
              "hours": "",
              "note": "방문건강관리(금암·갈곶·내삼미·외삼미·세교·가장동 법정동)·지역사회 통합돌봄 연계",
              "source_url": "https://www.osan.go.kr/search/search.jsp",
              "verified_on": "2026-11-25"
            },
            {
              "contact_id": "CON-SVC-00031B",
              "owner_type": "service",
              "owner_id": "SVC-00031",
              "dept": "건강증진과 지역보건팀",
              "phone": "031-8036-6683",
              "fax": "",
              "email": "",
              "hours": "",
              "note": "방문건강관리(서동·오산동·청호동 법정동)·통합돌봄 연계",
              "source_url": "https://www.osan.go.kr/search/search.jsp",
              "verified_on": "2026-11-25"
            }
          ],
          "rounds": []
        },
        {
          "id": "SVC-00032",
          "name": "치매안심센터",
          "category": "노인",
          "target": "치매 우려 어르신·가족",
          "description": "인지검사, 치매 상담·등록관리, 가족지원",
          "method": "보건소 치매안심센터 상담",
          "operation": "기관 문의",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "노인",
              "가족·한부모"
            ],
            "need": [],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-CARE26-012",
          "name": "AI·IoT 기반 어르신 건강관리",
          "category": "보건·의료",
          "target": "건강관리가 필요한 어르신(세부 기준은 보건소 확인)",
          "description": "스마트 기기로 건강 상태를 확인하고 간호사 등이 비대면 건강관리를 지원. 지역사회 통합돌봄(보건·의료) 연계.",
          "method": "보건소 건강증진과 지역보건팀 문의(031-8036-6081)",
          "operation": "오산시청 누리집 직원/업무 검색으로 담당·업무 확인(2026-11-25). 모집·정원은 보건소 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "노인"
            ],
            "need": [
              "의료·건강",
              "돌봄"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/search/search.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "오산시청 누리집 직원/업무 검색 화면 확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [
            {
              "contact_id": "CON-SVC-CARE26-012",
              "owner_type": "service",
              "owner_id": "SVC-CARE26-012",
              "dept": "건강증진과 지역보건팀",
              "phone": "031-8036-6081",
              "fax": "",
              "email": "",
              "hours": "",
              "note": "AI·IoT 기반 어르신 건강관리사업 운영·통합돌봄(보건·의료)·보건소 협력체계",
              "source_url": "https://www.osan.go.kr/search/search.jsp",
              "verified_on": "2026-11-25"
            }
          ],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-72c103f3f5",
        "owner_type": "organization",
        "owner_id": "72c103f3f5",
        "dept": "보건소 민원실",
        "phone": "031-8036-6036",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/depart/contents.do?mId=0502070000",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 경기동로 59",
      "addressSource": "https://www.osan1365.or.kr/board/board.php?orderby=DESC&p=2&table=mn01_04_02",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "오산시보건소"
    },
    {
      "id": "718d662023",
      "name": "오산시장애인종합복지관",
      "level": "오산시",
      "kind": "장애인복지",
      "summary": "장애인·가족 대상 지역사회 재활과 자립을 지원하는 전문복지관.",
      "site": "https://www.osrc.or.kr/",
      "phone": "031-290-8560",
      "source": "https://www.osrc.or.kr/",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00033",
          "name": "장애인 상담·사례관리",
          "category": "사례관리",
          "target": "장애인·가족",
          "description": "개별상담, 욕구사정, 지역자원 연계",
          "method": "복지관 상담",
          "operation": "기관 문의",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "가족·한부모",
              "장애인"
            ],
            "need": [
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00034",
          "name": "재활·평생교육·직업지원",
          "category": "장애인",
          "target": "장애인·가족",
          "description": "기능향상·사회적응·직업지원 등",
          "method": "기관별 프로그램 신청",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "가족·한부모",
              "장애인"
            ],
            "need": [
              "교육",
              "고용·자립"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00035",
          "name": "장애인가족 지원",
          "category": "장애인",
          "target": "장애인 가족",
          "description": "가족상담·돌봄부담 완화 프로그램",
          "method": "기관별 프로그램 신청",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "가족·한부모",
              "장애인"
            ],
            "need": [
              "돌봄"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-718d662023",
        "owner_type": "organization",
        "owner_id": "718d662023",
        "dept": "",
        "phone": "031-290-8560",
        "fax": "031-290-8589",
        "email": "osrc160601@hanmail.net",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osrc.or.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 수청로 192, 세교복지타운 2층",
      "addressSource": "https://www.ezenedu.com/practice/practice04.do?pageIndex=473",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "2026 실습기관 공시 및 지도 대조"
    },
    {
      "id": "2cf31d5acc",
      "name": "오산시하나울복지센터",
      "level": "오산시",
      "kind": "장애인복지",
      "summary": "발달장애인 및 장애인 가족 지원·교육 관련 지역자원.",
      "site": "https://hanaul.or.kr/",
      "phone": "031-8043-5909",
      "source": "https://hanaul.or.kr/",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00036",
          "name": "발달장애인 평생교육",
          "category": "장애인",
          "target": "발달장애인",
          "description": "교육·자립·사회참여 프로그램",
          "method": "센터 프로그램별 상담",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "장애인"
            ],
            "need": [
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00037",
          "name": "가족·사회적응 지원",
          "category": "장애인",
          "target": "발달장애인·가족",
          "description": "가족지원·사회적응 서비스",
          "method": "센터 상담",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "가족·한부모",
              "장애인"
            ],
            "need": [],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-2cf31d5acc",
        "owner_type": "organization",
        "owner_id": "2cf31d5acc",
        "dept": "",
        "phone": "031-8043-5909",
        "fax": "031-8043-5869",
        "email": "osh80435909@hanmail.net",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://hanaul.or.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 서녘말길 21",
      "addressSource": "https://www.ezenedu.com/practice/practice04.do?pageIndex=473",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "2026 실습기관 공시"
    },
    {
      "id": "b1583330f2",
      "name": "오산노인종합복지관",
      "level": "오산시",
      "kind": "노인복지",
      "summary": "어르신 사회참여·건강·여가·상담 복지서비스.",
      "site": "https://osannoin.or.kr/",
      "phone": "031-290-8530",
      "source": "https://osannoin.or.kr/",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00038",
          "name": "노인복지 상담 및 프로그램",
          "category": "노인",
          "target": "지역 어르신",
          "description": "상담·평생교육·사회참여·건강프로그램",
          "method": "복지관 상담",
          "operation": "기관 문의",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "노인"
            ],
            "need": [
              "교육"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00039",
          "name": "노인돌봄·지역연계",
          "category": "돌봄·생활",
          "target": "돌봄이 필요한 어르신",
          "description": "돌봄 및 지역사회 서비스 연계",
          "method": "복지관 상담",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "노인"
            ],
            "need": [
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-b1583330f2",
        "owner_type": "organization",
        "owner_id": "b1583330f2",
        "dept": "",
        "phone": "031-290-8530",
        "fax": "031-290-8559",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://osannoin.or.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 수청로 192, 세교복지타운 3층",
      "addressSource": "https://www.osannoin.or.kr/",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "지도·기관 공개 안내 대조"
    },
    {
      "id": "8571f153a6",
      "name": "오산시니어클럽",
      "level": "오산시",
      "kind": "노인일자리",
      "summary": "노인 일자리 및 사회활동 지원 전문기관.",
      "site": "http://ossc.kr/",
      "phone": "031-372-6090",
      "source": "http://ossc.kr/",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00040",
          "name": "노인 일자리 참여",
          "category": "노인",
          "target": "사업별 기준에 해당하는 어르신",
          "description": "공익활동·역량활용·공동체 사업 등 일자리 참여",
          "method": "모집공고 및 기관 상담",
          "operation": "모집시기 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "노인"
            ],
            "need": [
              "고용·자립"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-8571f153a6",
        "owner_type": "organization",
        "owner_id": "8571f153a6",
        "dept": "",
        "phone": "031-372-6090",
        "fax": "031-372-6096",
        "email": "ossc21@naver.com",
        "hours": "",
        "note": "대표전화",
        "source_url": "http://ossc.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 경기대로636번길 13",
      "addressSource": "https://pf.kakao.com/_xmxcxfTxj/112734882",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "본관 주소; 분관 오산시 운암로 7 자원봉사센터 4층"
    },
    {
      "id": "cc9ee0124b",
      "name": "오산지역자활센터",
      "level": "오산시",
      "kind": "자활지원",
      "summary": "근로능력이 있는 저소득 주민을 위한 자활·취업 연계 기관.",
      "site": "http://www.osjw.or.kr/g5/index.php",
      "phone": "031-375-3322",
      "source": "http://www.osjw.or.kr/g5/index.php",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00041",
          "name": "자활근로 및 자립지원",
          "category": "취업·자립",
          "target": "자활사업 대상 주민",
          "description": "자활근로, 직업교육, 자립훈련",
          "method": "동 행정복지센터·자활센터 상담",
          "operation": "대상자 선정",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [],
            "need": [
              "고용·자립",
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan1365.or.kr/board/board.php?p=19&table=mn01_04_02",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00042",
          "name": "근로·취업역량 향상",
          "category": "취업·자립",
          "target": "취업 취약주민",
          "description": "근로역량 강화 및 일자리 관련 연계",
          "method": "자활센터 상담",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "고용·자립"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan1365.or.kr/board/board.php?p=19&table=mn01_04_02",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-cc9ee0124b",
        "owner_type": "organization",
        "owner_id": "cc9ee0124b",
        "dept": "",
        "phone": "031-375-3322",
        "fax": "031-374-3399",
        "email": "osjw5348@hanmail.net",
        "hours": "",
        "note": "대표전화",
        "source_url": "http://www.osjw.or.kr/g5/index.php",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 궐리사로46번길 18, 다움빌 2층",
      "addressSource": "https://www.osan1365.or.kr/board/board.php?p=19&table=mn01_04_02",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "오산시자원봉사센터 지역 복지기관 목록"
    },
    {
      "id": "20f5466832",
      "name": "오산고용복지플러스센터",
      "level": "오산시",
      "kind": "고용지원",
      "summary": "고용·복지 관련 서비스 연결 거점.",
      "site": "https://www.work.go.kr/osan/main.do",
      "phone": "031-8024-9805",
      "source": "https://www.work.go.kr/osan/main.do",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00043",
          "name": "구직 상담·취업알선",
          "category": "취업·자립",
          "target": "구직자·취업취약계층",
          "description": "구직상담과 취업정보 제공",
          "method": "고용센터 상담",
          "operation": "상시 상담",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "고용·자립"
            ],
            "form": [
              "상담",
              "정보 제공"
            ],
            "intake": []
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.work.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00044",
          "name": "국민취업지원제도 안내",
          "category": "취업·자립",
          "target": "제도별 취업지원 대상자",
          "description": "취업활동계획·상담·훈련 연계 등 제도 안내",
          "method": "고용센터 및 고용24",
          "operation": "제도 자격 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [],
            "need": [
              "고용·자립"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.work.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-20f5466832",
        "owner_type": "organization",
        "owner_id": "20f5466832",
        "dept": "",
        "phone": "031-8024-9805",
        "fax": "0503-8803-0356",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.work.go.kr/osan/main.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 경기동로 51",
      "addressSource": "https://www.work.go.kr/osan/ctrIntro/guideMap/guideMap.do",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "고용복지플러스센터 본관"
    },
    {
      "id": "643408b80a",
      "name": "오산시자원봉사센터",
      "level": "오산시",
      "kind": "지역협력",
      "summary": "자원봉사 인력·기관 매칭 및 지역사회 참여 지원.",
      "site": "https://www.osan1365.or.kr/",
      "phone": "031-372-1365",
      "source": "https://www.osan1365.or.kr/board/board.php?p=4&table=mn01_04_02",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00045",
          "name": "봉사자·봉사활동처 연결",
          "category": "지역협력",
          "target": "복지시설·자원봉사자",
          "description": "봉사 수요·공급 연결, 지역봉사 활동 촉진",
          "method": "센터 문의",
          "operation": "상시 상담",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "기관·실무자"
            ],
            "need": [
              "지역참여·자원봉사"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.osan1365.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00046",
          "name": "취약계층 봉사활동 연계",
          "category": "돌봄·생활",
          "target": "지역 취약가구",
          "description": "지역별 활동 자원에 따른 봉사 연계",
          "method": "센터·활동처 협의",
          "operation": "가용자원 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan1365.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-643408b80a",
        "owner_type": "organization",
        "owner_id": "643408b80a",
        "dept": "",
        "phone": "031-372-1365",
        "fax": "031-372-1142",
        "email": "osan1365@hanmail.net",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan1365.or.kr/board/board.php?p=4&table=mn01_04_02",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 운암로 7, 2층",
      "addressSource": "https://www.ggvc.or.kr/PageContent.do?menuNo=010000&subMenuNo=010700&tempParam1=",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "경기도자원봉사센터 기관정보"
    },
    {
      "id": "1010335085",
      "name": "오산시지역사회보장협의체",
      "level": "오산시",
      "kind": "민관협력",
      "summary": "지역사회보장 관련 민관 네트워크.",
      "site": "https://www.osan1365.or.kr/board/board.php?p=4&table=mn01_04_02",
      "phone": "031-373-7412",
      "source": "https://www.osan1365.or.kr/board/board.php?p=4&table=mn01_04_02",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00047",
          "name": "민관협력·자원발굴",
          "category": "지역협력",
          "target": "복지기관·주민",
          "description": "복지 의제와 자원 연계, 공동사업 협력",
          "method": "협의체 또는 동협의체 문의",
          "operation": "기관 문의",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "기관·실무자"
            ],
            "need": [
              "지역참여·자원봉사"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00048",
          "name": "동 지역사회보장협의체 연계",
          "category": "경제·긴급",
          "target": "위기가구·지역주민",
          "description": "동 단위 자원발굴·복지사각지대 지원체계 연계",
          "method": "동 행정복지센터 문의",
          "operation": "지역 자원 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-1010335085",
        "owner_type": "organization",
        "owner_id": "1010335085",
        "dept": "협의체 사무국",
        "phone": "031-373-7412",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan1365.or.kr/board/board.php?p=4&table=mn01_04_02",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 성호대로 141, 오산시청 내",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EC%98%A4%EC%82%B0%EC%8B%9C%EC%A7%80%EC%97%AD%EC%82%AC%ED%9A%8C%EB%B3%B4%EC%9E%A5%ED%98%91%EC%9D%98%EC%B2%B4%20%EA%B2%BD%EA%B8%B0%EB%8F%84%20%EC%98%A4%EC%82%B0%EC%8B%9C%20%EC%84%B1%ED%98%B8%EB%8C%80%EB%A1%9C%20141%2C%20%EC%98%A4%EC%82%B0%EC%8B%9C%EC%B2%AD%20%EB%82%B4",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "지역사회보장협의체 사무국 위치와 실제 방문상담 가능 여부 확인"
    },
    {
      "id": "f6f1f88fda",
      "name": "오산시 지역아동센터",
      "level": "오산시",
      "kind": "아동돌봄",
      "summary": "센터별 주소와 정원을 확인해야 하는 방과 후 지역아동 돌봄시설 통칭.",
      "site": "https://www.osan.go.kr/depart/contents.do?mId=0403020500",
      "phone": "",
      "source": "https://www.osan.go.kr/depart/contents.do?mId=0403020500",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00049",
          "name": "방과 후 아동돌봄",
          "category": "가족·아동",
          "target": "방과 후 돌봄이 필요한 아동",
          "description": "일상보호·급식·학습·정서·문화프로그램",
          "method": "거주지 인근 센터 개별 신청",
          "operation": "센터별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동"
            ],
            "need": [
              "가족지원",
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan1365.or.kr/board/board.php?p=19&table=mn01_04_02",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-f6f1f88fda",
        "owner_type": "organization",
        "owner_id": "f6f1f88fda",
        "dept": "센터별 연락처는 개별 기관 안내에서 확인",
        "phone": "",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/depart/contents.do?mId=0403020500",
        "verified_on": "2026-10-22"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "지역아동센터 전체를 가리키는 통합 항목: 개별 지역아동센터 주소를 확인해야 함 · 첨부된 주소 표기는 단일 기관의 지도 위치로 사용하지 않음."
    },
    {
      "id": "4f434688e9",
      "name": "경기도청",
      "level": "경기도",
      "kind": "광역행정",
      "summary": "경기도 긴급복지·돌봄 등의 광역사업 주관기관.",
      "site": "https://www.gg.go.kr/",
      "phone": "031-120",
      "source": "https://www.gg.go.kr/",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00050",
          "name": "경기도형 긴급복지(무한돌봄)",
          "category": "경제·긴급",
          "target": "경기도 위기가구",
          "description": "위기사유·소득·재산 심사를 통한 생계·의료·주거 등 긴급지원",
          "method": "거주지 시·군·동 행정기관",
          "operation": "2026 기준 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.gg.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00051",
          "name": "누구나돌봄",
          "category": "돌봄·생활",
          "target": "일상생활에 돌봄공백이 있는 도민",
          "description": "생활돌봄·병원동행·식사 등 시군별 서비스",
          "method": "시군 담당부서·동 행정복지센터",
          "operation": "시군 운영 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [],
            "need": [
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.gg.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00052",
          "name": "경기도 긴급복지 상담",
          "category": "경제·긴급",
          "target": "복지 사각지대 위기가구",
          "description": "긴급복지 상담·지원 경로 안내",
          "method": "경기도 콜센터 120",
          "operation": "상시 상담",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.gg.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-Y22-013",
          "name": "경기도 청소년쉼터·보호시설 현황 안내",
          "category": "돌봄·생활",
          "target": "가정 밖·일시보호 필요 청소년",
          "description": "경기도 내 청소년쉼터 운영 현황 및 입소 경로 안내. 시설별 대상·보호가능 여부 확인.",
          "method": "청소년상담 1388 및 관할 청소년안전망을 통해 문의",
          "operation": "2026-11-24 재점검: 경기도 원문 서버 오류로 재열람 실패. 연계 전 담당기관에 직접 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "위기가구"
            ],
            "need": [
              "돌봄",
              "주거",
              "안전·권리보호"
            ],
            "form": [
              "정보 제공",
              "시설 이용"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.gg.go.kr/bbs/boardView.do?bIdx=71116882&bcIdx=0&bsIdx=497&menuId=1860",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-24",
            "method": "정부·교육청 공식 안내 검토(실제 접수 별도)",
            "by": "자료 관리자",
            "next": "2026-12-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-Y22-014",
          "name": "2026 대안교육기관 등 학생 교복지원",
          "category": "교육·청소년",
          "target": "도내 거주 및 대안교육기관 등 지정 요건에 해당하는 입학생",
          "description": "2026 학생 교복·단체복 실비 최대 40만원. 신청기한 2026.12.11 및 거주·중복지원 기준 확인.",
          "method": "경기민원24 사업 공고에서 신청·증빙 확인",
          "operation": "2026-11-24 재점검: 경기민원24 원문 자동 열람 차단으로 재열람 실패. 연계 전 담당기관에 직접 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "교육",
              "소득·생계"
            ],
            "form": [
              "현금",
              "정보 제공"
            ],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://gg24.gg.go.kr/svcreqst/selectSvcReqst.do?svc_seq=939",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-24",
            "method": "정부·교육청 공식 안내 검토(실제 접수 별도)",
            "by": "자료 관리자",
            "next": "2026-12-24"
          },
          "contacts": [],
          "rounds": [
            {
              "round_id": "ROUND-Y22-UNIFORM-2026",
              "service_id": "SVC-Y22-014",
              "name": "2026 대안교육기관 등 학생 교복지원",
              "opens_on": "2026-03-09",
              "closes_on": "2026-12-11",
              "local_available": "가능",
              "source_url": "https://gg24.gg.go.kr/svcreqst/selectSvcReqst.do?svc_seq=939",
              "verified_on": "2026-10-24"
            }
          ]
        },
        {
          "id": "SVC-SSIS-WLF00001739",
          "name": "1인 소상공인 고용보험료 지원",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "근로자가 없는 1인 영세 소상공인의 사회안전망 편입 도모 및 안정적인 경영기반 마련 지원",
          "method": "신청방법: 방문,  우편,  인터넷,  팩스. 담당: 경기도 경제투자실 소상공인과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-15). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [],
            "need": [
              "소득·생계",
              "고용·자립"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001739&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00001739) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000686",
          "name": "가정위탁 양육지원",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "가정위탁 아동이 가정적인 환경에서 건전한 사회인으로 자라날 수 있도록 양육보조금 지원",
          "method": "담당: 경기도 여성가족국 아동돌봄과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-21). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "가족·한부모"
            ],
            "need": [
              "소득·생계",
              "돌봄",
              "법률·금융",
              "가족지원"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000686&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00000686) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000687",
          "name": "가정위탁 학습활동 지원",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "가정위탁 아동의 학습활동에 필요한 교육비 지원으로 경제적 부담을 해소하여 건전한 육성 도모",
          "method": "신청방법: 방문. 담당: 경기도 여성가족국 아동돌봄과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-27). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "가족·한부모"
            ],
            "need": [
              "소득·생계",
              "교육",
              "법률·금융",
              "가족지원"
            ],
            "form": [],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000687&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00000687) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000688",
          "name": "결식아동 급식지원",
          "category": "보건·의료",
          "target": "한부모·조손,  저소득 등(세부 자격은 공식 안내 확인)",
          "description": "결식 우려가 있는 18세 미만 아동 급식지원을 통한 건강한 성장 도모",
          "method": "신청방법: 방문,  인터넷. 담당: 경기도 여성가족국 아동돌봄과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-10). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "의료·건강",
              "안전·권리보호"
            ],
            "form": [
              "현물"
            ],
            "intake": [
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000688&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00000688) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005029",
          "name": "경기남부청소년자립지원관",
          "category": "돌봄·생활",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "일정기간 청소년복지시설의 지원을 받았음에도 가정 학교 사회로 복귀하여 생활 할 수 없는 청소년에게 자립하여 생활할 수 있도록 기반 마련",
          "method": "담당: 경기도 평생교육국 청소년과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-23). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "돌봄",
              "교육",
              "고용·자립"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005029&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00005029) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004990",
          "name": "경기도 농어민 기회소득",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "농어업 농어촌의 소멸위기에 대응 공익적 기능 유지 및 지속성 등 사회적 가치 창출 활동을 하는 농어민에게 기회소득 지급",
          "method": "신청방법: 방문,  인터넷. 담당: 경기도 농수산생명과학국 농업정책과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-31). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "법률·금융",
              "안전·권리보호"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004990&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00004990) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006107",
          "name": "경기도 분만취약지 임산부 교통비 지원사업",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "임산부의 의료접근성을 높여 안전한 임신 출산환경 조성 및 모자 건강증진 도모 임산부 교통비 지원을 통해 의료장벽 해소 및 경제적 부담 완화에 도움",
          "method": "신청방법: 방문,  인터넷. 담당: 경기도 보건건강국 응급의료과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-13). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006107&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00006107) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001361",
          "name": "경기도 산후조리비 지원",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "출산가정의 경제적 부담 완화 및 산모신생아 건강보호",
          "method": "신청방법: 방문. 담당: 경기도 보건건강국 건강증진과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-19). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아"
            ],
            "need": [
              "소득·생계",
              "의료·건강",
              "법률·금융",
              "가족지원"
            ],
            "form": [],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001361&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00001361) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005270",
          "name": "경기도 소규모 노후주택 집수리 지원사업",
          "category": "경제·긴급",
          "target": "한부모·조손,  저소득 등(세부 자격은 공식 안내 확인)",
          "description": "사업목적 : 노후․불량 주택의 성능개선을 통해 주거취약계층의 주거환경개선 및 거주민의 주거복지 증진 □ 사업근거 경기도 소규모 노후주택 집수리 지원 조례(′24. 5. 16. 전부개정) □ 사업개요 (대상지역) 도내 전지역 (대상주택) 사용승인일로부터 20년 이상 경과한 노후 단독주택, 15년 이상 경과한 30세대 미만 공동주택 (사업내용) 옥상방수, 도색, 주차장 조성 등 집수리 비용 지원 (지원금액) 단독주택(최대1,200만원), 공동주택(최대 공용1,600만원, 전유500만원) - 자부담",
          "method": "신청방법: 방문,  우편. 담당: 경기도 도시주택실 도시재생과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2025-07-04). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "법률·금융"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005270&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00005270) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004768",
          "name": "경기도 소상공인 사업정리 지원",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "도내 6개월 이상 영업한 폐업 및 폐업 예정 소상공인",
          "method": "신청방법: 인터넷,  모바일앱,  우편,  전화,  방문. 담당: 경기도 경제투자실 소상공인과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-15). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [],
            "need": [
              "소득·생계",
              "법률·금융"
            ],
            "form": [],
            "intake": [
              "직접 방문",
              "전화",
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004768&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00004768) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004473",
          "name": "경기도 어린이·청소년 교통비 지원 사업",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "경기버스 요금인상에 따라 교통비가 증가한 도내 만6~18세 어린이 청소년들이 사용한 대중교통 금액을 연 최대 24만원(분기별 6만원) 한도 내 교통비 환급",
          "method": "신청방법: 모바일,  인터넷. 담당: 경기도 교통국 버스정책과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-23). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "소득·생계",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004473&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00004473) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003575",
          "name": "경기도 의약품 안전사용 환경조성 사업",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "건강취약계층 대상 의약품 안전사용 교육 및 방문약료 서비스 제공으로 약물 부작용 저감",
          "method": "담당: 경기도 보건건강국 의료자원과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-28). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [],
            "need": [
              "의료·건강",
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003575&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003575) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004995",
          "name": "경기도 장애인 누림통장",
          "category": "경제·긴급",
          "target": "장애인 등(세부 자격은 공식 안내 확인)",
          "description": "24개월간 월 10만원이내 1:1 매칭 지원",
          "method": "신청방법: 방문. 담당: 경기도 복지국 장애인복지과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-29). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "장애인"
            ],
            "need": [
              "소득·생계"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004995&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00004995) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004511",
          "name": "경기도 참전명예수당",
          "category": "경제·긴급",
          "target": "보훈대상자 등(세부 자격은 공식 안내 확인)",
          "description": "국가를 위해 공헌 헌신한 참전유공자의 예우와 지원을 통해 유공자에 대한 자긍심 고취 및 명예를 선양하고 도민의 애국정신을 함양하고자 함.",
          "method": "담당: 경기도 복지국 복지정책과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-05). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [],
            "need": [
              "소득·생계",
              "정신건강",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004511&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00004511) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004207",
          "name": "경기도 청년노동자 통장(舊경기도 일하는 청년 통장)",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "도내 청년노동자의 근로의지 고취 및 자산형성 지원을 통한 자립기반 마련",
          "method": "신청방법: 인터넷. 담당: 경기도 사회적경제국 청년기회과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-22). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청년"
            ],
            "need": [
              "소득·생계",
              "고용·자립",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004207&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00004207) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006073",
          "name": "경기도 청소년복지시설 퇴소청소년 자립정착금 지급",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "청소년복지시설 퇴소 가정 밖 청소년의 안정적인 자립지원을 위한 자립정착금 지급",
          "method": "신청방법: 방문,  E-mail,  우편. 담당: 경기도 미래평생교육국 청소년과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "소득·생계",
              "돌봄",
              "고용·자립",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006073&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00006073) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003676",
          "name": "경기도 초등학생 치과주치의사업",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "예방중심의 포괄적 구강건강관리서비스 제공을 통한 경기도 초등학생의 구강건강실현",
          "method": "담당: 경기도 보건건강국 공공의료과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-28). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "의료·건강",
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003676&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003676) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004801",
          "name": "경기도 학자금 장기연체자 신용회복 지원사업",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "학자금대출 연체 문제로 인해 신용유의자로 전락하여 어려움을 겪는 도민의 신용회복 지원",
          "method": "신청방법: 모바일,  인터넷. 담당: 경기도 미래평생교육국 청년기회과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-14). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [],
            "need": [
              "소득·생계",
              "법률·금융"
            ],
            "form": [],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004801&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00004801) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003288",
          "name": "경기도 한부모가족복지시설 퇴소자 자립지원금 지원",
          "category": "경제·긴급",
          "target": "한부모·조손 등(세부 자격은 공식 안내 확인)",
          "description": "한부모가족복지 시설 퇴소자에 대한 최소한의 자립지원금을 보조하여 자립에 도움을 주고자 함",
          "method": "신청방법: 방문. 담당: 경기도 여성가족국 가족다문화과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-11). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "가족·한부모"
            ],
            "need": [
              "소득·생계",
              "돌봄",
              "고용·자립",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003288&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003288) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006211",
          "name": "경기도이주여성상담센터",
          "category": "정신건강",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "도내 폭력피해 이주여성(난민) 및 그 가족구성원에 대한 상담 및 지원서비스 제공으로 여성인권 도모",
          "method": "신청방법: 전화,  방문,  팩스,  모바일앱,  E-mail,  우편,  인터넷. 담당: 경기도 이민사회국 이민사회지원과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-03-13). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "가족·한부모",
              "다문화"
            ],
            "need": [
              "정신건강",
              "안전·권리보호",
              "가족지원"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "직접 방문",
              "전화",
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006211&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00006211) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005030",
          "name": "경기북부청소년자립지원관",
          "category": "교육·청소년",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "일정기간 청소년복지시설의 지원을 받았음에도 가정 학교 사회로 복귀하여 생활 할 수 없는 청소년에게 자립하여 생활할 수 있도록 기반 마련",
          "method": "담당: 경기도 평생교육국 청소년과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-23). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "교육",
              "고용·자립"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005030&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00005030) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004076",
          "name": "경기여성 취업지원금 지원 사업",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "도내 경력보유여성에게 구직지원금을 지원하여 적극적 구직의사가 있는 미취업 여성의 노동시장 진입을 촉진 접수기간: 2026년 4월 16일 ~ 4월 20일 (접수마감) 선정인원: 300명 내외(접수인원 중 평가를 통해 최종 선정) 신청방법: 온라인 신청(https://apply.jobaba.net) 지원대상: 경기도에 1년 이상 거주하고 기준 중위소득 150% 이하 가구에 속한 적극적 구직의지가 있는내가이거 35세~59세 미취업 여성 지원내용: : 취업지원금, 취업지원프로그램 등",
          "method": "신청방법: 인터넷. 담당: 경기도 여성가족국 고용평등과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-11). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [],
            "need": [
              "소득·생계",
              "고용·자립",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004076&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00004076) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006099",
          "name": "경기임산부 친환경농산물 지원",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "ㅇ 친환경농산물의 중장기적인 고정 소비층 확보에 따른 안정적인 소비체계 확립 및 친환경 농업을 통한 환경 보전 등 사회적 가치 구현 ㅇ 임산부에게 친환경농산물 공급을 통한 건강한 임신ㆍ출산 환경 조성 및 건강한 먹거리 인식제고",
          "method": "신청방법: 인터넷,  방문. 담당: 경기도 농수산생명과학국 친환경농업과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-13). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "현물"
            ],
            "intake": [
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006099&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00006099) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005170",
          "name": "경기청년 갭이어 프로그램 운영",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "청년이 스스로 인생을 설계할 수 있도록 다양한 도전과 체험 기회 제공",
          "method": "신청방법: 모바일앱,  인터넷. 담당: 경기도 사회적경제국 청년기회과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-21). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청년"
            ],
            "need": [
              "소득·생계",
              "고용·자립",
              "법률·금융"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005170&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00005170) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006126",
          "name": "경기청년 매치업 플러스(북부특화형)",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "경기도 및 경기북부 중소기업 청년 인력난 개선과 일자리 미스매치 해소 우수기업 발굴과 지역 청년 일-체험을 통해 지속적인 일자리 창출 유도",
          "method": "신청방법: 인터넷. 담당: 경기도 경제실 경제기획관 일자리경제정책과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-23). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청년"
            ],
            "need": [
              "소득·생계",
              "고용·자립",
              "법률·금융"
            ],
            "form": [],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006126&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00006126) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005974",
          "name": "경기청년 역량강화 기회지원 사업",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "도내 미취업 청년의 구직활동에 필요한 어학 자격시험 응시료 지원을 통해 고른 취업기회 제공, 취업준비 비용 부담 완화",
          "method": "신청방법: 인터넷. 담당: 경기도 미래평생교육국 청년기회과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-23). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청년"
            ],
            "need": [
              "소득·생계",
              "고용·자립",
              "법률·금융"
            ],
            "form": [],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005974&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00005974) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003847",
          "name": "국가유공자 생활보조보훈수당 지원",
          "category": "경제·긴급",
          "target": "저소득,  보훈대상자 등(세부 자격은 공식 안내 확인)",
          "description": "차상위계층 이하인 국가유공자 생계 유지 지원",
          "method": "신청방법: 방문. 담당: 경기도 복지국 복지정책과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-06). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "법률·금융",
              "가족지원"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003847&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003847) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003678",
          "name": "기초생활수급 노인 월동난방비 지원",
          "category": "경제·긴급",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "기초생활보장 수급자 노인가구에 난방비를 지원하여 생활안정 및 건강관리 도모",
          "method": "담당: 경기도 복지국 노인복지과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-11). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "노인",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "의료·건강",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003678&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003678) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000690",
          "name": "노숙인 보호 및 지원",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "거리 노숙인 보호",
          "method": "담당: 경기도 복지국 복지사업과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-13). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000690&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00000690) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003696",
          "name": "노숙인 일시보호소 운영",
          "category": "주거",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "노숙인 등에 대한 복지서비스 제공 체계 구축하여 자립 및 사회복귀를 증진할 수 있도록 지원, 노숙인 등의 보호에 적정을 기하고 효율적인 시설운영 도모",
          "method": "담당: 경기도 복지국 복지사업과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-13). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "주거",
              "고용·자립"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003696&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003696) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000715",
          "name": "노숙인 임시주거 지원",
          "category": "주거",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "노숙인 임시주거 지원",
          "method": "신청방법: 방문. 담당: 경기도 복지국 복지사업과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-13). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "주거"
            ],
            "form": [],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000715&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00000715) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003697",
          "name": "노숙인 자활시설 운영",
          "category": "취업·자립",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "노숙인 등에 대한 복지서비스 제공 체계 구축하여 자립 및 사회복귀를 증진할 수 있도록 지원, 노숙인 등의 보호에 적정을 기하고 효율적인 시설운영 도모",
          "method": "신청방법: 방문. 담당: 경기도 복지국 복지사업과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-13). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "고용·자립"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003697&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003697) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003846",
          "name": "누리과정 차액보육료 지원",
          "category": "돌봄·생활",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "누리과정 운영의 내실을 기하고 어린이집 이용 부모의 보육비 부담 경감",
          "method": "신청방법: 방문,  인터넷. 담당: 경기도 여성가족국 보육정책과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-11). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "아동"
            ],
            "need": [
              "돌봄"
            ],
            "form": [],
            "intake": [
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003846&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003846) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003574",
          "name": "대학생 학자금 대출이자 지원(경기도)",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "도내 대학(원) 재학생, 미취업 졸업(수료)생의 경제적 부담을 경감",
          "method": "신청방법: 인터넷,  모바일. 담당: 경기도 미래평생교육국 청년기회과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-14). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "청년"
            ],
            "need": [
              "소득·생계",
              "교육",
              "고용·자립",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003574&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003574) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004070",
          "name": "도비 장애수당",
          "category": "경제·긴급",
          "target": "저소득,  장애인 등(세부 자격은 공식 안내 확인)",
          "description": "중증장애인 가구의 생활안정 기여",
          "method": "담당: 경기도 복지국 장애인복지과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2025-06-06). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구",
              "장애인"
            ],
            "need": [
              "소득·생계",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004070&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00004070) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003699",
          "name": "독립유공자 의료비 지원사업",
          "category": "경제·긴급",
          "target": "보훈대상자 등(세부 자격은 공식 안내 확인)",
          "description": "독립유공자와 그 유족 중 의료급여 혜택을 받지 못하고 있는 자에 대하여 의료비(본인부담금) 지원",
          "method": "담당: 경기도 복지국 복지정책과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-12). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "질환"
            ],
            "need": [
              "소득·생계",
              "의료·건강",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003699&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003699) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001235",
          "name": "미등록 대안교육기관 이용 청소년 급식비 지원",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "교육청 미등록 대안교육기관 이용 청소년에게 급식을 지원하여 무상급식 사각지대를 해소하고, 부모의 부담 경감 및 청소년의 건강한 성장 도모",
          "method": "신청방법: 우편,  방문. 담당: 경기도 평생교육국 청소년과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-06-30). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "소득·생계",
              "의료·건강",
              "교육",
              "법률·금융"
            ],
            "form": [
              "현물",
              "서비스 제공"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001235&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00001235) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006773",
          "name": "미등록 이주배경아동 보육지원금(어린이집 직접지원)",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "출생 이후 돌봄의 공백 속에 방치되는 미등록 이주배경 아동의 기본권 보장",
          "method": "담당: 경기도 이민사회국 이민사회지원과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-09-05). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "아동",
              "다문화"
            ],
            "need": [
              "소득·생계",
              "돌봄"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006773&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00006773) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003781",
          "name": "보훈대상자 위문금 지원",
          "category": "경제·긴급",
          "target": "보훈대상자 등(세부 자격은 공식 안내 확인)",
          "description": "국가보훈대상자 예우를 위하여 명절 및 국경일, 기념일 등에 위문금 지급",
          "method": "담당: 경기도 복지국 복지정책과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-06). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [],
            "need": [
              "소득·생계",
              "법률·금융"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003781&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003781) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005924",
          "name": "어르신 안전 하우징",
          "category": "주거",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "고령인구 증가로 인한 가정 내 안전사고(낙상 등) 급증 현실에 대응하여 안전한 주거공간 조성을 위한 고령자 맞춤형 주택개조 사업입니다.",
          "method": "신청방법: 방문. 담당: 경기도 도시주택실 주택정책과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-16). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "노인",
              "위기가구"
            ],
            "need": [
              "주거"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005924&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00005924) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000717",
          "name": "일본군'위안부' 피해자 생활안정지원",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "경기도 내 일본군'위안부' 피해자의 안정적인 생활 영위 지원",
          "method": "담당: 경기도 여성가족국 여성정책과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "법률·금융",
              "안전·권리보호"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000717&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00000717) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003392",
          "name": "장애인가구 냉난방비",
          "category": "경제·긴급",
          "target": "장애인,  저소득 등(세부 자격은 공식 안내 확인)",
          "description": "기초생활 수급 중증 장애인가구에 냉난방비 지원으로 생활안정 도모",
          "method": "담당: 경기도 복지국 장애인복지과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-29). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구",
              "장애인"
            ],
            "need": [
              "소득·생계",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003392&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003392) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004069",
          "name": "저소득 노인가구 건강보험료",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "저소득 노인 가구에 건강보험료 지원",
          "method": "담당: 경기도 복지국 노인복지과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-11). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "노인",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "의료·건강"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004069&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00004069) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004001",
          "name": "저소득 재가노인 식사배달",
          "category": "보건·의료",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "가정 형편이 어렵거나 기타 부득이한 사유로 점심을 거르시는 거동불편 어르신에게 식사 배달 사업을 통해 노인 급식 수준 향상",
          "method": "신청방법: 방문. 담당: 경기도 복지국 노인복지과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-11). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "노인",
              "위기가구"
            ],
            "need": [
              "의료·건강",
              "돌봄",
              "안전·권리보호"
            ],
            "form": [
              "현물"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004001&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00004001) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001237",
          "name": "저소득 주민을 위한 경기도 부동산 중개보수 지원사업",
          "category": "경제·긴급",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "2억원 이하의 주택 매매 및 전 월세를 계약한 국민기초생활수급자에게 부동산 중개보수를 지원하여 서민 주거 안정에 기여하고자 함",
          "method": "신청방법: 방문,  우편. 담당: 경기도 도시주택실 토지정보과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001237&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00001237) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006696",
          "name": "저소득장애인 의료비 지원",
          "category": "경제·긴급",
          "target": "장애인 등(세부 자격은 공식 안내 확인)",
          "description": "가구소득기준 중위소득 80% 이하 장애인의 입원비를 지원하여 저소득층의 건강관리 및 생활안정에 실질적인 도움 지원",
          "method": "신청방법: 방문. 담당: 경기도 복지국 장애인복지과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-29). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구",
              "장애인",
              "질환"
            ],
            "need": [
              "소득·생계",
              "의료·건강",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006696&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00006696) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000720",
          "name": "저소득층 청각장애인 재활지원",
          "category": "보건·의료",
          "target": "장애인 등(세부 자격은 공식 안내 확인)",
          "description": "저소득층 청각장애인 의료비 부담 경감 및 사회 경제활동 활성화 도모",
          "method": "신청방법: 방문. 담당: 경기도 복지국 장애인복지과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-29). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구",
              "장애인",
              "질환"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000720&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00000720) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004161",
          "name": "정신질환자 치료지원사업",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "발병 초기에 집중적인 치료를 유도하고 적절하고 꾸준한 치료를 받을 수 있도록 정신질환자에게 치료비를 지원하고 사례관리를 제공하는 사업입니다.",
          "method": "신청방법: 방문,  우편. 담당: 경기도 보건건강국 정신건강과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-14). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "질환"
            ],
            "need": [
              "소득·생계",
              "의료·건강",
              "정신건강",
              "법률·금융"
            ],
            "form": [],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004161&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00004161) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003470",
          "name": "조손가정 손자녀 대학신입생 입학금(등록금) 지원",
          "category": "경제·긴급",
          "target": "한부모·조손 등(세부 자격은 공식 안내 확인)",
          "description": "저소득 조손가족 자녀의 대학입학생활이 순조롭게 정착될 수 있도록 대학 입학(등록)금을 지원하여, 교육기회 제공 및 자립기반 조성",
          "method": "신청방법: 방문,  우편. 담당: 경기도 여성가족국 가족정책과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-11). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "청년",
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "교육",
              "고용·자립",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003470&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003470) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000835",
          "name": "중, 고등학교 신입생 교복구입비 지원",
          "category": "교육·청소년",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "교육의 공공성 및 보편적 교육복지 실현을 위하여 중, 고등학교 신입생 교복 지원",
          "method": "담당: 경기도 미래평생교육국 평생교육과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-14). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "교육"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000835&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00000835) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003472",
          "name": "청각장애인 인공달팽이관 수술지원",
          "category": "보건·의료",
          "target": "장애인 등(세부 자격은 공식 안내 확인)",
          "description": "청각장애인 의료비 부담 경감 및 사회경제 활동 활성화 도모",
          "method": "신청방법: 방문. 담당: 경기도 복지국 장애인복지과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-29). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "장애인",
              "질환"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003472&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003472) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003473",
          "name": "청년 노동자 지원사업(중소기업 청년 노동자 지원사업)",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "경기도 소재 중소기업에 재직중인 도 거주 청년 노동자에게 임금보전을 통해 청년 노동자 처우개선 및 복지증진",
          "method": "신청방법: 인터넷,  모바일. 담당: 경기도 사회적경제국 청년기회과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-22). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청년"
            ],
            "need": [
              "소득·생계",
              "고용·자립",
              "법률·금융"
            ],
            "form": [],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003473&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003473) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003927",
          "name": "청년 노동자 지원사업(청년 복지포인트)",
          "category": "취업·자립",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "청년 노동자에게 복리후생을 제공하여 청년노동자 처우개선 및 복지향상",
          "method": "신청방법: 인터넷,  모바일. 담당: 경기도 사회적경제국 청년기회과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-22). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청년"
            ],
            "need": [
              "고용·자립"
            ],
            "form": [],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003927&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003927) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005405",
          "name": "청소년 자립두배통장",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "가정 밖 청소년들이 안정적으로 미래를 준비하고 자립 정착할 수 있도록 최소한의 자산 형성에 기여",
          "method": "신청방법: 방문,  전화. 담당: 경기도 평생교육국 청소년과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-23). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "소득·생계",
              "주거",
              "돌봄",
              "고용·자립"
            ],
            "form": [
              "현금"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005405&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00005405) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005590",
          "name": "청소년 학습코칭 및 온라인서비스 제공",
          "category": "교육·청소년",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "도내 교육 사각지대에 있는 청소년에게 고른 교육기회 제공으로 지역․계층간 교육격차 해소 및 청소년의 자기주도적 학습 기반 마련",
          "method": "신청방법: 인터넷. 담당: 경기도 평생교육국 평생교육과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-17). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "교육"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005590&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00005590) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003474",
          "name": "카네이션 하우스 운영지원 사업",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "노인 1인가구의 공동체 형성을 통한 사회참여기회 확대",
          "method": "담당: 경기도 복지국 노인복지과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-08-14). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "노인"
            ],
            "need": [],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003474&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003474) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003476",
          "name": "한방난임 지원 사업",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "난임부부의 다양한 요구를 수용한 지원정책으로 경제적 부담을 완화하고 임신 출산의 사회의료적 장애를 제거하여 저출산 극복에 기여",
          "method": "신청방법: 인터넷. 담당: 경기도 보건건강국 의료자원과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-23). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "장애인"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003476&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00003476) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005926",
          "name": "햇살하우징 사업",
          "category": "경제·긴급",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "에너지효율화 주택개조를 통한 저소득층의 난방비 및 전기료 등 주거비 절감 및 주거환경 개선",
          "method": "신청방법: 방문. 담당: 경기도 도시주택실 주택정책과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-16). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005926&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00005926) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005016",
          "name": "다문화가족 도비지원사업",
          "category": "경제·긴급",
          "target": "다문화·탈북민 등(세부 자격은 공식 안내 확인)",
          "description": "ㅇ 다문화가족 서포터즈 운영 : 다문화가족의 지역사회 적응과 생활 편익 향상 도모 ㅇ 결혼이민자 취업교육 지원 : 결혼이민자들의 경제적 자립을 위한 지원 및 생활안정 도모 ㅇ 다문화아동 이중언어 교육 지원 : 다문화가족 초등학생 대상으로 한 이중언어 수업을 통해 다문화 감수성을 지닌 글로벌 인재로의 성장 지원 ㅇ 결혼이민자 한국어 교육 : 결혼이민자 한국어교육을 시군별 책임 하에 운영하여 결혼이민자의 한국어 실력 향상 및 국내 정착에 기여 ㅇ 중도입국자녀 한국사회 적응지원 : 중도입국자녀의 상황에 맞는 맞춤형 프로그램 운영, 중도입",
          "method": "신청방법: 방문. 담당: 경기도 여성가족국 가족다문화과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2023-02-08). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "가족·한부모",
              "다문화"
            ],
            "need": [
              "소득·생계",
              "교육",
              "고용·자립",
              "법률·금융"
            ],
            "form": [],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005016&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00005016) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000718",
          "name": "장애인활동지원",
          "category": "취업·자립",
          "target": "장애인 등(세부 자격은 공식 안내 확인)",
          "description": "일상생활 및 사회활동이 어려운 장애인에게 활동보조서비스를 제공하여 장애인의 자립생활과 사회참여 증진",
          "method": "신청방법: 방문,  인터넷. 담당: 경기도 복지국 장애인복지과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-29). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "장애인"
            ],
            "need": [
              "고용·자립"
            ],
            "form": [],
            "intake": [
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000718&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00000718) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005606",
          "name": "한부모가족 아동양육비 지원",
          "category": "경제·긴급",
          "target": "한부모·조손 등(세부 자격은 공식 안내 확인)",
          "description": "아동양육비를 지원받지 못하는 한부모가족에 양육비를 지원함으로써 한부모가족의 경제적 부담을 경감하고자 한 사업입니다. 소득인정액이 정부지원 기준(65%)초과 100% 이하이면서 18세 미만 자녀를 양육하는 한부모가족에 자녀 1명당 아동양육비 월 10만원 지원합니다.",
          "method": "신청방법: 인터넷,  방문. 담당: 경기도 여성가족국 가족정책과. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 지자체복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-07-11). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "가족·한부모"
            ],
            "need": [
              "소득·생계",
              "돌봄",
              "법률·금융",
              "가족지원"
            ],
            "form": [],
            "intake": [
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005606&wlfareInfoReldBztpCd=02",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 지자체복지서비스 API 등록정보(WLF00005606) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-4f434688e9",
        "owner_type": "organization",
        "owner_id": "4f434688e9",
        "dept": "경기도 콜센터",
        "phone": "031-120",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gg.go.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 수원시 영통구 도청로 30",
      "addressSource": "https://ggwf.gg.go.kr/gfinfo/gflocation",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "경기도청 광교청사"
    },
    {
      "id": "0ef71da5fe",
      "name": "경기도서민금융복지지원센터",
      "level": "경기도",
      "kind": "금융복지",
      "summary": "과중채무·금융위기를 겪는 도민을 위한 금융복지 상담.",
      "site": "https://gcfwc.ggwf.or.kr/",
      "phone": "1899-6014",
      "source": "https://gcfwc.ggwf.or.kr/",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-11-02",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00053",
          "name": "채무조정·개인회생·파산 상담",
          "category": "법률·금융",
          "target": "금융상담이 필요한 경기도민",
          "description": "신용회복·개인회생·파산 절차를 상담하고 필요한 채무조정 지원을 연계. 구체적인 지원요건은 상담에서 확인.",
          "method": "1899-6014 또는 센터 홈페이지에서 상담 사전예약",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "법률·금융"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.gg.go.kr/bbs/boardView.do?bIdx=45504717&bsIdx=711&menuId=2867",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00054",
          "name": "금융복지·복지자원 연계",
          "category": "법률·금융",
          "target": "금융취약계층",
          "description": "가계 재무상담과 이용할 수 있는 복지정책 정보를 안내하고 관련 자원을 연계.",
          "method": "1899-6014 상담 예약 후 상황별 연계 문의",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "법률·금융",
              "교육"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.gg.go.kr/bbs/boardView.do?bIdx=45504717&bsIdx=711&menuId=2867",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SCR-20261102-001",
          "name": "불법추심 대응·채무자대리인 연계",
          "category": "법률·금융",
          "target": "불법추심 등 금융피해 상담이 필요한 경기도민",
          "description": "대부업체의 불법추심에 관한 상담과 채무자대리인 지원 연계를 안내. 대리인 선임과 소송지원 요건은 별도 확인.",
          "method": "1899-6014로 피해상담 및 법률지원 연계 문의",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-11-02",
          "tags": {
            "target": [],
            "need": [
              "법률·금융"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.gg.go.kr/bbs/boardView.do?bIdx=45504717&bsIdx=711&menuId=2867",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-0ef71da5fe",
        "owner_type": "organization",
        "owner_id": "0ef71da5fe",
        "dept": "상담 대표번호",
        "phone": "1899-6014",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://gcfwc.ggwf.or.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 수원시 영통구 도청로 50",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EA%B2%BD%EA%B8%B0%EB%8F%84%EC%84%9C%EB%AF%BC%EA%B8%88%EC%9C%B5%EB%B3%B5%EC%A7%80%EC%A7%80%EC%9B%90%EC%84%BC%ED%84%B0%20%EA%B2%BD%EA%B8%B0%EB%8F%84%20%EC%88%98%EC%9B%90%EC%8B%9C%20%EC%98%81%ED%86%B5%EA%B5%AC%20%EB%8F%84%EC%B2%AD%EB%A1%9C%2050",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "본부 주소로 입력; 오산 지역 상담창구의 장소·일정은 별도 확인"
    },
    {
      "id": "ee3da28d10",
      "name": "경기주거복지센터",
      "level": "경기도",
      "kind": "주거지원",
      "summary": "경기도 공공임대·주거지원 정보 제공 및 상담.",
      "site": "https://housing.gg.go.kr/",
      "phone": "031-548-4046",
      "source": "https://housing.gg.go.kr/html/27100.do",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00055",
          "name": "공공임대주택 정보",
          "category": "주거",
          "target": "주거취약·무주택 도민",
          "description": "임대주택 및 주거복지제도 안내",
          "method": "경기주거복지포털 검색",
          "operation": "공고별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "주거"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://housing.gg.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00056",
          "name": "주거복지 상담",
          "category": "주거",
          "target": "주거안정이 필요한 도민",
          "description": "주거지원사업·입주자 모집·지역센터 정보 연계",
          "method": "주거복지센터 상담",
          "operation": "기관 문의",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [],
            "need": [
              "주거"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://housing.gg.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-ee3da28d10",
        "owner_type": "organization",
        "owner_id": "ee3da28d10",
        "dept": "주거복지 상담·포털 운영",
        "phone": "031-548-4046",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://housing.gg.go.kr/html/27100.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 수원시 영통구 도청로 50, 복합시설관 1층",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EA%B2%BD%EA%B8%B0%EC%A3%BC%EA%B1%B0%EB%B3%B5%EC%A7%80%EC%84%BC%ED%84%B0%20%EA%B2%BD%EA%B8%B0%EB%8F%84%20%EC%88%98%EC%9B%90%EC%8B%9C%20%EC%98%81%ED%86%B5%EA%B5%AC%20%EB%8F%84%EC%B2%AD%EB%A1%9C%2050%2C%20%EB%B3%B5%ED%95%A9%EC%8B%9C%EC%84%A4%EA%B4%80%201%EC%B8%B5",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "주거복지센터 상담창구와 본부 위치 확인 필요"
    },
    {
      "id": "f9a63d4c92",
      "name": "경기도의료원",
      "level": "경기도",
      "kind": "공공의료",
      "summary": "경기도 공공의료원·의료사회사업을 통한 취약계층 의료지원.",
      "site": "https://www.medical.or.kr/center/index.do",
      "phone": "031-250-8800",
      "source": "https://www.medical.or.kr/center/index.do",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00057",
          "name": "취약계층 의료비 지원사업",
          "category": "보건·의료",
          "target": "의료비 부담이 큰 취약계층",
          "description": "의료비 지원사업 여부와 기준 상담",
          "method": "경기도의료원 의료사회사업실",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.medical.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00058",
          "name": "공공의료·의료사회사업 연계",
          "category": "보건·의료",
          "target": "저소득·의료취약 환자",
          "description": "의료적 지원 및 사회복지서비스 상담",
          "method": "경기도의료원 지점별 문의",
          "operation": "기관별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.medical.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-f9a63d4c92",
        "owner_type": "organization",
        "owner_id": "f9a63d4c92",
        "dept": "본부 대표번호",
        "phone": "031-250-8800",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.medical.or.kr/center/index.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 수원시 장안구 경수대로 1150",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EA%B2%BD%EA%B8%B0%EB%8F%84%EC%9D%98%EB%A3%8C%EC%9B%90%20%EA%B2%BD%EA%B8%B0%EB%8F%84%20%EC%88%98%EC%9B%90%EC%8B%9C%20%EC%9E%A5%EC%95%88%EA%B5%AC%20%EA%B2%BD%EC%88%98%EB%8C%80%EB%A1%9C%201150",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "경기도의료원 본부 주소; 개별 산하병원 방문주소와 구분"
    },
    {
      "id": "4e9030120d",
      "name": "경기도장애인복지종합지원센터(누림센터)",
      "level": "경기도",
      "kind": "장애인복지",
      "summary": "경기도 장애인 복지정보·자립·지원사업 통합 지원.",
      "site": "https://www.ggnurim.or.kr/",
      "phone": "031-299-5000",
      "source": "https://www.ggnurim.or.kr/",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00059",
          "name": "장애인복지 정보·상담",
          "category": "장애인",
          "target": "장애인·보호자·기관",
          "description": "복지제도·지역서비스 정보와 자원 연계",
          "method": "누림센터 상담",
          "operation": "기관 문의",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "장애인",
              "기관·실무자"
            ],
            "need": [],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.ggnurim.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00060",
          "name": "누림통장·장애인 지원사업 정보",
          "category": "경제·긴급",
          "target": "사업별 연령·자격 해당 장애인",
          "description": "장애인 자산형성 등 사업공고·대상자 안내",
          "method": "공고 확인·사업별 접수",
          "operation": "모집시기 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "장애인"
            ],
            "need": [
              "소득·생계"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.ggnurim.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00061",
          "name": "자립·사회참여 지원",
          "category": "장애인",
          "target": "장애인",
          "description": "자립지원·사회참여 관련 사업 연결",
          "method": "누림센터 담당부서",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "장애인"
            ],
            "need": [],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.ggnurim.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-4e9030120d",
        "owner_type": "organization",
        "owner_id": "4e9030120d",
        "dept": "",
        "phone": "031-299-5000",
        "fax": "031-296-8748",
        "email": "nurim@ggwf.or.kr",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.ggnurim.or.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 수원시 권선구 서수원로 130, 누림센터",
      "addressSource": "https://www.ggnurim.or.kr/PageContent.do?menuNo=040000&subMenuNo=040400",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "경기도 장애인복지종합지원센터 본원"
    },
    {
      "id": "073a6c4498",
      "name": "경기도발달장애인지원센터",
      "level": "경기도",
      "kind": "발달장애지원",
      "summary": "발달장애인 개인별지원계획 및 권리보호 관련 광역 전문기관.",
      "site": "https://www.broso.or.kr/gyeonggi/mainPage.do",
      "phone": "031-548-1393",
      "source": "https://www.broso.or.kr/gyeonggi/mainPage.do",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00062",
          "name": "개인별지원계획",
          "category": "장애인",
          "target": "발달장애인·가족",
          "description": "개인별 욕구에 따라 복지서비스 이용계획 수립 연계",
          "method": "센터 상담",
          "operation": "기관 문의",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "가족·한부모",
              "장애인"
            ],
            "need": [],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.broso.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00063",
          "name": "권리구제 및 돌봄 연계",
          "category": "장애인",
          "target": "발달장애인·가족",
          "description": "권리보호 및 발달장애인 활동·돌봄 지원정보",
          "method": "센터 상담",
          "operation": "대상·사업 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "가족·한부모",
              "장애인"
            ],
            "need": [
              "돌봄",
              "안전·권리보호"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.broso.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-073a6c4498",
        "owner_type": "organization",
        "owner_id": "073a6c4498",
        "dept": "",
        "phone": "031-548-1393",
        "fax": "031-548-1398",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.broso.or.kr/gyeonggi/mainPage.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 수원시 권선구 서수원로 130, 누림센터 304호",
      "addressSource": "https://www.broso.or.kr/gyeonggi/contents.do?menuId=0404000000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "경기지역 발달장애인지원센터"
    },
    {
      "id": "c6dfc2d125",
      "name": "경기도청소년상담복지센터",
      "level": "경기도",
      "kind": "청소년상담",
      "summary": "경기도 청소년안전망·고위기청소년 지원 광역 거점.",
      "site": "https://www.hi1318.or.kr/",
      "phone": "031-248-1318",
      "source": "https://www.hi1318.or.kr/",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "운영중",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00064",
          "name": "청소년안전망 광역연계",
          "category": "교육·청소년",
          "target": "위기 청소년·유관기관",
          "description": "e-청소년안전망 「채움」(cheum.hi1318.or.kr)에서 지역·유형별 청소년 지원 서비스 검색, 상담·심리검사 신청. 개별 서비스 이용조건은 해당 기관 확인.",
          "method": "지역 청소년상담복지센터·1388",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "위기가구",
              "기관·실무자"
            ],
            "need": [
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.hi1318.or.kr/base/contents/view?contentsNo=12&menuLevel=3&menuNo=32",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공식 사업안내 원문 재열람(채움 기능·연락처); 실제 접수·지원 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00065",
          "name": "청소년 상담기관 실무연계",
          "category": "정신건강",
          "target": "상담기관·청소년",
          "description": "전문상담·심리정서 지원 네트워크",
          "method": "센터 담당부서",
          "operation": "기관 문의",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "청소년",
              "기관·실무자"
            ],
            "need": [
              "정신건강"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.gysc.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SCR-20261102-004",
          "name": "청소년동반자 찾아가는 상담",
          "category": "정신건강",
          "target": "경기도에 거주하는 9~24세 위기청소년",
          "description": "상담전문가가 청소년을 찾아가 정서적 지지와 심리상담을 제공하며 지역자원 및 기관 연계와 주변 환경 개입을 지원.",
          "method": "센터 031-248-1318에 담당창구와 오산 지역 연계 절차 문의",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-11-02",
          "tags": {
            "target": [
              "청소년",
              "청년"
            ],
            "need": [
              "정신건강",
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.hi1318.or.kr/base/contents/view?contentsNo=15&menuLevel=3&menuNo=22",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SCR-20261102-005",
          "name": "디지털미디어 피해 청소년 회복지원",
          "category": "정신건강",
          "target": "디지털·미디어 이용습관으로 어려움을 겪는 만 9~18세 청소년",
          "description": "상담·심리검사와 치료기관 연계, 보호자교육을 지원. 치료지원 금액·대상 및 예산은 담당기관 확인. 종료된 2026년 여름 치유캠프를 현재 모집으로 표시하지 않음.",
          "method": "센터 031-248-1318에 상담·치료지원과 지역 연계 절차 문의",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-11-02",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "정신건강"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.hi1318.or.kr/base/contents/view?contentsNo=17&menuLevel=3&menuNo=27",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-c6dfc2d125",
        "owner_type": "organization",
        "owner_id": "c6dfc2d125",
        "dept": "",
        "phone": "031-248-1318",
        "fax": "031-245-2309 / 031-247-2319",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hi1318.or.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 수원시 장안구 송원로 55, 행정동우회관 1층",
      "addressSource": "https://www.hi1318.or.kr/base/contents/view?contentsNo=6&menuLevel=2&menuNo=31",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "광역청소년상담복지센터"
    },
    {
      "id": "dc62532c91",
      "name": "경기도사회서비스원",
      "level": "경기도",
      "kind": "돌봄지원",
      "summary": "경기도 사회서비스 공공성·품질·돌봄 협력 지원기관.",
      "site": "https://gg.pass.or.kr/",
      "phone": "031-882-8579",
      "source": "https://gg.pass.or.kr/",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00066",
          "name": "지역 돌봄·사회서비스 연계",
          "category": "돌봄·생활",
          "target": "돌봄 이용자·제공기관",
          "description": "통합돌봄 서부지원센터의 긴급·방문돌봄 및 일상생활 지원 연계 역할 확인. 근거는 부천 지역 협력사업으로 오산 직접 제공 범위는 확인되지 않음.",
          "method": "서부지원센터 032-351-8579에 제공 권역 문의. 오산은 관할 행정복지센터에서 지역 돌봄창구 확인",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "기관·실무자"
            ],
            "need": [
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://gnews.gg.go.kr/briefing/brief_gongbo_view.do?BS_CODE=s026&number=5251",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00067",
          "name": "사회서비스 기관·종사자 지원",
          "category": "지역협력",
          "target": "사회서비스 제공기관·종사자",
          "description": "통합돌봄 제공기관 종사자 역량강화 교육과 기관 간 보건·의료·복지·주거 협력체계 운영 사례 확인. 현재 교육 접수와 오산 기관 참여는 별도 문의.",
          "method": "기관 사업 공고",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "기관·실무자"
            ],
            "need": [
              "지역참여·자원봉사",
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://gnews.gg.go.kr/briefing/brief_gongbo_view.do?BS_CODE=s026&number=5251",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-dc62532c91",
        "owner_type": "organization",
        "owner_id": "dc62532c91",
        "dept": "",
        "phone": "031-882-8579",
        "fax": "070-8280-0090",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://gg.pass.or.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 여주시 청심로 197-8",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EA%B2%BD%EA%B8%B0%EB%8F%84%EC%82%AC%ED%9A%8C%EC%84%9C%EB%B9%84%EC%8A%A4%EC%9B%90%20%EA%B2%BD%EA%B8%B0%EB%8F%84%20%EC%97%AC%EC%A3%BC%EC%8B%9C%20%EC%B2%AD%EC%8B%AC%EB%A1%9C%20197-8",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "본원 주소; 별도 수원 사업장(효원로219번길 46-5)은 방문 업무 확인 필요"
    },
    {
      "id": "df2f6968e5",
      "name": "경기복지재단",
      "level": "경기도",
      "kind": "복지정책",
      "summary": "지역 복지정책 연구·기관 역량 강화·교육 거점.",
      "site": "https://ggwf.gg.go.kr/",
      "phone": "1577-4312",
      "source": "https://ggwf.gg.go.kr/",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00068",
          "name": "복지기관 전문교육",
          "category": "지역협력",
          "target": "사회복지기관·종사자",
          "description": "사회복지 종사자를 위한 집합·온라인 교육, 월별 일정 및 연간 교육 편성표를 학습포털에서 제공. 과정별 대상·비용·접수기간 확인.",
          "method": "경기복지재단 사회복지 학습포털의 과정별 안내 확인",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "기관·실무자"
            ],
            "need": [
              "지역참여·자원봉사",
              "교육"
            ],
            "form": [],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://edu.ggwf.or.kr/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00069",
          "name": "복지정책·연구정보",
          "category": "지역협력",
          "target": "복지실무자·지역기관",
          "description": "경기도 복지정책 및 연구자료 제공",
          "method": "공식 홈페이지",
          "operation": "상시 열람",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "기관·실무자"
            ],
            "need": [
              "지역참여·자원봉사"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://ggwf.gg.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SCR-20261102-011",
          "name": "경기 극저신용대출 2.0 불법사금융 피해자 대출(2026년 11월)",
          "category": "법률·금융",
          "target": "신청일 기준 경기도 1년 이상 계속 거주한 19세 이상 저신용 도민 중 불법사금융 피해 확인 요건 충족자",
          "description": "심사를 거쳐 최대 200만원, 연 1%, 최장 10년 상환. 신용 하위 10%(KCB 675 또는 NICE 724 이하), 수급·차상위·한부모는 하위 20%(KCB 700 또는 NICE 749 이하). 피해지원 상담확인서 또는 피해사실 확인서 필요. 재외국민·외국인·해외체류자, 2020~2022년 대출 미완제자 등 제외요건은 원문 확인. 접수 11.2.~11.30., 자금 소진 시 조기마감.",
          "method": "사회연대은행 1800-6751 사전상담 후 온라인 또는 방문 신청. 방문 접수 평일 09:00~17:00. 단순 피해신고만으로 신청 불가.",
          "operation": "공식 공고상 2026.11.02.~11.30. 접수. 자금 소진 조기마감 및 심사 여부는 1800-6751 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [],
            "need": [
              "법률·금융",
              "소득·생계"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "온라인",
              "직접 방문"
            ]
          },
          "operationType": "공모형",
          "localAvailable": "가능",
          "source": "https://gnews.gg.go.kr/briefing/brief_gongbo_view.do?BS_CODE=s017&number=71799",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "경기도 2026-10-26 공식 보도자료 원문에서 자격·금리·기간·접수경로 확인; 잔여자금·실제 접수 미확인",
            "by": "자료 관리자",
            "next": "2026-12-01"
          },
          "contacts": [
            {
              "contact_id": "CON-SCR-20261102-011",
              "owner_type": "service",
              "owner_id": "SVC-SCR-20261102-011",
              "dept": "사회연대은행 전용 콜센터",
              "phone": "1800-6751",
              "fax": "",
              "email": "",
              "hours": "방문 접수 평일 09:00~17:00; 전화 운영시간 별도 확인",
              "note": "사전상담 및 신청 안내",
              "source_url": "https://gnews.gg.go.kr/briefing/brief_gongbo_view.do?BS_CODE=s017&number=71799",
              "verified_on": "2026-11-02"
            }
          ],
          "rounds": [
            {
              "round_id": "ROUND-SCR-20261102-001",
              "service_id": "SVC-SCR-20261102-011",
              "name": "2026년 11월 불법사금융 피해자 대출 접수(자금 소진 시 조기마감)",
              "opens_on": "2026-11-02",
              "closes_on": "2026-11-30",
              "local_available": "가능",
              "source_url": "https://gnews.gg.go.kr/briefing/brief_gongbo_view.do?BS_CODE=s017&number=71799",
              "verified_on": "2026-11-02"
            }
          ]
        }
      ],
      "contact": {
        "contact_id": "CON-df2f6968e5",
        "owner_type": "organization",
        "owner_id": "df2f6968e5",
        "dept": "",
        "phone": "1577-4312",
        "fax": "031-898-5937",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://ggwf.gg.go.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 수원시 장안구 경수대로 1150, 신관 3층",
      "addressSource": "https://ggwf.gg.go.kr/gfinfo/gflocation",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "재단의 오시는 길; 이전 공고와 대조 필요"
    },
    {
      "id": "554a2d99a2",
      "name": "경기도일자리재단",
      "level": "경기도",
      "kind": "고용지원",
      "summary": "여성·청년·중장년 등 도민의 직업역량과 일자리 지원.",
      "site": "https://www.gjf.or.kr/main/main.do",
      "phone": "031-270-9600",
      "source": "https://www.gjf.or.kr/main/main.do",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-11-02",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00070",
          "name": "직업교육·취업지원",
          "category": "취업·자립",
          "target": "취업희망 도민",
          "description": "경기도기술학교·경기북부 직업교육과 여성새일센터 등 직업훈련·취업지원 사업정보 제공. 과정별 대상과 모집공고를 확인.",
          "method": "재단 주요사업 안내에서 해당 과정의 잡아바·접수창구 확인",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [],
            "need": [
              "고용·자립",
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.gjf.or.kr/main/intro.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00071",
          "name": "취업취약계층 일자리 정보",
          "category": "취업·자립",
          "target": "취업취약계층",
          "description": "채용·훈련·일자리사업 정보 제공",
          "method": "재단 공고 확인",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "고용·자립"
            ],
            "form": [
              "정보 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.gjf.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SCR-20261102-006",
          "name": "여성 창업지원센터 운영(남부)",
          "category": "취업·자립",
          "target": "경기도 내 예비창업자 또는 도내 주사무소를 둔 창업 3년 미만 여성기업",
          "description": "창업공간·특화교육·상담·사업화 및 판로 지원. 입주·지원 선정 및 잔여공간은 개별 공고 확인.",
          "method": "경기여성 창업플랫폼 꿈마루 안내 확인; 031-270-9773 문의",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-11-02",
          "tags": {
            "target": [],
            "need": [
              "고용·자립"
            ],
            "form": [
              "상담",
              "시설 이용"
            ],
            "intake": [
              "온라인",
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.gjf.or.kr/main/main_biz/search/view.do?main_biz_sn=24",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-554a2d99a2",
        "owner_type": "organization",
        "owner_id": "554a2d99a2",
        "dept": "",
        "phone": "031-270-9600",
        "fax": "031-270-9732",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gjf.or.kr/main/main.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 부천시 부천로 143",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EA%B2%BD%EA%B8%B0%EB%8F%84%EC%9D%BC%EC%9E%90%EB%A6%AC%EC%9E%AC%EB%8B%A8%20%EA%B2%BD%EA%B8%B0%EB%8F%84%20%EB%B6%80%EC%B2%9C%EC%8B%9C%20%EB%B6%80%EC%B2%9C%EB%A1%9C%20143",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "본사 주소; 남부사업본부(수원시 권선구 권중로 46)는 별도"
    },
    {
      "id": "bd69f8d5ea",
      "name": "경기도교육청 Wee 프로젝트",
      "level": "경기도",
      "kind": "학생상담",
      "summary": "학교 내외 심리·정서 위기학생 지원 상담체계.",
      "site": "https://www.goehs.kr/goehs/cm/cntnts/cntntsView.do?cntntsId=2147&mi=18023",
      "phone": "031-371-0606",
      "source": "https://www.goehs.kr/goehs/cm/cntnts/cntntsView.do?cntntsId=2147&mi=18023",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00072",
          "name": "Wee클래스·Wee센터 상담",
          "category": "정신건강",
          "target": "학교생활·심리정서 어려움 학생",
          "description": "학교 전문상담과 교육지원청 Wee센터 연계",
          "method": "학교 상담교사·Wee센터",
          "operation": "학교별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "정신건강",
              "교육"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.goe.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00073",
          "name": "위기학생 지역전문기관 연계",
          "category": "교육·청소년",
          "target": "복합 위기학생",
          "description": "학교·의료·복지기관 협력 지원",
          "method": "학교·교육지원청 담당부서",
          "operation": "사례별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "청소년",
              "위기가구"
            ],
            "need": [
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.goe.go.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-Y22-009",
          "name": "학교폭력 피해학생 전문상담·기관 연계",
          "category": "안전·권리보호",
          "target": "학교폭력 피해학생 및 보호자",
          "description": "교육지원청 Wee센터의 학교폭력 피해학생 상담·전담기관 연계 관련 업무. 선정된 2026 기관은 별도 확인.",
          "method": "학교·Wee센터에 실제 지정기관·연계 가능 여부 확인",
          "operation": "2026-11-24 재점검: 등록된 원문이 2025.11. 전담지원기관 지정 공고(접수 종료). 연계 전 담당기관에 직접 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "아동"
            ],
            "need": [
              "안전·권리보호",
              "정신건강"
            ],
            "form": [
              "상담",
              "정보 제공"
            ],
            "intake": [
              "협력기관 추천",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.goehs.kr/goehs/na/ntt/selectNttInfo.do?bbsId=9826&mi=17846&nttSn=1212366",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-24",
            "method": "정부·교육청 공식 안내 검토(실제 접수 별도)",
            "by": "자료 관리자",
            "next": "2026-12-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-Y22-010",
          "name": "학생마음바우처·정서행동 심층평가 안내",
          "category": "정신건강",
          "target": "정서행동 지원이 필요한 경기도 학생",
          "description": "화성오산 Wee센터 학생마음바우처 및 중등 정서행동특성검사 심층평가 업무 안내.",
          "method": "학교·Wee센터에 의료·심리치료비 지원기준과 심사 확인",
          "operation": "2026-11-24 재점검: 공식 페이지가 업무분장표뿐이라 학생마음바우처·심층평가 안내 근거로 부족. 연계 전 담당기관에 직접 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "정신건강",
              "의료·건강",
              "교육"
            ],
            "form": [
              "상담",
              "정보 제공"
            ],
            "intake": [
              "협력기관 추천",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://munsi-m.goehs.kr/goehs/jo/jobshare/selectJobShareView.do?mi=18196",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-24",
            "method": "정부·교육청 공식 안내 검토(실제 접수 별도)",
            "by": "자료 관리자",
            "next": "2026-12-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-bd69f8d5ea",
        "owner_type": "organization",
        "owner_id": "bd69f8d5ea",
        "dept": "화성오산 Wee센터 상담신청",
        "phone": "031-371-0606",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.goehs.kr/goehs/cm/cntnts/cntntsView.do?cntntsId=2147&mi=18023",
        "verified_on": "2026-10-22"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "Wee 프로젝트는 학교·교육지원청·Wee센터별 지원체계이며 교육청 본관 주소를 단일 방문지로 쓰지 않음 · 첨부된 주소 표기는 단일 기관의 지도 위치로 사용하지 않음."
    },
    {
      "id": "2c45d092e2",
      "name": "초록우산",
      "level": "민간",
      "kind": "아동복지 NGO",
      "summary": "취약 아동의 성장과 권리를 위한 교육·돌봄·자립·위기가정 지원.",
      "site": "https://www.chorogusan.or.kr/",
      "phone": "1588-1940",
      "source": "https://www.chorogusan.or.kr/main.do",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-11-02",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00074",
          "name": "아이리더 인재양성",
          "category": "교육·청소년",
          "target": "학업·예체능 등 재능을 가진 아동·청소년",
          "description": "재능계발 교육비·멘토링·교육활동 지원",
          "method": "재단 지역본부·공모 접수",
          "operation": "공모별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "교육"
            ],
            "form": [],
            "intake": [
              "공모"
            ]
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.chorogusan.or.kr/domesticBiz/childSupport/Education.do",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00075",
          "name": "학습·교육지원",
          "category": "교육·청소년",
          "target": "교육기회 부족 아동·청소년",
          "description": "학습비·멘토링·진로탐색 관련 사업",
          "method": "재단 지역본부 문의",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.chorogusan.or.kr/domesticBiz/childSupport/Education.do",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00076",
          "name": "아동 주거·돌봄 지원",
          "category": "주거",
          "target": "주거·돌봄 위기 아동가구",
          "description": "아동가정의 전·월세 보증금과 주거환경 개선을 지원. 기존 포괄 서비스 중 주거 하위사업만 대조했으며 돌봄 전체를 검증한 것은 아님.",
          "method": "지역 사업기관에 주거지원 의뢰·심사 절차 확인",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "위기가구"
            ],
            "need": [
              "주거",
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.chorogusan.or.kr/domesticBiz/childSupport/Living.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00077",
          "name": "아동 자립·생활지원",
          "category": "취업·자립",
          "target": "자립준비청년",
          "description": "자립준비청년 대상 긴급생계비·대학등록금·자립교육 프로그램을 지원. 개별 모집과 지원조건은 사업기관 확인.",
          "method": "초록우산 지역 사업기관에 자립준비청년 지원사업 의뢰 절차 문의",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "청년"
            ],
            "need": [
              "고용·자립"
            ],
            "form": [],
            "intake": [
              "공모"
            ]
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.chorogusan.or.kr/domesticBiz/childSupport/Self-reliance.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SCR-20261102-007",
          "name": "아동 의료비·심리치료 지원",
          "category": "보건·의료",
          "target": "건강·심리 지원이 필요한 아동",
          "description": "의료비와 심리검사·심리치료 지원사업 운영. 지원 한도·소득·질환·추천 요건은 개별 사업 확인.",
          "method": "초록우산 지역 사업기관에 의료지원 담당창구와 추천 절차 문의",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-11-02",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "의료·건강",
              "정신건강"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.chorogusan.or.kr/domesticBiz/childSupport/Health&Safety.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-2c45d092e2",
        "owner_type": "organization",
        "owner_id": "2c45d092e2",
        "dept": "",
        "phone": "1588-1940",
        "fax": "02-756-4256",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.chorogusan.or.kr/main.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 수원시 팔달구 권광로 199, 세영빌딩 10층",
      "addressSource": "https://www.chorogusan.or.kr/camp/cpView20000706_main.do",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "초록우산 경기지역본부 연락용; 전국 본부 주소와 구별"
    },
    {
      "id": "2060149408",
      "name": "굿네이버스",
      "level": "민간",
      "kind": "아동복지 NGO",
      "summary": "국내아동지원과 위기가구 통합지원·교육 프로그램.",
      "site": "https://www.goodneighbors.kr/",
      "phone": "02-6717-4000",
      "source": "https://www.goodneighbors.kr/",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00078",
          "name": "국내 위기가정 지원",
          "category": "경제·긴급",
          "target": "경제적 위기 아동가구",
          "description": "위기가정 아동의 생계·의료·주거 등 맞춤 지원과 긴급사례지원 사업 운영. 대상자별 지원과 추천 절차는 지역 사업기관 확인.",
          "method": "굿네이버스 지역 사업기관에 위기가정사례 지원 의뢰·심사 절차 문의",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.goodneighbors.kr/business/korea_welfare/crisis.gn",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00079",
          "name": "아동 심리정서·가족지원",
          "category": "정신건강",
          "target": "취약 아동·가족",
          "description": "아주좋은이웃심리치유센터의 아동·가족 심리상담·치료와 마음건강증진교육 등 운영. 오산 이용권역·비용·대기는 별도 확인.",
          "method": "지역 사업기관에서 담당 심리치유센터와 이용조건 확인",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "정신건강"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.goodneighbors.kr/business/korea_welfare/psychoemotional.gn",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00080",
          "name": "기업협력 위기가정 지원사업",
          "category": "경제·긴급",
          "target": "공모기준에 해당하는 위기가구",
          "description": "기업사회공헌 연계 지원사업(회차·기준 변동)",
          "method": "사업 공고·복지기관 접수",
          "operation": "공모별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.goodneighbors.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-2060149408",
        "owner_type": "organization",
        "owner_id": "2060149408",
        "dept": "",
        "phone": "02-6717-4000",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.goodneighbors.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "서울특별시 영등포구 버드나루로 13",
      "addressSource": "https://www.goodneighbors.kr/goodneighbors/organization/corporation.gn",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "굿네이버스 본부"
    },
    {
      "id": "f3647be053",
      "name": "월드비전",
      "level": "민간",
      "kind": "아동복지 NGO",
      "summary": "취약아동 생활안정과 꿈·성장 지원.",
      "site": "https://www.worldvision.or.kr/",
      "phone": "02-2078-7000",
      "source": "https://www.worldvision.or.kr/",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00081",
          "name": "꿈꾸는아이들",
          "category": "교육·청소년",
          "target": "취약 아동·청소년",
          "description": "진로탐색·꿈지원 및 멘토링",
          "method": "지역사업본부·협력기관",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "위기가구"
            ],
            "need": [
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.worldvision.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00082",
          "name": "국내 위기아동 지원",
          "category": "경제·긴급",
          "target": "24세 이하 아동·청소년 동거, 중위소득 100% 이하 및 갑작스러운 위기 등 사업요건 충족 가정",
          "description": "갑작스러운 위기 발생 3개월 이내, 24세 이하 아동·청소년이 함께 사는 중위소득 100% 이하 가정 등을 심사하여 지원. 개인이 직접 신청할 수 없으며 기관이 신청.",
          "method": "사회복지기관·학교·공공기관 등에서 위기아동지원사업 홈페이지로 신청. 개인신청 불가",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "교육"
            ],
            "form": [],
            "intake": [
              "협력기관 추천",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://helpchild.or.kr/frt/board/business.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00083",
          "name": "식생활·돌봄 지원",
          "category": "돌봄·생활",
          "target": "식생활 취약 아동",
          "description": "식사·영양·돌봄 관련 사업",
          "method": "지역사업본부 상담",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "위기가구"
            ],
            "need": [
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.worldvision.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-f3647be053",
        "owner_type": "organization",
        "owner_id": "f3647be053",
        "dept": "",
        "phone": "02-2078-7000",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.worldvision.or.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "서울특별시 영등포구 여의나루로 77-1",
      "addressSource": "https://www.worldvision.or.kr/contact",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "월드비전 전국 본부 주소"
    },
    {
      "id": "d4b65309ba",
      "name": "세이브더칠드런",
      "level": "민간",
      "kind": "아동권리 NGO",
      "summary": "아동권리옹호·위기아동 보호 및 가족 지원.",
      "site": "https://www.sc.or.kr/",
      "phone": "02-6900-4400",
      "source": "https://www.sc.or.kr/",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00084",
          "name": "아동위기가정 지원",
          "category": "경제·긴급",
          "target": "위기아동·가족",
          "description": "위기가정 생활안정·아동 보호사업",
          "method": "지역본부·협력기관 문의",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "소득·생계"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.sc.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00085",
          "name": "아동보호·심리정서 사업",
          "category": "가족·아동",
          "target": "아동·보호자",
          "description": "아동권리·보호·가족지원 관련 프로그램",
          "method": "공식 홈페이지·지역기관",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동"
            ],
            "need": [
              "가족지원"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.sc.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-d4b65309ba",
        "owner_type": "organization",
        "owner_id": "d4b65309ba",
        "dept": "",
        "phone": "02-6900-4400",
        "fax": "02-6900-4499",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.sc.or.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "서울특별시 마포구 토정로 174",
      "addressSource": "https://www.sc.or.kr/intro/history.do?HISTORYCHOICE=kr_org",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "세이브더칠드런 본부"
    },
    {
      "id": "336ba76069",
      "name": "밀알복지재단",
      "level": "민간",
      "kind": "복지재단",
      "summary": "취약계층과 장애인을 중심으로 국내 긴급지원·의료복지 수행.",
      "site": "https://www.miral.org/",
      "phone": "02-3411-4664",
      "source": "https://www.miral.org/etc/map.do",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00086",
          "name": "위기가정 긴급지원",
          "category": "경제·긴급",
          "target": "경제적 위기가구",
          "description": "생계·의료·주거 등 민간지원사업",
          "method": "지원사업 공고·담당자 문의",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.miral.org/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00087",
          "name": "장애아동 의료·재활지원",
          "category": "보건·의료",
          "target": "의료비 부담 장애아동",
          "description": "재활치료비·수술비 지원 관련 공모",
          "method": "재단 국내지원사업 신청",
          "operation": "공모별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "장애인"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.miral.org/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00088",
          "name": "장애·취약계층 복지사업",
          "category": "장애인",
          "target": "장애인 및 취약계층",
          "description": "기관 고유사업 및 기업협력 지원",
          "method": "재단 담당부서 상담",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구",
              "장애인"
            ],
            "need": [],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.miral.org/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-336ba76069",
        "owner_type": "organization",
        "owner_id": "336ba76069",
        "dept": "",
        "phone": "02-3411-4664",
        "fax": "02-3411-4779",
        "email": "miral@miral.org",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.miral.org/etc/map.do",
        "verified_on": "2026-10-22"
      },
      "address": "서울특별시 강남구 밤고개로1길 34, 한울오피스텔 2층",
      "addressSource": "https://m.miral.org/etc/map.do",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "밀알복지재단 본부"
    },
    {
      "id": "f0af0f1a56",
      "name": "푸르메재단",
      "level": "민간",
      "kind": "장애아동지원",
      "summary": "장애어린이 치료·재활 및 자립을 돕는 민간재단.",
      "site": "https://purme.org/",
      "phone": "02-720-7002",
      "source": "https://purme.org/",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00089",
          "name": "장애어린이 재활치료비",
          "category": "보건·의료",
          "target": "장애아동·청소년",
          "description": "재활·의료 관련 치료비 지원",
          "method": "협력기관·재단 공모",
          "operation": "공모별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "장애인"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [],
            "intake": [
              "공모"
            ]
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://purme.org/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00090",
          "name": "보조기구·치과치료 지원",
          "category": "장애인",
          "target": "지원조건 해당 장애아동",
          "description": "보조기구·치과치료 등 사업별 지원",
          "method": "사업 공고·추천기관",
          "operation": "공모별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "장애인"
            ],
            "need": [],
            "form": [],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://purme.org/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00091",
          "name": "장애아동 가족지원",
          "category": "가족·아동",
          "target": "장애아동 가족",
          "description": "가족·비장애형제 지원 프로그램",
          "method": "재단 사업별 신청",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "가족·한부모",
              "장애인"
            ],
            "need": [
              "가족지원"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://purme.org/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-f0af0f1a56",
        "owner_type": "organization",
        "owner_id": "f0af0f1a56",
        "dept": "",
        "phone": "02-720-7002",
        "fax": "02-720-7025",
        "email": "admin@purme.org",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://purme.org/",
        "verified_on": "2026-10-22"
      },
      "address": "서울특별시 종로구 자하문로 89, 4층",
      "addressSource": "https://www.purme.org/",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "푸르메재단 사무국; 푸르메센터와 별도 확인"
    },
    {
      "id": "bb4130b1c3",
      "name": "아름다운재단",
      "level": "민간",
      "kind": "공익재단",
      "summary": "사회적 약자와 청년의 자립·교육·생활 안정을 지원.",
      "site": "https://beautifulfund.org/",
      "phone": "02-766-1004",
      "source": "https://beautifulfund.org/",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00092",
          "name": "자립준비청년 지원",
          "category": "취업·자립",
          "target": "자립준비청년",
          "description": "학업·생활·자립역량 강화 관련 사업",
          "method": "재단·협력기관 공모",
          "operation": "공모별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "청년"
            ],
            "need": [
              "고용·자립"
            ],
            "form": [],
            "intake": [
              "공모"
            ]
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://beautifulfund.org/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00093",
          "name": "교육·생활지원 공모",
          "category": "교육·청소년",
          "target": "사업별 대상 청년·취약계층",
          "description": "장학·학업생활비 등 공모사업",
          "method": "재단 사업 공고",
          "operation": "공모별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "청년",
              "위기가구"
            ],
            "need": [
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://beautifulfund.org/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-bb4130b1c3",
        "owner_type": "organization",
        "owner_id": "bb4130b1c3",
        "dept": "",
        "phone": "02-766-1004",
        "fax": "02-6969-5196",
        "email": "give@bf.or.kr",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://beautifulfund.org/",
        "verified_on": "2026-10-22"
      },
      "address": "서울특별시 종로구 자하문로19길 6",
      "addressSource": "https://beautifulfund.org/aboutus/contactus/",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "아름다운재단 본부"
    },
    {
      "id": "2276831255",
      "name": "삼성꿈장학재단",
      "level": "민간",
      "kind": "장학재단",
      "summary": "교육격차 해소를 위한 멘토링·장학 및 교육사업.",
      "site": "https://www.sdream.or.kr/portal",
      "phone": "02-727-5400",
      "source": "https://www.sdream.or.kr/portal",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00094",
          "name": "멘토링 꿈장학",
          "category": "교육·청소년",
          "target": "경제적 어려움 있는 중고생 등",
          "description": "교사 멘토와 연계한 학업·성장지원 장학",
          "method": "재단 공모·멘토 신청",
          "operation": "공모별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "교육"
            ],
            "form": [],
            "intake": [
              "공모"
            ]
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.sdream.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00095",
          "name": "SOS장학",
          "category": "교육·청소년",
          "target": "급작스런 경제적 어려움의 학생",
          "description": "긴급한 학업지속을 위한 장학지원",
          "method": "재단 SOS 공모",
          "operation": "공모별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "교육"
            ],
            "form": [],
            "intake": [
              "공모"
            ]
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.sdream.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00096",
          "name": "배움터 교육지원",
          "category": "교육·청소년",
          "target": "소외지역·교육기관",
          "description": "배움터·교육사업 기관 공모",
          "method": "기관 공모",
          "operation": "공모별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "기관·실무자"
            ],
            "need": [
              "교육"
            ],
            "form": [],
            "intake": [
              "공모"
            ]
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.sdream.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-2276831255",
        "owner_type": "organization",
        "owner_id": "2276831255",
        "dept": "",
        "phone": "02-727-5400",
        "fax": "02-727-5409",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.sdream.or.kr/portal",
        "verified_on": "2026-10-22"
      },
      "address": "서울특별시 용산구 후암로 107, 게이트웨이타워 20층",
      "addressSource": "https://www.sdream.or.kr/portal/about/contactUs",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "삼성꿈장학재단"
    },
    {
      "id": "80be817881",
      "name": "지파운데이션",
      "level": "민간",
      "kind": "사회복지 NGO",
      "summary": "저소득 여성청소년·아동·한부모 등의 생활·의료 지원.",
      "site": "https://www.gfound.org/",
      "phone": "02-6335-0100",
      "source": "https://www.gfound.org/",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00097",
          "name": "여성청소년 위생용품 지원",
          "category": "가족·아동",
          "target": "취약 여성청소년",
          "description": "생리대 등 위생·생활용품 지원사업",
          "method": "재단·협력기관 문의",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "청소년",
              "위기가구"
            ],
            "need": [
              "가족지원"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.gfound.org/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00098",
          "name": "한부모·아동 생활지원",
          "category": "경제·긴급",
          "target": "한부모·위기아동가구",
          "description": "생활·양육·의료 등 민간지원 연계",
          "method": "재단 사업별 문의",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "소득·생계"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.gfound.org/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-80be817881",
        "owner_type": "organization",
        "owner_id": "80be817881",
        "dept": "",
        "phone": "02-6335-0100",
        "fax": "02-6335-0110",
        "email": "gfound@gfound.org",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gfound.org/",
        "verified_on": "2026-10-22"
      },
      "address": "서울특별시 마포구 동교로 112, 지파운데이션 회관",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EC%A7%80%ED%8C%8C%EC%9A%B4%EB%8D%B0%EC%9D%B4%EC%85%98%20%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%20%EB%A7%88%ED%8F%AC%EA%B5%AC%20%EB%8F%99%EA%B5%90%EB%A1%9C%20112%2C%20%EC%A7%80%ED%8C%8C%EC%9A%B4%EB%8D%B0%EC%9D%B4%EC%85%98%20%ED%9A%8C%EA%B4%80",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "민간재단 본부; 실제 지원사업 접수창구는 별도 확인"
    },
    {
      "id": "22c1c42731",
      "name": "한국해비타트",
      "level": "민간",
      "kind": "주거 NGO",
      "summary": "주거취약가구 주택개보수·안전주거 개선.",
      "site": "https://www.habitat.or.kr/",
      "phone": "1544-3396",
      "source": "https://www.habitat.or.kr/",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00099",
          "name": "주거환경개선·집수리",
          "category": "주거",
          "target": "노후·열악한 주택 취약가구",
          "description": "주택개보수·안전주거 환경개선 지원",
          "method": "지역협력기관·재단 공모",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "주거"
            ],
            "form": [],
            "intake": [
              "공모"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.habitat.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00100",
          "name": "지역주거봉사·후원연계",
          "category": "지역협력",
          "target": "지역기관·자원봉사자",
          "description": "집수리 봉사·주거지원 캠페인",
          "method": "지역본부 문의",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "기관·실무자"
            ],
            "need": [
              "지역참여·자원봉사",
              "주거"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.habitat.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-22c1c42731",
        "owner_type": "organization",
        "owner_id": "22c1c42731",
        "dept": "",
        "phone": "1544-3396",
        "fax": "02-2237-5779",
        "email": "khabitat@habitat.or.kr",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.habitat.or.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "서울특별시 중구 동호로 195-7, 송죽빌딩 2~5층",
      "addressSource": "https://www.habitat.or.kr/company/location",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "한국해비타트 본부"
    },
    {
      "id": "b9afe80849",
      "name": "사회복지공동모금회(사랑의열매)",
      "level": "민간",
      "kind": "모금·배분기관",
      "summary": "전국·지역 사회복지 배분사업 및 긴급지원 연계.",
      "site": "https://chest.or.kr/",
      "phone": "02-6262-3000",
      "source": "https://chest.or.kr/",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00101",
          "name": "긴급지원 및 개인지원 연계",
          "category": "경제·긴급",
          "target": "위기·취약가구",
          "description": "생계·의료·주거 등 배분·긴급지원(지회별 기준)",
          "method": "경기사회복지공동모금회·협력기관",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://chest.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00102",
          "name": "복지기관 배분사업 공모",
          "category": "지역협력",
          "target": "사회복지 비영리기관",
          "description": "신청사업·기획사업 등 기관 공모 지원",
          "method": "경기지회 공모 접수",
          "operation": "공모별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "기관·실무자"
            ],
            "need": [
              "지역참여·자원봉사"
            ],
            "form": [],
            "intake": [
              "공모"
            ]
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://chest.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00103",
          "name": "지정기탁·기업사회공헌",
          "category": "지역협력",
          "target": "민간후원기관·복지시설",
          "description": "지정기탁과 사회공헌 연계",
          "method": "지회 담당자 문의",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "기관·실무자"
            ],
            "need": [
              "지역참여·자원봉사"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://chest.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-b9afe80849",
        "owner_type": "organization",
        "owner_id": "b9afe80849",
        "dept": "",
        "phone": "02-6262-3000",
        "fax": "02-6262-3100",
        "email": "chest@chest.or.kr",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://chest.or.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "서울특별시 중구 세종대로21길 39, 사랑의열매회관 6층",
      "addressSource": "https://www.chest.or.kr/lf/intrcn/initIntrcn.do?cckIs=E",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "사랑의열매 중앙회 본부; 경기사회복지공동모금회와 구별"
    },
    {
      "id": "020d4417f2",
      "name": "대한적십자사",
      "level": "민간",
      "kind": "구호·복지기관",
      "summary": "재난구호·위기지원·민간사회안전망 활동.",
      "site": "https://www.redcross.or.kr/",
      "phone": "1577-8179",
      "source": "https://www.redcross.or.kr/main/cm/conts/contsView.do?mi=1384&contsId=1102",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00104",
          "name": "위기가정 긴급지원",
          "category": "경제·긴급",
          "target": "재난·생계·의료 위기가구",
          "description": "희망풍차·긴급구호 등 지역별 지원사업",
          "method": "경기지사·봉사회 상담",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.redcross.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00105",
          "name": "희망풍차 결연·생활지원",
          "category": "돌봄·생활",
          "target": "취약계층",
          "description": "지역 결연 및 생활지원·정서지원",
          "method": "경기지사·지역봉사회",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.redcross.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-020d4417f2",
        "owner_type": "organization",
        "owner_id": "020d4417f2",
        "dept": "홈페이지 대표·후원 문의",
        "phone": "1577-8179",
        "fax": "033-811-0329",
        "email": "webmaster@redcross.or.kr",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.redcross.or.kr/main/cm/conts/contsView.do?mi=1384&contsId=1102",
        "verified_on": "2026-10-22"
      },
      "address": "강원특별자치도 원주시 혁신로 50",
      "addressSource": "https://www.redcross.or.kr/main/bp/bplc/viewBplcList.do?mi=1011",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "대한적십자사 본사(경기지사: 수원시 권광로 129)"
    },
    {
      "id": "0a7721774c",
      "name": "바보의나눔",
      "level": "민간",
      "kind": "공익재단",
      "summary": "취약계층을 위한 비영리기관 배분 및 공익지원.",
      "site": "https://www.babo.or.kr/",
      "phone": "02-727-2506",
      "source": "https://www.babo.or.kr/",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00106",
          "name": "비영리기관 복지사업 공모",
          "category": "지역협력",
          "target": "비영리 복지기관",
          "description": "소외계층 지원을 위한 배분 공모",
          "method": "재단 공모신청",
          "operation": "공모별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "기관·실무자"
            ],
            "need": [
              "지역참여·자원봉사"
            ],
            "form": [],
            "intake": [
              "공모"
            ]
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.babo.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00107",
          "name": "취약계층 지원사업",
          "category": "경제·긴급",
          "target": "지원사업별 선정 가구",
          "description": "협력기관을 통한 복지서비스 및 자원연계",
          "method": "공모 선정기관 문의",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [],
            "need": [
              "소득·생계"
            ],
            "form": [],
            "intake": [
              "공모"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.babo.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-0a7721774c",
        "owner_type": "organization",
        "owner_id": "0a7721774c",
        "dept": "",
        "phone": "02-727-2506",
        "fax": "",
        "email": "babonanum@babo.or.kr",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.babo.or.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "서울특별시 중구 명동길 74, 천주교서울대교구청 신관 5층",
      "addressSource": "https://www.babo.or.kr/map",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "바보의나눔 재단 본부"
    },
    {
      "id": "9264a0fc94",
      "name": "희망친구 기아대책",
      "level": "민간",
      "kind": "국제·국내 NGO",
      "summary": "국내외 위기아동·가정의 생활·교육·자립지원.",
      "site": "https://www.kfhi.or.kr/",
      "phone": "02-544-9544",
      "source": "https://www.kfhi.or.kr/",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00108",
          "name": "국내 위기아동·가정 지원",
          "category": "경제·긴급",
          "target": "위기가정·취약아동",
          "description": "생활·교육·위기가정 지원사업",
          "method": "재단·사업기관 문의",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.kfhi.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00109",
          "name": "아동성장·교육지원",
          "category": "교육·청소년",
          "target": "취약아동·청소년",
          "description": "장학·교육·성장지원 사업",
          "method": "사업별 신청",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "위기가구"
            ],
            "need": [
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.kfhi.or.kr/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-9264a0fc94",
        "owner_type": "organization",
        "owner_id": "9264a0fc94",
        "dept": "",
        "phone": "02-544-9544",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.kfhi.or.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "서울특별시 강서구 공항대로59다길 109",
      "addressSource": "https://www.kfhi.or.kr/upload/editor/20250609/ae6bfd2d-3409-45dc-a05d-62d2e6ede995.pdf",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "기아대책 발간자료상 주소; 방문 전 확인"
    },
    {
      "id": "1245907c87",
      "name": "한국백혈병어린이재단",
      "level": "민간",
      "kind": "아동의료지원",
      "summary": "소아암 환아 치료·회복을 위한 의료·심리사회적 지원.",
      "site": "https://www.kclf.org/",
      "phone": "02-766-7671",
      "source": "https://www.kclf.org/",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-20",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-00110",
          "name": "소아암 치료비 지원",
          "category": "보건·의료",
          "target": "소아암·중증질환 아동",
          "description": "재단 기준에 따른 치료비 및 관련 지원",
          "method": "재단 의료비 상담·신청",
          "operation": "심사 필요",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "아동",
              "질환"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.kclf.org/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00111",
          "name": "환아·가족 심리정서 지원",
          "category": "정신건강",
          "target": "소아암 환아·가족",
          "description": "정서·심리사회적 프로그램",
          "method": "재단 상담",
          "operation": "사업별 확인",
          "editedOn": "2026-10-20",
          "tags": {
            "target": [
              "가족·한부모"
            ],
            "need": [
              "정신건강"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.kclf.org/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-1245907c87",
        "owner_type": "organization",
        "owner_id": "1245907c87",
        "dept": "",
        "phone": "02-766-7671",
        "fax": "0507-517-7671",
        "email": "cancer@kclf.org",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.kclf.org/",
        "verified_on": "2026-10-22"
      },
      "address": "서울특별시 성북구 성북로5길 9-14",
      "addressSource": "https://www.kclf.org/location",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "한국백혈병어린이재단 사무처"
    },
    {
      "id": "90d0406e33",
      "name": "햇살마루도서관",
      "level": "오산시",
      "kind": "도서관",
      "summary": "웰인포 목록 캡처에서 어린이 독서·문해력 프로그램이 확인된 오산시 도서관.",
      "site": "https://osanlibrary.go.kr/hatsalmaru/main.do",
      "phone": "031-8036-6500",
      "source": "https://www.data.go.kr/data/15013117/standard.do",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "",
      "status": "미확인",
      "jurisdiction": "",
      "services": [],
      "contact": {
        "contact_id": "CON-90d0406e33",
        "owner_type": "organization",
        "owner_id": "90d0406e33",
        "dept": "관리기관(중앙도서관) 문의",
        "phone": "031-8036-6500",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15013117/standard.do",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 오산시 오산로 132번길 28-6",
      "addressSource": "https://www.data.go.kr/data/15013117/standard.do",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-04",
      "addressNote": "전국공공시설개방정보 표준데이터. 중앙도서관 관리기관 문의번호."
    },
    {
      "id": "b66a287ba5",
      "name": "오산아이드림센터",
      "level": "오산시",
      "kind": "아동 놀이체험시설",
      "summary": "영유아·아동 대상 놀이체육·만들기·미술·요리 체험 프로그램 운영 기관.",
      "site": "https://www.osanidream.or.kr/",
      "phone": "031-374-5540",
      "source": "https://osan.welinfo.kr/?board=programList",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-MON-20261102-002",
          "name": "11월 방송댄스(2026)",
          "category": "교육·청소년",
          "target": "5~7세 유아 및 어린이",
          "description": "2026.11.05.~11.26. 오산아이드림센터 2층 다목적실 방송댄스 프로그램. 참가비 28,000원.",
          "method": "기관 개별 프로그램 공고에서 신청·예약방법 확인(상세 접수방식 미기재).",
          "operation": "2026-11-02 오산아이드림센터 공식 개별 프로그램 공고 확인(실제 예약 가능·잔여석 별도 확인). 원문: https://www.osanidream.or.kr/play/play_view.asp?sn=213 · 공고 기재 운영기간(2026-11-26까지) 종료로 마감 처리(2026-12-16).",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "아동"
            ],
            "need": [
              "교육"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "가능",
          "source": "https://www.osanidream.or.kr/play/play_view.asp?sn=213",
          "verification": {
            "status": "확인완료",
            "date": "2026-11-24",
            "method": "2026-11-24 오산아이드림센터 공식 공고 재열람(2026.11.5.~11.26. 운영 중)",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": [
            {
              "round_id": "ROUND-MON-20261102-002",
              "service_id": "SVC-MON-20261102-002",
              "name": "11월 방송댄스 운영기간",
              "opens_on": "2026-11-05",
              "closes_on": "2026-11-26",
              "local_available": "가능",
              "source_url": "https://www.osanidream.or.kr/play/play_view.asp?sn=213",
              "verified_on": "2026-11-24"
            }
          ]
        },
        {
          "id": "SVC-MON-20261102-003",
          "name": "11월 롤링아트 안내(2026)",
          "category": "교육·청소년",
          "target": "18개월~9세 이하(초등학교 2학년) 아동",
          "description": "2026.11.03.~11.29. 1층 롤링아트 운영. 자유놀이 이용요금 적용(정확한 금액은 기관 안내 확인).",
          "method": "기관 자유놀이 이용안내에서 예약 및 요금 확인.",
          "operation": "2026-11-02 오산아이드림센터 공식 개별 프로그램 공고 확인(실제 예약 가능·잔여석 별도 확인). 원문: https://www.osanidream.or.kr/play/play_view.asp?sn=211 · 공고 기재 운영기간(2026-11-29까지) 종료로 마감 처리(2026-12-16).",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "아동"
            ],
            "need": [
              "교육"
            ],
            "form": [
              "시설 이용"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "가능",
          "source": "https://www.osanidream.or.kr/play/play_view.asp?sn=211",
          "verification": {
            "status": "확인완료",
            "date": "2026-11-24",
            "method": "2026-11-24 오산아이드림센터 공식 공고 재열람(2026.11.3.~11.29. 운영 중)",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": [
            {
              "round_id": "ROUND-MON-20261102-003",
              "service_id": "SVC-MON-20261102-003",
              "name": "11월 롤링아트 운영기간",
              "opens_on": "2026-11-03",
              "closes_on": "2026-11-29",
              "local_available": "가능",
              "source_url": "https://www.osanidream.or.kr/play/play_view.asp?sn=211",
              "verified_on": "2026-11-24"
            }
          ]
        },
        {
          "id": "SVC-MON-20261102-005",
          "name": "11월 아이드림극장 무료 영화상영(2026)",
          "category": "교육·청소년",
          "target": "보호자를 동반한 25개월 이상 아동 중 센터 자유놀이 이용객",
          "description": "2026년 11월 오산아이드림센터 3층 아이드림극장에서 더빙 아동영화 무료 상영. 센터 자유놀이 이용객에 한하며 상영일시는 원문 일정표 확인.",
          "method": "별도 영화 인터넷 사전예약 없이 자유놀이 이용객이 현장 관람(자유놀이 예약 회차 이용규정 별도).",
          "operation": "2026-11-02 오산아이드림센터 공식 개별 프로그램 공고 확인(실제 예약 가능·잔여석 별도 확인). 원문: https://www.osanidream.or.kr/play/play_view.asp?sn=216 · 공고 기재 운영기간(2026-11-30까지) 종료로 마감 처리(2026-12-16).",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "아동"
            ],
            "need": [
              "교육"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "가능",
          "source": "https://www.osanidream.or.kr/play/play_view.asp?sn=216",
          "verification": {
            "status": "확인완료",
            "date": "2026-11-24",
            "method": "2026-11-24 오산아이드림센터 공식 공고 재열람(11월 상영, 사전예약 없음)",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": [
            {
              "round_id": "ROUND-MON-20261102-005",
              "service_id": "SVC-MON-20261102-005",
              "name": "11월 무료 영화상영 기간",
              "opens_on": "2026-11-01",
              "closes_on": "2026-11-30",
              "local_available": "가능",
              "source_url": "https://www.osanidream.or.kr/play/play_view.asp?sn=216",
              "verified_on": "2026-11-24"
            }
          ]
        },
        {
          "id": "SVC-MON-20261124-001",
          "name": "12월 놀이체육(2026)",
          "category": "교육·청소년",
          "target": "영유아·아동과 보호자(대상 연령·이용료는 공고 확인)",
          "description": "2026.12.5.(토)~12.27.(일) 놀이체육 프로그램. 사전 예약자 신청 가능.",
          "method": "오산아이드림센터 누리집 예약 또는 031-374-5540 문의",
          "operation": "2026-11-24 오산아이드림센터 공식 프로그램 목록 확인(개별 공고의 대상·이용료·잔여석은 별도 확인).",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "아동"
            ],
            "need": [
              "교육",
              "돌봄"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "온라인",
              "전화"
            ]
          },
          "operationType": "시즌",
          "localAvailable": "가능",
          "source": "https://www.osanidream.or.kr/play/play_list.asp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "오산아이드림센터 공식 프로그램 목록에서 프로그램명·일정 확인; 개별 공고 세부 미확인",
            "by": "자료 관리자",
            "next": "2026-12-31"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-MON-20261124-002",
          "name": "12월 방송댄스(2026)",
          "category": "교육·청소년",
          "target": "영유아·아동과 보호자(대상 연령·이용료는 공고 확인)",
          "description": "2026.12.2.(수)~12.30.(수) 방송댄스 프로그램.",
          "method": "오산아이드림센터 누리집 예약 또는 031-374-5540 문의",
          "operation": "2026-11-24 오산아이드림센터 공식 프로그램 목록 확인(개별 공고의 대상·이용료·잔여석은 별도 확인).",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "아동"
            ],
            "need": [
              "교육",
              "돌봄"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "온라인",
              "전화"
            ]
          },
          "operationType": "시즌",
          "localAvailable": "가능",
          "source": "https://www.osanidream.or.kr/play/play_list.asp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "오산아이드림센터 공식 프로그램 목록에서 프로그램명·일정 확인; 개별 공고 세부 미확인",
            "by": "자료 관리자",
            "next": "2026-12-31"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-MON-20261124-003",
          "name": "12월 놀이축제(2026)",
          "category": "교육·청소년",
          "target": "영유아·아동과 보호자(대상 연령·이용료는 공고 확인)",
          "description": "2026.12.25.(금) 센터 놀이축제.",
          "method": "오산아이드림센터 누리집 예약 또는 031-374-5540 문의",
          "operation": "2026-11-24 오산아이드림센터 공식 프로그램 목록 확인(개별 공고의 대상·이용료·잔여석은 별도 확인).",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "아동"
            ],
            "need": [
              "교육",
              "돌봄"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "온라인",
              "전화"
            ]
          },
          "operationType": "시즌",
          "localAvailable": "가능",
          "source": "https://www.osanidream.or.kr/play/play_list.asp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "오산아이드림센터 공식 프로그램 목록에서 프로그램명·일정 확인; 개별 공고 세부 미확인",
            "by": "자료 관리자",
            "next": "2026-12-31"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-MON-20261124-004",
          "name": "12월 롤링레스토랑(2026)",
          "category": "교육·청소년",
          "target": "영유아·아동과 보호자(대상 연령·이용료는 공고 확인)",
          "description": "12월 롤링레스토랑 운영. 일시는 센터 안내문 확인.",
          "method": "오산아이드림센터 누리집 예약 또는 031-374-5540 문의",
          "operation": "2026-11-24 오산아이드림센터 공식 프로그램 목록 확인(개별 공고의 대상·이용료·잔여석은 별도 확인).",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "아동"
            ],
            "need": [
              "교육",
              "돌봄"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "온라인",
              "전화"
            ]
          },
          "operationType": "시즌",
          "localAvailable": "가능",
          "source": "https://www.osanidream.or.kr/play/play_list.asp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "오산아이드림센터 공식 프로그램 목록에서 프로그램명·일정 확인; 개별 공고 세부 미확인",
            "by": "자료 관리자",
            "next": "2026-12-31"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-MON-20261124-005",
          "name": "12월 롤링창작소(2026)",
          "category": "교육·청소년",
          "target": "영유아·아동과 보호자(대상 연령·이용료는 공고 확인)",
          "description": "12월 주말 롤링창작소 운영(12.19.~20. 휴무). 세부 일정은 센터 안내문 확인.",
          "method": "오산아이드림센터 누리집 예약 또는 031-374-5540 문의",
          "operation": "2026-11-24 오산아이드림센터 공식 프로그램 목록 확인(개별 공고의 대상·이용료·잔여석은 별도 확인).",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "아동"
            ],
            "need": [
              "교육",
              "돌봄"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "온라인",
              "전화"
            ]
          },
          "operationType": "시즌",
          "localAvailable": "가능",
          "source": "https://www.osanidream.or.kr/play/play_list.asp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "오산아이드림센터 공식 프로그램 목록에서 프로그램명·일정 확인; 개별 공고 세부 미확인",
            "by": "자료 관리자",
            "next": "2026-12-31"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-MON-20261124-006",
          "name": "12월 월간 만들기 체험(2026)",
          "category": "교육·청소년",
          "target": "영유아·아동과 보호자(대상 연령·이용료는 공고 확인)",
          "description": "12월 월간 만들기 체험. 일시는 센터 안내문 확인.",
          "method": "오산아이드림센터 누리집 예약 또는 031-374-5540 문의",
          "operation": "2026-11-24 오산아이드림센터 공식 프로그램 목록 확인(개별 공고의 대상·이용료·잔여석은 별도 확인).",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "아동"
            ],
            "need": [
              "교육",
              "돌봄"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "온라인",
              "전화"
            ]
          },
          "operationType": "시즌",
          "localAvailable": "가능",
          "source": "https://www.osanidream.or.kr/play/play_list.asp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "오산아이드림센터 공식 프로그램 목록에서 프로그램명·일정 확인; 개별 공고 세부 미확인",
            "by": "자료 관리자",
            "next": "2026-12-31"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-b66a287ba5",
        "owner_type": "organization",
        "owner_id": "b66a287ba5",
        "dept": "",
        "phone": "031-374-5540",
        "fax": "031-374-5542",
        "email": "osanidream@osanidream.or.kr",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osanidream.or.kr/play/play_list.asp?page=2",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 양산로410번길 20",
      "addressSource": "https://www.osanidream.or.kr/center/map.asp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "기관 공식 오시는길"
    },
    {
      "id": "4cd8235704",
      "name": "오산시육아종합지원센터",
      "level": "오산시",
      "kind": "육아지원기관",
      "summary": "영유아 가정과 보육기관을 위한 육아·놀이·부모교육 지원 기관.",
      "site": "https://www.osanchild.or.kr/",
      "phone": "031-374-5563",
      "source": "https://www.gg.go.kr/contents/contents.do?ciIdx=987139&menuId=266113",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-Z26-021",
          "name": "시간제보육",
          "category": "돌봄·생활",
          "target": "오산시 영유아 가정",
          "description": "필요한 시간만큼 영유아를 맡기는 시간제보육실 운영. 대상 연령·이용료·예약은 센터 안내 확인.",
          "method": "센터 누리집·전화 예약",
          "operation": "공식 공개 안내에서 창구 존재 확인. 현재 운영시간·대상·접수는 연계 전 재확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "영유아",
              "가족·한부모"
            ],
            "need": [
              "돌봄"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "온라인",
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osanchild.or.kr/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-26",
            "method": "공식 공개 안내 웹 열람; 실제 접수·운영시간·대상 선정 미확인",
            "by": "자료 관리자",
            "next": "2027-01-26"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-Z26-022",
          "name": "장난감·도서 대여",
          "category": "돌봄·생활",
          "target": "오산시 영유아 가정",
          "description": "장난감·도서 대여점 운영. 회원가입·대여 조건 확인.",
          "method": "센터 회원가입 후 이용",
          "operation": "공식 공개 안내에서 창구 존재 확인. 현재 운영시간·대상·접수는 연계 전 재확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "영유아"
            ],
            "need": [
              "돌봄",
              "교육"
            ],
            "form": [
              "현물",
              "시설 이용"
            ],
            "intake": [
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osanchild.or.kr/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-26",
            "method": "공식 공개 안내 웹 열람; 실제 접수·운영시간·대상 선정 미확인",
            "by": "자료 관리자",
            "next": "2027-01-26"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-Z26-023",
          "name": "부모 전문가 상담·부모교육",
          "category": "가족·아동",
          "target": "영유아 부모",
          "description": "양육 고민 전문가 상담과 부모교육 신청. 아이사랑놀이터 등 놀이공간 별도 안내.",
          "method": "센터 누리집 신청",
          "operation": "공식 공개 안내에서 창구 존재 확인. 현재 운영시간·대상·접수는 연계 전 재확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "영유아",
              "가족·한부모"
            ],
            "need": [
              "가족지원",
              "돌봄"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osanchild.or.kr/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-26",
            "method": "공식 공개 안내 웹 열람; 실제 접수·운영시간·대상 선정 미확인",
            "by": "자료 관리자",
            "next": "2027-01-26"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-4cd8235704",
        "owner_type": "organization",
        "owner_id": "4cd8235704",
        "dept": "",
        "phone": "031-374-5563",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gg.go.kr/contents/contents.do?ciIdx=987139&menuId=266113",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 오산시 양산로 410번길 30",
      "addressSource": "https://www.gg.go.kr/contents/contents.do?ciIdx=987139&menuId=266113",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-04",
      "addressNote": "경기도청 육아종합지원센터 가정양육사업 현황."
    },
    {
      "id": "216d1bb00c",
      "name": "오산시 중앙동 행정복지센터",
      "level": "오산시",
      "kind": "행정복지센터",
      "summary": "중앙동 관할 주민의 공공급여 신청·위기가구 상담 및 맞춤형복지 연계 접수창구. 방문 전 관할과 청사 위치 확인.",
      "site": "https://www.osan.go.kr/main.do",
      "phone": "031-8036-8036",
      "source": "https://www.osan.go.kr/main.do",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-00011",
          "name": "기초생활보장·차상위 상담",
          "category": "경제·긴급",
          "target": "소득·재산 등 법정기준 해당 가구",
          "description": "생계·의료·주거·교육급여, 차상위제도 접수·상담",
          "method": "중앙동 복지담당 방문·상담. 시청 홈페이지 > 행정복지센터 안내에서 청사·직통번호 확인.",
          "operation": "상시 상담",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [],
            "need": [
              "소득·생계",
              "주거",
              "교육"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00012",
          "name": "긴급복지지원 상담",
          "category": "경제·긴급",
          "target": "갑작스런 위기사유 발생 가구",
          "description": "위기사유·소득·재산 기준에 따른 긴급 생계·의료·주거 지원 상담",
          "method": "중앙동 복지담당 방문·상담. 시청 홈페이지 > 행정복지센터 안내에서 청사·직통번호 확인.",
          "operation": "상시 상담",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00013",
          "name": "맞춤형복지·통합사례관리 연계",
          "category": "사례관리",
          "target": "복합 위기가구",
          "description": "복지사각지대 발굴·방문상담·통합사례관리 의뢰",
          "method": "중앙동 복지담당 방문·상담. 시청 홈페이지 > 행정복지센터 안내에서 청사·직통번호 확인.",
          "operation": "상시 상담",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-00014",
          "name": "노인·장애인 공적돌봄 신청",
          "category": "돌봄·생활",
          "target": "서비스별 자격 해당 주민",
          "description": "돌봄·활동지원·각종 사회보장서비스 신청 안내",
          "method": "중앙동 복지담당 방문·상담. 시청 홈페이지 > 행정복지센터 안내에서 청사·직통번호 확인.",
          "operation": "상시 상담",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [],
            "need": [
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-CARE26-003",
          "name": "의료·요양 통합돌봄 신청(돌봄통합지원법)",
          "category": "돌봄·생활",
          "target": "중앙동 주소지 주민 중 노쇠·장애·질병·사고로 의료·요양·돌봄 복합 지원이 필요한 사람(65세 이상 등)",
          "description": "통합돌봄 신청 접수 → 사전조사(접수 5일 이내) → 통합판정조사·종합판정 → 개인별지원계획·통합지원회의 → 서비스 연계·모니터링. 퇴원 직후·장기요양 기각 등은 동의를 받아 직권 신청 가능.",
          "method": "중앙동 행정복지센터 복지담당 방문·우편·팩스 신청. 가족(8촌 이내)·후견인·기관 담당자는 본인 동의 후 신청.",
          "operation": "법·복지부 이용안내 기준 신청 창구. 오산시 전담부서·현재 제공 서비스 범위는 담당창구 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "노인",
              "장애인",
              "질환"
            ],
            "need": [
              "돌봄",
              "의료·건강",
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.mohw.go.kr/menu.es?mid=a60200000000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "보건복지부 통합돌봄 이용안내(신청방법) 기준; 오산시 실제 운영 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-216d1bb00c",
        "owner_type": "organization",
        "owner_id": "216d1bb00c",
        "dept": "시청 대표전화 경유 · 중앙동 복지담당 연결(동 직통전화 아님)",
        "phone": "031-8036-8036",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/main.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 경기대로 307",
      "addressSource": "https://www.osan1365.or.kr/board/board.php?orderby=DESC&p=2&table=mn01_04_02",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "중앙동 행정복지센터"
    },
    {
      "id": "ba39f0ee2e",
      "name": "오산시 대원1동 행정복지센터",
      "level": "오산시",
      "kind": "행정복지센터",
      "summary": "대원1동 관할 주민의 공공급여 신청·위기가구 상담 및 맞춤형복지 연계 접수창구. 방문 전 관할과 청사 위치 확인.",
      "site": "https://www.osan.go.kr/main.do",
      "phone": "031-8036-8036",
      "source": "https://www.osan.go.kr/main.do",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-X26-112",
          "name": "기초생활보장·차상위 상담",
          "category": "경제·긴급",
          "target": "대원1동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "생계·의료·주거·교육급여, 차상위제도 접수·상담",
          "method": "대원1동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "교육"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-113",
          "name": "긴급복지지원 상담",
          "category": "경제·긴급",
          "target": "대원1동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "위기사유·소득·재산 기준에 따른 긴급 생계·의료·주거 지원 상담",
          "method": "대원1동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-114",
          "name": "맞춤형복지·통합사례관리 연계",
          "category": "사례관리",
          "target": "대원1동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "복지사각지대 발굴·방문상담·통합사례관리 의뢰",
          "method": "대원1동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-115",
          "name": "노인·장애인 공적돌봄 신청",
          "category": "돌봄·생활",
          "target": "대원1동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "돌봄·활동지원·각종 사회보장서비스 신청 안내",
          "method": "대원1동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "돌봄"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-CARE26-004",
          "name": "의료·요양 통합돌봄 신청(돌봄통합지원법)",
          "category": "돌봄·생활",
          "target": "대원1동 주소지 주민 중 노쇠·장애·질병·사고로 의료·요양·돌봄 복합 지원이 필요한 사람(65세 이상 등)",
          "description": "통합돌봄 신청 접수 → 사전조사(접수 5일 이내) → 통합판정조사·종합판정 → 개인별지원계획·통합지원회의 → 서비스 연계·모니터링. 퇴원 직후·장기요양 기각 등은 동의를 받아 직권 신청 가능.",
          "method": "대원1동 행정복지센터 복지담당 방문·우편·팩스 신청. 가족(8촌 이내)·후견인·기관 담당자는 본인 동의 후 신청.",
          "operation": "법·복지부 이용안내 기준 신청 창구. 오산시 전담부서·현재 제공 서비스 범위는 담당창구 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "노인",
              "장애인",
              "질환"
            ],
            "need": [
              "돌봄",
              "의료·건강",
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.mohw.go.kr/menu.es?mid=a60200000000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "보건복지부 통합돌봄 이용안내(신청방법) 기준; 오산시 실제 운영 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-ba39f0ee2e",
        "owner_type": "organization",
        "owner_id": "ba39f0ee2e",
        "dept": "시청 대표전화 경유 · 대원1동 복지담당 연결(동 직통전화 아님)",
        "phone": "031-8036-8036",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/main.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 오산로132번길 28",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EC%98%A4%EC%82%B0+%EB%8C%80%EC%9B%901%EB%8F%99+%ED%96%89%EC%A0%95%EB%B3%B5%EC%A7%80%EC%84%BC%ED%84%B0",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "구 대원동 청사 지도 확인; 현 청사 변동 시 재확인"
    },
    {
      "id": "f62657309e",
      "name": "오산시 대원2동 행정복지센터",
      "level": "오산시",
      "kind": "행정복지센터",
      "summary": "대원2동 관할 주민의 공공급여 신청·위기가구 상담 및 맞춤형복지 연계 접수창구. 방문 전 관할과 청사 위치 확인.",
      "site": "https://www.osan.go.kr/main.do",
      "phone": "031-8036-8036",
      "source": "https://www.osan.go.kr/main.do",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-X26-116",
          "name": "기초생활보장·차상위 상담",
          "category": "경제·긴급",
          "target": "대원2동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "생계·의료·주거·교육급여, 차상위제도 접수·상담",
          "method": "대원2동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "교육"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-117",
          "name": "긴급복지지원 상담",
          "category": "경제·긴급",
          "target": "대원2동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "위기사유·소득·재산 기준에 따른 긴급 생계·의료·주거 지원 상담",
          "method": "대원2동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-118",
          "name": "맞춤형복지·통합사례관리 연계",
          "category": "사례관리",
          "target": "대원2동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "복지사각지대 발굴·방문상담·통합사례관리 의뢰",
          "method": "대원2동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-119",
          "name": "노인·장애인 공적돌봄 신청",
          "category": "돌봄·생활",
          "target": "대원2동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "돌봄·활동지원·각종 사회보장서비스 신청 안내",
          "method": "대원2동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "돌봄"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-CARE26-005",
          "name": "의료·요양 통합돌봄 신청(돌봄통합지원법)",
          "category": "돌봄·생활",
          "target": "대원2동 주소지 주민 중 노쇠·장애·질병·사고로 의료·요양·돌봄 복합 지원이 필요한 사람(65세 이상 등)",
          "description": "통합돌봄 신청 접수 → 사전조사(접수 5일 이내) → 통합판정조사·종합판정 → 개인별지원계획·통합지원회의 → 서비스 연계·모니터링. 퇴원 직후·장기요양 기각 등은 동의를 받아 직권 신청 가능.",
          "method": "대원2동 행정복지센터 복지담당 방문·우편·팩스 신청. 가족(8촌 이내)·후견인·기관 담당자는 본인 동의 후 신청.",
          "operation": "법·복지부 이용안내 기준 신청 창구. 오산시 전담부서·현재 제공 서비스 범위는 담당창구 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "노인",
              "장애인",
              "질환"
            ],
            "need": [
              "돌봄",
              "의료·건강",
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.mohw.go.kr/menu.es?mid=a60200000000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "보건복지부 통합돌봄 이용안내(신청방법) 기준; 오산시 실제 운영 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-f62657309e",
        "owner_type": "organization",
        "owner_id": "f62657309e",
        "dept": "시청 대표전화 경유 · 대원2동 복지담당 연결(동 직통전화 아님)",
        "phone": "031-8036-8036",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/main.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 동부대로 332-13, 가동 1층",
      "addressSource": "https://www.fnnews.com/news/202312061505243876",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "2024년 분동 이후 개청한 대원2동 청사"
    },
    {
      "id": "22d62d9b49",
      "name": "오산시 남촌동 행정복지센터",
      "level": "오산시",
      "kind": "행정복지센터",
      "summary": "남촌동 관할 주민의 공공급여 신청·위기가구 상담 및 맞춤형복지 연계 접수창구. 방문 전 관할과 청사 위치 확인.",
      "site": "https://www.osan.go.kr/main.do",
      "phone": "031-8036-8036",
      "source": "https://www.osan.go.kr/main.do",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-X26-120",
          "name": "기초생활보장·차상위 상담",
          "category": "경제·긴급",
          "target": "남촌동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "생계·의료·주거·교육급여, 차상위제도 접수·상담",
          "method": "남촌동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "교육"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-121",
          "name": "긴급복지지원 상담",
          "category": "경제·긴급",
          "target": "남촌동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "위기사유·소득·재산 기준에 따른 긴급 생계·의료·주거 지원 상담",
          "method": "남촌동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-122",
          "name": "맞춤형복지·통합사례관리 연계",
          "category": "사례관리",
          "target": "남촌동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "복지사각지대 발굴·방문상담·통합사례관리 의뢰",
          "method": "남촌동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-123",
          "name": "노인·장애인 공적돌봄 신청",
          "category": "돌봄·생활",
          "target": "남촌동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "돌봄·활동지원·각종 사회보장서비스 신청 안내",
          "method": "남촌동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "돌봄"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-CARE26-006",
          "name": "의료·요양 통합돌봄 신청(돌봄통합지원법)",
          "category": "돌봄·생활",
          "target": "남촌동 주소지 주민 중 노쇠·장애·질병·사고로 의료·요양·돌봄 복합 지원이 필요한 사람(65세 이상 등)",
          "description": "통합돌봄 신청 접수 → 사전조사(접수 5일 이내) → 통합판정조사·종합판정 → 개인별지원계획·통합지원회의 → 서비스 연계·모니터링. 퇴원 직후·장기요양 기각 등은 동의를 받아 직권 신청 가능.",
          "method": "남촌동 행정복지센터 복지담당 방문·우편·팩스 신청. 가족(8촌 이내)·후견인·기관 담당자는 본인 동의 후 신청.",
          "operation": "법·복지부 이용안내 기준 신청 창구. 오산시 전담부서·현재 제공 서비스 범위는 담당창구 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "노인",
              "장애인",
              "질환"
            ],
            "need": [
              "돌봄",
              "의료·건강",
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.mohw.go.kr/menu.es?mid=a60200000000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "보건복지부 통합돌봄 이용안내(신청방법) 기준; 오산시 실제 운영 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-22d62d9b49",
        "owner_type": "organization",
        "owner_id": "22d62d9b49",
        "dept": "시청 대표전화 경유 · 남촌동 복지담당 연결(동 직통전화 아님)",
        "phone": "031-8036-8036",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/main.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 청학로 80, 남촌동복합청사",
      "addressSource": "https://osan.familynet.or.kr/center/lay1/program/S295T315C321/center_info/view.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "오산시가족센터와 동일 복합청사"
    },
    {
      "id": "1775bf2742",
      "name": "오산시 신장1동 행정복지센터",
      "level": "오산시",
      "kind": "행정복지센터",
      "summary": "신장1동 관할 주민의 공공급여 신청·위기가구 상담 및 맞춤형복지 연계 접수창구. 방문 전 관할과 청사 위치 확인.",
      "site": "https://www.osan.go.kr/main.do",
      "phone": "031-8036-8036",
      "source": "https://www.osan.go.kr/main.do",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-X26-124",
          "name": "기초생활보장·차상위 상담",
          "category": "경제·긴급",
          "target": "신장1동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "생계·의료·주거·교육급여, 차상위제도 접수·상담",
          "method": "신장1동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "교육"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-125",
          "name": "긴급복지지원 상담",
          "category": "경제·긴급",
          "target": "신장1동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "위기사유·소득·재산 기준에 따른 긴급 생계·의료·주거 지원 상담",
          "method": "신장1동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-126",
          "name": "맞춤형복지·통합사례관리 연계",
          "category": "사례관리",
          "target": "신장1동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "복지사각지대 발굴·방문상담·통합사례관리 의뢰",
          "method": "신장1동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-127",
          "name": "노인·장애인 공적돌봄 신청",
          "category": "돌봄·생활",
          "target": "신장1동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "돌봄·활동지원·각종 사회보장서비스 신청 안내",
          "method": "신장1동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "돌봄"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-CARE26-007",
          "name": "의료·요양 통합돌봄 신청(돌봄통합지원법)",
          "category": "돌봄·생활",
          "target": "신장1동 주소지 주민 중 노쇠·장애·질병·사고로 의료·요양·돌봄 복합 지원이 필요한 사람(65세 이상 등)",
          "description": "통합돌봄 신청 접수 → 사전조사(접수 5일 이내) → 통합판정조사·종합판정 → 개인별지원계획·통합지원회의 → 서비스 연계·모니터링. 퇴원 직후·장기요양 기각 등은 동의를 받아 직권 신청 가능.",
          "method": "신장1동 행정복지센터 복지담당 방문·우편·팩스 신청. 가족(8촌 이내)·후견인·기관 담당자는 본인 동의 후 신청.",
          "operation": "법·복지부 이용안내 기준 신청 창구. 오산시 전담부서·현재 제공 서비스 범위는 담당창구 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "노인",
              "장애인",
              "질환"
            ],
            "need": [
              "돌봄",
              "의료·건강",
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.mohw.go.kr/menu.es?mid=a60200000000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "보건복지부 통합돌봄 이용안내(신청방법) 기준; 오산시 실제 운영 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-1775bf2742",
        "owner_type": "organization",
        "owner_id": "1775bf2742",
        "dept": "시청 대표전화 경유 · 신장1동 복지담당 연결(동 직통전화 아님)",
        "phone": "031-8036-8036",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/main.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 문헌공로 45",
      "addressSource": "https://www.osan1365.or.kr/board/board.php?orderby=DESC&p=2&table=mn01_04_02",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "기존 신장동 청사 지도 대조"
    },
    {
      "id": "7576947f4e",
      "name": "오산시 신장2동 행정복지센터",
      "level": "오산시",
      "kind": "행정복지센터",
      "summary": "신장2동 관할 주민의 공공급여 신청·위기가구 상담 및 맞춤형복지 연계 접수창구. 방문 전 관할과 청사 위치 확인.",
      "site": "https://www.osan.go.kr/main.do",
      "phone": "031-8036-8036",
      "source": "https://www.osan.go.kr/main.do",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-X26-128",
          "name": "기초생활보장·차상위 상담",
          "category": "경제·긴급",
          "target": "신장2동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "생계·의료·주거·교육급여, 차상위제도 접수·상담",
          "method": "신장2동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "교육"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-129",
          "name": "긴급복지지원 상담",
          "category": "경제·긴급",
          "target": "신장2동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "위기사유·소득·재산 기준에 따른 긴급 생계·의료·주거 지원 상담",
          "method": "신장2동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-130",
          "name": "맞춤형복지·통합사례관리 연계",
          "category": "사례관리",
          "target": "신장2동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "복지사각지대 발굴·방문상담·통합사례관리 의뢰",
          "method": "신장2동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-131",
          "name": "노인·장애인 공적돌봄 신청",
          "category": "돌봄·생활",
          "target": "신장2동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "돌봄·활동지원·각종 사회보장서비스 신청 안내",
          "method": "신장2동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "돌봄"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-CARE26-008",
          "name": "의료·요양 통합돌봄 신청(돌봄통합지원법)",
          "category": "돌봄·생활",
          "target": "신장2동 주소지 주민 중 노쇠·장애·질병·사고로 의료·요양·돌봄 복합 지원이 필요한 사람(65세 이상 등)",
          "description": "통합돌봄 신청 접수 → 사전조사(접수 5일 이내) → 통합판정조사·종합판정 → 개인별지원계획·통합지원회의 → 서비스 연계·모니터링. 퇴원 직후·장기요양 기각 등은 동의를 받아 직권 신청 가능.",
          "method": "신장2동 행정복지센터 복지담당 방문·우편·팩스 신청. 가족(8촌 이내)·후견인·기관 담당자는 본인 동의 후 신청.",
          "operation": "법·복지부 이용안내 기준 신청 창구. 오산시 전담부서·현재 제공 서비스 범위는 담당창구 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "노인",
              "장애인",
              "질환"
            ],
            "need": [
              "돌봄",
              "의료·건강",
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.mohw.go.kr/menu.es?mid=a60200000000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "보건복지부 통합돌봄 이용안내(신청방법) 기준; 오산시 실제 운영 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-7576947f4e",
        "owner_type": "organization",
        "owner_id": "7576947f4e",
        "dept": "시청 대표전화 경유 · 신장2동 복지담당 연결(동 직통전화 아님)",
        "phone": "031-8036-8036",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/main.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 내삼미로79번길 48, 리더스프라자 3~4층",
      "addressSource": "https://www.fnnews.com/news/202312061505243876",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "2024년 분동 개청 청사"
    },
    {
      "id": "3b1285c6ab",
      "name": "오산시 세마동 행정복지센터",
      "level": "오산시",
      "kind": "행정복지센터",
      "summary": "세마동 관할 주민의 공공급여 신청·위기가구 상담 및 맞춤형복지 연계 접수창구. 방문 전 관할과 청사 위치 확인.",
      "site": "https://www.osan.go.kr/main.do",
      "phone": "031-8036-8036",
      "source": "https://www.osan.go.kr/main.do",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-X26-132",
          "name": "기초생활보장·차상위 상담",
          "category": "경제·긴급",
          "target": "세마동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "생계·의료·주거·교육급여, 차상위제도 접수·상담",
          "method": "세마동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "교육"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-133",
          "name": "긴급복지지원 상담",
          "category": "경제·긴급",
          "target": "세마동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "위기사유·소득·재산 기준에 따른 긴급 생계·의료·주거 지원 상담",
          "method": "세마동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-134",
          "name": "맞춤형복지·통합사례관리 연계",
          "category": "사례관리",
          "target": "세마동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "복지사각지대 발굴·방문상담·통합사례관리 의뢰",
          "method": "세마동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-135",
          "name": "노인·장애인 공적돌봄 신청",
          "category": "돌봄·생활",
          "target": "세마동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "돌봄·활동지원·각종 사회보장서비스 신청 안내",
          "method": "세마동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "돌봄"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-CARE26-009",
          "name": "의료·요양 통합돌봄 신청(돌봄통합지원법)",
          "category": "돌봄·생활",
          "target": "세마동 주소지 주민 중 노쇠·장애·질병·사고로 의료·요양·돌봄 복합 지원이 필요한 사람(65세 이상 등)",
          "description": "통합돌봄 신청 접수 → 사전조사(접수 5일 이내) → 통합판정조사·종합판정 → 개인별지원계획·통합지원회의 → 서비스 연계·모니터링. 퇴원 직후·장기요양 기각 등은 동의를 받아 직권 신청 가능.",
          "method": "세마동 행정복지센터 복지담당 방문·우편·팩스 신청. 가족(8촌 이내)·후견인·기관 담당자는 본인 동의 후 신청.",
          "operation": "법·복지부 이용안내 기준 신청 창구. 오산시 전담부서·현재 제공 서비스 범위는 담당창구 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "노인",
              "장애인",
              "질환"
            ],
            "need": [
              "돌봄",
              "의료·건강",
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.mohw.go.kr/menu.es?mid=a60200000000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "보건복지부 통합돌봄 이용안내(신청방법) 기준; 오산시 실제 운영 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [
            {
              "contact_id": "CON-SVC-CARE26-009",
              "owner_type": "service",
              "owner_id": "SVC-CARE26-009",
              "dept": "세마동 찾아가는 보건복지팀",
              "phone": "031-8036-6328",
              "fax": "",
              "email": "",
              "hours": "",
              "note": "세마동 통합돌봄 대상자 발굴·조사·서비스 연계",
              "source_url": "https://www.osan.go.kr/search/search.jsp",
              "verified_on": "2026-11-25"
            }
          ],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-3b1285c6ab",
        "owner_type": "organization",
        "owner_id": "3b1285c6ab",
        "dept": "시청 대표전화 경유 · 세마동 복지담당 연결(동 직통전화 아님)",
        "phone": "031-8036-8036",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/main.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 독산성로 419",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EC%84%B8%EB%A7%88%EB%8F%99%ED%96%89%EC%A0%95%EB%B3%B5%EC%A7%80%EC%84%BC%ED%84%B0",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "세마동 청사 지도 정보"
    },
    {
      "id": "21e5888d41",
      "name": "오산시 초평동 행정복지센터",
      "level": "오산시",
      "kind": "행정복지센터",
      "summary": "초평동 관할 주민의 공공급여 신청·위기가구 상담 및 맞춤형복지 연계 접수창구. 방문 전 관할과 청사 위치 확인.",
      "site": "https://www.osan.go.kr/main.do",
      "phone": "031-8036-8036",
      "source": "https://www.osan.go.kr/main.do",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-X26-136",
          "name": "기초생활보장·차상위 상담",
          "category": "경제·긴급",
          "target": "초평동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "생계·의료·주거·교육급여, 차상위제도 접수·상담",
          "method": "초평동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "교육"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-137",
          "name": "긴급복지지원 상담",
          "category": "경제·긴급",
          "target": "초평동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "위기사유·소득·재산 기준에 따른 긴급 생계·의료·주거 지원 상담",
          "method": "초평동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-138",
          "name": "맞춤형복지·통합사례관리 연계",
          "category": "사례관리",
          "target": "초평동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "복지사각지대 발굴·방문상담·통합사례관리 의뢰",
          "method": "초평동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-139",
          "name": "노인·장애인 공적돌봄 신청",
          "category": "돌봄·생활",
          "target": "초평동 관할 주민 중 해당 제도 상담이 필요한 가구",
          "description": "돌봄·활동지원·각종 사회보장서비스 신청 안내",
          "method": "초평동 복지담당에 사전 상담 후 방문. 신청인의 주소지 관할과 구비서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "돌봄"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.osan.go.kr/main.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-CARE26-010",
          "name": "의료·요양 통합돌봄 신청(돌봄통합지원법)",
          "category": "돌봄·생활",
          "target": "초평동 주소지 주민 중 노쇠·장애·질병·사고로 의료·요양·돌봄 복합 지원이 필요한 사람(65세 이상 등)",
          "description": "통합돌봄 신청 접수 → 사전조사(접수 5일 이내) → 통합판정조사·종합판정 → 개인별지원계획·통합지원회의 → 서비스 연계·모니터링. 퇴원 직후·장기요양 기각 등은 동의를 받아 직권 신청 가능.",
          "method": "초평동 행정복지센터 복지담당 방문·우편·팩스 신청. 가족(8촌 이내)·후견인·기관 담당자는 본인 동의 후 신청.",
          "operation": "법·복지부 이용안내 기준 신청 창구. 오산시 전담부서·현재 제공 서비스 범위는 담당창구 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "노인",
              "장애인",
              "질환"
            ],
            "need": [
              "돌봄",
              "의료·건강",
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.mohw.go.kr/menu.es?mid=a60200000000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "보건복지부 통합돌봄 이용안내(신청방법) 기준; 오산시 실제 운영 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-21e5888d41",
        "owner_type": "organization",
        "owner_id": "21e5888d41",
        "dept": "시청 대표전화 경유 · 초평동 복지담당 연결(동 직통전화 아님)",
        "phone": "031-8036-8036",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/main.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 초평중앙로 77",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EC%B4%88%ED%8F%89%EB%8F%99%ED%96%89%EC%A0%95%EB%B3%B5%EC%A7%80%EC%84%BC%ED%84%B0",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "2020년 신축 청사 정보; 종전 발안로 주소 사용 금지"
    },
    {
      "id": "3ee436e3b8",
      "name": "오산시 드림스타트",
      "level": "오산시",
      "kind": "아동 통합사례관리",
      "summary": "취약계층 아동과 가족의 건강·발달·양육·교육을 돕는 아동 통합서비스. 시청 일반 복지창구와 구분해 상담.",
      "site": "https://www.osan.go.kr/main.do",
      "phone": "031-8036-8036",
      "source": "https://www.osan.go.kr/main.do",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-00016",
          "name": "취약계층 아동 통합사례관리",
          "category": "가족·아동",
          "target": "지원기준에 해당하는 취약계층 아동·가족",
          "description": "아동통합사례관리, 건강·교육·돌봄·가족서비스",
          "method": "드림스타트 담당자와 초기상담 후 대상·욕구 확인. 지역 복지관·학교·동 복지담당이 의뢰 가능 여부를 먼저 문의.",
          "operation": "기관 문의",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "아동",
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "가족지원",
              "돌봄",
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://m.bokjiro.go.kr/ssis-tem/cms/mob/news/news/1309719_1122.html",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-140",
          "name": "아동 건강·학습·양육 자원 연계",
          "category": "가족지원",
          "target": "취약계층 아동과 보호자; 세부 연령·선정요건은 담당자 확인",
          "description": "아동 발달과 가족 돌봄의 어려움을 함께 확인하고 필요한 지역 서비스를 조정. 모든 아동의 동일 프로그램 이용을 보장하지 않음.",
          "method": "드림스타트 담당자와 기존 이용기관·중복지원·보호자 동의 등을 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "아동",
              "영유아",
              "가족·한부모"
            ],
            "need": [
              "가족지원",
              "교육",
              "돌봄",
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://m.bokjiro.go.kr/ssis-tem/cms/mob/news/news/1309719_1122.html",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-3ee436e3b8",
        "owner_type": "organization",
        "owner_id": "3ee436e3b8",
        "dept": "시청 대표전화 경유 · 드림스타트 담당 연결(직통전화 아님)",
        "phone": "031-8036-8036",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/main.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 성호대로 141, 오산시청 사회복지과 내",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EC%98%A4%EC%82%B0%EC%8B%9C%20%EB%93%9C%EB%A6%BC%EC%8A%A4%ED%83%80%ED%8A%B8%20%EA%B2%BD%EA%B8%B0%EB%8F%84%20%EC%98%A4%EC%82%B0%EC%8B%9C%20%EC%84%B1%ED%98%B8%EB%8C%80%EB%A1%9C%20141%2C%20%EC%98%A4%EC%82%B0%EC%8B%9C%EC%B2%AD%20%EC%82%AC%ED%9A%8C%EB%B3%B5%EC%A7%80%EA%B3%BC%20%EB%82%B4",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "시청 담당부서 주소이며 아동·가족의 실제 상담 장소는 확인 필요"
    },
    {
      "id": "44fd2c2d39",
      "name": "오산시사회복지협의회",
      "level": "오산시",
      "kind": "사회복지협의회",
      "summary": "복지소외계층 발굴과 지역 민간자원 연결을 위한 협력기관. 지역사회보장협의체·자원봉사센터와 구분.",
      "site": "https://www.bokji.net/ssn/bin/13.bokji",
      "phone": "",
      "source": "https://www.gg.go.kr/bbs/boardView.do?bIdx=218024475&bsIdx=496&menuId=3261&page=1",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-X26-141",
          "name": "좋은이웃들·복지사각지대 자원연계 상담",
          "category": "사례관리",
          "target": "공공·민간 지원 연결이 필요한 복지소외 가구",
          "description": "전국 좋은이웃들 안내에서 오산시 수행지역 확인. 지역 수행사업·접수창구·지원 가능 자원은 협의회에 재확인.",
          "method": "복지관 등 의뢰기관이 지역 수행기관과 지원 가능 항목을 사전 협의. 자동 지원금 지급 창구로 해석하지 않음.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구",
              "기관·실무자"
            ],
            "need": [
              "사례관리",
              "소득·생계"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokji.net/ssn/bin/13.bokji",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-142",
          "name": "지역 복지기관 협력·사회공헌 연결",
          "category": "지역참여·자원봉사",
          "target": "지역 복지기관·실무자 및 나눔 참여기관",
          "description": "지역 복지기관 협력과 민간자원 연결 검토. 푸드뱅크 운영기관으로 확인한 것은 아니므로 식품배분을 직접 약속하지 않음.",
          "method": "협의회 공개 연락처·웰인포 기관안내 확인 후 협력 가능 여부 문의.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "기관·실무자"
            ],
            "need": [
              "지역참여·자원봉사"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokji.net/ssn/bin/13.bokji",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-44fd2c2d39",
        "owner_type": "organization",
        "owner_id": "44fd2c2d39",
        "dept": "",
        "phone": "",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gg.go.kr/bbs/boardView.do?bIdx=218024475&bsIdx=496&menuId=3261&page=1",
        "verified_on": ""
      },
      "address": "경기도 오산시 운암로 7, 4층",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EC%98%A4%EC%82%B0%EC%8B%9C%EC%82%AC%ED%9A%8C%EB%B3%B5%EC%A7%80%ED%98%91%EC%9D%98%ED%9A%8C%20%EA%B2%BD%EA%B8%B0%EB%8F%84%20%EC%98%A4%EC%82%B0%EC%8B%9C%20%EC%9A%B4%EC%95%94%EB%A1%9C%207%2C%204%EC%B8%B5",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "협의회 사무국 운영·정확한 호실은 방문 전 재확인"
    },
    {
      "id": "43bb6cecb7",
      "name": "오산시치매안심센터",
      "level": "오산시",
      "kind": "치매 지원기관",
      "summary": "인지저하·치매가 우려되는 주민과 가족의 검사·상담·돌봄 연계 기관. 방문 위치는 보건소에 사전 확인.",
      "site": "https://osan.nid.or.kr/",
      "phone": "031-8036-6611",
      "source": "https://www.osan.go.kr/ostv/cast/viewer/board.do?key=1d70d0e98c9884a631f744996476ce2989f5a89079c35e96cbd016d44babcb3e31740822049d111d",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-X26-143",
          "name": "인지저하 검사·치매 상담",
          "category": "의료·건강",
          "target": "인지저하·치매가 우려되는 주민 및 가족",
          "description": "인지기능 확인과 치매 관련 상담 후 필요한 진료·지역 지원 연결을 검토. 의학적 진단과 지원 자격은 별도 확인.",
          "method": "센터 상담 후 검진 예약·준비서류·관할을 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "노인",
              "가족·한부모"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/ostv/cast/viewer/board.do?key=1d70d0e98c9884a631f744996476ce2989f5a89079c35e96cbd016d44babcb3e31740822049d111d",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-144",
          "name": "치매 가족 돌봄·지역자원 연계",
          "category": "돌봄",
          "target": "치매 환자와 가족·돌봄 제공자",
          "description": "환자와 가족의 돌봄 부담을 확인하고 지역의 관련 지원을 안내. 비용지원은 소득·진단 등 기준 확인 필요.",
          "method": "현재 진단·돌봄 서비스·가족 부담을 정리해 센터에 상담 의뢰.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "노인",
              "가족·한부모"
            ],
            "need": [
              "돌봄",
              "의료·건강",
              "가족지원"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/ostv/cast/viewer/board.do?key=1d70d0e98c9884a631f744996476ce2989f5a89079c35e96cbd016d44babcb3e31740822049d111d",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-43bb6cecb7",
        "owner_type": "organization",
        "owner_id": "43bb6cecb7",
        "dept": "오산시 공식 안내에 기재된 치매안심센터 번호 · 방문 전 위치 확인",
        "phone": "031-8036-6611",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/ostv/cast/viewer/board.do?key=1d70d0e98c9884a631f744996476ce2989f5a89079c35e96cbd016d44babcb3e31740822049d111d",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 오산시 경기대로 307, 중앙동행정복지센터 내",
      "addressSource": "https://hancoma.com/dementia_detail.php?id=101",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "오산시치매안심센터 방문 위치; 입주층·현재 상담실은 전화로 확인"
    },
    {
      "id": "22ca867996",
      "name": "경기도 긴급복지 위기상담 콜센터",
      "level": "경기도",
      "kind": "위기복지 상담",
      "summary": "복지위기 상담·제보를 접수해 시·군 복지창구 및 필요한 자원으로 연결하는 광역 상담체계.",
      "site": "https://www.gg.go.kr/contents/contents.do?ciIdx=1526&menuId=3451",
      "phone": "031-120",
      "source": "https://www.gg.go.kr/contents/contents.do?ciIdx=1526&menuId=3451",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-145",
          "name": "복지위기 상담·지역 지원창구 연결",
          "category": "소득·생계",
          "target": "생계·주거·의료 등 위기상황의 도민",
          "description": "위기상황 상담 후 지역 복지자원과 담당부서 연결. 콜센터 문의만으로 급여·지원금이 확정되지는 않음.",
          "method": "전화 또는 경기도 긴급복지 콜센터 홈페이지 상담신청.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "의료·건강",
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.gg.go.kr/contents/contents.do?ciIdx=1526&menuId=3451",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-22ca867996",
        "owner_type": "organization",
        "owner_id": "22ca867996",
        "dept": "경기도 공식 안내의 위기상담 통합 콜센터",
        "phone": "031-120",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gg.go.kr/contents/contents.do?ciIdx=1526&menuId=3451",
        "verified_on": "2026-10-22"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "긴급복지 콜센터는 전화·온라인 접수창구: 도청 주소를 콜센터 직접 방문처로 안내하지 않음 · 첨부된 주소 표기는 단일 기관의 지도 위치로 사용하지 않음."
    },
    {
      "id": "a500df60f5",
      "name": "경기도정신건강복지센터",
      "level": "경기도",
      "kind": "광역 정신건강기관",
      "summary": "도 단위 정신건강 정보·지역기관 안내·지원사업 체계. 일상 사례관리는 거주지 센터와 우선 협의.",
      "site": "https://www.mentalhealth.or.kr/",
      "phone": "031-212-0435",
      "source": "https://www.mentalhealth.or.kr/MentalBusiness/BusinessContent.asp",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-146",
          "name": "지역 정신건강 기관·치료지원 정보 안내",
          "category": "정신건강",
          "target": "정신건강 서비스가 필요한 도민과 가족",
          "description": "지역 정신건강 기관과 치료지원 정보를 안내. 오산시 주민의 지속 상담·사례관리는 오산시정신건강복지센터를 우선 연결.",
          "method": "광역 홈페이지 시·군 기관안내 확인 후 오산시 담당기관에 상담 의뢰.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "질환",
              "가족·한부모"
            ],
            "need": [
              "정신건강"
            ],
            "form": [
              "정보 제공",
              "상담"
            ],
            "intake": []
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.mentalhealth.or.kr/MentalBusiness/BusinessContent.asp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-147",
          "name": "실무자 교육·광역 정신건강 사업",
          "category": "정신건강",
          "target": "정신건강 유관기관·학교·복지 실무자",
          "description": "정신건강 교육과 광역 사업 자료를 활용하는 실무 협력 자원. 개인의 직접 진료기관은 아님.",
          "method": "교육·행사 공고에서 대상과 신청방법을 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "기관·실무자"
            ],
            "need": [
              "정신건강"
            ],
            "form": [
              "정보 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.mentalhealth.or.kr/MentalBusiness/BusinessContent.asp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-a500df60f5",
        "owner_type": "organization",
        "owner_id": "a500df60f5",
        "dept": "",
        "phone": "031-212-0435",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gg.go.kr/contents/contents.do?ciIdx=987035&menuId=1534188",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 수원시 장안구 수성로245번길 69, 경기도의료원 2층",
      "addressSource": "https://mentalhealth.or.kr/AreaCenter/AC19.asp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "본부 주소; 분소 수원시 팔달구 덕영대로697번길 34 3층"
    },
    {
      "id": "02dc6168b5",
      "name": "경기도재활공학서비스연구지원센터",
      "level": "경기도",
      "kind": "보조기기 전문기관",
      "summary": "장애인의 일상생활·이동·의사소통에 필요한 보조기기 정보와 맞춤 지원을 검토하는 전문기관.",
      "site": "https://www.atrac.or.kr/main/main.html",
      "phone": "031-295-7363",
      "source": "https://www.atrac.or.kr/main/main.html",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-148",
          "name": "보조기기 상담·적합성 검토",
          "category": "의료·건강",
          "target": "보조기기가 필요한 장애인과 가족",
          "description": "신체·생활환경에 맞는 보조기기 상담과 이용방법 안내. 특정 기기의 무상지원은 별도 사업 선정이 필요.",
          "method": "센터 서비스이용방법 확인 후 장애 특성·현재 사용기기·필요활동을 정리해 문의.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "장애인",
              "가족·한부모"
            ],
            "need": [
              "의료·건강",
              "돌봄"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.atrac.or.kr/main/main.html",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-149",
          "name": "장애아동·여성장애인 등 보조기기 지원 공고",
          "category": "돌봄",
          "target": "공고별 요건에 해당하는 장애인·장애아동 가구",
          "description": "기관의 보조기기 지원 공고를 확인하는 자원. 이미 선정결과가 발표된 회차를 모집중으로 보지 않음.",
          "method": "최신 지원사업 공고에서 접수기간·사업지역·추천서류 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "장애인",
              "아동"
            ],
            "need": [
              "돌봄",
              "의료·건강"
            ],
            "form": [
              "현물"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.atrac.or.kr/main/main.html",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-02dc6168b5",
        "owner_type": "organization",
        "owner_id": "02dc6168b5",
        "dept": "",
        "phone": "031-295-7363",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.atrac.or.kr/company/location.html",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 수원시 권선구 서수원로 130, 누림센터 204호",
      "addressSource": "https://www.atrac.or.kr/company/location.html",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "경기도재활공학서비스연구지원센터 수원 거점"
    },
    {
      "id": "95000185ff",
      "name": "경기남부장애인권익옹호기관",
      "level": "경기도",
      "kind": "장애인 권익옹호기관",
      "summary": "장애인 학대·착취 등 인권침해의 보호와 회복을 위한 전문 연계 자원. 현재 관할·직통번호 재확인 필요.",
      "site": "https://www.ggaapd.or.kr/",
      "phone": "031-287-1134",
      "source": "https://ggwf.gg.go.kr/wp-content/uploads/sites/30/2024/12/정책연구-2024-08_경기도-장애인권익옹호기관-운영-현황-및-개선방안.pdf",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "미확인",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-150",
          "name": "장애인 학대·경제적 착취 보호 연계",
          "category": "안전·권리보호",
          "target": "학대·착취·인권침해가 의심되는 장애인과 관련기관",
          "description": "전문기관에 피해 상황과 안전·연락 가능성을 설명해 보호 절차 협의. 현재 공개 홈페이지 접근 제한으로 직접 접수 세부절차 미확인.",
          "method": "공식 권익옹호기관 안내로 관할·연락처를 확인하고 의뢰. 즉각적인 위험은 긴급 보호체계를 우선.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "장애인",
              "기관·실무자"
            ],
            "need": [
              "안전·권리보호",
              "법률·금융"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://ggwf.gg.go.kr/wp-content/uploads/sites/30/2024/12/정책연구-2024-08_경기도-장애인권익옹호기관-운영-현황-및-개선방안.pdf",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-95000185ff",
        "owner_type": "organization",
        "owner_id": "95000185ff",
        "dept": "",
        "phone": "031-287-1134",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://nise.go.kr/onmam/front/M0000099/agency/list.do",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 수원시 권선구 서수원로 130, 누림센터 208호",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EA%B2%BD%EA%B8%B0%EB%82%A8%EB%B6%80%EC%9E%A5%EC%95%A0%EC%9D%B8%EA%B6%8C%EC%9D%B5%EC%98%B9%ED%98%B8%EA%B8%B0%EA%B4%80%20%EA%B2%BD%EA%B8%B0%EB%8F%84%20%EC%88%98%EC%9B%90%EC%8B%9C%20%EA%B6%8C%EC%84%A0%EA%B5%AC%20%EC%84%9C%EC%88%98%EC%9B%90%EB%A1%9C%20130%2C%20%EB%88%84%EB%A6%BC%EC%84%BC%ED%84%B0%20208%ED%98%B8",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "방문 상담은 기관에 사전 문의, 비공개 보호장소와 구분"
    },
    {
      "id": "59d5d046a2",
      "name": "경기도 젠더폭력 통합대응단(마주봄센터)",
      "level": "경기도",
      "kind": "폭력 피해 통합지원",
      "summary": "디지털성범죄·스토킹·교제폭력·아동청소년 성착취 등 복합 피해의 상담·보호·법률·의료 연결 체계.",
      "site": "https://www.gg.go.kr/contents/contents.do?ciIdx=1472&menuId=3302",
      "phone": "",
      "source": "https://www.gg.go.kr/contents/contents.do?ciIdx=1472&menuId=3302",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-151",
          "name": "디지털성범죄 피해 상담·삭제지원 연계",
          "category": "안전·권리보호",
          "target": "디지털성범죄 피해를 겪거나 유포가 우려되는 도민",
          "description": "디지털 피해의 상담·삭제·모니터링 지원창구 연결. 피해자료는 공개 검색창에 입력하지 말고 전문기관의 안전한 접수방법을 따름.",
          "method": "디지털성범죄피해자 원스톱지원센터에 피해상황·안전한 연락방법을 먼저 상담.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "청소년",
              "청년",
              "기관·실무자"
            ],
            "need": [
              "안전·권리보호"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.gg.go.kr/contents/contents.do?ciIdx=1472&menuId=3302",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [
            {
              "contact_id": "CON-SVC-X26-151",
              "owner_type": "service",
              "owner_id": "SVC-X26-151",
              "dept": "디지털성범죄피해자 원스톱지원센터",
              "phone": "1544-9112",
              "fax": "",
              "email": "",
              "hours": "",
              "note": "공개 사업 접수창구",
              "source_url": "https://www.gg.go.kr/contents/contents.do?ciIdx=1472&menuId=3302",
              "verified_on": "2026-10-22"
            }
          ],
          "rounds": []
        },
        {
          "id": "SVC-X26-152",
          "name": "스토킹·교제폭력·성착취 피해 전문 연결",
          "category": "안전·권리보호",
          "target": "스토킹·교제폭력 또는 성착취 피해자",
          "description": "피해유형에 맞춰 보호·수사·법률·의료·자립지원 연결을 검토. 가해자와의 연락 안전성을 먼저 확인.",
          "method": "대응단 공식 안내에서 담당센터 선택. 아동·청소년 성착취 상담은 1551-9116, 스토킹·교제폭력 상담은 1551-9050.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "청소년",
              "청년",
              "위기가구"
            ],
            "need": [
              "안전·권리보호"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.gg.go.kr/contents/contents.do?ciIdx=1472&menuId=3302",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-Y22-011",
          "name": "아동·청소년 성착취 피해대응 전문연계",
          "category": "안전·권리보호",
          "target": "성착취 관련 위험·피해가 의심되는 청소년",
          "description": "아동청소년 성착취 피해 전문 상담·보호·수사 및 자립지원 연계 안내. 피해 유형 확정은 별도.",
          "method": "현재 안전·신고절차 우선, 전문센터 1551-9116 문의",
          "operation": "2026-11-24 재점검: 공식 페이지 본문 확인 불충분(마주봄센터 안내 제목만 확인). 연계 전 담당기관에 직접 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "안전·권리보호",
              "정신건강",
              "고용·자립"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.gg.go.kr/contents/contents.do?ciIdx=1472&menuId=3302",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-24",
            "method": "정부·교육청 공식 안내 검토(실제 접수 별도)",
            "by": "자료 관리자",
            "next": "2026-12-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-Y22-012",
          "name": "스토킹·교제폭력 안전주거·긴급지원",
          "category": "안전·권리보호",
          "target": "스토킹·교제폭력 관련 위기를 겪는 도민",
          "description": "피해자 안전주거·긴급지원과 심리·법률 연계 안내.",
          "method": "현재 안전과 연락 방식 확인, 전문센터 1551-9050 문의",
          "operation": "2026-11-24 재점검: 공식 페이지 본문 확인 불충분(마주봄센터 안내 제목만 확인). 연계 전 담당기관에 직접 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "청년",
              "위기가구"
            ],
            "need": [
              "안전·권리보호",
              "주거",
              "정신건강"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.gg.go.kr/contents/contents.do?ciIdx=1472&menuId=3302",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-24",
            "method": "정부·교육청 공식 안내 검토(실제 접수 별도)",
            "by": "자료 관리자",
            "next": "2026-12-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-59d5d046a2",
        "owner_type": "organization",
        "owner_id": "59d5d046a2",
        "dept": "",
        "phone": "",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gg.go.kr/contents/contents.do?ciIdx=1472&menuId=3302",
        "verified_on": ""
      },
      "address": "경기도 수원시 팔달구 효원로308번길 34, 경기도여성비전센터 3층",
      "addressSource": "https://www.gg.go.kr/myggd/vol197/1_2.php",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "방문상담은 전화예약 후 방문"
    },
    {
      "id": "eac1ed57a3",
      "name": "여성긴급전화1366 경기센터",
      "level": "경기도",
      "kind": "폭력 피해 긴급상담",
      "summary": "폭력 피해 긴급상담과 보호시설 연결을 위한 365일 24시간 상담기관. 일반 가족상담기관과 구분.",
      "site": "https://www.gg.go.kr/contents/contents.do?ciIdx=1470&menuId=3300",
      "phone": "031-1366",
      "source": "https://www.gg.go.kr/contents/contents.do?ciIdx=1470&menuId=3300",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-153",
          "name": "폭력 피해 긴급상담·피난처 연계",
          "category": "안전·권리보호",
          "target": "가정폭력·성폭력 등으로 긴급 보호가 필요한 피해자",
          "description": "긴급상담 후 안전한 보호·전문기관 연결을 검토. 전화·방문 시 가해자가 연락을 확인할 가능성도 함께 상담.",
          "method": "안전한 장소에서 031-1366으로 상담.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구",
              "가족·한부모"
            ],
            "need": [
              "안전·권리보호"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.gg.go.kr/contents/contents.do?ciIdx=1470&menuId=3300",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-eac1ed57a3",
        "owner_type": "organization",
        "owner_id": "eac1ed57a3",
        "dept": "폭력 피해 긴급상담",
        "phone": "031-1366",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gg.go.kr/contents/contents.do?ciIdx=1470&menuId=3300",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 수원시 팔달구 효원로308번길 34, 경기도여성비전센터 3층",
      "addressSource": "https://www.gg.go.kr/myggd/vol197/1_2.php",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "첨부 구글주소 영통로200번길 43과 달리 경기도 공식 공개 방문상담 주소를 적용. 보호시설 위치와 구별하며 방문 전 예약"
    },
    {
      "id": "8da0749d8f",
      "name": "경기남부해바라기센터",
      "level": "경기도",
      "kind": "폭력 피해 통합지원",
      "summary": "아주대학교병원 내 통합형 센터. 성폭력 등 피해의 의료·상담·수사·법률지원 연계. 일반 병원 진료와 구분.",
      "site": "http://www.ggsunflower.or.kr/html/",
      "phone": "031-216-1117",
      "source": "https://www.gg.go.kr/contents/contents.do?ciIdx=1471&menuId=3301",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-154",
          "name": "폭력 피해 의료·상담·수사 지원",
          "category": "안전·권리보호",
          "target": "성폭력 등 피해자 및 보호자",
          "description": "피해유형과 긴급성에 따라 전문 지원을 연결. 긴급 의료·보호가 필요한 상황은 일반 예약 절차를 기다리지 않도록 센터와 먼저 협의.",
          "method": "센터에 안전한 연락·동행 가능 여부를 설명하고 방문 절차를 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "장애인",
              "위기가구"
            ],
            "need": [
              "안전·권리보호",
              "의료·건강"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.gg.go.kr/contents/contents.do?ciIdx=1471&menuId=3301",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-8da0749d8f",
        "owner_type": "organization",
        "owner_id": "8da0749d8f",
        "dept": "경기도 공식 안내의 응급지원 연락처",
        "phone": "031-216-1117",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gg.go.kr/contents/contents.do?ciIdx=1471&menuId=3301",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 수원시 영통구 월드컵로 164, 아주대학교병원 내",
      "addressSource": "https://www.gg.go.kr/contents/contents.do?ciIdx=1471&menuId=3301",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "기존 입력주소·경기도 지원센터 소개 일치"
    },
    {
      "id": "677cdd6ef9",
      "name": "경기해바라기센터(아동)",
      "level": "경기도",
      "kind": "아동 성폭력 피해 지원",
      "summary": "성폭력 피해 아동·청소년 및 지적장애인의 상담·평가·치료지원을 연결하는 아동형 센터. 주간 운영.",
      "site": "http://www.sunflower1375.or.kr/",
      "phone": "031-708-1375",
      "source": "https://www.gg.go.kr/contents/contents.do?ciIdx=1471&menuId=3301",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-155",
          "name": "아동·청소년 성폭력 피해 상담·치료 지원",
          "category": "안전·권리보호",
          "target": "성폭력 피해 아동·청소년·지적장애인과 가족",
          "description": "아동형 전문 지원과 가족상담 연결을 검토. 야간 응급지원과 주간 전문상담의 역할을 구분.",
          "method": "주간 전화상담으로 대상·예약·자료 제출방법 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "장애인",
              "가족·한부모"
            ],
            "need": [
              "안전·권리보호",
              "정신건강"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.gg.go.kr/contents/contents.do?ciIdx=1471&menuId=3301",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-677cdd6ef9",
        "owner_type": "organization",
        "owner_id": "677cdd6ef9",
        "dept": "아동형 센터 상담",
        "phone": "031-708-1375",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gg.go.kr/contents/contents.do?ciIdx=1471&menuId=3301",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 성남시 분당구 판교로 471, 한화빌딩 5층",
      "addressSource": "https://www.gg.go.kr/contents/contents.do?ciIdx=1471&menuId=3301",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "기존 입력주소"
    },
    {
      "id": "44fb6e40f6",
      "name": "아주대학교병원",
      "level": "경기도",
      "kind": "의료기관",
      "summary": "수원 지역 의료 연계 거점 후보. 중증·전문 진료와 진료협력 안내. 실제 진료과·당일 수용·진료의뢰서 필요 여부는 병원 확인.",
      "site": "https://hosp.ajoumc.or.kr/",
      "phone": "1688-6114",
      "source": "https://hosp.ajoumc.or.kr/",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-156",
          "name": "진료예약·전문 진료 연결",
          "category": "의료·건강",
          "target": "진료 연계가 필요한 환자와 가족",
          "description": "진료과·예약·의뢰 절차 확인용 창구. 본 목록은 임상적 병원 배정이나 응급수용 확정 정보가 아님.",
          "method": "대표전화에서 진료협력·예약 안내 확인. 진료기록·의뢰서 등 필요한 서류를 문의.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "질환",
              "장애인"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://hosp.ajoumc.or.kr/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-157",
          "name": "진료지원·돌봄 연계 창구 확인",
          "category": "돌봄",
          "target": "치료·돌봄을 함께 조정해야 하는 환자와 보호자",
          "description": "진료지원부서 또는 담당 의료진에게 돌봄·경제적 어려움을 설명하고 관련 상담 가능 여부를 확인하는 연계 경로. 모든 환자의 지원 이용을 보장하지 않음.",
          "method": "진료팀에 사회사업·퇴원지원 등 관련 상담창구 연결 가능 여부를 문의.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "질환",
              "노인",
              "가족·한부모"
            ],
            "need": [
              "돌봄",
              "의료·건강",
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://hosp.ajoumc.or.kr/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-44fb6e40f6",
        "owner_type": "organization",
        "owner_id": "44fb6e40f6",
        "dept": "병원 대표전화 · 예약·해당 부서 연결",
        "phone": "1688-6114",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://hosp.ajoumc.or.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 수원시 영통구 월드컵로 164",
      "addressSource": "https://www.medical.or.kr/suwon/contentsInfo.do?menu_no=1919&tab_no=1",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "경기도의료원 협력 상급종합병원 주소록"
    },
    {
      "id": "1fbb4aaef9",
      "name": "한림대학교동탄성심병원",
      "level": "경기도",
      "kind": "의료기관",
      "summary": "화성 동탄 지역 의료 연계 거점 후보. 오산 인접권역의 진료·응급진료 안내. 실제 진료과·당일 수용·진료의뢰서 필요 여부는 병원 확인.",
      "site": "https://dongtan.hallym.or.kr/",
      "phone": "1522-2500",
      "source": "https://dongtan.hallym.or.kr/",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-158",
          "name": "진료예약·전문 진료 연결",
          "category": "의료·건강",
          "target": "진료 연계가 필요한 환자와 가족",
          "description": "진료과·예약·의뢰 절차 확인용 창구. 본 목록은 임상적 병원 배정이나 응급수용 확정 정보가 아님.",
          "method": "대표전화에서 진료협력·예약 안내 확인. 진료기록·의뢰서 등 필요한 서류를 문의.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "질환",
              "장애인"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://dongtan.hallym.or.kr/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-159",
          "name": "진료지원·돌봄 연계 창구 확인",
          "category": "돌봄",
          "target": "치료·돌봄을 함께 조정해야 하는 환자와 보호자",
          "description": "진료지원부서 또는 담당 의료진에게 돌봄·경제적 어려움을 설명하고 관련 상담 가능 여부를 확인하는 연계 경로. 모든 환자의 지원 이용을 보장하지 않음.",
          "method": "진료팀에 사회사업·퇴원지원 등 관련 상담창구 연결 가능 여부를 문의.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "질환",
              "노인",
              "가족·한부모"
            ],
            "need": [
              "돌봄",
              "의료·건강",
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://dongtan.hallym.or.kr/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-1fbb4aaef9",
        "owner_type": "organization",
        "owner_id": "1fbb4aaef9",
        "dept": "병원 대표전화 · 예약·해당 부서 연결",
        "phone": "1522-2500",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://dongtan.hallym.or.kr/",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 화성시 큰재봉길 7",
      "addressSource": "https://www.medical.or.kr/suwon/contentsInfo.do?menu_no=1919&tab_no=2",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "한림대학교동탄성심병원(화성시)"
    },
    {
      "id": "be3601ba52",
      "name": "분당서울대학교병원",
      "level": "경기도",
      "kind": "의료기관",
      "summary": "성남 분당 지역 의료 연계 거점 후보. 전문 진료·진료지원부서·가정간호 안내. 실제 진료과·당일 수용·진료의뢰서 필요 여부는 병원 확인.",
      "site": "https://www.snubh.org/index.do",
      "phone": "1588-3369",
      "source": "https://www.snubh.org/index.do",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-160",
          "name": "진료예약·전문 진료 연결",
          "category": "의료·건강",
          "target": "진료 연계가 필요한 환자와 가족",
          "description": "진료과·예약·의뢰 절차 확인용 창구. 본 목록은 임상적 병원 배정이나 응급수용 확정 정보가 아님.",
          "method": "대표전화에서 진료협력·예약 안내 확인. 진료기록·의뢰서 등 필요한 서류를 문의.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "질환",
              "장애인"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.snubh.org/index.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-161",
          "name": "진료지원·돌봄 연계 창구 확인",
          "category": "돌봄",
          "target": "치료·돌봄을 함께 조정해야 하는 환자와 보호자",
          "description": "진료지원부서 또는 담당 의료진에게 돌봄·경제적 어려움을 설명하고 관련 상담 가능 여부를 확인하는 연계 경로. 모든 환자의 지원 이용을 보장하지 않음.",
          "method": "진료팀에 사회사업·퇴원지원 등 관련 상담창구 연결 가능 여부를 문의.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "질환",
              "노인",
              "가족·한부모"
            ],
            "need": [
              "돌봄",
              "의료·건강",
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.snubh.org/index.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-be3601ba52",
        "owner_type": "organization",
        "owner_id": "be3601ba52",
        "dept": "병원 대표전화 · 예약·해당 부서 연결",
        "phone": "1588-3369",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.snubh.org/index.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 성남시 분당구 구미로173번길 82",
      "addressSource": "https://snubh.org/intro/map/road.do",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "병원 공식 오시는길"
    },
    {
      "id": "7bd56a5349",
      "name": "경기도의료원 수원병원",
      "level": "경기도",
      "kind": "의료기관",
      "summary": "수원 지역 의료 연계 거점 후보. 공공보건의료·의료사회복지·취약계층 의료지원. 실제 진료과·당일 수용·진료의뢰서 필요 여부는 병원 확인.",
      "site": "https://www.medical.or.kr/suwon/index.do",
      "phone": "031-888-0114",
      "source": "https://www.medical.or.kr/suwon/index.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-02",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-162",
          "name": "진료예약·전문 진료 연결",
          "category": "의료·건강",
          "target": "진료 연계가 필요한 환자와 가족",
          "description": "진료과·예약·의뢰 절차 확인용 창구. 본 목록은 임상적 병원 배정이나 응급수용 확정 정보가 아님.",
          "method": "대표전화에서 진료협력·예약 안내 확인. 진료기록·의뢰서 등 필요한 서류를 문의.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "질환",
              "장애인"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.medical.or.kr/suwon/index.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-163",
          "name": "의료사회복지 상담·퇴원 후 지역 연계",
          "category": "의료·건강",
          "target": "치료비·돌봄·퇴원계획에 어려움이 있는 환자와 보호자",
          "description": "치료의 경제·심리사회적 어려움, 퇴원·사회복귀 및 외부자원 연결을 상담. 지원금은 별도 심사.",
          "method": "진료 담당자의 의뢰 또는 환자·보호자의 직접 방문 의뢰.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "질환",
              "위기가구"
            ],
            "need": [
              "의료·건강",
              "돌봄",
              "사례관리"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.medical.or.kr/suwon/contentsInfo.do?brd_mgrno=0&menu_no=1159",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [
            {
              "contact_id": "CON-SVC-X26-163",
              "owner_type": "service",
              "owner_id": "SVC-X26-163",
              "dept": "공공사업과 사회사업팀",
              "phone": "031-888-0681",
              "fax": "",
              "email": "",
              "hours": "",
              "note": "공개 사업 접수창구",
              "source_url": "https://www.medical.or.kr/suwon/contentsInfo.do?brd_mgrno=0&menu_no=1159",
              "verified_on": "2026-10-22"
            }
          ],
          "rounds": []
        },
        {
          "id": "SVC-X26-164",
          "name": "취약계층 의료지원 상담",
          "category": "의료·건강",
          "target": "경기도 거주 기초생활수급권자·차상위계층 및 중위소득 65% 이하 저소득층",
          "description": "경기도 거주 수급권자·차상위계층·중위소득 65% 이하 저소득층의 의료비 지원을 상담. 1인당 500만원 범위 안내가 있으나 제외항목·등록·병원별 운영 및 심사를 확인해야 함.",
          "method": "수원병원 공공사업 담당 031-888-0681에 등록·필요서류·지원 가능 여부 문의",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "장애인",
              "질환",
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "가능",
          "source": "https://www.gg.go.kr/bbs/boardView.do?bIdx=216016332&bsIdx=651&menuId=1891&page=1",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-165",
          "name": "장애인 구강진료 상담",
          "category": "의료·건강",
          "target": "해당 사업 상담이 필요한 환자·장애인과 보호자",
          "description": "장애인 구강진료의 대상·예약·비용지원 여부를 해당 센터에 확인.",
          "method": "대표전화에서 해당 사업·센터 연결 후 예약·서류·지원기준 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "장애인",
              "질환",
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.medical.or.kr/suwon/contentsInfo.do?brd_mgrno=0&menu_no=1163",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SCR-20261102-003",
          "name": "외국인근로자 등 의료지원 상담",
          "category": "보건·의료",
          "target": "노숙인·외국인근로자와 자녀·국적 취득 전 결혼이민 여성과 자녀·난민 등",
          "description": "의료보장 사각지대 대상자의 입원진료·당일 외래수술 등 지원을 상담. 근로사실·진료항목·본인부담·심사요건은 공공사업과에서 확인.",
          "method": "공공사업과 사회사업팀 031-888-0681 상담 후 방문",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-11-02",
          "tags": {
            "target": [],
            "need": [
              "의료·건강"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.medical.or.kr/suwon/contentsInfo.do?menu_no=1162",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-7bd56a5349",
        "owner_type": "organization",
        "owner_id": "7bd56a5349",
        "dept": "병원 대표전화 · 예약·해당 부서 연결",
        "phone": "031-888-0114",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.medical.or.kr/suwon/index.do",
        "verified_on": "2026-10-22"
      },
      "address": "경기도 수원시 장안구 수성로245번길 69",
      "addressSource": "https://www.medical.or.kr/suwon/contentsInfo.do?brd_mgrno=0&menu_no=1152",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "경기도의료원 수원병원"
    },
    {
      "id": "4ad5dbe058",
      "name": "대한법률구조공단",
      "level": "민간",
      "kind": "전국 공공 법률기관",
      "summary": "채무·임대차·가사 등 법률문제의 상담과 법률구조 가능 여부를 검토하는 공공기관. 무료 소송지원은 별도 자격심사.",
      "site": "https://www.klac.or.kr/main.do",
      "phone": "132",
      "source": "https://www.klac.or.kr/",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-11-02",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-166",
          "name": "법률상담·법률구조 검토",
          "category": "법률·금융",
          "target": "법률상담이 필요한 주민·취약가구",
          "description": "상담과 소송구조의 대상·비용·절차를 구분해 확인. 본 자료실은 법률판단을 대신하지 않음.",
          "method": "홈페이지 전화·방문·화상상담 안내에서 예약 후 사안별 자료 준비. 경기지역 사무소 관할 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구",
              "기관·실무자"
            ],
            "need": [
              "법률·금융"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.klac.or.kr/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SCR-20261102-002",
          "name": "불법사금융 피해 채무자대리인 지원",
          "category": "법률·금융",
          "target": "불법사금융 채권추심 피해 또는 피해 우려가 있는 사람 등",
          "description": "공단 변호사의 불법추심 대응과 피해 관련 소송대리를 지원. 소송대리는 별도 소득 등 요건 심사.",
          "method": "금융감독원 1332 또는 공단 132 문의. 금융감독원 불법사금융 지킴이 온라인 신청 및 공단 지부·출장소 방문 경로 확인",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-11-02",
          "tags": {
            "target": [],
            "need": [
              "법률·금융",
              "안전·권리보호"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "온라인",
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.korea.kr/multi/visualNewsView.do?newsId=148942971",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-4ad5dbe058",
        "owner_type": "organization",
        "owner_id": "4ad5dbe058",
        "dept": "법률상담 문의",
        "phone": "132",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://moj.go.kr/cvs/2728/subview.do",
        "verified_on": "2026-12-04"
      },
      "address": "경상북도 김천시 혁신2로 26",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EB%8C%80%ED%95%9C%EB%B2%95%EB%A5%A0%EA%B5%AC%EC%A1%B0%EA%B3%B5%EB%8B%A8%20%EA%B2%BD%EC%83%81%EB%B6%81%EB%8F%84%20%EA%B9%80%EC%B2%9C%EC%8B%9C%20%ED%98%81%EC%8B%A02%EB%A1%9C%2026",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "대한법률구조공단 본사 주소; 오산 이용자는 관할 지부·출장소 방문주소를 별도 확인"
    },
    {
      "id": "d39be30c51",
      "name": "신용회복위원회",
      "level": "민간",
      "kind": "전국 공공 채무상담기관",
      "summary": "연체·채무상환 어려움의 채무조정과 재조정·고용·복지 연계 상담기관. 개별 감면·면책을 보장하지 않음.",
      "site": "https://edu.ccrs.or.kr/main.do",
      "phone": "1600-5500",
      "source": "https://edu.ccrs.or.kr/main.do",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-167",
          "name": "채무조정·상환곤란 상담",
          "category": "법률·금융",
          "target": "연체 또는 채무 상환에 어려움이 있는 주민",
          "description": "채무조정 상담을 통해 개인워크아웃·프리워크아웃 등 적합한 절차와 법원 개인회생·파산 연계지원 여부를 안내.",
          "method": "서민금융통합지원센터 신용회복위원회 창구 상담; 세부 자격·서류는 위원회 확인",
          "operation": "공식 사업안내 확인. 실제 접수·지원 여부는 담당기관 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구",
              "청년",
              "중장년"
            ],
            "need": [
              "법률·금융"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.kinfa.or.kr/counselingSupport/centerIntroduction.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-02",
            "method": "공식 공개 사업안내에서 서비스 범위 확인; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2026-12-02"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-d39be30c51",
        "owner_type": "organization",
        "owner_id": "d39be30c51",
        "dept": "공식 안내의 상담번호",
        "phone": "1600-5500",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://edu.ccrs.or.kr/main.do",
        "verified_on": "2026-10-22"
      },
      "address": "서울특별시 중구 세종대로 124, 프레스센터 6층",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EC%8B%A0%EC%9A%A9%ED%9A%8C%EB%B3%B5%EC%9C%84%EC%9B%90%ED%9A%8C%20%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%20%EC%A4%91%EA%B5%AC%20%EC%84%B8%EC%A2%85%EB%8C%80%EB%A1%9C%20124%2C%20%ED%94%84%EB%A0%88%EC%8A%A4%EC%84%BC%ED%84%B0%206%EC%B8%B5",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "중앙권 상담센터 후보 주소; 오산 거주자는 실제 예약된 상담센터 소재지 확인"
    },
    {
      "id": "aa30852634",
      "name": "한국토지주택공사(LH) 마이홈",
      "level": "민간",
      "kind": "전국 공공 주거기관",
      "summary": "공공임대·매입임대·전세임대 등 주거지원 정보와 입주공고 확인 창구. 오산 해당 공급·접수처는 공고별 확인.",
      "site": "https://m.myhome.go.kr/hws/portal/main/selectSimpleSrchDataView.do",
      "phone": "1600-1004",
      "source": "https://m.myhome.go.kr/hws/portal/main/selectSimpleSrchDataView.do",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-168",
          "name": "공공임대·주거복지 정보 상담",
          "category": "주거",
          "target": "주거지원 정보를 확인하려는 무주택·주거취약 주민",
          "description": "거주지역과 가구 조건에 맞는 주거지원 정보를 탐색. 게시된 다른 지역 공고를 오산 신청사업으로 해석하지 않음.",
          "method": "마이홈 지역 검색에서 오산·경기도 선택 후 최신 모집공고의 자격·접수처 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구",
              "청년",
              "노인",
              "장애인"
            ],
            "need": [
              "주거"
            ],
            "form": [
              "정보 제공",
              "상담"
            ],
            "intake": []
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://m.myhome.go.kr/hws/portal/main/selectSimpleSrchDataView.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-aa30852634",
        "owner_type": "organization",
        "owner_id": "aa30852634",
        "dept": "LH 주거상담 콜센터",
        "phone": "1600-1004",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://m.myhome.go.kr/hws/portal/main/selectSimpleSrchDataView.do",
        "verified_on": "2026-10-22"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "LH 마이홈은 전국 온라인·전화 주거상담체계: 서울지역본부 주소는 오산 방문 상담센터가 아님 · 첨부된 주소 표기는 단일 기관의 지도 위치로 사용하지 않음."
    },
    {
      "id": "f5cda30b9e",
      "name": "한국사회보장정보원 복지로",
      "level": "민간",
      "kind": "전국 공공 복지정보체계",
      "summary": "공공·지자체·민간 복지서비스 검색과 도움요청·온라인 신청 안내. 실제 제공기관과 신청방법은 서비스마다 다름.",
      "site": "https://www.bokjiro.go.kr/ssis-tbu/",
      "phone": "1566-0313",
      "source": "https://www.bokjiro.go.kr/ssis-tbu/",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-169",
          "name": "복지서비스 검색·신청창구 확인",
          "category": "사례관리",
          "target": "복지정보가 필요한 주민과 사례관리 실무자",
          "description": "서비스 검색에서 대상·지역·제공기관·신청방법 확인. 검색 결과만으로 수급·지원 가능 여부를 확정하지 않음.",
          "method": "복지로 서비스 찾기에서 해당 지역·욕구 선택 후 제공기관의 최신 안내를 대조.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구",
              "기관·실무자"
            ],
            "need": [
              "사례관리",
              "소득·생계"
            ],
            "form": [
              "정보 제공"
            ],
            "intake": [
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000086",
          "name": "(북한이탈주민) 탈북청소년 교육지원",
          "category": "보건·의료",
          "target": "다문화·탈북민 등(세부 자격은 공식 안내 확인)",
          "description": "탈북청소년의 학교생활 적응 지원을 통해 대한민국의 건강한 구성원으로 자립할 수 있도록 지원합니다.",
          "method": "담당: 통일부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "다문화"
            ],
            "need": [
              "의료·건강",
              "교육",
              "고용·자립"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000086&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00000086) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003268",
          "name": "가정위탁아동 상해보험료 지원",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "가정위탁아동에 대해 상해보험을 가입하여 아동의 보호를 증진하고 위탁가정의 심리적, 경제적 부담을 완화합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "가족·한부모"
            ],
            "need": [
              "소득·생계",
              "의료·건강",
              "정신건강",
              "가족지원"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003268&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00003268) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001072",
          "name": "가정폭력·성폭력 등 폭력 피해자 무료법률지원",
          "category": "법률·금융",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "가정폭력 및 성폭력, 스토킹, 교제폭력 피해자 대상 무료법률지원을 통해 권익을 보호합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "법률·금융",
              "안전·권리보호"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001072&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001072) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001077",
          "name": "가정폭력상담소 운영지원",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "가정폭력 스토킹, 교제폭력의 피해자를 상담하고 임시보호하며, 의료기관, 법률기관, 피해자 보호시설로 인도합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "의료·건강",
              "정신건강",
              "법률·금융",
              "안전·권리보호"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001077&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001077) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001105",
          "name": "가정폭력피해자 치료회복 프로그램 및 의료비지원",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "가정폭력피해자 등의 정신적, 육체적 회복을 위한 프로그램을 제공하고 의료비를 지원합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구",
              "질환"
            ],
            "need": [
              "의료·건강",
              "정신건강",
              "안전·권리보호"
            ],
            "form": [
              "현금",
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001105&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001105) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001089",
          "name": "교육급여(맞춤형 급여)",
          "category": "경제·긴급",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "생계유지 능력이 없거나 생활이 어려운 자에게 필요한 교육급여를 지급하여 빈곤층 교육비 부담을 경감하고 실질적인 교육기회를 보장합니다.",
          "method": "담당: 교육부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "교육"
            ],
            "form": [
              "현금",
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001089&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001089) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003229",
          "name": "긴급복지 사회복지시설이용지원",
          "category": "경제·긴급",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "생계곤란 등의 위기상황에 처하여 도움이 필요한 사람을 일시적으로 신속하게 지원함으로써 이들이 위기상황에서 벗어나도록 합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "돌봄",
              "안전·권리보호"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003229&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00003229) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001162",
          "name": "긴급복지 연료비 및 전기요금",
          "category": "경제·긴급",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "긴급복지 주지원(생계지원, 주거지원)을 받는 가구 중 위기상황을 극복하기 위해 연료비나 전기요금 지원이 필요한 경우 부가적으로 지원합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "안전·권리보호"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001162&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001162) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001160",
          "name": "노숙자 등 알코올중독자 사례관리 사업",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "중독관리통합지원센터를 통해 알코올 사용장애가 있는 노숙인 등의 자활을 위한 상담, 치료, 재활 지원 서비스를 제공합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구",
              "장애인",
              "질환"
            ],
            "need": [
              "의료·건강",
              "정신건강"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001160&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001160) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001060",
          "name": "대학생 근로장학금 지원",
          "category": "교육·청소년",
          "target": "다문화·탈북민, 다자녀, 보훈대상자, 장애인, 저소득 등(세부 자격은 공식 안내 확인)",
          "description": "저소득층 대학생에게 근로 기회를 제공하고 그에 따른 대가(장학금)를 지급하여 안정적인 학업 여건을 조성합니다.",
          "method": "담당: 교육부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "청년",
              "다문화",
              "위기가구",
              "장애인"
            ],
            "need": [
              "교육"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001060&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001060) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005031",
          "name": "발달장애인 긴급돌봄사업",
          "category": "정신건강",
          "target": "장애인 등(세부 자격은 공식 안내 확인)",
          "description": "보호자의 긴급한 상황(입원, 경조사, 심리적 소진 등)으로 긴급돌봄이 필요한 발달장애인에게 일시적 돌봄을 지원합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2023-03-29). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구",
              "장애인"
            ],
            "need": [
              "정신건강",
              "돌봄",
              "안전·권리보호"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005031&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00005031) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000064",
          "name": "발달장애인 부모상담지원사업",
          "category": "보건·의료",
          "target": "장애인 등(세부 자격은 공식 안내 확인)",
          "description": "발달장애인 부모에게 발달장애인의 양육과 부양에 따른 심리적 부담 완화 및 가족기능 향상 도모를 위한 전문 심리상담을 지원합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "가족·한부모",
              "장애인"
            ],
            "need": [
              "의료·건강",
              "정신건강",
              "돌봄",
              "가족지원"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000064&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00000064) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003275",
          "name": "범죄피해자에 대한 경제적 지원 사업",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "범죄피해자자에 대해 치료, 생계비, 학자금, 긴급생활안정비, 장례비 지급 등을 통해 범죄피해자의 피해회복 및 재활에 기여합니다.",
          "method": "담당: 대검찰청. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구",
              "질환"
            ],
            "need": [
              "소득·생계",
              "의료·건강",
              "정신건강",
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003275&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00003275) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006311",
          "name": "법문화교육(교육센터)",
          "category": "교육·청소년",
          "target": "다문화·탈북민, 장애인 등(세부 자격은 공식 안내 확인)",
          "description": "다문화가족, 북한이탈주민, 장애인, 농업인, 청소년 등에 맞춤형, 체험형 법교육 프로그램을 진행합니다.",
          "method": "담당: 법무부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-06-08). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "가족·한부모",
              "다문화",
              "장애인"
            ],
            "need": [
              "교육",
              "법률·금융",
              "가족지원"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006311&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00006311) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001132",
          "name": "생계급여(맞춤형 급여)",
          "category": "경제·긴급",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "생활이 어려운 사람에게 필요한 급여를 실시하여 최저생활을 보장하고 자활을 돕습니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001132&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001132) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001076",
          "name": "서민금융 활성화 지원(햇살론youth 보증사업)",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "금융취약계층인 대학생, 청년의 금융애로를 해소하여 학업 및 취업에 전념, 향후 제도권 금융으로 안착할 수 있도록 지원합니다.",
          "method": "담당: 금융위원회. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "청년"
            ],
            "need": [
              "소득·생계",
              "교육",
              "고용·자립",
              "법률·금융"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001076&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001076) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006312",
          "name": "성매매 방지 및 피해자 지원",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "성매매피해자 지원기관(90개소)을 통해 상담, 의료, 법률, 직업훈련 등을 피해회복 및 자립 자활 등 통합적 지원을 통하여 성매매로의 재유입 방지 및 사회복귀를 지원합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-06-08). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "의료·건강",
              "정신건강",
              "고용·자립"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006312&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00006312) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001139",
          "name": "성매매 피해아동청소년 통합지원",
          "category": "돌봄·생활",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "성매매 피해아동 청소년에게 피해를 입은 때부터 성인이 될 때까지 종합서비스를 제공하여 청소년의 원활한 사회복귀를 지원합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "돌봄",
              "안전·권리보호"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001139&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001139) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006302",
          "name": "성착취 피해 아동·청소년 퇴소자립지원수당",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "미성년 성착취 피해자에게 ‘퇴소 자립지원수당’을 지원, 성매매 재유입 방지 및 안정적 사회복귀 등 성공적 자립을 지원합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-06-05). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "고용·자립",
              "법률·금융",
              "안전·권리보호"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006302&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00006302) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001166",
          "name": "성폭력피해자 지원사업",
          "category": "주거",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "심리, 정서, 신체적으로 위기상태에 있는 성폭력 피해자에게 상담, 의료, 법률, 보호, 숙식제공 등의 서비스를 제공하여 피해 회복을 지원합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "주거",
              "의료·건강",
              "정신건강",
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001166&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001166) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000076",
          "name": "스포츠강좌이용권",
          "category": "경제·긴급",
          "target": "저소득, 한부모·조손 등(세부 자격은 공식 안내 확인)",
          "description": "저소득층 유청소년에게 지속적인 스포츠 활동 기회를 보장하여 체력향상과 건전한 여가활동을 지원합니다.",
          "method": "담당: 문화체육관광부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "가족·한부모",
              "위기가구"
            ],
            "need": [],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000076&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00000076) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001146",
          "name": "시설 퇴소청소년 자립지원수당 지급",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "청소년쉼터 퇴소 및 청소년자립지원관 사례관리 중 또는 사례관리가 종료된 청소년에게 자립지원수당을 지급하여 안정적인 자립기반 마련을 지원합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "소득·생계",
              "주거",
              "돌봄",
              "고용·자립"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001146&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001146) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006237",
          "name": "안부살핌 우편서비스 사업",
          "category": "안전·권리보호",
          "target": "장애인, 저소득, 한부모·조손 등(세부 자격은 공식 안내 확인)",
          "description": "1인 가구 증가, 사회적 관계망 약화 등 사회적 고립가구에 대한 선제적 발굴을 통한 신속한 대응과 지원으로 촘촘한 복지안전망을 구축하고자 합니다.",
          "method": "담당: 행정안전부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-04-02). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "가족·한부모",
              "위기가구",
              "장애인"
            ],
            "need": [
              "안전·권리보호"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006237&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00006237) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001084",
          "name": "여성긴급전화 1366센터 운영 지원",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "가정폭력 성폭력 스토킹 등 폭력 피해자에 대해 신고접수 및 긴급상담, 관련 기관 및 시설과의 연계, 피해자에 대해 긴급구조를 지원합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "의료·건강",
              "정신건강",
              "법률·금융",
              "안전·권리보호"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001084&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001084) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006246",
          "name": "우수고등학교 해외유학 장학금(드림장학금)",
          "category": "경제·긴급",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "학업에 대한 의지와 열정이 있는 저소득층 우수 고등학생에게 해외유학 기회를 제공하여 글로벌 인재로의 성장을 지원합니다.",
          "method": "담당: 교육부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-04-10). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "교육",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006246&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00006246) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006301",
          "name": "위기청년(가족돌봄, 고립은둔) 전담 지원사업",
          "category": "돌봄·생활",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "청년들에게 공정한 출발 기회 제공하고, 위기청년 조기 발굴 및 회복과 자립을 지원합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-06-05). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청년",
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "돌봄",
              "고용·자립",
              "안전·권리보호",
              "가족지원"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006301&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00006301) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001114",
          "name": "이주배경 청소년 지원",
          "category": "정신건강",
          "target": "다문화·탈북민 등(세부 자격은 공식 안내 확인)",
          "description": "다문화가족의 청소년과 국내로 이주해 온 청소년들이 우리 사회에 잘 적응할 수 있도록 상담과 진로지원 프로그램 등을 실시합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "가족·한부모",
              "다문화"
            ],
            "need": [
              "정신건강",
              "가족지원"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001114&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001114) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005411",
          "name": "일상돌봄 서비스 사업",
          "category": "보건·의료",
          "target": "한부모·조손 등(세부 자격은 공식 안내 확인)",
          "description": "일상생활에 돌봄이 필요한 중장년과 가족돌봄청년에게 일상생활의 어려움을 해소할 수 있도록 맞춤형 사회서비스를 통합 제공합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2024-01-05). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청년",
              "가족·한부모"
            ],
            "need": [
              "의료·건강",
              "정신건강",
              "돌봄",
              "가족지원"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005411&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00005411) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003270",
          "name": "입양·가정위탁아동 심리치료 지원",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "국내입양, 가정위탁아동 중 과잉행동장애(ADHD), 정서불안장애 등으로 인해 상담, 치료가 필요한 아동의 심리정서 검사, 치료비를 지원합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "가족·한부모",
              "장애인",
              "질환"
            ],
            "need": [
              "소득·생계",
              "의료·건강",
              "정신건강",
              "법률·금융"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003270&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00003270) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006307",
          "name": "자립지원 전담기관 운영",
          "category": "돌봄·생활",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "자립준비청년의 안정적인 자립 지원을 위해 자립준비청년대상 사후관리 및 자립지원 통합서비스 제공, 자립 교육을 지원합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-06-08). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청년"
            ],
            "need": [
              "돌봄",
              "교육",
              "고용·자립"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006307&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00006307) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000100",
          "name": "자산형성지원사업(희망저축계좌Ⅰ, Ⅱ)",
          "category": "경제·긴급",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "희망저축계좌를 통해 일하는 생계 의료 주거 교육급여 수급가구 및 차상위계층이 자활에 필요한 자산을 형성할 수 있도록 지원합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "의료·건강",
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000100&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00000100) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006331",
          "name": "자살예방센터 운영",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "지역별 자살의 특성과 욕구에 적합한 서비스가 제공될 수 있도록 지역 내 유관기관 간 연계, 서비스 체계 구축 마련, 고위험군 발굴 개입 사후관리 등을 통해 자살예방을 도모합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-06-22). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [],
            "need": [
              "의료·건강",
              "정신건강",
              "안전·권리보호"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006331&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00006331) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004669",
          "name": "재외국민긴급지원비",
          "category": "교육·청소년",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "해외에서의 사건, 사고로부터 재외국민을 긴급히 보호할 필요가 있는 경우, 영사조력 과정의 비용을 지원합니다.",
          "method": "담당: 외교부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2022-06-07). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "다문화",
              "위기가구"
            ],
            "need": [
              "교육",
              "안전·권리보호"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004669&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00004669) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006316",
          "name": "전문기술인재장학금",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "취업역량 개발노력이 우수한 전문대 학생이 안정적으로 학업 및 자기개발에 정진할 수 있도록 지원합니다.",
          "method": "담당: 교육부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-06-10). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "소득·생계",
              "교육",
              "고용·자립",
              "법률·금융"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006316&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00006316) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005567",
          "name": "정신건강 심리상담 바우처사업",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "우울 불안 등 정서적 어려움으로 인해 심리상담이 필요한 국민에게 전문적인 심리상담 서비스를 제공합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2024-06-26). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [],
            "need": [
              "의료·건강",
              "정신건강"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005567&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00005567) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003169",
          "name": "정신건강복지센터 운영",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "일반인은 물론 아동&middot;청소년에게 발생할 수 있는 정신건강문제의 예방, 조기발견 및 상담, 치료, 재활을 통해 사회복귀를 도모합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "질환"
            ],
            "need": [
              "의료·건강",
              "정신건강"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003169&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00003169) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000896",
          "name": "중독관리통합지원센터 지원",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "중독관리통합지원센터를 설치 운영하여 통합적인 문제 음주자 및 알코올 등 중독자 관리체계를 구축하고, 중독자 조기발견 상담 치료 재활 및 사회로의 복귀를 지원합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "질환"
            ],
            "need": [
              "의료·건강",
              "정신건강"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000896&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00000896) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001141",
          "name": "지역사회 청소년통합지원체계(청소년안전망)",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "학업중단, 가출, 인터넷 중독 등 위기에 처한 청소년의 건강한 성장과 복지증진을 위해 상담 보호 교육 자립 등 맞춤형 서비스를 제공합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "위기가구",
              "질환"
            ],
            "need": [
              "의료·건강",
              "정신건강",
              "돌봄",
              "교육"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001141&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001141) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001070",
          "name": "척수장애인재활훈련지원",
          "category": "보건·의료",
          "target": "장애인 등(세부 자격은 공식 안내 확인)",
          "description": "척수장애인에게 사회 심리 재활, 동료 상담가 파견, 지역사회 복귀훈련 등 재활프로그램을 지원합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "장애인",
              "질환"
            ],
            "need": [
              "의료·건강",
              "정신건강"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001070&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001070) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001178",
          "name": "청소년 발달장애인 방과후활동서비스",
          "category": "돌봄·생활",
          "target": "장애인 등(세부 자격은 공식 안내 확인)",
          "description": "만 6세 이상~만 18세 미만의 청소년 발달장애인이 방과후에도 돌봄을 지원받을 수 있도록 방과후활동 이용권을 지급합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "장애인"
            ],
            "need": [
              "돌봄"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001178&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001178) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003254",
          "name": "청소년방과후아카데미운영지원",
          "category": "보건·의료",
          "target": "다문화·탈북민, 다자녀, 장애인, 저소득, 한부모·조손 등(세부 자격은 공식 안내 확인)",
          "description": "방과후 돌봄이 필요한 취약계층 청소년에게 체험활동, 학습지원, 급식, 상담 등 종합서비스 제공을 통한 건강한 성장과 자립을 지원합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "가족·한부모",
              "다문화",
              "위기가구",
              "장애인"
            ],
            "need": [
              "의료·건강",
              "정신건강",
              "돌봄",
              "교육"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003254&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00003254) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000751",
          "name": "청소년복지시설 운영 지원",
          "category": "정신건강",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "가정 밖 청소년을 보호하고 상담, 교육문화활동 지원을 통해 비행, 탈선을 예방하여 가정복귀와 사회적응을 돕습니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "정신건강",
              "돌봄",
              "교육"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000751&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00000751) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005023",
          "name": "청소년부모 아동양육비 지원사업",
          "category": "돌봄·생활",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "저소득 청소년부모 가구에 아동양육비를 지원하여 자녀양육 부담을 경감하고 생활의 안정을 도모합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2023-03-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "위기가구"
            ],
            "need": [
              "돌봄"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005023&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00005023) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003246",
          "name": "청소년산모 임신·출산 의료비 지원",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "청소년산모에게 임신 및 출산에 필요한 의료비를 지원하여 청소년산모와 태아의 건강증진을 돕습니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "청소년",
              "질환"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003246&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00003246) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003204",
          "name": "청소년상담1388 온라인상담",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "청소년이 언제 어디서나 편리하게 이용할 수 있는 사이버 상담 제공으로 폭력, 중독, 자살, 우울 등 청소년 문제 해결을 지원합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "질환"
            ],
            "need": [
              "의료·건강",
              "정신건강",
              "돌봄",
              "안전·권리보호"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003204&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00003204) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003236",
          "name": "청소년상담1388 전화상담",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "365일 24시간 연중 상시 이용가능한 비대면 청소년상담채널 운영으로 청소년 고민해소 지원 및 위기청소년을 조기발견합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "위기가구"
            ],
            "need": [
              "의료·건강",
              "정신건강",
              "돌봄",
              "안전·권리보호"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003236&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00003236) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00004650",
          "name": "청소년성문화센터설치운영",
          "category": "교육·청소년",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "아동ㆍ청소년이 다양한 도구와 매체를 활용하여 자기 주도적으로 학습할 수 있는 상설 성교육 공간을 구축, 운영합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-04). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "교육"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00004650&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00004650) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003185",
          "name": "청소년치료재활센터 운영",
          "category": "보건·의료",
          "target": "저소득, 한부모·조손 등(세부 자격은 공식 안내 확인)",
          "description": "정서 행동에 어려움을 겪는 만 9~18세 청소년을 대상으로 종합적 전문적 치유재활 서비스를 제공하는 거주형 기숙치유시설을 운영하여 청소년의 일상생활 영위 및 건강한 성장을 지원합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "가족·한부모",
              "위기가구",
              "질환"
            ],
            "need": [
              "의료·건강",
              "정신건강",
              "돌봄",
              "교육"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003185&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00003185) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000078",
          "name": "청소년특별지원",
          "category": "보건·의료",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "사회 경제적으로 어려움을 겪는 위기청소년에게 생활비 치료비 학업지원비 심리검사 상담비 등 지원으로 건강한 성장 지원합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "위기가구",
              "질환"
            ],
            "need": [
              "의료·건강",
              "정신건강",
              "교육",
              "고용·자립"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000078&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00000078) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001109",
          "name": "청소년한부모 아동양육 및 자립지원",
          "category": "돌봄·생활",
          "target": "한부모·조손 등(세부 자격은 공식 안내 확인)",
          "description": "청소년한부모 가정의 자녀 양육환경을 개선하고 자립기반 마련을 지원합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "돌봄",
              "교육",
              "고용·자립",
              "가족지원"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001109&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001109) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001101",
          "name": "폭력피해자 주거지원 사업",
          "category": "주거",
          "target": "장애인 등(세부 자격은 공식 안내 확인)",
          "description": "가정폭력, 성폭력 등 폭력피해자들의 자립을 지원하고 사회 적응 여건을 조성하고자, 폭력 피해여성과 그 가족들이 공동으로 생활할 수 있는 주거 공간을 제공합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "가족·한부모",
              "위기가구",
              "장애인"
            ],
            "need": [
              "주거",
              "고용·자립",
              "안전·권리보호",
              "가족지원"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001101&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001101) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000948",
          "name": "학교 밖 청소년 지원",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "학교 밖 청소년의 개인적 수요와 특성을 고려한 상담, 교육, 직업체험 및 취업, 자립지원 프로그램을 제공하여 건강한 사회구성원으로 성장하도록 지원합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "의료·건강",
              "정신건강",
              "교육",
              "고용·자립"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000948&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00000948) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001180",
          "name": "학대피해아동 쉼터 설치 및 운영",
          "category": "주거",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "학대피해아동에게 보호와 치료, 양육서비스 등을 제공함으로써 심신의 회복과 원가정 복귀를 지원합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "질환"
            ],
            "need": [
              "주거",
              "의료·건강",
              "정신건강",
              "돌봄"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001180&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001180) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00006284",
          "name": "한부모가족 공동 생활가정형(매입임대) 주거지원",
          "category": "경제·긴급",
          "target": "한부모·조손 등(세부 자격은 공식 안내 확인)",
          "description": "저소득 무주택 한부모가족의 주거로 인한 심리적 경제적 부담을 덜고 저렴한 월세로 자립을 준비할 수 있도록 지원합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2026-05-27). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "정신건강",
              "고용·자립"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006284&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00006284) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001112",
          "name": "긴급복지 교육지원",
          "category": "경제·긴급",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "생계곤란 등의 위기상황에 처하여 도움이 필요한 긴급복지(생계지원, 주거지원, 사회복지시설 이용지원)를 받는 대상자 중 부가지원인 교육지원이 필요하다고 인정되는 초･중･고등학교 입학생 또는 재학생을 지원합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "교육",
              "안전·권리보호"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001112&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001112) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003180",
          "name": "긴급복지 생계지원",
          "category": "경제·긴급",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "생계곤란 등의 위기상황에 처하여 도움이 필요한 사람을 일시적으로 신속하게 지원함으로써 위기상황에서 벗어나도록 합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "안전·권리보호"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003180&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00003180) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003179",
          "name": "긴급복지 의료지원",
          "category": "보건·의료",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "수술 또는 입원이 필요한 중한 질병 또는 부상으로 당해 의료비를 감당하기 곤란한 사람에게 의료비 및 약제비를 지원함으로써 위기상황에서 벗어날 수 있도록 합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구",
              "질환"
            ],
            "need": [
              "의료·건강",
              "안전·권리보호"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003179&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00003179) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000892",
          "name": "긴급복지 장제비지원",
          "category": "경제·긴급",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "생계곤란 등의 위기상황에 처하여 도움이 필요해 긴급복지 주지원(생계, 의료, 주거, 사회복지시설 이용지원)을 받는 긴급지원대상자(가구구성원 포함)가 사망한 경우 장제에 필요한 비용을 지원합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "의료·건강",
              "안전·권리보호"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000892&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00000892) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00000917",
          "name": "긴급복지 주거지원",
          "category": "경제·긴급",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "생계곤란 등의 위기상황에 처하여 도움이 필요한 경우 일시적으로 신속하게 지원함으로써 위기상황에서 벗어날 수 있도록 지원합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "안전·권리보호"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00000917&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00000917) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003178",
          "name": "긴급복지 해산비지원",
          "category": "경제·긴급",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "생계곤란 등의 위기상황에 처하여 도움이 필요한 긴급복지 주지원(생계,주거,의료,시설이용) 중인 대상자(가구구구성원 포함) 중 조산(助産) 및 분만 후의 필요한 조치와 보호를 위해 해산비를 지원합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "의료·건강",
              "안전·권리보호"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003178&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00003178) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001175",
          "name": "자립준비청년 자립수당 지급",
          "category": "경제·긴급",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "자립준비청년(보호종료아동)에게 자립수당을 지급하여 보호종료 후 경제적 부담을 완화하고 복지향상을 통해 안정적 사회정착 및 성공적 자립을 지원합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청년"
            ],
            "need": [
              "소득·생계",
              "고용·자립"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001175&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001175) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00005445",
          "name": "자립준비청년(보호종료아동) 자립정착금 지원",
          "category": "돌봄·생활",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "아동복지시설 및 가정위탁보호아동이 퇴소 또는 위탁종료 시 경제적 지원을 통해 안정적인 사회정착을 도모합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2024-05-21). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청년",
              "가족·한부모"
            ],
            "need": [
              "돌봄",
              "고용·자립",
              "가족지원"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005445&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00005445) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003247",
          "name": "재난적의료비 지원 사업",
          "category": "보건·의료",
          "target": "저소득 등(세부 자격은 공식 안내 확인)",
          "description": "질병 부상 등으로 가구의 부담능력을 넘어서는 과도한 의료비로 인한 경제적 부담을 겪는 가구에 의료비를 지원합니다.",
          "method": "담당: 보건복지부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "위기가구",
              "질환"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003247&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00003247) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00003200",
          "name": "청소년동반자프로그램 운영",
          "category": "보건·의료",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "위기 청소년을 대상으로 전문가가 찾아가서 심층상담을 하고, 청소년 동반자 프로그램을 통해 심리적 정서적 지지를 얻을 수 있도록 지원합니다.",
          "method": "담당: 성평등가족부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "위기가구"
            ],
            "need": [
              "의료·건강",
              "정신건강",
              "돌봄",
              "안전·권리보호"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003200&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00003200) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SSIS-WLF00001172",
          "name": "취업취약계층 고용지원 사업",
          "category": "정신건강",
          "target": "세부 자격은 복지로 상세 안내 확인",
          "description": "취업에 어려움을 겪는 취약계층에게 전문심리상담과 집단상담, 취업특강 등 구직자 취업역량강화 프로그램을 제공하여 자신감 회복, 직업선택, 구직기술 향상 등을 효과적으로 지원합니다.",
          "method": "담당: 고용노동부. 세부 신청 절차는 복지로 상세 안내 확인.",
          "operation": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 등록정보 확인(2026-11-24, 원문 최종수정 2021-09-03). 현재 접수·예산·선정은 담당부서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [],
            "need": [
              "정신건강",
              "교육",
              "고용·자립"
            ],
            "form": [],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001172&wlfareInfoReldBztpCd=01",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공공데이터포털 한국사회보장정보원 중앙부처복지서비스 API 등록정보(WLF00001172) 대조; 실제 접수·예산·선정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-f5cda30b9e",
        "owner_type": "organization",
        "owner_id": "f5cda30b9e",
        "dept": "누리집 이용문의",
        "phone": "1566-0313",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.bokjiro.go.kr/ssis-tbu/twatwa/wlfareNw/selectWlfareNwSubMain.do?dmMnuParam=MTWAT00081",
        "verified_on": "2026-12-04"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "복지로는 온라인 복지정보·신청 포털: 남산스퀘어 건물은 이용자 방문접수처로 확인되지 않음 · 첨부된 주소 표기는 단일 기관의 지도 위치로 사용하지 않음."
    },
    {
      "id": "652b6177a3",
      "name": "한국사회복지협의회",
      "level": "민간",
      "kind": "사회복지협의회",
      "summary": "좋은이웃들·전국푸드뱅크 등 지역자원 연결을 위한 전국 지원체계. 개인 지원은 지역 수행기관과 확인.",
      "site": "https://www.bokji.net/ssn/bin/13.bokji",
      "phone": "",
      "source": "https://www.bokji.net/ssn/bin/13.bokji",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-170",
          "name": "좋은이웃들 지역 수행기관 연결",
          "category": "사례관리",
          "target": "복지소외 가구·의뢰기관",
          "description": "지역 발굴·민간자원 연결체계. 오산 지역 수행기관과 접수·지원 가능 항목을 협의.",
          "method": "홈페이지의 지역 수행기관 안내에서 오산시 확인 후 사전 상담.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구",
              "기관·실무자"
            ],
            "need": [
              "사례관리",
              "소득·생계"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.bokji.net/ssn/bin/13.bokji",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-171",
          "name": "기부식품·생활용품 이용 안내",
          "category": "소득·생계",
          "target": "식생활·생활물품 지원 상담이 필요한 가구",
          "description": "전국푸드뱅크 이용안내에서 지역 이용 절차와 자원 확인. 본부 직접 배송이나 식품 지원을 보장하지 않음.",
          "method": "거주지 동 복지담당·지역 푸드뱅크에 이용대상·제공량·수령방법 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구"
            ],
            "need": [
              "소득·생계"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.foodbank1377.org/guide/useInfo.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-652b6177a3",
        "owner_type": "organization",
        "owner_id": "652b6177a3",
        "dept": "",
        "phone": "",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.bokji.net/ssn/bin/13.bokji",
        "verified_on": ""
      },
      "address": "서울특별시 마포구 만리재로 14, 한국사회복지회관 5층",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%ED%95%9C%EA%B5%AD%EC%82%AC%ED%9A%8C%EB%B3%B5%EC%A7%80%ED%98%91%EC%9D%98%ED%9A%8C%20%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%20%EB%A7%88%ED%8F%AC%EA%B5%AC%20%EB%A7%8C%EB%A6%AC%EC%9E%AC%EB%A1%9C%2014%2C%20%ED%95%9C%EA%B5%AD%EC%82%AC%ED%9A%8C%EB%B3%B5%EC%A7%80%ED%9A%8C%EA%B4%80%205%EC%B8%B5",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "한국사회복지협의회 중앙회; 지역 수행기관과 구분"
    },
    {
      "id": "c2b2973215",
      "name": "한국장애인재단",
      "level": "민간",
      "kind": "민간 공익재단",
      "summary": "장애인의 긴급지원·교육·자립·인권증진을 지원하는 민간재단. 사업별 개인·단체 신청 구분.",
      "site": "https://kfpd.org/index.php",
      "phone": "02-6399-6237",
      "source": "https://kfpd.org/51",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-172",
          "name": "장애인 긴급지원 사업 확인",
          "category": "소득·생계",
          "target": "위기상황의 장애인 가구",
          "description": "생계·의료 등 긴급지원의 공고·자격·신청서류 확인. 현행 접수기간·잔여예산은 개별 공고에서 재확인.",
          "method": "사업신청 메뉴에서 최신 긴급지원 공고와 개인·추천기관 신청요건 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "장애인",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "의료·건강"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://kfpd.org/51",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-173",
          "name": "장애인 교육·자립·단체 지원 공고",
          "category": "고용·자립",
          "target": "공고에 해당하는 장애인·장애인단체",
          "description": "교육·자립·사회환경 관련 사업 정보 확인. 단체 지원사업을 개인 급여로 오인하지 않도록 신청주체 구분.",
          "method": "사업별 지원대상·지역·공모일정·추천조건 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "장애인",
              "기관·실무자"
            ],
            "need": [
              "고용·자립",
              "교육"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://kfpd.org/51",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-c2b2973215",
        "owner_type": "organization",
        "owner_id": "c2b2973215",
        "dept": "",
        "phone": "02-6399-6237",
        "fax": "02-6399-6238",
        "email": "master@kfpd.org",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://kfpd.org/index.php",
        "verified_on": "2026-12-04"
      },
      "address": "서울특별시 중구 통일로 86, 207호",
      "addressSource": "https://kfpd.org/page/41_4",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "한국장애인재단 본부"
    },
    {
      "id": "cb29012dd4",
      "name": "한국여성재단",
      "level": "민간",
      "kind": "민간 공익재단",
      "summary": "취약계층 여성의 인권·건강·자립과 여성공익단체 활동을 지원. 사업별 개인·단체 신청 구분.",
      "site": "https://womenfund.or.kr/business",
      "phone": "02-336-6364",
      "source": "https://womenfund.or.kr/business",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-174",
          "name": "여성 건강·자립·양육 지원사업 확인",
          "category": "가족지원",
          "target": "취약계층 여성·양육미혼모 등 공고별 대상",
          "description": "여성건강·자립·돌봄 관련 사업을 확인. 모든 여성에 대한 상시 현금지원 제도가 아님.",
          "method": "사업안내에서 현재 공고·신청주체·추천기관 요건 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "가족·한부모",
              "청년"
            ],
            "need": [
              "가족지원",
              "의료·건강"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://womenfund.or.kr/business",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-175",
          "name": "여성공익단체 성평등·역량 지원",
          "category": "지역참여·자원봉사",
          "target": "여성공익단체·관련기관",
          "description": "성평등 활동과 여성단체 역량 지원 자원. 기관 단위 지원은 개별 가구 서비스와 구분.",
          "method": "단체 대상 공모의 신청요건·협력범위·일정을 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "기관·실무자"
            ],
            "need": [
              "지역참여·자원봉사"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://womenfund.or.kr/business",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-cb29012dd4",
        "owner_type": "organization",
        "owner_id": "cb29012dd4",
        "dept": "",
        "phone": "02-336-6364",
        "fax": "02-336-6459",
        "email": "womenfund@womenfund.or.kr",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://womenfund.or.kr/contact",
        "verified_on": "2026-12-04"
      },
      "address": "서울특별시 마포구 월드컵북로5길 13, 한국여성재단빌딩 5층",
      "addressSource": "https://womenfund.or.kr/archives/32030",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "2026년 공식 채용공고 소재지"
    },
    {
      "id": "022356646f",
      "name": "함께하는 사랑밭",
      "level": "민간",
      "kind": "민간 비영리기관",
      "summary": "국내 위기가정 생계·의료·아동·미혼모 등 지원을 수행하는 NGO. 접수 방식은 사업별 확인.",
      "site": "https://www.withgo.or.kr/index.do",
      "phone": "02-2612-4400",
      "source": "https://www.withgo.or.kr/index.do",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-176",
          "name": "위기가정 생계·의료지원 상담",
          "category": "소득·생계",
          "target": "생계·의료 위기의 취약가구",
          "description": "국내 긴급생계·화상 및 난치병 치료 등 지원사업의 해당 여부 확인. 지원금액·승인은 별도 심사.",
          "method": "국내사업 담당창구에 의뢰기관 추천·접수 가능 여부와 필요자료 문의.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "위기가구",
              "질환"
            ],
            "need": [
              "소득·생계",
              "의료·건강"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.withgo.or.kr/index.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-177",
          "name": "아동·미혼모 가정 지원 연결",
          "category": "가족지원",
          "target": "아동·청소년 및 미혼모 등 공고별 대상",
          "description": "아동 결연·문화활동·양육 및 자립 관련 사업 연결 검토. 현재 참여 가능한 회차는 별도 확인.",
          "method": "국내사업 안내에서 대상·신청주체·지역을 확인하고 담당부서 문의.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "가족지원",
              "교육"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.withgo.or.kr/index.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-022356646f",
        "owner_type": "organization",
        "owner_id": "022356646f",
        "dept": "",
        "phone": "02-2612-4400",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.withgo.or.kr/etc/contact.do",
        "verified_on": "2026-12-04"
      },
      "address": "서울특별시 구로구 경인로 75",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%ED%95%A8%EA%BB%98%ED%95%98%EB%8A%94%20%EC%82%AC%EB%9E%91%EB%B0%AD%20%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%20%EA%B5%AC%EB%A1%9C%EA%B5%AC%20%EA%B2%BD%EC%9D%B8%EB%A1%9C%2075",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "함께하는 사랑밭 본부 소재지; 방문 가능 업무 및 접수처 확인"
    },
    {
      "id": "87674ec420",
      "name": "하트-하트재단",
      "level": "민간",
      "kind": "민간 공익재단",
      "summary": "질병·장애·경제적 어려움의 아동·가족 지원과 발달장애인 문화·자립 지원 사업을 수행.",
      "site": "https://www.heart-heart.org/",
      "phone": "02-430-2000",
      "source": "https://www.heart-heart.org/",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-178",
          "name": "희귀난치 아동·취약계층 지원사업 확인",
          "category": "의료·건강",
          "target": "질병·경제적 어려움의 아동과 가족",
          "description": "통합지원·희귀난치아동 지원 등 국내사업 확인. 후원 캠페인 게시만으로 대상자 모집을 뜻하지 않음.",
          "method": "국내사업·공지사항을 확인한 뒤 기관 의뢰 가능 여부 문의.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "아동",
              "질환",
              "위기가구"
            ],
            "need": [
              "의료·건강",
              "소득·생계"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.heart-heart.org/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-179",
          "name": "발달장애인 문화·역량·자립 연결",
          "category": "교육",
          "target": "발달장애인과 가족·협력기관",
          "description": "오케스트라·문화복지·역량강화 등 관련사업 안내. 산하시설의 관할과 실제 이용기준은 별도 확인.",
          "method": "사업 담당부서에 대상·지역·선발·참여 절차를 문의.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "장애인",
              "기관·실무자"
            ],
            "need": [
              "교육",
              "고용·자립"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.heart-heart.org/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-87674ec420",
        "owner_type": "organization",
        "owner_id": "87674ec420",
        "dept": "",
        "phone": "02-430-2000",
        "fax": "02-404-7703",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.heart-heart.org/",
        "verified_on": "2026-12-04"
      },
      "address": "서울특별시 송파구 송이로23길 34, 하트-하트재단",
      "addressSource": "https://m.heart-heart.org/intro/about/directions",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "재단 공식 오시는 길과 일치; 지원사업 담당자·접수방법은 별도 확인"
    },
    {
      "id": "17301032a4",
      "name": "아이들과미래재단",
      "level": "민간",
      "kind": "민간 공익재단",
      "summary": "아동·청소년 교육·재능·장학 지원을 수행하는 민간재단. 협력기업·사업별 대상과 추천기관이 다름.",
      "site": "https://www.fyf.or.kr/",
      "phone": "02-843-8478",
      "source": "https://www.kidsfuture.or.kr/",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-180",
          "name": "아동·청소년 재능·장학사업 확인",
          "category": "교육",
          "target": "공고별 대상 아동·청소년과 의뢰기관",
          "description": "꿈이룸 재능장학금 등 장학·재능지원 사업 정보 확인. 과거·종료 공고를 현재 모집으로 표시하지 않음.",
          "method": "재단 사업안내·공지에서 대상·모집기간·기관추천 여부를 확인.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "기관·실무자"
            ],
            "need": [
              "교육"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.kidsfuture.or.kr/donate/donate_submit_info.php?bp_seq=32",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-17301032a4",
        "owner_type": "organization",
        "owner_id": "17301032a4",
        "dept": "",
        "phone": "02-843-8478",
        "fax": "02-843-8482",
        "email": "fyf@fyf.or.kr",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.fyf.or.kr/",
        "verified_on": "2026-12-04"
      },
      "address": "서울특별시 동작구 사당로 272, 삼보빌딩 5층",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%EC%95%84%EC%9D%B4%EB%93%A4%EA%B3%BC%EB%AF%B8%EB%9E%98%EC%9E%AC%EB%8B%A8%20%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%20%EB%8F%99%EC%9E%91%EA%B5%AC%20%EC%82%AC%EB%8B%B9%EB%A1%9C%20272%2C%20%EC%82%BC%EB%B3%B4%EB%B9%8C%EB%94%A9%205%EC%B8%B5",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "아이들과미래재단 사무처; 지원사업 접수처 확인"
    },
    {
      "id": "46ad991767",
      "name": "한국심장재단",
      "level": "민간",
      "kind": "민간 의료지원재단",
      "summary": "경제적 어려움이 있는 심장질환 등 환자의 치료비 지원을 검토하는 민간재단. 최신 연령·소득·질환 기준 재확인.",
      "site": "https://www.heart.or.kr/",
      "phone": "02-414-5321",
      "source": "https://www.heart.or.kr/",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-181",
          "name": "심장병 등 치료비 지원 검토",
          "category": "의료·건강",
          "target": "경제적 어려움이 있는 해당 질환 환자",
          "description": "치료비 지원사업의 적용 질환·소득·지원범위를 재단과 확인. 오래된 안내의 금액·연령 기준은 그대로 적용하지 않음.",
          "method": "치료 중인 병원의 의료사회복지 담당자·재단에 신청 시점과 서류를 먼저 문의.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "질환",
              "아동",
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://m.heart.or.kr/Home/medical_support",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-46ad991767",
        "owner_type": "organization",
        "owner_id": "46ad991767",
        "dept": "",
        "phone": "02-414-5321",
        "fax": "02-417-4880",
        "email": "heart@heart.or.kr",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.heart.or.kr/",
        "verified_on": "2026-12-04"
      },
      "address": "서울특별시 송파구 올림픽로35가길 11, 207호",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%ED%95%9C%EA%B5%AD%EC%8B%AC%EC%9E%A5%EC%9E%AC%EB%8B%A8%20%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%20%EC%86%A1%ED%8C%8C%EA%B5%AC%20%EC%98%AC%EB%A6%BC%ED%94%BD%EB%A1%9C35%EA%B0%80%EA%B8%B8%2011%2C%20207%ED%98%B8",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "한국심장재단 본부; 의료비 신청·서류제출 방식은 별도 확인"
    },
    {
      "id": "7fadc951d2",
      "name": "한국희귀·난치성질환연합회",
      "level": "민간",
      "kind": "민간 환자지원기관",
      "summary": "희귀·난치질환 환자와 가족의 의료·생활지원, 쉼터·복지정보 제공을 위한 연합회.",
      "site": "https://www.kord.or.kr/index.php",
      "phone": "02-714-5522",
      "source": "https://www.kord.or.kr/index.php",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-10-22",
      "status": "운영중",
      "jurisdiction": "사업별 관할·접수기준 확인",
      "services": [
        {
          "id": "SVC-X26-182",
          "name": "희귀질환 의료·생활지원 공고 확인",
          "category": "의료·건강",
          "target": "희귀·난치질환 환자와 가족; 공고별 별도 기준",
          "description": "의료·생계·쉼터 등 사업정보를 확인하는 연결자원. 후원사업의 대상·기존 지원이력 제한과 접수방법을 확인.",
          "method": "공식 공고에서 질환·연령·과거 선정이력·우선순위를 확인 후 담당부서 상담.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "질환",
              "아동",
              "가족·한부모"
            ],
            "need": [
              "의료·건강",
              "소득·생계"
            ],
            "form": [
              "상담"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.kord.or.kr/index.php",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-X26-183",
          "name": "2026년 21차 의료비 및 생계비 지원사업",
          "category": "의료·건강",
          "target": "만 18세 이하 희귀·난치성질환 환우 중 2024년 21차·2025년 23차 해당 사업 미선정자; 원문 인정기준 필수 확인",
          "description": "의료비·생계비 지원. 한 가정 1명 신청. 지원기간은 2026-10-01~2027-06-30이며 접수기간과 다름. 1순위 추가요건·질환 목록은 원문 확인.",
          "method": "2026-10-21~11-04 등기우편 접수. 이메일·방문 불가. 접수서류·개인정보 동의서·과거 지원이력 확인. 마감일 발송분까지 접수.",
          "operation": "기관의 역할·사업 안내 확인. 현재 접수·잔여예산·대상 선정은 담당창구 확인.",
          "editedOn": "2026-10-22",
          "tags": {
            "target": [
              "아동",
              "질환"
            ],
            "need": [
              "의료·건강",
              "소득·생계"
            ],
            "form": [
              "현금"
            ],
            "intake": []
          },
          "operationType": "공모형",
          "localAvailable": "가능",
          "source": "https://www.kord.or.kr/bbs/board.php?bo_table=0601&wr_id=1714",
          "verification": {
            "status": "확인완료",
            "date": "2026-10-22",
            "method": "공식 기관·지자체 사업안내 검토",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [
            {
              "contact_id": "CON-SVC-X26-183",
              "owner_type": "service",
              "owner_id": "SVC-X26-183",
              "dept": "연합회 사업지원팀",
              "phone": "02-714-5522",
              "fax": "",
              "email": "",
              "hours": "",
              "note": "공개 사업 접수창구",
              "source_url": "https://www.kord.or.kr/bbs/board.php?bo_table=0601&wr_id=1714",
              "verified_on": "2026-10-22"
            }
          ],
          "rounds": [
            {
              "round_id": "ROUND-KORD-2026-21",
              "service_id": "SVC-X26-183",
              "name": "2026년 21차 의료비 및 생계비 접수",
              "opens_on": "2026-10-21",
              "closes_on": "2026-11-04",
              "local_available": "가능",
              "source_url": "https://www.kord.or.kr/bbs/board.php?bo_table=0601&wr_id=1714",
              "verified_on": "2026-10-22"
            }
          ]
        }
      ],
      "contact": {
        "contact_id": "CON-7fadc951d2",
        "owner_type": "organization",
        "owner_id": "7fadc951d2",
        "dept": "",
        "phone": "02-714-5522",
        "fax": "02-714-9559",
        "email": "kord2003@hanmail.net",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.kord.or.kr/index.php",
        "verified_on": "2026-12-04"
      },
      "address": "서울특별시 서대문구 성산로 371, 102동 지하1층",
      "addressSource": "https://www.google.com/maps/search/?api=1&query=%ED%95%9C%EA%B5%AD%ED%9D%AC%EA%B7%80%C2%B7%EB%82%9C%EC%B9%98%EC%84%B1%EC%A7%88%ED%99%98%EC%97%B0%ED%95%A9%ED%9A%8C%20%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%20%EC%84%9C%EB%8C%80%EB%AC%B8%EA%B5%AC%20%EC%84%B1%EC%82%B0%EB%A1%9C%20371%2C%20102%EB%8F%99%20%EC%A7%80%ED%95%981%EC%B8%B5",
      "addressStatus": "사용자 제공·구글",
      "addressCheckedOn": "2026-10-23",
      "addressNote": "한국희귀·난치성질환연합회 사무국; 방문·접수창구 사전 확인"
    },
    {
      "id": "osan26care001",
      "name": "허그맘허그인 심리상담센터 오산센터",
      "level": "오산시",
      "kind": "심리·발달지원센터",
      "summary": "아동·청소년·성인 및 가족의 심리상담, 심리검사, 양육코칭을 안내하는 민간 상담기관",
      "site": "https://www.hugmomhugin.co.kr/branch/main/main.html?jijummid=osan",
      "phone": "031-8068-6255",
      "source": "https://www.hugmomhugin.co.kr/branch/main/main.html?jijummid=osan",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-001",
          "name": "심리상담·발달지원 연계",
          "category": "심리·발달상담",
          "target": "영유아·아동·청소년 및 보호자",
          "description": "아동·청소년·성인 및 가족의 심리상담, 심리검사, 양육코칭을 안내하는 민간 상담기관 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "기관에 상담·평가 및 현재 바우처 제공 여부·비용·예약 상황을 확인하고 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "영유아",
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.hugmomhugin.co.kr/branch/main/main.html?jijummid=osan",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-23",
            "method": "공식 기관 및 의료기관 공개정보 검토 (개별 접수 가능 여부 제외)",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care001",
        "owner_type": "organization",
        "owner_id": "osan26care001",
        "dept": "",
        "phone": "031-8068-6255",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hugmomhugin.co.kr/branch/main/main.html?jijummid=osan",
        "verified_on": "2026-10-23"
      },
      "address": "경기도 오산시 청학로 230, 재이클래스 202호",
      "addressSource": "https://www.hugmomhugin.co.kr/branch/main/main.html?jijummid=osan",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care002",
      "name": "오산언어심리치료센터",
      "level": "오산시",
      "kind": "심리·발달지원센터",
      "summary": "언어발달·아동 정서 및 심리지원 관련 제공기관 목록에 수록된 센터",
      "site": "",
      "phone": "031-377-1355",
      "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-002",
          "name": "심리상담·발달지원 연계",
          "category": "심리·발달상담",
          "target": "영유아·아동·청소년 및 보호자",
          "description": "언어발달·아동 정서 및 심리지원 관련 제공기관 목록에 수록된 센터 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "기관에 상담·평가 및 현재 바우처 제공 여부·비용·예약 상황을 확인하고 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "영유아",
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care002",
        "owner_type": "organization",
        "owner_id": "osan26care002",
        "dept": "",
        "phone": "031-377-1355",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
        "verified_on": ""
      },
      "address": "경기도 오산시 성호대로 89, 오산세명프라자 306호",
      "addressSource": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care003",
      "name": "오산심리상담센터",
      "level": "오산시",
      "kind": "심리·발달지원센터",
      "summary": "우리아이심리지원서비스 관련 제공기관 목록에 수록된 심리상담센터",
      "site": "",
      "phone": "031-373-8853",
      "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-003",
          "name": "심리상담·발달지원 연계",
          "category": "심리·발달상담",
          "target": "영유아·아동·청소년 및 보호자",
          "description": "우리아이심리지원서비스 관련 제공기관 목록에 수록된 심리상담센터 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "기관에 상담·평가 및 현재 바우처 제공 여부·비용·예약 상황을 확인하고 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "영유아",
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care003",
        "owner_type": "organization",
        "owner_id": "osan26care003",
        "dept": "",
        "phone": "031-373-8853",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
        "verified_on": ""
      },
      "address": "경기도 오산시 내삼미로79번길 19, 광장프라자 503호",
      "addressSource": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care004",
      "name": "새렘아동심리발달센터",
      "level": "오산시",
      "kind": "심리·발달지원센터",
      "summary": "아동 언어발달·심리지원 관련 제공기관 목록에 수록된 발달센터",
      "site": "",
      "phone": "031-374-7579",
      "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-004",
          "name": "심리상담·발달지원 연계",
          "category": "심리·발달상담",
          "target": "영유아·아동·청소년 및 보호자",
          "description": "아동 언어발달·심리지원 관련 제공기관 목록에 수록된 발달센터 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "기관에 상담·평가 및 현재 바우처 제공 여부·비용·예약 상황을 확인하고 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "영유아",
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care004",
        "owner_type": "organization",
        "owner_id": "osan26care004",
        "dept": "",
        "phone": "031-374-7579",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
        "verified_on": ""
      },
      "address": "경기도 오산시 수목원로 462, 4층 405호",
      "addressSource": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care005",
      "name": "오산누리아동발달센터",
      "level": "오산시",
      "kind": "심리·발달지원센터",
      "summary": "아동발달·언어 및 심리지원 관련 지역센터",
      "site": "",
      "phone": "031-376-5362",
      "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-005",
          "name": "심리상담·발달지원 연계",
          "category": "심리·발달상담",
          "target": "영유아·아동·청소년 및 보호자",
          "description": "아동발달·언어 및 심리지원 관련 지역센터 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "기관에 상담·평가 및 현재 바우처 제공 여부·비용·예약 상황을 확인하고 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "영유아",
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care005",
        "owner_type": "organization",
        "owner_id": "osan26care005",
        "dept": "",
        "phone": "031-376-5362",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
        "verified_on": ""
      },
      "address": "경기도 오산시 경기대로 178, 비전탑 2층 204호",
      "addressSource": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care006",
      "name": "오산박지향아동발달센터",
      "level": "오산시",
      "kind": "심리·발달지원센터",
      "summary": "아동발달재활·심리지원 관련 제공기관 목록에 수록된 센터",
      "site": "",
      "phone": "031-376-5975",
      "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-006",
          "name": "심리상담·발달지원 연계",
          "category": "심리·발달상담",
          "target": "영유아·아동·청소년 및 보호자",
          "description": "아동발달재활·심리지원 관련 제공기관 목록에 수록된 센터 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "기관에 상담·평가 및 현재 바우처 제공 여부·비용·예약 상황을 확인하고 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "영유아",
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care006",
        "owner_type": "organization",
        "owner_id": "osan26care006",
        "dept": "",
        "phone": "031-376-5975",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
        "verified_on": ""
      },
      "address": "경기도 오산시 오산로 164, 양우프라자 605호",
      "addressSource": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care007",
      "name": "햇님아동심리발달센터",
      "level": "오산시",
      "kind": "심리·발달지원센터",
      "summary": "아동발달재활 관련 제공기관 목록에 수록된 심리발달센터",
      "site": "",
      "phone": "031-377-4242",
      "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-007",
          "name": "심리상담·발달지원 연계",
          "category": "심리·발달상담",
          "target": "영유아·아동·청소년 및 보호자",
          "description": "아동발달재활 관련 제공기관 목록에 수록된 심리발달센터 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "기관에 상담·평가 및 현재 바우처 제공 여부·비용·예약 상황을 확인하고 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "영유아",
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care007",
        "owner_type": "organization",
        "owner_id": "osan26care007",
        "dept": "",
        "phone": "031-377-4242",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
        "verified_on": ""
      },
      "address": "경기도 오산시 수목원로 458, 402호",
      "addressSource": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care008",
      "name": "행복한 마음 심리상담센터",
      "level": "오산시",
      "kind": "심리·발달지원센터",
      "summary": "우리아이심리지원서비스 관련 제공기관 목록에 수록된 상담센터",
      "site": "",
      "phone": "031-372-7567",
      "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-008",
          "name": "심리상담·발달지원 연계",
          "category": "심리·발달상담",
          "target": "영유아·아동·청소년 및 보호자",
          "description": "우리아이심리지원서비스 관련 제공기관 목록에 수록된 상담센터 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "기관에 상담·평가 및 현재 바우처 제공 여부·비용·예약 상황을 확인하고 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "영유아",
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care008",
        "owner_type": "organization",
        "owner_id": "osan26care008",
        "dept": "",
        "phone": "031-372-7567",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
        "verified_on": ""
      },
      "address": "경기도 오산시 원동로 41, 3층",
      "addressSource": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care009",
      "name": "나래아동청소년발달센터",
      "level": "오산시",
      "kind": "심리·발달지원센터",
      "summary": "아동·청소년 발달재활·언어지원 관련 제공기관 목록에 수록된 센터",
      "site": "",
      "phone": "031-378-7675",
      "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-009",
          "name": "심리상담·발달지원 연계",
          "category": "심리·발달상담",
          "target": "영유아·아동·청소년 및 보호자",
          "description": "아동·청소년 발달재활·언어지원 관련 제공기관 목록에 수록된 센터 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "기관에 상담·평가 및 현재 바우처 제공 여부·비용·예약 상황을 확인하고 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "영유아",
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care009",
        "owner_type": "organization",
        "owner_id": "osan26care009",
        "dept": "",
        "phone": "031-378-7675",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
        "verified_on": ""
      },
      "address": "경기도 오산시 대원로 57, 중앙씨티월3 8층 801호",
      "addressSource": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care010",
      "name": "오산시장애아재활치료교육센터",
      "level": "오산시",
      "kind": "심리·발달지원센터",
      "summary": "장애아동 발달재활·교육 및 보호자 상담 연계기관",
      "site": "",
      "phone": "031-375-5001",
      "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-010",
          "name": "심리상담·발달지원 연계",
          "category": "심리·발달상담",
          "target": "영유아·아동·청소년 및 보호자",
          "description": "장애아동 발달재활·교육 및 보호자 상담 연계기관 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "기관에 상담·평가 및 현재 바우처 제공 여부·비용·예약 상황을 확인하고 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "영유아",
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care010",
        "owner_type": "organization",
        "owner_id": "osan26care010",
        "dept": "",
        "phone": "031-375-5001",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
        "verified_on": ""
      },
      "address": "경기도 오산시 오산로272번길 37",
      "addressSource": "https://honeypot.slowkids.net/providers/%EA%B2%BD%EA%B8%B0%EB%8F%84/%EC%98%A4%EC%82%B0%EC%8B%9C",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care011",
      "name": "오산한국병원",
      "level": "오산시",
      "kind": "종합병원",
      "summary": "종합병원. 외래·입원·응급 및 인공신장 치료 관련 지역 의료연계 후보",
      "site": "http://www.oshankook.net/",
      "phone": "031-379-8300",
      "source": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkODkkMzgxMzUxIzExIyQxIyQzIyQxMyQzNjEyMjIjNDEjJDEjJDgjJDgz",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-011",
          "name": "진료·검사·치료 연계",
          "category": "보건·의료",
          "target": "지역주민·질환자",
          "description": "종합병원. 외래·입원·응급 및 인공신장 치료 관련 지역 의료연계 후보 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "해당 진료과·초진 및 입원·응급 가능 여부를 의료기관에 확인한 후 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "청소년",
              "중장년",
              "노인",
              "질환"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkODkkMzgxMzUxIzExIyQxIyQzIyQxMyQzNjEyMjIjNDEjJDEjJDgjJDgz",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-23",
            "method": "공식 기관 및 의료기관 공개정보 검토 (개별 접수 가능 여부 제외)",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care011",
        "owner_type": "organization",
        "owner_id": "osan26care011",
        "dept": "",
        "phone": "031-379-8300",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkODkkMzgxMzUxIzExIyQxIyQzIyQxMyQzNjEyMjIjNDEjJDEjJDgjJDgz",
        "verified_on": "2026-10-23"
      },
      "address": "경기도 오산시 밀머리로1번길 16",
      "addressSource": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkODkkMzgxMzUxIzExIyQxIyQzIyQxMyQzNjEyMjIjNDEjJDEjJDgjJDgz",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care012",
      "name": "조은오산병원",
      "level": "오산시",
      "kind": "의료기관",
      "summary": "지역 의료연계 병원. 공식 사이트에서 진료·검진 및 24시간 응급실 운영 안내",
      "site": "https://osanhospital.co.kr/",
      "phone": "1544-5355",
      "source": "https://osanhospital.co.kr/",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-012",
          "name": "진료·검사·치료 연계",
          "category": "보건·의료",
          "target": "지역주민·질환자",
          "description": "지역 의료연계 병원. 공식 사이트에서 진료·검진 및 24시간 응급실 운영 안내 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "해당 진료과·초진 및 입원·응급 가능 여부를 의료기관에 확인한 후 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "청소년",
              "중장년",
              "노인",
              "질환"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://osanhospital.co.kr/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-23",
            "method": "공식 기관 및 의료기관 공개정보 검토 (개별 접수 가능 여부 제외)",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care012",
        "owner_type": "organization",
        "owner_id": "osan26care012",
        "dept": "",
        "phone": "1544-5355",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://osanhospital.co.kr/",
        "verified_on": "2026-10-23"
      },
      "address": "경기도 오산시 오산로 307",
      "addressSource": "https://osanhospital.co.kr/",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care013",
      "name": "서울어린이병원",
      "level": "오산시",
      "kind": "의료기관",
      "summary": "소아청소년 진료·입원 관련 의료기관. 현재 진료과 및 야간진료 여부 확인 필요",
      "site": "https://www.osanchildren.com/",
      "phone": "031-375-4197",
      "source": "https://hospital.ottl.net/%EA%B2%BD%EA%B8%B0/%EC%98%A4%EC%82%B0%EC%8B%9C/%EB%B3%91%EC%9B%90/",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-013",
          "name": "진료·검사·치료 연계",
          "category": "보건·의료",
          "target": "영유아·아동·청소년",
          "description": "소아청소년 진료·입원 관련 의료기관. 현재 진료과 및 야간진료 여부 확인 필요 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "해당 진료과·초진 및 입원·응급 가능 여부를 의료기관에 확인한 후 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "영유아",
              "아동",
              "청소년",
              "질환"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://hospital.ottl.net/%EA%B2%BD%EA%B8%B0/%EC%98%A4%EC%82%B0%EC%8B%9C/%EB%B3%91%EC%9B%90/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care013",
        "owner_type": "organization",
        "owner_id": "osan26care013",
        "dept": "",
        "phone": "031-375-4197",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://hospital.ottl.net/%EA%B2%BD%EA%B8%B0/%EC%98%A4%EC%82%B0%EC%8B%9C/%EB%B3%91%EC%9B%90/",
        "verified_on": ""
      },
      "address": "경기도 오산시 경기대로 209",
      "addressSource": "https://hospital.ottl.net/%EA%B2%BD%EA%B8%B0/%EC%98%A4%EC%82%B0%EC%8B%9C/%EB%B3%91%EC%9B%90/",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care014",
      "name": "웰봄병원",
      "level": "오산시",
      "kind": "의료기관",
      "summary": "소아청소년 관련 병원급 의료기관. 진료·입원 가능 여부 개별 확인",
      "site": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkOTkkMzgxOTYxIzExIyQxIyQ3IyQ4OSQyNjE0ODEjNDEjJDEjJDgjJDgz",
      "phone": "031-373-7585",
      "source": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkOTkkMzgxOTYxIzExIyQxIyQ3IyQ4OSQyNjE0ODEjNDEjJDEjJDgjJDgz",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-014",
          "name": "진료·검사·치료 연계",
          "category": "보건·의료",
          "target": "영유아·아동·청소년",
          "description": "소아청소년 관련 병원급 의료기관. 진료·입원 가능 여부 개별 확인 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "해당 진료과·초진 및 입원·응급 가능 여부를 의료기관에 확인한 후 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "영유아",
              "아동",
              "청소년",
              "질환"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkOTkkMzgxOTYxIzExIyQxIyQ3IyQ4OSQyNjE0ODEjNDEjJDEjJDgjJDgz",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-23",
            "method": "공식 기관 및 의료기관 공개정보 검토 (개별 접수 가능 여부 제외)",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care014",
        "owner_type": "organization",
        "owner_id": "osan26care014",
        "dept": "",
        "phone": "031-373-7585",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkOTkkMzgxOTYxIzExIyQxIyQ3IyQ4OSQyNjE0ODEjNDEjJDEjJDgjJDgz",
        "verified_on": "2026-10-23"
      },
      "address": "경기도 오산시 경기대로 534, 3층 303호 및 5~10층",
      "addressSource": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkOTkkMzgxOTYxIzExIyQxIyQ3IyQ4OSQyNjE0ODEjNDEjJDEjJDgjJDgz",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care015",
      "name": "삼성본병원",
      "level": "오산시",
      "kind": "의료기관",
      "summary": "정형외과·근골격계 관련 진료와 검사·치료 연계 병원",
      "site": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkOTkkMzgxOTYxIzExIyQyIyQ3IyQwMCQyNjEyMjIjNDEjJDEjJDgjJDgz",
      "phone": "1522-7525",
      "source": "https://hospital.ottl.net/%EA%B2%BD%EA%B8%B0/%EC%98%A4%EC%82%B0%EC%8B%9C/%EB%B3%91%EC%9B%90/",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-015",
          "name": "진료·검사·치료 연계",
          "category": "보건·의료",
          "target": "지역주민·질환자",
          "description": "정형외과·근골격계 관련 진료와 검사·치료 연계 병원 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "해당 진료과·초진 및 입원·응급 가능 여부를 의료기관에 확인한 후 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "청소년",
              "중장년",
              "노인",
              "질환"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://hospital.ottl.net/%EA%B2%BD%EA%B8%B0/%EC%98%A4%EC%82%B0%EC%8B%9C/%EB%B3%91%EC%9B%90/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care015",
        "owner_type": "organization",
        "owner_id": "osan26care015",
        "dept": "",
        "phone": "1522-7525",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://hospital.ottl.net/%EA%B2%BD%EA%B8%B0/%EC%98%A4%EC%82%B0%EC%8B%9C/%EB%B3%91%EC%9B%90/",
        "verified_on": ""
      },
      "address": "경기도 오산시 북삼미로 175",
      "addressSource": "https://hospital.ottl.net/%EA%B2%BD%EA%B8%B0/%EC%98%A4%EC%82%B0%EC%8B%9C/%EB%B3%91%EC%9B%90/",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care016",
      "name": "버팀병원",
      "level": "오산시",
      "kind": "의료기관",
      "summary": "척추·관절·정형외과 관련 지역 의료연계 병원",
      "site": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=31209581",
      "phone": "1661-0032",
      "source": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=31209581",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-016",
          "name": "진료·검사·치료 연계",
          "category": "보건·의료",
          "target": "지역주민·질환자",
          "description": "척추·관절·정형외과 관련 지역 의료연계 병원 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "해당 진료과·초진 및 입원·응급 가능 여부를 의료기관에 확인한 후 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "청소년",
              "중장년",
              "노인",
              "질환"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=31209581",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-23",
            "method": "공식 기관 및 의료기관 공개정보 검토 (개별 접수 가능 여부 제외)",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care016",
        "owner_type": "organization",
        "owner_id": "osan26care016",
        "dept": "",
        "phone": "1661-0032",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=31209581",
        "verified_on": "2026-10-23"
      },
      "address": "경기도 오산시 경기대로 274",
      "addressSource": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=31209581",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care017",
      "name": "송호욱병원",
      "level": "오산시",
      "kind": "의료기관",
      "summary": "척추·관절·정형외과 관련 검사와 진료 연계 병원",
      "site": "https://shwhospital.com/",
      "phone": "1800-6655",
      "source": "https://hospital.ottl.net/%EA%B2%BD%EA%B8%B0/%EC%98%A4%EC%82%B0%EC%8B%9C/%EB%B3%91%EC%9B%90/",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-017",
          "name": "진료·검사·치료 연계",
          "category": "보건·의료",
          "target": "지역주민·질환자",
          "description": "척추·관절·정형외과 관련 검사와 진료 연계 병원 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "해당 진료과·초진 및 입원·응급 가능 여부를 의료기관에 확인한 후 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "청소년",
              "중장년",
              "노인",
              "질환"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://hospital.ottl.net/%EA%B2%BD%EA%B8%B0/%EC%98%A4%EC%82%B0%EC%8B%9C/%EB%B3%91%EC%9B%90/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care017",
        "owner_type": "organization",
        "owner_id": "osan26care017",
        "dept": "",
        "phone": "1800-6655",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://hospital.ottl.net/%EA%B2%BD%EA%B8%B0/%EC%98%A4%EC%82%B0%EC%8B%9C/%EB%B3%91%EC%9B%90/",
        "verified_on": ""
      },
      "address": "경기도 오산시 내삼미로79번길 19, 6~8층 및 10층",
      "addressSource": "https://hospital.ottl.net/%EA%B2%BD%EA%B8%B0/%EC%98%A4%EC%82%B0%EC%8B%9C/%EB%B3%91%EC%9B%90/",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care018",
      "name": "오산세종병원",
      "level": "오산시",
      "kind": "의료기관",
      "summary": "오산시 갈곶동 소재 병원급 의료기관. 외래·입원 진료가능 여부 확인",
      "site": "",
      "phone": "1670-8971",
      "source": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkOTkkMzgxOTYxIzExIyQxIyQzIyQ5OSQzNjEwMDIjNTEjJDEjJDIjJDgz",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-018",
          "name": "진료·검사·치료 연계",
          "category": "보건·의료",
          "target": "지역주민·질환자",
          "description": "오산시 갈곶동 소재 병원급 의료기관. 외래·입원 진료가능 여부 확인 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "해당 진료과·초진 및 입원·응급 가능 여부를 의료기관에 확인한 후 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "청소년",
              "중장년",
              "노인",
              "질환"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkOTkkMzgxOTYxIzExIyQxIyQzIyQ5OSQzNjEwMDIjNTEjJDEjJDIjJDgz",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-23",
            "method": "공식 기관 및 의료기관 공개정보 검토 (개별 접수 가능 여부 제외)",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care018",
        "owner_type": "organization",
        "owner_id": "osan26care018",
        "dept": "",
        "phone": "1670-8971",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkOTkkMzgxOTYxIzExIyQxIyQzIyQ5OSQzNjEwMDIjNTEjJDEjJDIjJDgz",
        "verified_on": "2026-10-23"
      },
      "address": "경기도 오산시 오산로 8",
      "addressSource": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=JDQ4MTYyMiM1MSMkMSMkMCMkOTkkMzgxOTYxIzExIyQxIyQzIyQ5OSQzNjEwMDIjNTEjJDEjJDIjJDgz",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care019",
      "name": "평안한사랑병원",
      "level": "오산시",
      "kind": "정신건강 의료기관",
      "summary": "정신건강의학과 진료 병원. 외래·입원·소아청소년 진료범위 사전 확인",
      "site": "",
      "phone": "031-372-8600",
      "source": "https://hospitalfact.kr/clinics/%ED%8F%89%EC%95%88%ED%95%9C%EC%82%AC%EB%9E%91%EB%B3%91%EC%9B%90-9dd7483c-dae8-4e28-bbf8-377a2858f27b/",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-019",
          "name": "진료·검사·치료 연계",
          "category": "보건·의료",
          "target": "정신건강 치료 필요자",
          "description": "정신건강의학과 진료 병원. 외래·입원·소아청소년 진료범위 사전 확인 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "해당 진료과·초진 및 입원·응급 가능 여부를 의료기관에 확인한 후 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "청소년",
              "중장년",
              "노인",
              "질환"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://hospitalfact.kr/clinics/%ED%8F%89%EC%95%88%ED%95%9C%EC%82%AC%EB%9E%91%EB%B3%91%EC%9B%90-9dd7483c-dae8-4e28-bbf8-377a2858f27b/",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care019",
        "owner_type": "organization",
        "owner_id": "osan26care019",
        "dept": "",
        "phone": "031-372-8600",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://hospitalfact.kr/clinics/%ED%8F%89%EC%95%88%ED%95%9C%EC%82%AC%EB%9E%91%EB%B3%91%EC%9B%90-9dd7483c-dae8-4e28-bbf8-377a2858f27b/",
        "verified_on": ""
      },
      "address": "경기도 오산시 수목원로 606, 오산세교CL타워 6층",
      "addressSource": "https://hospitalfact.kr/clinics/%ED%8F%89%EC%95%88%ED%95%9C%EC%82%AC%EB%9E%91%EB%B3%91%EC%9B%90-9dd7483c-dae8-4e28-bbf8-377a2858f27b/",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care020",
      "name": "오산신경정신병원",
      "level": "오산시",
      "kind": "정신건강 의료기관",
      "summary": "정신건강 의료기관. 대표번호는 건강보험심사평가원 병원정보서비스(공공데이터포털 API, 2026-11-24) 기준.",
      "site": "",
      "phone": "031-373-1254",
      "source": "https://clinics.seoul.kr/gyeonggi-do/osan-si/psychiatry",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-020",
          "name": "진료·검사·치료 연계",
          "category": "보건·의료",
          "target": "정신건강 치료 필요자",
          "description": "정신건강 의료기관. 공개자료 간 전화번호가 불일치하여 대표번호 확인 필요 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "해당 진료과·초진 및 입원·응급 가능 여부를 의료기관에 확인한 후 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "청소년",
              "중장년",
              "노인",
              "질환"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://clinics.seoul.kr/gyeonggi-do/osan-si/psychiatry",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care020",
        "owner_type": "organization",
        "owner_id": "osan26care020",
        "dept": "",
        "phone": "031-373-1254",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15001698/openapi.do",
        "verified_on": "2026-11-24"
      },
      "address": "경기도 오산시 가장산업동로 69-27",
      "addressSource": "https://clinics.seoul.kr/gyeonggi-do/osan-si/psychiatry",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care021",
      "name": "최중철정신건강의학과의원",
      "level": "오산시",
      "kind": "정신건강의학과 의원",
      "summary": "정신건강의학과 외래 진료기관. 초진·진료 가능 연령 확인 필요",
      "site": "",
      "phone": "031-373-9966",
      "source": "https://clinics.seoul.kr/gyeonggi-do/osan-si/osan-dong/psychiatry",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-021",
          "name": "정신건강의학과 외래 진료",
          "category": "정신건강",
          "target": "청소년·성인 정신건강 진료 필요자",
          "description": "정신건강의학과 외래 진료기관. 초진·진료 가능 연령 확인 필요 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "해당 진료과·초진 및 입원·응급 가능 여부를 의료기관에 확인한 후 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "청소년",
              "중장년",
              "노인",
              "질환"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://clinics.seoul.kr/gyeonggi-do/osan-si/osan-dong/psychiatry",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care021",
        "owner_type": "organization",
        "owner_id": "osan26care021",
        "dept": "",
        "phone": "031-373-9966",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://clinics.seoul.kr/gyeonggi-do/osan-si/osan-dong/psychiatry",
        "verified_on": ""
      },
      "address": "경기도 오산시 역광장로 71",
      "addressSource": "https://clinics.seoul.kr/gyeonggi-do/osan-si/osan-dong/psychiatry",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care022",
      "name": "행복주는의원",
      "level": "오산시",
      "kind": "정신건강의학과 의원",
      "summary": "우울·불안·공황·아동청소년 관련 진료 분야를 공식 홈페이지에서 안내",
      "site": "https://happyosan.com/",
      "phone": "031-377-8274",
      "source": "https://happyosan.com/contact",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "운영중",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-022",
          "name": "정신건강의학과 외래 진료",
          "category": "정신건강",
          "target": "청소년·성인 정신건강 진료 필요자",
          "description": "우울·불안·공황·아동청소년 관련 진료 분야를 공식 홈페이지에서 안내 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "해당 진료과·초진 및 입원·응급 가능 여부를 의료기관에 확인한 후 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "청소년",
              "중장년",
              "노인",
              "질환"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://happyosan.com/contact",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-23",
            "method": "공식 기관 및 의료기관 공개정보 검토 (개별 접수 가능 여부 제외)",
            "by": "자료 관리자",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care022",
        "owner_type": "organization",
        "owner_id": "osan26care022",
        "dept": "",
        "phone": "031-377-8274",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://happyosan.com/contact",
        "verified_on": "2026-10-23"
      },
      "address": "경기도 오산시 오산로 206, 정화프라자 3층",
      "addressSource": "https://happyosan.com/contact",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "osan26care023",
      "name": "오산세교정신건강의학과의원",
      "level": "오산시",
      "kind": "정신건강의학과 의원",
      "summary": "정신건강의학과 외래 진료기관. 현재 초진 접수와 예약 가능 여부 확인 필요",
      "site": "",
      "phone": "031-831-3665",
      "source": "https://clinics.seoul.kr/gyeonggi-do/osan-si/gwol-dong/psychiatry",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-23",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-OSAN26-023",
          "name": "정신건강의학과 외래 진료",
          "category": "정신건강",
          "target": "청소년·성인 정신건강 진료 필요자",
          "description": "정신건강의학과 외래 진료기관. 현재 초진 접수와 예약 가능 여부 확인 필요 실제 제공분야·진료 가능 여부는 사전 문의 필요.",
          "method": "해당 진료과·초진 및 입원·응급 가능 여부를 의료기관에 확인한 후 연계",
          "operation": "서비스 대상·비용·진료일정·의뢰 절차는 확인 필요",
          "editedOn": "2026-10-23",
          "tags": {
            "target": [
              "청소년",
              "중장년",
              "노인",
              "질환"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://clinics.seoul.kr/gyeonggi-do/osan-si/gwol-dong/psychiatry",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-osan26care023",
        "owner_type": "organization",
        "owner_id": "osan26care023",
        "dept": "",
        "phone": "031-831-3665",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://clinics.seoul.kr/gyeonggi-do/osan-si/gwol-dong/psychiatry",
        "verified_on": ""
      },
      "address": "경기도 오산시 죽담1로 29, 2층 202호",
      "addressSource": "https://clinics.seoul.kr/gyeonggi-do/osan-si/gwol-dong/psychiatry",
      "addressStatus": "기존 등록자료",
      "addressCheckedOn": "",
      "addressNote": "이전 자료 입력값 · 현재 주소 미재확인"
    },
    {
      "id": "ORG-Y22-SPEC",
      "name": "화성오산교육지원청 특수교육지원센터",
      "level": "오산시",
      "kind": "특수교육",
      "summary": "특수교육대상학생 진단평가·선정배치 및 관련서비스·교육접근성 지원. 학교·보호자 절차 확인 필요.",
      "site": "https://goehs.kr/goehs/cm/cntnts/cntntsView.do?cntntsId=2150&mi=18070",
      "phone": "031-377-4329",
      "source": "https://goehs.kr/goehs/cm/cntnts/cntntsView.do?cntntsId=2150&mi=18070",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "운영중",
      "jurisdiction": "화성·오산 지역 / 학교급별 접수 절차 확인",
      "services": [
        {
          "id": "SVC-Y22-001",
          "name": "특수교육대상자 진단평가·선정배치 안내",
          "category": "교육·청소년",
          "target": "특수교육이 필요한 학생과 보호자",
          "description": "특수교육대상자 진단평가 및 선정·배치 절차 안내. 교육적 필요와 자격은 별도 심사.",
          "method": "학교·보호자와 교육지원청 접수절차 확인",
          "operation": "공식 안내에서 서비스 존재 확인·개별 접수는 재확인",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "장애인"
            ],
            "need": [
              "교육"
            ],
            "form": [
              "상담",
              "정보 제공"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://goehs.kr/goehs/cm/cntnts/cntntsView.do?cntntsId=2150&mi=18070",
          "verification": {
            "status": "확인완료",
            "date": "2026-11-24",
            "method": "2026-11-24 화성오산교육지원청 공식 안내 재열람(진단·평가 절차, 2027학년도 계획 게시 확인)",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-Y22-002",
          "name": "보조공학기기·치료지원 서비스 안내",
          "category": "교육·청소년",
          "target": "특수교육 관련 지원이 필요한 학생과 보호자",
          "description": "보조공학기기 대여, 특수교육 관련 치료지원 정보. 지원 대상·범위·대여 가능 여부 확인.",
          "method": "센터에서 실제 지원요건 및 이용가능한 서비스 문의",
          "operation": "공식 안내에서 서비스 존재 확인·개별 접수는 재확인",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "장애인"
            ],
            "need": [
              "교육",
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "정보 제공"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://seoyeon-h.goehs.kr/goehs/co/cp/pageView.do?mi=18069",
          "verification": {
            "status": "확인완료",
            "date": "2026-11-24",
            "method": "2026-11-24 화성오산 특수교육지원센터 공식 안내 재열람(보조공학기기·치료지원 안내, 031-377-4329)",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-Y22-003",
          "name": "순회교육·개별화교육 지원",
          "category": "교육·청소년",
          "target": "특수교육대상 학생·학교",
          "description": "순회교육·개별화교육 및 특수학급 협력적 수업지원 업무 안내.",
          "method": "학교·교육지원청에서 의뢰·배정 절차 확인",
          "operation": "2026-11-24 재점검: 공식 페이지가 업무분장표뿐이라 서비스 안내 근거로 부족. 연계 전 담당기관에 직접 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "장애인"
            ],
            "need": [
              "교육"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://goehs.kr/goehs/jo/jobshare/selectJobShareView.do?deptNm=%EC%B4%88%EB%93%B1%EA%B5%90%EC%9C%A1%EC%A7%80%EC%9B%90%EA%B3%BC&mi=18196",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-24",
            "method": "정부·교육청 공식 안내 검토(실제 접수 별도)",
            "by": "자료 관리자",
            "next": "2026-12-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Y22-SPEC",
        "owner_type": "organization",
        "owner_id": "ORG-Y22-SPEC",
        "dept": "특수교육지원센터",
        "phone": "031-377-4329",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://seoyeon-h.goehs.kr/goehs/co/cp/pageView.do?mi=18069",
        "verified_on": "2026-10-24"
      },
      "address": "경기도 오산시 성호대로 43 성산초등학교 내",
      "addressSource": "https://seoyeon-h.goehs.kr/goehs/co/cp/pageView.do?mi=18069",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-10-24",
      "addressNote": "교육지원청 공식 위치 안내"
    },
    {
      "id": "ORG-Y22-EDU",
      "name": "경기도교육청",
      "level": "경기도",
      "kind": "교육행정",
      "summary": "학업중단 예방·위탁형 대안교육·학생맞춤통합지원 등 광역 교육복지 정책과 지역 연계.",
      "site": "https://www.goe.go.kr/",
      "phone": "031-1396",
      "source": "https://www.goe.go.kr/goe/na/ntt/selectNttInfo.do?nttSn=2341259",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "운영중",
      "jurisdiction": "경기도 학생 / 학교·교육지원청별 접수 확인",
      "services": [
        {
          "id": "SVC-Y22-004",
          "name": "대안교육 위탁기관·학업중단 예방 연계",
          "category": "교육·청소년",
          "target": "학업중단 위험이 있는 경기도 중·고교 학생",
          "description": "학교·지역 연계 학업중단 예방과 2026 대안교육 위탁기관 운영 안내. 재적학교 학적 관리.",
          "method": "재적학교와 위탁기관 사전협의·학교 추천 필요",
          "operation": "2026-11-24 재점검: 공식 페이지 본문이 열리지 않음(메뉴만 확인). 연계 전 담당기관에 직접 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "교육",
              "정신건강"
            ],
            "form": [
              "서비스 제공",
              "정보 제공"
            ],
            "intake": [
              "협력기관 추천"
            ]
          },
          "operationType": "시즌",
          "localAvailable": "확인 필요",
          "source": "https://goe.go.kr/goe/cm/cntnts/cntntsView.do?cntntsId=1112&mi=10153",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-24",
            "method": "정부·교육청 공식 안내 검토(실제 접수 별도)",
            "by": "자료 관리자",
            "next": "2026-12-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-Y22-005",
          "name": "학업중단 숙려제·경기온라인학교 이음교실",
          "category": "교육·청소년",
          "target": "학업중단 숙려에 참여하는 학생",
          "description": "학교 내 대안교실 및 온라인 이음교실을 통한 학습·상담·관계회복 지원 안내.",
          "method": "학교별 숙려제·온라인 과정 신청 대상 및 개설 확인",
          "operation": "2026-11-24 재점검: 등록된 원문 주소가 다른 공지(수능부정행위신고센터)로 바뀜, 출처 재지정 필요. 연계 전 담당기관에 직접 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "교육",
              "정신건강"
            ],
            "form": [
              "서비스 제공",
              "정보 제공"
            ],
            "intake": [
              "협력기관 추천"
            ]
          },
          "operationType": "시즌",
          "localAvailable": "확인 필요",
          "source": "https://www.goe.go.kr/goe/na/ntt/selectNttInfo.do?nttSn=2341259",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-24",
            "method": "정부·교육청 공식 안내 검토(실제 접수 별도)",
            "by": "자료 관리자",
            "next": "2026-12-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-Y22-006",
          "name": "학생맞춤통합지원 학교·지역사회 협력",
          "category": "사례관리",
          "target": "학습·정서·돌봄 등 복합적 어려움의 학생",
          "description": "2026 학생맞춤통합지원 체계에 따른 학교-교육지원청-지역기관 협력 정책 안내.",
          "method": "재적학교 학생지원 담당자와 관할 교육지원청 문의",
          "operation": "2026-11-24 재점검: 교육부 원문 서버 오류로 재열람 실패. 연계 전 담당기관에 직접 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "위기가구"
            ],
            "need": [
              "사례관리",
              "교육"
            ],
            "form": [
              "상담",
              "정보 제공"
            ],
            "intake": [
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=105348&lev=0",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-24",
            "method": "정부·교육청 공식 안내 검토(실제 접수 별도)",
            "by": "자료 관리자",
            "next": "2026-12-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Y22-EDU",
        "owner_type": "organization",
        "owner_id": "ORG-Y22-EDU",
        "dept": "경기에듀콜센터",
        "phone": "031-1396",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.goe.go.kr/goe/cm/cntnts/cntntsView.do?cntntsId=1593&mi=10153",
        "verified_on": "2026-10-24"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "광역 정책사업의 접수 위치는 학교별 확인"
    },
    {
      "id": "ORG-Y22-DIDIM",
      "name": "국립중앙청소년디딤센터",
      "level": "경기도",
      "kind": "국립청소년 치료재활시설",
      "summary": "정서·행동 어려움 청소년의 거주형 상담·치료·학습·자립 회복 서비스.",
      "site": "https://www.nyhc.or.kr/",
      "phone": "031-333-1740",
      "source": "https://youth.go.kr/youth/youth/contents/emtGhvrHlForm.yt",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "운영중",
      "jurisdiction": "전국 대상 모집 / 경기도 용인 소재",
      "services": [
        {
          "id": "SVC-Y22-007",
          "name": "청소년 정서·행동 집중치료재활 과정",
          "category": "정신건강",
          "target": "정서·행동에 어려움이 있는 만 9~18세 청소년(심사 필요)",
          "description": "거주형 상담·치료·보호를 제공하는 전문 치유과정. 모집·비용·입교 심사 확인.",
          "method": "공식 누리집·1388 통해 모집·신청·입교심사 확인",
          "operation": "2026년 과정 신청은 모두 마감(2026-11-24 확인). 2027년 모집 공고 게시 후 다시 확인. 상담 1388·051-662-3100.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "정신건강",
              "의료·건강",
              "돌봄"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "온라인",
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.kyci.or.kr/news/2025_12/notice03.asp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "2026-11-24 국립중앙청소년디딤센터 공식 공지 재열람: 2026년 과정 신청 모두 마감(최종 2026.9.21.), 2027년 모집 공고 미게시",
            "by": "자료 관리자",
            "next": "2027-01-31"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-Y22-008",
          "name": "대안교육·진로·자립 회복 과정",
          "category": "교육·청소년",
          "target": "입교심사를 거친 치유과정 청소년",
          "description": "입교 과정에서 대안교육·학습권·진로탐색·자립 활동 병행.",
          "method": "입교 과정별 교육·자립지원 범위 확인",
          "operation": "2026-11-24 재점검: 청소년 포털 원문 자동 열람 차단으로 재열람 실패. 연계 전 담당기관에 직접 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "교육",
              "고용·자립",
              "정신건강"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "온라인",
              "협력기관 추천"
            ]
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://youth.go.kr/youth/youth/contents/emtGhvrHlForm.yt",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-24",
            "method": "정부·교육청 공식 안내 검토(실제 접수 별도)",
            "by": "자료 관리자",
            "next": "2026-12-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Y22-DIDIM",
        "owner_type": "organization",
        "owner_id": "ORG-Y22-DIDIM",
        "dept": "입교문의",
        "phone": "031-333-1740",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://youth.go.kr/youth/youth/contents/emtGhvrHlForm.yt",
        "verified_on": "2026-10-24"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "방문주소·과정별 모집요건은 공식 센터에 확인"
    },
    {
      "id": "ORG-Z26-1388",
      "name": "청소년상담 1388",
      "level": "민간",
      "kind": "전국 공공 상담창구",
      "summary": "9~24세 청소년과 보호자를 위한 365일 24시간 전화·문자·카카오톡·사이버 상담. 지역 청소년상담복지센터·청소년안전망으로 연결.",
      "site": "https://www.1388.go.kr/",
      "phone": "1388",
      "source": "https://www.bokjiro.go.kr/ssis-tbu/cms/pc/news/promotion/1307645_1118.html",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "운영중",
      "jurisdiction": "전국 / 오산은 오산시청소년상담복지센터와 연결",
      "services": [
        {
          "id": "SVC-Z26-001",
          "name": "청소년 24시간 고민상담",
          "category": "정신건강",
          "target": "9~24세 청소년·보호자",
          "description": "학업·관계·가족·위기 고민을 전화·문자·카카오톡 「청소년상담1388」·1388.go.kr로 상담. 필요 시 지역 청소년상담복지센터 연결.",
          "method": "국번 없이 1388(휴대전화는 지역번호+1388), 문자 1388, 카카오톡 채널",
          "operation": "공식 공개 안내에서 창구 존재 확인. 현재 운영시간·대상·접수는 연계 전 재확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "청소년",
              "청년"
            ],
            "need": [
              "정신건강",
              "안전·권리보호"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.bokjiro.go.kr/ssis-tbu/cms/pc/news/promotion/1307645_1118.html",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-26",
            "method": "공식 공개 안내 웹 열람; 실제 접수·운영시간·대상 선정 미확인",
            "by": "자료 관리자",
            "next": "2027-01-26"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-1388",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-1388",
        "dept": "",
        "phone": "1388",
        "fax": "",
        "email": "",
        "hours": "365일 24시간",
        "note": "대표전화",
        "source_url": "https://www.bokjiro.go.kr/ssis-tbu/cms/pc/news/promotion/1307645_1118.html",
        "verified_on": "2026-10-26"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": ""
    },
    {
      "id": "ORG-Z26-109",
      "name": "자살예방상담전화 109 · 정신건강위기상담 1577-0199",
      "level": "민간",
      "kind": "전국 공공 위기상담",
      "summary": "자살 생각·정신건강 위기에 대한 24시간 전화상담. 2024년 1월 1393을 109로 통합했고 1577-0199는 정신건강 위기상담으로 유지. 한국생명존중희망재단 안내 기준.",
      "site": "https://www.kfsp.or.kr/",
      "phone": "109",
      "source": "https://www.kfsp.or.kr/",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "운영중",
      "jurisdiction": "전국",
      "services": [
        {
          "id": "SVC-Z26-002",
          "name": "자살예방 24시간 전화상담",
          "category": "정신건강",
          "target": "자살 생각이 있거나 주변인이 걱정되는 누구나",
          "description": "자살 위기 상담과 지역 정신건강복지센터·응급 연계. 생명이 급한 상황은 112·119 우선.",
          "method": "국번 없이 109 (정신건강 위기상담은 1577-0199)",
          "operation": "공식 공개 안내에서 창구 존재 확인. 현재 운영시간·대상·접수는 연계 전 재확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "청소년",
              "청년",
              "중장년",
              "노인"
            ],
            "need": [
              "정신건강",
              "안전·권리보호"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.kfsp.or.kr/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-26",
            "method": "공식 공개 안내 웹 열람; 실제 접수·운영시간·대상 선정 미확인",
            "by": "자료 관리자",
            "next": "2027-01-26"
          },
          "contacts": [
            {
              "contact_id": "CON-Z26-0199",
              "owner_type": "service",
              "owner_id": "SVC-Z26-002",
              "dept": "정신건강 위기상담",
              "phone": "1577-0199",
              "fax": "",
              "email": "",
              "hours": "",
              "note": "",
              "source_url": "https://www.kfsp.or.kr/",
              "verified_on": "2026-10-26"
            }
          ],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-109",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-109",
        "dept": "",
        "phone": "109",
        "fax": "",
        "email": "",
        "hours": "24시간",
        "note": "대표전화",
        "source_url": "https://www.kfsp.or.kr/",
        "verified_on": "2026-10-26"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": ""
    },
    {
      "id": "ORG-Z26-129",
      "name": "보건복지상담센터 129",
      "level": "민간",
      "kind": "전국 공공 상담창구",
      "summary": "보건의료·사회복지·아동·노인·장애인 제도 안내 상담. 긴급복지·복지사각지대·학대·정신건강 상담은 24시간 긴급상담으로 분류.",
      "site": "https://www.129.go.kr/",
      "phone": "129",
      "source": "https://www.129.go.kr/",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "운영중",
      "jurisdiction": "전국",
      "services": [
        {
          "id": "SVC-Z26-003",
          "name": "보건복지 제도 상담·긴급지원 연결",
          "category": "경제·긴급",
          "target": "복지제도 안내가 필요한 국민, 위기가구",
          "description": "긴급복지지원·복지사각지대·학대·정신건강 상담은 24시간, 일반 상담은 평일 09:00~18:00. 전화·채팅·카카오톡·수어 영상 상담.",
          "method": "국번 없이 129",
          "operation": "공식 공개 안내에서 창구 존재 확인. 현재 운영시간·대상·접수는 연계 전 재확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "위기가구",
              "1인가구",
              "노인",
              "장애인"
            ],
            "need": [
              "소득·생계",
              "사례관리"
            ],
            "form": [
              "상담",
              "정보 제공"
            ],
            "intake": [
              "전화",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.129.go.kr/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-26",
            "method": "공식 공개 안내 웹 열람; 실제 접수·운영시간·대상 선정 미확인",
            "by": "자료 관리자",
            "next": "2027-01-26"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-129",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-129",
        "dept": "",
        "phone": "129",
        "fax": "",
        "email": "",
        "hours": "일반 평일 09:00~18:00 / 긴급상담 24시간",
        "note": "대표전화",
        "source_url": "https://www.129.go.kr/",
        "verified_on": "2026-10-26"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": ""
    },
    {
      "id": "ORG-Z26-D4U",
      "name": "디지털성범죄피해자지원센터",
      "level": "민간",
      "kind": "전국 공공 피해지원기관",
      "summary": "한국여성인권진흥원이 운영. 디지털성범죄 피해 상담, 불법촬영물 삭제지원·유포 모니터링, 수사·법률·의료 연계를 한 곳에서 지원.",
      "site": "https://d4u.stop.or.kr/",
      "phone": "02-735-8994",
      "source": "https://www.korea.kr/news/pressReleaseView.do?newsId=156287727",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "운영중",
      "jurisdiction": "전국 / 경기도 안에서는 마주봄센터와 함께 확인",
      "services": [
        {
          "id": "SVC-Z26-004",
          "name": "디지털성범죄 피해 상담·삭제지원",
          "category": "안전·권리보호",
          "target": "불법촬영·유포·협박 등 디지털성범죄 피해자, 가족",
          "description": "피해 상담, 불법촬영물 삭제 요청·유포 모니터링, 수사·법률·의료·보호 연계. 피해 자료는 공유하지 말고 센터 안내에 따라 보존.",
          "method": "02-735-8994 전화 또는 온라인 상담게시판. 공식 누리집에 1366 안내도 함께 표시.",
          "operation": "공식 공개 안내에서 창구 존재 확인. 현재 운영시간·대상·접수는 연계 전 재확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "청소년",
              "청년",
              "위기가구"
            ],
            "need": [
              "안전·권리보호",
              "법률·금융",
              "정신건강"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://d4u.stop.or.kr/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-26",
            "method": "공식 공개 안내 웹 열람; 실제 접수·운영시간·대상 선정 미확인",
            "by": "자료 관리자",
            "next": "2027-01-26"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-D4U",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-D4U",
        "dept": "",
        "phone": "02-735-8994",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.korea.kr/news/pressReleaseView.do?newsId=156287727",
        "verified_on": ""
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "상담시간은 2018년 보도 기준이므로 재확인"
    },
    {
      "id": "ORG-Z26-1342",
      "name": "한국마약퇴치운동본부 마약상담 1342",
      "level": "민간",
      "kind": "전국 공공 중독상담",
      "summary": "마약류 사용자·가족·지인을 위한 24시간 익명 전화상담과 카카오톡 상담. 전국 함께한걸음센터(경기 포함) 회복지원으로 연계. 식약처 산하 공공기관.",
      "site": "",
      "phone": "1342",
      "source": "https://www.dailymedi.com/news/news_view.php?wr_id=939794",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "운영중",
      "jurisdiction": "전국 / 경기함께한걸음센터 연계",
      "services": [
        {
          "id": "SVC-Z26-005",
          "name": "마약류 24시간 익명 상담",
          "category": "정신건강",
          "target": "마약류 사용자·가족·지인",
          "description": "익명 전화·카카오톡 상담 후 치료보호기관·회복지원 정보 제공. 처벌 관련 불안은 상담에서 먼저 확인.",
          "method": "국번 없이 1342, 카카오톡 상담",
          "operation": "언론 보도로 존재 확인, 공식 안내 미열람. 연계 전 기관에 직접 확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "청소년",
              "청년",
              "중장년"
            ],
            "need": [
              "정신건강",
              "의료·건강"
            ],
            "form": [
              "상담",
              "정보 제공"
            ],
            "intake": [
              "전화",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.dailymedi.com/news/news_view.php?wr_id=939794",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-Z26-006",
          "name": "함께한걸음센터 회복지원 연계",
          "category": "정신건강",
          "target": "마약류 중독 회복이 필요한 사람과 가족",
          "description": "전국 함께한걸음센터(경기함께한걸음센터 포함)의 상담·재활 프로그램 연계. 지역 중독관리통합지원센터와 협약 운영.",
          "method": "1342 상담 후 센터 연결",
          "operation": "언론 보도로 존재 확인, 공식 안내 미열람. 연계 전 기관에 직접 확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "청년",
              "중장년"
            ],
            "need": [
              "정신건강",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://m.dailypharm.com/user/news/9797",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-1342",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-1342",
        "dept": "",
        "phone": "1342",
        "fax": "",
        "email": "",
        "hours": "24시간(보도 기준)",
        "note": "대표전화",
        "source_url": "https://www.dailymedi.com/news/news_view.php?wr_id=939794",
        "verified_on": ""
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "공식 누리집 직접 열람 실패(2026-10-26), 보도 기준"
    },
    {
      "id": "ORG-Z26-GMBL",
      "name": "경기남부도박문제예방치유센터",
      "level": "경기도",
      "kind": "중독 상담기관",
      "summary": "한국도박문제예방치유원 지역센터. 도박문제 당사자·가족 상담과 치유·회복 지원. 전국 상담전화 1336과 연결.",
      "site": "",
      "phone": "031-243-8280",
      "source": "https://www.dhlottery.co.kr/hpns/ovmPrvnDscsnInfoView",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "운영중",
      "jurisdiction": "경기 남부 / 오산 이용 가능 여부는 센터 확인",
      "services": [
        {
          "id": "SVC-Z26-007",
          "name": "도박문제 상담·치유",
          "category": "정신건강",
          "target": "도박문제 당사자와 가족",
          "description": "도박문제 상담, 치유·회복 프로그램, 가족상담. 온라인·청소년 도박도 상담 대상인지 센터에 확인.",
          "method": "031-243-8280 또는 전국 도박문제 상담 1336",
          "operation": "공식 공개 안내에서 창구 존재 확인. 현재 운영시간·대상·접수는 연계 전 재확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "청소년",
              "청년",
              "중장년",
              "가족·한부모"
            ],
            "need": [
              "정신건강",
              "법률·금융"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.dhlottery.co.kr/hpns/ovmPrvnDscsnInfoView",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-26",
            "method": "공식 공개 안내 웹 열람; 실제 접수·운영시간·대상 선정 미확인",
            "by": "자료 관리자",
            "next": "2027-01-26"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-GMBL",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-GMBL",
        "dept": "",
        "phone": "031-243-8280",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.dhlottery.co.kr/hpns/ovmPrvnDscsnInfoView",
        "verified_on": "2026-10-26"
      },
      "address": "경기도 수원시 팔달구 효원로 119(매교동) 청궁빌딩 6층",
      "addressSource": "https://www.dhlottery.co.kr/hpns/ovmPrvnDscsnInfoView",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-10-26",
      "addressNote": "동행복권 도박문제 상담 안내의 지역센터 목록 기준"
    },
    {
      "id": "ORG-Z26-DANURI",
      "name": "다누리콜센터 1577-1366",
      "level": "민간",
      "kind": "전국 공공 다문화 상담",
      "summary": "결혼이민자·이주여성·다문화가족을 위한 다국어 생활·위기 상담 창구. 성평등가족부 운영 지원.",
      "site": "https://www.liveinkorea.kr/",
      "phone": "1577-1366",
      "source": "https://www.mogef.go.kr/cc/dcc/cc_dcc_f001.do",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "운영중",
      "jurisdiction": "전국 / 오산은 오산시가족센터와 연결",
      "services": [
        {
          "id": "SVC-Z26-008",
          "name": "다문화가족 다국어 상담",
          "category": "가족지원",
          "target": "결혼이민자·이주여성·다문화가족",
          "description": "생활정보·가족갈등·폭력피해 등 상담과 지역 가족센터 연결. 24시간 365일, 13개 언어(한국어·영어·중국어·베트남어·타갈로그어·크메르어·몽골어·러시아어·일본어·태국어·라오스어·우즈베크어·네팔어). 인천시 외국인 안내 기준.",
          "method": "1577-1366",
          "operation": "공식 공개 안내에서 창구 존재 확인. 현재 운영시간·대상·접수는 연계 전 재확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "다문화",
              "가족·한부모"
            ],
            "need": [
              "가족지원",
              "안전·권리보호"
            ],
            "form": [
              "상담",
              "정보 제공"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.incheon.go.kr/ml_kr/MLKR050202",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-26",
            "method": "공식 공개 안내 웹 열람; 실제 접수·운영시간·대상 선정 미확인",
            "by": "자료 관리자",
            "next": "2027-01-26"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-DANURI",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-DANURI",
        "dept": "",
        "phone": "1577-1366",
        "fax": "",
        "email": "",
        "hours": "24시간 365일",
        "note": "대표전화",
        "source_url": "https://www.incheon.go.kr/ml_kr/MLKR050202",
        "verified_on": "2026-10-26"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "운영시간·지원언어 재확인"
    },
    {
      "id": "ORG-Z26-1389",
      "name": "노인학대 신고전화 1577-1389",
      "level": "민간",
      "kind": "전국 공공 신고창구",
      "summary": "노인학대 신고와 상담을 노인보호전문기관으로 연결하는 전국 대표번호. 경기도 안에 노인보호전문기관 6곳과 학대피해노인전용쉼터 3곳 운영(2026년 6월 보도).",
      "site": "",
      "phone": "1577-1389",
      "source": "https://news.seoul.go.kr/welfare/archives/16277",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "미확인",
      "jurisdiction": "전국 / 오산 관할은 경기남부노인보호전문기관(031-268-1389)",
      "services": [
        {
          "id": "SVC-Z26-009",
          "name": "노인학대 신고·상담",
          "category": "안전·권리보호",
          "target": "학대가 의심되는 노인, 가족·이웃·종사자",
          "description": "신고 접수 후 노인보호전문기관이 현장조사·분리·회복지원·재발 점검. 긴급 위험은 112.",
          "method": "1577-1389 / 긴급 112",
          "operation": "언론 보도로 존재 확인, 공식 안내 미열람. 연계 전 기관에 직접 확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "노인"
            ],
            "need": [
              "안전·권리보호",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://news.seoul.go.kr/welfare/archives/16277",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-1389",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-1389",
        "dept": "",
        "phone": "1577-1389",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://news.seoul.go.kr/welfare/archives/16277",
        "verified_on": ""
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": ""
    },
    {
      "id": "ORG-Z26-8295",
      "name": "장애인학대 신고전화 1644-8295",
      "level": "민간",
      "kind": "전국 공공 신고창구",
      "summary": "장애인학대 신고를 지역 장애인권익옹호기관으로 연결하는 전국 대표번호. 오산은 경기남부장애인권익옹호기관과 함께 확인.",
      "site": "",
      "phone": "1644-8295",
      "source": "https://www.koddi.or.kr/webzine/didimdol/vol297/subpage_004.html",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "운영중",
      "jurisdiction": "전국",
      "services": [
        {
          "id": "SVC-Z26-010",
          "name": "장애인학대 신고·상담",
          "category": "안전·권리보호",
          "target": "학대·착취가 의심되는 장애인, 주변인",
          "description": "신고 접수 후 지역 장애인권익옹호기관이 조사·보호·회복을 지원. 수사기관 신고도 가능.",
          "method": "1644-8295 / 긴급 112",
          "operation": "공식 공개 안내에서 창구 존재 확인. 현재 운영시간·대상·접수는 연계 전 재확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "장애인"
            ],
            "need": [
              "안전·권리보호",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.koddi.or.kr/webzine/didimdol/vol297/subpage_004.html",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-26",
            "method": "공식 공개 안내 웹 열람; 실제 접수·운영시간·대상 선정 미확인",
            "by": "자료 관리자",
            "next": "2027-01-26"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-8295",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-8295",
        "dept": "",
        "phone": "1644-8295",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.koddi.or.kr/webzine/didimdol/vol297/subpage_004.html",
        "verified_on": "2026-10-26"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": ""
    },
    {
      "id": "ORG-Z26-1397",
      "name": "서민금융진흥원 서민금융콜센터 1397",
      "level": "민간",
      "kind": "전국 공공 금융상담",
      "summary": "대출·보증 등 서민금융, 채무조정, 취업·복지 연계를 안내하는 통합 콜센터. 전국 서민금융통합지원센터와 연결.",
      "site": "",
      "phone": "1397",
      "source": "https://m.go.seoul.co.kr/news/2019/01/02/20190102019001",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "미확인",
      "jurisdiction": "전국 / 경기도서민금융복지지원센터와 함께 확인",
      "services": [
        {
          "id": "SVC-Z26-011",
          "name": "서민금융·채무 통합상담",
          "category": "법률·금융",
          "target": "대출·보증·채무로 어려운 서민",
          "description": "서민금융 상품 안내, 채무조정·복지·취업 연계. 금융상품 승인을 보장하지 않음.",
          "method": "국번 없이 1397",
          "operation": "언론 보도로 존재 확인, 공식 안내 미열람. 연계 전 기관에 직접 확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "청년",
              "중장년",
              "1인가구",
              "위기가구"
            ],
            "need": [
              "법률·금융",
              "소득·생계"
            ],
            "form": [
              "상담",
              "정보 제공"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://m.go.seoul.co.kr/news/2019/01/02/20190102019001",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-1397",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-1397",
        "dept": "",
        "phone": "1397",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://m.go.seoul.co.kr/news/2019/01/02/20190102019001",
        "verified_on": ""
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "2019년 보도 기준, 운영시간 재확인"
    },
    {
      "id": "ORG-Z26-117",
      "name": "학교폭력 신고·상담 117",
      "level": "민간",
      "kind": "전국 공공 신고창구",
      "summary": "학교폭력·여성폭력 등 신고를 받는 경찰 신고센터. Wee센터·청소년상담 인력과 연계하는 원스톱 대응체계.",
      "site": "",
      "phone": "117",
      "source": "https://hangyo.com/mobile/article.html?no=39022",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "미확인",
      "jurisdiction": "전국 / 긴급 위험은 112",
      "services": [
        {
          "id": "SVC-Z26-012",
          "name": "학교폭력 신고·상담",
          "category": "안전·권리보호",
          "target": "학교폭력 피해·목격 학생, 보호자, 교사",
          "description": "학교폭력 신고 접수와 Wee센터·청소년상담 연계. 생명·신체 위험이 있으면 112.",
          "method": "국번 없이 117",
          "operation": "언론 보도로 존재 확인, 공식 안내 미열람. 연계 전 기관에 직접 확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "안전·권리보호",
              "교육"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://hangyo.com/mobile/article.html?no=39022",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-117",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-117",
        "dept": "",
        "phone": "117",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://hangyo.com/mobile/article.html?no=39022",
        "verified_on": ""
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "2012년 보도 기준, 현재 운영방식 재확인"
    },
    {
      "id": "ORG-Z26-SMART",
      "name": "스마트쉼센터",
      "level": "민간",
      "kind": "전국 공공 과의존 상담",
      "summary": "스마트폰·인터넷 과의존 예방교육과 상담. 학교·기관 신청 시 찾아가는 집중상담 운영(전국 18곳, 2025년 보도).",
      "site": "https://www.iapc.or.kr/kor/index.do",
      "phone": "1599-0075",
      "source": "https://www.iapc.or.kr/kor/index.do",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "미확인",
      "jurisdiction": "전국 / 경기 센터 위치 확인 필요",
      "services": [
        {
          "id": "SVC-Z26-013",
          "name": "스마트폰 과의존 상담·찾아가는 상담",
          "category": "정신건강",
          "target": "스마트폰·인터넷 사용 조절이 어려운 아동·청소년·성인, 학교·기관",
          "description": "개인 상담과 예방교육, 학교·기관 신청형 찾아가는 집중상담.",
          "method": "스마트쉼센터 누리집 신청",
          "operation": "언론 보도로 존재 확인, 공식 안내 미열람. 연계 전 기관에 직접 확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "청년"
            ],
            "need": [
              "정신건강",
              "교육"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "온라인",
              "공모"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://newsseoul.co.kr/news/view/1065603004187755",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-SMART",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-SMART",
        "dept": "상담·예방교육",
        "phone": "1599-0075",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.iapc.or.kr/kor/index.do",
        "verified_on": "2026-12-04"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": ""
    },
    {
      "id": "ORG-Z26-HOPE",
      "name": "경기도 자립지원전담기관 희망너울",
      "level": "경기도",
      "kind": "자립준비청년 지원",
      "summary": "경기도 보호종료 자립준비청년의 취업역량 강화, 멘토링, 정서지원 등 자립지원 사업 수행.",
      "site": "https://ggjarip.or.kr/",
      "phone": "1566-2714",
      "source": "https://ggjarip.or.kr/",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "운영중",
      "jurisdiction": "경기도 자립준비청년",
      "services": [
        {
          "id": "SVC-Z26-014",
          "name": "자립준비청년 취업역량·멘토링 지원",
          "category": "취업·자립",
          "target": "경기도 자립준비청년(보호종료 아동)",
          "description": "교육 수강료·자격증 응시료·체험비 지원(2024년 기준 금액), 취업 역량 교육, 멘토-멘티 정서지원. 연도별 사업 재확인.",
          "method": "1566-2714(취업역량) / 1566-2741(멘토링)",
          "operation": "공식 공개 안내에서 창구 존재 확인. 현재 운영시간·대상·접수는 연계 전 재확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "청년"
            ],
            "need": [
              "고용·자립",
              "정신건강"
            ],
            "form": [
              "현금",
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.gg.go.kr/myggd/vol179/sub2_4.html",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-10-26",
            "method": "공식 공개 안내 웹 열람; 실제 접수·운영시간·대상 선정 미확인",
            "by": "자료 관리자",
            "next": "2027-01-26"
          },
          "contacts": [
            {
              "contact_id": "CON-Z26-HOPE2",
              "owner_type": "service",
              "owner_id": "SVC-Z26-014",
              "dept": "멘토-멘티 함께 서기",
              "phone": "1566-2741",
              "fax": "",
              "email": "",
              "hours": "",
              "note": "",
              "source_url": "https://www.gg.go.kr/myggd/vol179/sub2_4.html",
              "verified_on": "2026-10-26"
            }
          ],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-HOPE",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-HOPE",
        "dept": "",
        "phone": "1566-2714",
        "fax": "031-346-7086",
        "email": "ggjarip@ggjarip.or.kr",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://ggjarip.or.kr/",
        "verified_on": "2026-12-04"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": ""
    },
    {
      "id": "ORG-Z26-LABOR",
      "name": "경기도노동권익센터",
      "level": "경기도",
      "kind": "노동 권익 상담",
      "summary": "임금체불·부당해고 등 노동 상담과 권리구제 안내. 남부센터는 수원역 2층(2025년 1월 보도).",
      "site": "https://labor.gg.go.kr/",
      "phone": "031-8030-4541",
      "source": "https://labor.gg.go.kr/",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "미확인",
      "jurisdiction": "경기도 노동자 / 남부센터 수원역",
      "services": [
        {
          "id": "SVC-Z26-015",
          "name": "임금체불·노동권익 상담",
          "category": "법률·금융",
          "target": "경기도 노동자",
          "description": "임금체불·부당해고 상담, 권리구제 절차와 체불임금 생계비 융자 안내, 노무사 심층상담 연결.",
          "method": "남부센터(수원역 2층) 방문 또는 센터 문의",
          "operation": "언론 보도로 존재 확인, 공식 안내 미열람. 연계 전 기관에 직접 확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "청년",
              "중장년"
            ],
            "need": [
              "법률·금융",
              "고용·자립"
            ],
            "form": [
              "상담",
              "정보 제공"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.hankyung.com/article/202501169612h",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-LABOR",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-LABOR",
        "dept": "노무법률 전화상담",
        "phone": "031-8030-4541",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://labor.gg.go.kr/",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 의정부시 청사로 1, 경기도청 북부청사 별관 4층",
      "addressSource": "https://labor.gg.go.kr/info/location/",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-04",
      "addressNote": "본센터 기준. 남부센터는 수원역 2층(경기도 수원시 팔달구 덕영대로 924)."
    },
    {
      "id": "ORG-Z26-JARAM",
      "name": "오산시 함께자람센터(다함께돌봄)",
      "level": "오산시",
      "kind": "초등 방과후 돌봄",
      "summary": "오산시가 운영하는 다함께돌봄센터. 초등학생 방과후 돌봄과 일부 센터의 이른 아침·야간 긴급돌봄 제공(2026년 7월 보도 21곳 운영).",
      "site": "",
      "phone": "",
      "source": "https://www.dailian.co.kr/news/view/1672769",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "운영중",
      "jurisdiction": "오산시 / 센터별 정원·우선순위 확인",
      "services": [
        {
          "id": "SVC-Z26-016",
          "name": "초등 방과후 돌봄",
          "category": "돌봄·생활",
          "target": "오산시 초등학생",
          "description": "방과후 상시·일시 돌봄과 프로그램. 센터별 정원·대기·우선순위 확인.",
          "method": "센터별 신청(오산시 안내 확인)",
          "operation": "언론 보도로 존재 확인, 공식 안내 미열람. 연계 전 기관에 직접 확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "아동"
            ],
            "need": [
              "돌봄",
              "교육"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.dailian.co.kr/news/view/1672769",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-Z26-017",
          "name": "이른 아침·야간 긴급돌봄",
          "category": "돌봄·생활",
          "target": "긴급 돌봄이 필요한 오산시 초등학생 가정",
          "description": "일부 센터(2026년 7월 보도 14곳)에서 07시~등교 전, 19시~24시 돌봄. 사전 신청 필요.",
          "method": "사전 신청(센터별 확인)",
          "operation": "언론 보도로 존재 확인, 공식 안내 미열람. 연계 전 기관에 직접 확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "아동",
              "가족·한부모"
            ],
            "need": [
              "돌봄"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.dailian.co.kr/news/view/1672769",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-JARAM",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-JARAM",
        "dept": "",
        "phone": "",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "",
        "verified_on": ""
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "센터별 위치·전화는 오산시 공식 안내로 확인"
    },
    {
      "id": "ORG-Z26-SAEIL",
      "name": "오산여성새로일하기센터",
      "level": "오산시",
      "kind": "경력단절 여성 취업지원",
      "summary": "경력단절 여성의 직업교육훈련·취업상담·취업연계 지원. 오산고용복지플러스센터 3층.",
      "site": "https://www.work.go.kr/osan/ctrIntro/ctrWork/ctrWorkDetail.do?detCode=4&menuCd=40222",
      "phone": "031-8024-9861",
      "source": "https://saeil.mogef.go.kr/hom/info/search.do?page=11",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-12-04",
      "status": "운영중",
      "jurisdiction": "오산시 및 인근",
      "services": [
        {
          "id": "SVC-Z26-018",
          "name": "경력단절 여성 직업교육·취업연계",
          "category": "취업·자립",
          "target": "취업을 원하는 경력단절 여성",
          "description": "직업교육훈련·직업상담·취업알선 및 취업 후 사후관리. 과정별 모집 일정은 센터에 확인.",
          "method": "센터 전화 또는 새일센터 공식 안내에서 과정별 모집·접수 확인",
          "operation": "공식 사업 안내 확인. 현재 모집·대기·예산은 기관에 확인.",
          "editedOn": "2026-12-04",
          "tags": {
            "target": [
              "중장년",
              "가족·한부모"
            ],
            "need": [
              "고용·자립",
              "교육"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "직접 방문",
              "공모"
            ]
          },
          "operationType": "공모형",
          "localAvailable": "확인 필요",
          "source": "https://www.work.go.kr/osan/ctrIntro/ctrWork/ctrWorkDetail.do?detCode=4&menuCd=40222",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-04",
            "method": "공식 기관·사업 안내 열람",
            "by": "공개자료 검수",
            "next": "2027-01-04"
          },
          "contacts": [],
          "rounds": [],
          "verifiedLinks": [
            {
              "kind": "official_guide",
              "label": "새일센터 공식 사업 안내",
              "url": "https://www.work.go.kr/osan/ctrIntro/ctrWork/ctrWorkDetail.do?detCode=4&menuCd=40222",
              "source_url": "https://www.work.go.kr/osan/ctrIntro/ctrWork/ctrWorkDetail.do?detCode=4&menuCd=40222",
              "checked_on": "2026-12-04"
            },
            {
              "kind": "consultation",
              "label": "새일센터 온라인 상담 신청",
              "url": "https://saeil.mogef.go.kr/hom/onlineCnslt/onlineCnsltAgre.do",
              "source_url": "https://saeil.mogef.go.kr/hom/onlineCnslt/onlineCnsltAgre.do",
              "checked_on": "2026-12-04"
            }
          ]
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-SAEIL",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-SAEIL",
        "dept": "",
        "phone": "031-8024-9861",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://saeil.mogef.go.kr/hom/info/search.do?page=11",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 오산시 경기동로 51 3층",
      "addressSource": "https://saeil.mogef.go.kr/hom/info/search.do?page=11",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-04",
      "addressNote": "오산고용복지플러스센터 3층. 중앙 새일센터 목록과 경기도청 목록 주소 일치."
    },
    {
      "id": "ORG-Z26-YH1",
      "name": "오산중앙청소년문화의집",
      "level": "오산시",
      "kind": "청소년 시설",
      "summary": "청소년 활동·동아리·여가 공간. 2013년 개관, 시설개선 사업 추진(2025년 8월 보도).",
      "site": "",
      "phone": "031-378-1318",
      "source": "https://www.data.go.kr/data/15129449/standard.do",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "미확인",
      "jurisdiction": "오산시 청소년",
      "services": [
        {
          "id": "SVC-Z26-019",
          "name": "청소년 활동·공간 이용",
          "category": "교육·청소년",
          "target": "오산시 청소년",
          "description": "동아리·여가·체험 활동과 공간 이용. 프로그램·운영시간 확인.",
          "method": "시설 문의",
          "operation": "언론 보도로 존재 확인, 공식 안내 미열람. 연계 전 기관에 직접 확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "교육",
              "지역참여·자원봉사"
            ],
            "form": [
              "시설 이용",
              "서비스 제공"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://kyeonggi.com/article/20250818580249",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-YH1",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-YH1",
        "dept": "",
        "phone": "031-378-1318",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15129449/standard.do",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 오산시 경기대로 307",
      "addressSource": "https://www.data.go.kr/data/15129449/standard.do",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-04",
      "addressNote": "전국청소년수련시설표준데이터(2026-11-24 기준)."
    },
    {
      "id": "ORG-Z26-YH2",
      "name": "꿈빛나래청소년문화의집",
      "level": "오산시",
      "kind": "청소년 시설",
      "summary": "청소년 활동·여가 공간. 옛 신장동사무소 건물 사용, 시설개선 사업 추진(2025년 8월 보도).",
      "site": "",
      "phone": "031-378-3135",
      "source": "https://www.data.go.kr/data/15129449/standard.do",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-10-26",
      "status": "미확인",
      "jurisdiction": "오산시 청소년",
      "services": [
        {
          "id": "SVC-Z26-020",
          "name": "청소년 활동·공간 이용",
          "category": "교육·청소년",
          "target": "오산시 청소년",
          "description": "동아리·여가·체험 활동과 공간 이용. 프로그램·운영시간 확인.",
          "method": "시설 문의",
          "operation": "언론 보도로 존재 확인, 공식 안내 미열람. 연계 전 기관에 직접 확인.",
          "editedOn": "2026-10-26",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "교육",
              "지역참여·자원봉사"
            ],
            "form": [
              "시설 이용",
              "서비스 제공"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://kyeonggi.com/article/20250818580249",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-Z26-YH2",
        "owner_type": "organization",
        "owner_id": "ORG-Z26-YH2",
        "dept": "",
        "phone": "031-378-3135",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15129449/standard.do",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 오산시 청학로 125",
      "addressSource": "https://www.data.go.kr/data/15129449/standard.do",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-04",
      "addressNote": "전국청소년수련시설표준데이터(2026-11-24 기준)."
    },
    {
      "id": "417b919cab",
      "name": "홀트아동복지회",
      "level": "민간",
      "kind": "아동·가족복지 민간기관",
      "summary": "시설청소년·자립준비청년과 미혼한부모 가족 등을 위한 복지사업을 운영.",
      "site": "https://www.holt.or.kr/",
      "phone": "02-331-7000",
      "source": "https://love.holt.or.kr/support/자립지원/",
      "scope": "전국 민간",
      "tier": "national-private",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-SCR-20261102-008",
          "name": "시설청소년·자립준비청년 자립지원",
          "category": "취업·자립",
          "target": "시설청소년 및 보호종료로 자립을 준비하는 청년",
          "description": "시설청소년 진로·정서·경제 역량지원, 자립준비청년 취·창업 기술교육, 대학생활 지원과 자조모임·상담·교육 사업 운영. 회차별 조건과 신청 여부는 별도 확인.",
          "method": "공식 홈페이지 참여/신청 → 지원사업(https://love.holt.or.kr/join/support/)에서 해당 회차의 대상·신청방법 확인. 현재 모집 여부 별도 확인.",
          "operation": "공식 사업안내 확인. 현재 접수·예산·선정은 담당기관 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "청소년",
              "청년"
            ],
            "need": [
              "고용·자립",
              "교육"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://love.holt.or.kr/support/자립지원/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "2026-11-24 홀트아동복지회 공식 지원사업 안내 재열람(사업 게시 유지, 모집기간 표기 없음)",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SCR-20261102-009",
          "name": "미혼한부모 자녀 양육·교육물품 지원",
          "category": "가족·아동",
          "target": "미혼한부모 가정의 영유아 및 학령기 자녀",
          "description": "365베이비케어키트의 영유아 양육물품과 365키즈키트의 학령기 교육물품, 맘마미아 이유식 지원사업 운영. 세부 연령·소득·회차·중복지원 조건은 개별 공고 확인.",
          "method": "공식 홈페이지 참여/신청 → 지원사업(https://love.holt.or.kr/join/support/)에서 해당 회차의 대상·신청방법 확인. 현재 모집 여부 별도 확인.",
          "operation": "공식 사업안내 확인. 현재 접수·예산·선정은 담당기관 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "아동",
              "가족·한부모"
            ],
            "need": [
              "돌봄",
              "교육",
              "가족지원"
            ],
            "form": [
              "현물"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://love.holt.or.kr/support/양육지원/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "2026-11-24 홀트아동복지회 공식 지원사업 안내 재열람(사업 게시 유지, 모집기간 표기 없음)",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-SCR-20261102-010",
          "name": "위기미혼모자 긴급지원",
          "category": "경제·긴급",
          "target": "위기상황으로 긴급지원이 필요한 미혼모와 아기",
          "description": "위기 미혼모와 아기의 의료·양육·생계·주거·심리상담 지원사업 운영. 지원한도·심사요건과 현재 접수는 담당기관 확인.",
          "method": "공식 홈페이지 참여/신청 → 지원사업(https://love.holt.or.kr/join/support/)에서 해당 회차의 대상·신청방법 확인. 현재 모집 여부 별도 확인.",
          "operation": "공식 사업안내 확인. 현재 접수·예산·선정은 담당기관 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "영유아",
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "소득·생계",
              "주거",
              "의료·건강",
              "가족지원"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": []
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://love.holt.or.kr/support/양육지원/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "2026-11-24 홀트아동복지회 공식 지원사업 안내 재열람(사업 게시 유지, 모집기간 표기 없음)",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-417b919cab",
        "owner_type": "organization",
        "owner_id": "417b919cab",
        "dept": "",
        "phone": "02-331-7000",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://love.holt.or.kr/support/양육지원/",
        "verified_on": "2026-11-02"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "방문주소와 담당 사업창구는 공식 안내에서 별도 확인"
    },
    {
      "id": "ORG-N24-HOWEE",
      "name": "화성오산교육지원청 Wee센터",
      "level": "오산시",
      "kind": "학생상담",
      "summary": "화성·오산 관내 초·중·고등학생 위기상담·심리검사·치료와 지역기관 연계를 맡는 교육지원청 Wee센터. 비용 무료.",
      "site": "https://www.goehs.kr/goehs/cm/cntnts/cntntsView.do?cntntsId=2147&mi=18023",
      "phone": "031-371-0606",
      "source": "https://www.goehs.kr/goehs/cm/cntnts/cntntsView.do?cntntsId=2147&mi=18023",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "운영중",
      "jurisdiction": "화성시·오산시 초·중·고등학생",
      "services": [
        {
          "id": "SVC-N24-001",
          "name": "학생 위기상담·심리검사·치료 연계",
          "category": "정신건강",
          "target": "화성·오산 관내 초·중·고등학생과 보호자",
          "description": "위기상담·개인상담·집단상담, 심리검사, 놀이·미술 치료, 특별교육, 지역기관 연계. 예약 후 내방상담 또는 학교순회상담. 비용 무료.",
          "method": "학교 Wee클래스·담임 의뢰 또는 Wee센터 상담신청 전화(031-371-0606 외) 후 예약 방문",
          "operation": "공식 안내에서 대상·방법·이용시간 확인. 현재 대기 여부는 센터 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "정신건강",
              "교육",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.goehs.kr/goehs/cm/cntnts/cntntsView.do?cntntsId=2147&mi=18023",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "공식 Wee센터 안내 원문에서 대상·방법·시간·비용 확인; 현재 대기·배정 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-N24-HOWEE",
        "owner_type": "organization",
        "owner_id": "ORG-N24-HOWEE",
        "dept": "상담신청(031-371-0606~0609 외, 공식 안내 참조)",
        "phone": "031-371-0606",
        "fax": "031-371-0795",
        "email": "",
        "hours": "평일 09:00~18:00(점심 12:00~13:00)",
        "note": "대표전화",
        "source_url": "https://www.goehs.kr/goehs/cm/cntnts/cntntsView.do?cntntsId=2147&mi=18023",
        "verified_on": "2026-11-24"
      },
      "address": "경기도 오산시 북삼미로 119, 화성오산교육지원청 본관 2층",
      "addressSource": "https://www.goehs.kr/goehs/cm/cntnts/cntntsView.do?cntntsId=2147&mi=18023",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-11-24",
      "addressNote": "공식 Wee센터 안내 기준. 방문은 예약 후 내방."
    },
    {
      "id": "ORG-N24-POLICE",
      "name": "오산경찰서",
      "level": "오산시",
      "kind": "경찰",
      "summary": "학교폭력·가출·아동학대·성폭력 등 청소년 안전 사안 신고·수사와 학교전담경찰관 운영. 오산시 청소년 생명지킴 지역안전망 협의회 참여기관(2026년 보도). 학대예방경찰관이 오산시 아동학대 대응 정보연계 실무협의체·통합사례회의에 참여(2026년 9월 보도). 긴급 상황은 112.",
      "site": "https://www.ggpolice.go.kr/os",
      "phone": "031-371-8348",
      "source": "https://ggpolice.go.kr/main/html.do?menu=HC44",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "오산시",
      "services": [
        {
          "id": "SVC-N24-006",
          "name": "학교전담경찰관·여성청소년 보호 연계",
          "category": "법률·금융",
          "target": "학교폭력·가출·학대·성폭력 등 안전 위험이 있는 아동·청소년",
          "description": "학교폭력 상담·선도, 가출·실종 청소년 발견과 보호, 아동학대·성폭력 사건 수사 연계. 피해 지원은 해바라기센터 등과 연계.",
          "method": "긴급 112, 학교폭력 117. 학교전담경찰관은 학교를 통해 연락",
          "operation": "언론 보도로 협의회 참여 확인, 부서·직통번호 미확인. 연계 전 경찰서 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "안전·권리보호",
              "법률·금융"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "확인 필요",
          "localAvailable": "확인 필요",
          "source": "https://www.metroseoul.co.kr/article/20261019500514",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": ""
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-N25-002",
          "name": "폭력 피해 아동·청소년 긴급 지원(경찰청·대한적십자사·LG)",
          "category": "안전·권리보호",
          "target": "범죄·폭력 피해로 생활이 어려운 아동·청소년",
          "description": "경찰이 범죄 피해 아동·청소년을 발굴하면 대한적십자사가 맞춤형 회복 프로그램을 제공(LG 성금). 2026년 6월 26일 협약 후 1년간 운영.",
          "method": "개인 신청 창구는 보도에 없음. 사건을 맡은 경찰(학대예방경찰관·학교전담경찰관·피해자보호관)에게 연계 가능 여부를 문의.",
          "operation": "언론 보도(2026-06-26)만 확인. 지원 기준·금액은 경찰서 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "안전·권리보호",
              "소득·생계"
            ],
            "form": [
              "현금",
              "서비스 제공"
            ],
            "intake": [
              "협력기관 추천"
            ]
          },
          "operationType": "시즌",
          "localAvailable": "확인 필요",
          "source": "https://www.asiae.co.kr/article/2026062523102940607",
          "verification": {
            "status": "미확인",
            "date": "",
            "method": "",
            "by": "",
            "next": "2026-12-26"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-N24-POLICE",
        "owner_type": "organization",
        "owner_id": "ORG-N24-POLICE",
        "dept": "여성청소년과 문의",
        "phone": "031-371-8348",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://ggpolice.go.kr/main/html.do?menu=HC44",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 오산시 동부대로 596",
      "addressSource": "https://ggpolice.go.kr/main/html.do?menu=HC44",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-04",
      "addressNote": "경기남부경찰청 공식 관서 안내. 긴급 신고 112."
    },
    {
      "id": "ORG-N24-CCCITY",
      "name": "오산시립지역아동센터",
      "level": "오산시",
      "kind": "아동돌봄",
      "summary": "오산시가 설치한 지역아동센터. 방과 후 아동의 보호·급식·학습·정서·문화 프로그램 제공.",
      "site": "https://www.ion.or.kr/osancity",
      "phone": "031-375-2600",
      "source": "https://www.ion.or.kr/osancity",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-N24-007",
          "name": "방과 후 아동 보호·급식·학습 지원",
          "category": "가족·아동",
          "target": "돌봄이 필요한 초등학생 등 18세 미만 아동(입소 기준·정원은 센터 확인)",
          "description": "방과 후 보호, 급식, 학습 지도, 정서·문화 프로그램.",
          "method": "센터에 전화 상담 후 입소 신청(031-375-2600)",
          "operation": "센터 누리집에서 주소·연락처·이용시간 확인(2026-11-24). 누리집 소식이 오래되어 현재 정원·대기는 전화 확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "아동"
            ],
            "need": [
              "돌봄",
              "교육"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.ion.or.kr/osancity",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "센터 누리집 열람(주소·전화·이용시간); 현재 정원·대기 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-ORG-N24-CCCITY",
        "owner_type": "organization",
        "owner_id": "ORG-N24-CCCITY",
        "dept": "",
        "phone": "031-375-2600",
        "fax": "031-375-2601",
        "email": "",
        "hours": "학기중 10:00~20:00, 방학중 10:00~19:00, 토 10:00~15:00",
        "note": "대표전화",
        "source_url": "https://www.ion.or.kr/osancity",
        "verified_on": "2026-11-24"
      },
      "address": "경기도 오산시 성호대로 83, 2층 (오산동)",
      "addressSource": "https://www.ion.or.kr/osancity",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-11-24",
      "addressNote": "센터 누리집 표기 주소. 누리집 소식이 오래되어 현재 운영·정원은 전화로 확인 필요."
    },
    {
      "id": "ORG-CARE26-NHIS",
      "name": "국민건강보험공단 노인장기요양보험",
      "level": "민간",
      "kind": "전국 공공 보험자",
      "summary": "노인장기요양보험 운영기관. 장기요양 인정(등급) 신청·조사, 재가·시설급여 기관 안내. 「의료·요양 등 지역 돌봄의 통합지원에 관한 법률」에 따라 지사에서 통합돌봄 신청 접수와 통합판정조사를 맡음.",
      "site": "https://www.longtermcare.or.kr/",
      "phone": "1577-1000",
      "source": "https://www.longtermcare.or.kr/",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-11-24",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-CARE26-001",
          "name": "장기요양 인정(등급) 신청",
          "category": "돌봄·생활",
          "target": "65세 이상 또는 노인성 질병이 있는 65세 미만으로 혼자 일상생활이 어려운 사람",
          "description": "장기요양 인정 신청 후 방문조사·등급판정. 등급에 따라 방문요양·방문목욕·방문간호·주야간보호·단기보호·복지용구 등 재가급여나 시설급여 이용.",
          "method": "국번 없이 1577-1000 또는 가까운 공단 지사 방문·우편·팩스·누리집 신청",
          "operation": "공식 안내에서 제도 존재 확인. 지사·서류·처리기간은 연계 전 재확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "노인",
              "질환"
            ],
            "need": [
              "돌봄",
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화",
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.longtermcare.or.kr/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "제도 공개 안내 기준 정리; 지사 접수 세부 미확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        },
        {
          "id": "SVC-CARE26-002",
          "name": "통합돌봄 신청 접수·통합판정조사",
          "category": "돌봄·생활",
          "target": "노쇠·장애·질병·사고로 일상생활이 어려워 의료·요양·돌봄 복합 지원이 필요한 사람(65세 이상 등)",
          "description": "「의료·요양 등 지역 돌봄의 통합지원에 관한 법률」(2026.3.27 시행)에 따른 통합돌봄 신청을 행정복지센터와 함께 접수하고, 시·군·구 의뢰로 대면 통합판정조사 수행.",
          "method": "공단 지사 방문·우편·팩스 신청(본인·가족·후견인·기관 담당자는 본인 동의 후)",
          "operation": "보건복지부 통합돌봄 이용안내 기준. 지사별 접수 방식은 연계 전 재확인.",
          "editedOn": "2026-11-24",
          "tags": {
            "target": [
              "노인",
              "장애인",
              "질환"
            ],
            "need": [
              "돌봄",
              "의료·건강",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.mohw.go.kr/menu.es?mid=a60200000000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-24",
            "method": "보건복지부 통합돌봄 이용안내(신청방법·통합판정조사) 기준 정리",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-CARE26-NHIS",
        "owner_type": "organization",
        "owner_id": "ORG-CARE26-NHIS",
        "dept": "",
        "phone": "1577-1000",
        "fax": "",
        "email": "",
        "hours": "평일 09:00~18:00(누리집 안내 기준, 재확인)",
        "note": "대표전화",
        "source_url": "https://www.longtermcare.or.kr/",
        "verified_on": ""
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "주소지 관할 지사는 1577-1000 또는 누리집 지사 찾기로 확인"
    },
    {
      "id": "ORG-N25-SWFCOURT",
      "name": "수원가정법원 소년부",
      "level": "경기도",
      "kind": "법원",
      "summary": "19세 미만 소년의 보호사건(소년보호재판)을 맡는 가정법원. 오산시 소년보호 사건 관할. 보호자·학교장·사회복지시설의 장 등이 수사기관을 거치지 않고 직접 통고할 수 있음.",
      "site": "https://swfamily.scourt.go.kr/",
      "phone": "",
      "source": "https://swfamily.scourt.go.kr/swfamily/intro/intro_02/task_info_02/index.html",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원·오산·용인·화성(본원)",
      "services": [
        {
          "id": "SVC-N25-001",
          "name": "소년보호 통고제도(보호자·학교장·사회복지시설장 직접 통고)",
          "category": "법률·금융",
          "target": "비행·위기 행동이 반복되는 10세 이상 19세 미만 소년과 보호자",
          "description": "보호자, 학교장, 사회복지시설의 장, 보호관찰소장 등이 경찰·검찰을 거치지 않고 가정법원 소년부에 소년보호재판 절차를 시작해 달라고 알림. 법원 조사관이 행동·환경을 조사하고 필요하면 정신건강의학과 의사·심리학자·사회복지사 등 전문가 진단을 받음. 보조인이 없으면 국선보조인을 선정(국가 부담). 보호처분은 보호자 감호 위탁, 수강명령, 사회봉사명령, 보호관찰(상담 조건 포함), 시설·병원 위탁 등. 처벌이 아니라 보호·교육 절차.",
          "method": "통고서(소년·보호자 인적사항, 통고자, 통고 사유: 날짜별 행동과 그동안의 지도·상담 결과)를 서면으로 내거나 법원에 출석해 말로 통고. 학교폭력은 학교폭력대책심의위원회 절차, 긴급한 피해는 112 신고가 먼저.",
          "operation": "수원가정법원 소년재판 업무안내 열람(2026-11-25). 접수 창구·전화는 법원 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "법률·금융",
              "안전·권리보호"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://swfamily.scourt.go.kr/swfamily/intro/intro_02/task_info_02/index.html",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "법원 누리집 업무안내 열람",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-N25-SWFCOURT",
        "owner_type": "organization",
        "owner_id": "ORG-N25-SWFCOURT",
        "dept": "",
        "phone": "",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "",
        "verified_on": ""
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "주소·소년부 접수 전화는 법원 누리집에서 확인 필요"
    },
    {
      "id": "ORG-R25-GGSELDER",
      "name": "경기남부노인보호전문기관",
      "level": "경기도",
      "kind": "노인보호전문기관",
      "summary": "노인학대 신고 접수·현장조사·학대피해노인 사례관리와 일시보호(쉼터) 연계, 노인학대예방교육을 맡는 경기도사회서비스원 노인보호전문기관. 오산시를 관할한다.",
      "site": "https://gg1389.or.kr/",
      "phone": "031-268-1389",
      "source": "https://gg1389.or.kr/about/?act=sub4_1",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원·화성·안산·평택·오산·안성",
      "services": [
        {
          "id": "SVC-R25-001",
          "name": "노인학대 신고·상담·사례관리",
          "category": "안전·권리보호",
          "target": "학대 의심·피해 노인과 가족, 신고의무자",
          "description": "노인학대 신고 접수, 응급성 판단과 현장조사(필요 시 경찰·119 동행), 학대피해노인 사례관리, 쉼터 일시보호 연계, 정신건강·법률 기관 연계.",
          "method": "24시간 노인학대 신고전화 1577-1389 또는 기관 전화. 응급 위험은 112.",
          "operation": "경기도사회서비스원 노인보호전문기관 누리집 관할지역·기관소개 열람(오산 관할 명시)(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "노인",
              "위기가구"
            ],
            "need": [
              "안전·권리보호",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://gg1389.or.kr/about/?act=sub4_1",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "경기도사회서비스원 노인보호전문기관 누리집 관할지역·기관소개 열람(오산 관할 명시)",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-R25-GGSELDER",
        "owner_type": "organization",
        "owner_id": "ORG-R25-GGSELDER",
        "dept": "",
        "phone": "031-268-1389",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://gg1389.or.kr/about/?act=sub4_1",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 수원시 팔달구 인계로101번길 1, 노인회관 4층",
      "addressSource": "https://gg1389.or.kr/about/?act=sub4_1",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "기관 누리집 기관소개(2026-11-25 열람)"
    },
    {
      "id": "ORG-R25-GMIS",
      "name": "경기도이민사회통합지원센터",
      "level": "경기도",
      "kind": "이주민 지원 광역기관",
      "summary": "경기도 이주민 정책·통번역 인력 양성과 이주민 고충 상담을 맡는 광역 기관. 경기도 이주민 포털 SOS 상담에서 주간 전화는 이 센터(1661-0222), 야간은 다누리콜센터(1577-1366)로 연결된다.",
      "site": "https://gmis.or.kr/",
      "phone": "031-853-9347",
      "source": "https://gmis.or.kr/",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "경기도",
      "services": [
        {
          "id": "SVC-R25-002",
          "name": "이주민 고충 전화상담(경기도 이주민 SOS)",
          "category": "법률·금융",
          "target": "경기도 거주 이주민·외국인 주민",
          "description": "노동(임금 체불·부당 해고·산재·퇴직금), 체류·비자, 임대차·사기 피해·이혼·가정폭력·의료 지원 등 생활·법률 고충 상담. 무료, 비밀 보장.",
          "method": "주간 1661-0222(경기도이민사회통합지원센터), 야간 1577-1366(다누리콜센터). 온라인 답변은 경기도 이주민 포털 로그인 필요.",
          "operation": "경기도 이주민 포털 SOS 직원상담 안내 열람(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "다문화"
            ],
            "need": [
              "법률·금융",
              "안전·권리보호",
              "고용·자립"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://www.gg.go.kr/gmigrant/hmpg/info/help/bordSosMain.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "경기도 이주민 포털 SOS 직원상담 안내 열람",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-R25-GMIS",
        "owner_type": "organization",
        "owner_id": "ORG-R25-GMIS",
        "dept": "",
        "phone": "031-853-9347",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://gmis.or.kr/",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 의정부시 추동로 140, 2층",
      "addressSource": "https://gmis.or.kr/",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "센터 누리집 하단 주소(2026-11-25 열람)"
    },
    {
      "id": "ORG-R25-MOELPT",
      "name": "고용노동부 평택지청",
      "level": "경기도",
      "kind": "고용노동 지방관서",
      "summary": "경기지방고용노동청 소속 지청. 고용노동부 관할관서 안내표에서 오산고용센터(관할 경기도 오산시)가 평택지청 아래에 표시된다. 임금체불·근로감독 등 노동 사건의 오산 관할 여부는 지청에 확인 필요.",
      "site": "https://www.moel.go.kr/local/pyeongtaek/",
      "phone": "031-646-1129",
      "source": "https://www.moel.go.kr/local/pyeongtaek/introduce/direction/list.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "오산고용센터 상급 지청(고용센터 관할표 기준) / 근로감독 관할 확인 필요",
      "services": [
        {
          "id": "SVC-R25-003",
          "name": "노동 민원 상담(임금체불·근로조건)",
          "category": "고용·자립",
          "target": "오산 지역 노동자·사업주",
          "description": "임금체불 진정, 근로조건 상담, 고용보험 등 노동 민원. 오산 사건의 접수 관할은 지청에 확인.",
          "method": "고용노동부 대표전화 1350(평일 09~18시) 또는 지청 031-646-1129.",
          "operation": "고용노동부 관할관서 찾기(경기)·평택지청 찾아오시는 길 열람(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청년",
              "중장년",
              "다문화"
            ],
            "need": [
              "고용·자립",
              "법률·금융"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.moel.go.kr/minwon/rigion/rigion_C2.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "고용노동부 관할관서 찾기(경기)·평택지청 찾아오시는 길 열람",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-R25-MOELPT",
        "owner_type": "organization",
        "owner_id": "ORG-R25-MOELPT",
        "dept": "",
        "phone": "031-646-1129",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.moel.go.kr/local/pyeongtaek/introduce/direction/list.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 평택시 고덕중앙5길 72(고덕동 1907-5)",
      "addressSource": "https://www.moel.go.kr/local/pyeongtaek/introduce/direction/list.do",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "지청 누리집 찾아오시는 길(2026-11-25 열람)"
    },
    {
      "id": "ORG-R25-SWGYDREAM",
      "name": "수원시 글로벌청소년드림센터",
      "level": "경기도",
      "kind": "이주배경 청소년 지원기관",
      "summary": "이주배경·중도입국 청소년을 위한 한국어 교육, 통번역, 대안학교·학적 취득, 진로·심리·진학 상담을 하는 수원시 기관. 오산 거주 청소년의 이용 가능 여부는 확인 필요.",
      "site": "",
      "phone": "031-247-1324",
      "source": "https://www.suwon.go.kr/sw-www/sw-suwonmigrant/sw-suwonmigrant-03/sw-suwonmigrant-03-01.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원시(오산 거주 청소년 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-R25-004",
          "name": "이주배경·중도입국 청소년 교육·상담",
          "category": "교육",
          "target": "이주배경 청소년, 중도입국 청소년",
          "description": "한국어 교육, 통번역, 취업교육, 대안학교, 학적 취득, 진로체험, 청소년 심리·진학 상담.",
          "method": "기관 전화로 이용 대상·거주지 조건 문의.",
          "operation": "수원시 이주민 종합포털 편의지도 열람(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청소년",
              "다문화"
            ],
            "need": [
              "교육",
              "정신건강",
              "고용·자립"
            ],
            "form": [
              "상담",
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.suwon.go.kr/sw-www/sw-suwonmigrant/sw-suwonmigrant-03/sw-suwonmigrant-03-01.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "수원시 이주민 종합포털 편의지도 열람",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-R25-SWGYDREAM",
        "owner_type": "organization",
        "owner_id": "ORG-R25-SWGYDREAM",
        "dept": "",
        "phone": "031-247-1324",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.suwon.go.kr/sw-www/sw-suwonmigrant/sw-suwonmigrant-03/sw-suwonmigrant-03-01.jsp",
        "verified_on": "2026-11-25"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "수원시 이주민 편의지도에는 팔달구 화서동으로만 표시"
    },
    {
      "id": "ORG-R25-JARIPON",
      "name": "자립준비청년 상담센터(자립정보ON)",
      "level": "민간",
      "kind": "전국 공공 상담창구",
      "summary": "보호종료를 앞둔 아동과 자립준비청년에게 소득·주거·생활·심리정서·멘토링·금융·진학·취업 정보를 안내하는 상담 창구. 보호종료 경험이 있는 또래 상담사가 공공·민간 서비스를 맞춤 안내한다.",
      "site": "https://jaripon.ncrc.or.kr",
      "phone": "1855-2455",
      "source": "https://housing.gg.go.kr/html/51503.do",
      "scope": "전국 공공",
      "tier": "national-public",
      "tierCity": "",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "전국 / 경기도는 자립지원전담기관 희망너울과 함께 확인",
      "services": [
        {
          "id": "SVC-R25-005",
          "name": "자립준비청년 전화·카카오톡 상담",
          "category": "고용·자립",
          "target": "보호종료 예정 아동, 아동양육시설·공동생활가정·가정위탁에서 보호종료된 자립준비청년",
          "description": "소득, 주거, 생활, 심리정서, 멘토링, 금융, 진학, 취업 등 자립 정보 상담과 공공·민간 서비스 안내.",
          "method": "전화 1855-2455(평일 09~18시), 카카오톡 채널 1:1 상담, 자립정보ON 누리집.",
          "operation": "경기주거복지포털 자립준비청년 지원 안내 열람(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청소년",
              "청년"
            ],
            "need": [
              "고용·자립",
              "주거",
              "정신건강"
            ],
            "form": [
              "상담",
              "정보 제공"
            ],
            "intake": [
              "전화",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "가능",
          "source": "https://housing.gg.go.kr/html/51503.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "경기주거복지포털 자립준비청년 지원 안내 열람",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-R25-JARIPON",
        "owner_type": "organization",
        "owner_id": "ORG-R25-JARIPON",
        "dept": "",
        "phone": "1855-2455",
        "fax": "",
        "email": "",
        "hours": "평일 09~18시",
        "note": "대표전화",
        "source_url": "https://housing.gg.go.kr/html/51503.do",
        "verified_on": "2026-11-25"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": ""
    },
    {
      "id": "ORG-NC25-SWMHADULT",
      "name": "수원시정신건강복지센터(성인)",
      "level": "경기도",
      "kind": "정신건강복지센터",
      "summary": "수원시 주민의 정신건강 상담·사례관리·위기 지원을 맡는 기초정신건강복지센터(성인). 오산 거주자는 오산시정신건강복지센터가 먼저이며, 이 센터는 수원시 거주·전입 예정이거나 생활권이 수원시인 경우 함께 확인.",
      "site": "https://www.suwonmental.org/",
      "phone": "031-247-0888",
      "source": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-001",
          "name": "정신건강 상담·사례관리",
          "category": "정신건강",
          "target": "{city} 주민(성인)",
          "description": "정신건강 상담, 사례관리, 위기 개입 연계. 대상 연령·거주지 조건과 접수 방법은 센터에 확인.",
          "method": "센터 전화 상담 후 안내. 위기 상황은 정신건강 위기상담 1577-0199·109.",
          "operation": "보건복지부 기초정신건강복지센터 목록 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "중장년",
              "청년",
              "질환"
            ],
            "need": [
              "정신건강",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "보건복지부 기초정신건강복지센터 목록 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-SWMHADULT",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-SWMHADULT",
        "dept": "",
        "phone": "031-247-0888",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gg.go.kr/contents/contents.do?ciIdx=987035&menuId=1534188",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 수원시 팔달구 매산로 89, 2층",
      "addressSource": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "보건복지부 기초정신건강복지센터 목록 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-SWMHYOUTH",
      "name": "수원시아동청소년정신건강복지센터",
      "level": "경기도",
      "kind": "정신건강복지센터",
      "summary": "수원시 주민의 정신건강 상담·사례관리·위기 지원을 맡는 기초정신건강복지센터(아동청소년). 오산 거주자는 오산시정신건강복지센터가 먼저이며, 이 센터는 수원시 거주·전입 예정이거나 생활권이 수원시인 경우 함께 확인.",
      "site": "https://www.suwonmental.org/",
      "phone": "031-242-5737",
      "source": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-002",
          "name": "정신건강 상담·사례관리",
          "category": "정신건강",
          "target": "{city} 주민(아동청소년)",
          "description": "정신건강 상담, 사례관리, 위기 개입 연계. 대상 연령·거주지 조건과 접수 방법은 센터에 확인.",
          "method": "센터 전화 상담 후 안내. 위기 상황은 정신건강 위기상담 1577-0199·109.",
          "operation": "보건복지부 기초정신건강복지센터 목록 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "정신건강",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "보건복지부 기초정신건강복지센터 목록 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-SWMHYOUTH",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-SWMHYOUTH",
        "dept": "",
        "phone": "031-242-5737",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gg.go.kr/contents/contents.do?ciIdx=987035&menuId=1534188",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 수원시 팔달구 동말로47번길 17",
      "addressSource": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "보건복지부 기초정신건강복지센터 목록 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-SWMHSENIOR",
      "name": "수원시노인정신건강복지센터",
      "level": "경기도",
      "kind": "정신건강복지센터",
      "summary": "수원시 주민의 정신건강 상담·사례관리·위기 지원을 맡는 기초정신건강복지센터(노인). 오산 거주자는 오산시정신건강복지센터가 먼저이며, 이 센터는 수원시 거주·전입 예정이거나 생활권이 수원시인 경우 함께 확인.",
      "site": "https://www.suwonmental.org/",
      "phone": "031-273-7511",
      "source": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-003",
          "name": "정신건강 상담·사례관리",
          "category": "정신건강",
          "target": "{city} 주민(노인)",
          "description": "정신건강 상담, 사례관리, 위기 개입 연계. 대상 연령·거주지 조건과 접수 방법은 센터에 확인.",
          "method": "센터 전화 상담 후 안내. 위기 상황은 정신건강 위기상담 1577-0199·109.",
          "operation": "보건복지부 기초정신건강복지센터 목록 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "노인"
            ],
            "need": [
              "정신건강",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "보건복지부 기초정신건강복지센터 목록 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-SWMHSENIOR",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-SWMHSENIOR",
        "dept": "",
        "phone": "031-273-7511",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gg.go.kr/contents/contents.do?ciIdx=987035&menuId=1534188",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 수원시 영통구 영통로 396, 영통구보건소 4층",
      "addressSource": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "보건복지부 기초정신건강복지센터 목록 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-SWMHHAPPY",
      "name": "수원시행복정신건강복지센터",
      "level": "경기도",
      "kind": "정신건강복지센터",
      "summary": "수원시 주민의 정신건강 상담·사례관리·위기 지원을 맡는 기초정신건강복지센터(보건복지부 목록 표기 행복). 오산 거주자는 오산시정신건강복지센터가 먼저이며, 이 센터는 수원시 거주·전입 예정이거나 생활권이 수원시인 경우 함께 확인.",
      "site": "https://www.suwonmental.org/",
      "phone": "031-253-5737",
      "source": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-004",
          "name": "정신건강 상담·사례관리",
          "category": "정신건강",
          "target": "{city} 주민(보건복지부 목록 표기 행복)",
          "description": "정신건강 상담, 사례관리, 위기 개입 연계. 대상 연령·거주지 조건과 접수 방법은 센터에 확인.",
          "method": "센터 전화 상담 후 안내. 위기 상황은 정신건강 위기상담 1577-0199·109.",
          "operation": "보건복지부 기초정신건강복지센터 목록 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청년",
              "중장년",
              "질환"
            ],
            "need": [
              "정신건강",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "보건복지부 기초정신건강복지센터 목록 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-SWMHHAPPY",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-SWMHHAPPY",
        "dept": "",
        "phone": "031-253-5737",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gg.go.kr/contents/contents.do?ciIdx=987035&menuId=1534188",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 수원시 장안구 송원로 101, 장안구청 1층",
      "addressSource": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "보건복지부 기초정신건강복지센터 목록 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-HSMH",
      "name": "화성시정신건강복지센터",
      "level": "경기도",
      "kind": "정신건강복지센터",
      "summary": "화성시 주민의 정신건강 상담·사례관리·위기 지원을 맡는 기초정신건강복지센터(성인). 오산 거주자는 오산시정신건강복지센터가 먼저이며, 이 센터는 화성시 거주·전입 예정이거나 생활권이 화성시인 경우 함께 확인.",
      "site": "https://www.hsmind.or.kr/",
      "phone": "031-352-0175",
      "source": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-005",
          "name": "정신건강 상담·사례관리",
          "category": "정신건강",
          "target": "{city} 주민(성인)",
          "description": "정신건강 상담, 사례관리, 위기 개입 연계. 대상 연령·거주지 조건과 접수 방법은 센터에 확인.",
          "method": "센터 전화 상담 후 안내. 위기 상황은 정신건강 위기상담 1577-0199·109.",
          "operation": "보건복지부 기초정신건강복지센터 목록 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청년",
              "중장년",
              "질환"
            ],
            "need": [
              "정신건강",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "보건복지부 기초정신건강복지센터 목록 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-HSMH",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-HSMH",
        "dept": "",
        "phone": "031-352-0175",
        "fax": "031-352-0179",
        "email": "hsmind365@daum.net",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hsmind.or.kr/",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 화성시 향남읍 향남로 470, 실내체육관 1층",
      "addressSource": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "보건복지부 기초정신건강복지센터 목록 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-HSMHYOUTH",
      "name": "화성시아동청소년정신건강복지센터",
      "level": "경기도",
      "kind": "정신건강복지센터",
      "summary": "화성시 주민의 정신건강 상담·사례관리·위기 지원을 맡는 기초정신건강복지센터(아동청소년). 오산 거주자는 오산시정신건강복지센터가 먼저이며, 이 센터는 화성시 거주·전입 예정이거나 생활권이 화성시인 경우 함께 확인.",
      "site": "https://www.hsmindstep.or.kr/",
      "phone": "031-305-1010",
      "source": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-006",
          "name": "정신건강 상담·사례관리",
          "category": "정신건강",
          "target": "{city} 주민(아동청소년)",
          "description": "정신건강 상담, 사례관리, 위기 개입 연계. 대상 연령·거주지 조건과 접수 방법은 센터에 확인.",
          "method": "센터 전화 상담 후 안내. 위기 상황은 정신건강 위기상담 1577-0199·109.",
          "operation": "보건복지부 기초정신건강복지센터 목록 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "아동",
              "청소년"
            ],
            "need": [
              "정신건강",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "보건복지부 기초정신건강복지센터 목록 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-HSMHYOUTH",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-HSMHYOUTH",
        "dept": "",
        "phone": "031-305-1010",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gg.go.kr/contents/contents.do?ciIdx=987035&menuId=1534188",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 화성시 봉담읍 효행로 212, 1층",
      "addressSource": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "보건복지부 기초정신건강복지센터 목록 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-PTMH",
      "name": "평택시정신건강복지센터",
      "level": "경기도",
      "kind": "정신건강복지센터",
      "summary": "평택시 주민의 정신건강 상담·사례관리·위기 지원을 맡는 기초정신건강복지센터(직영). 오산 거주자는 오산시정신건강복지센터가 먼저이며, 이 센터는 평택시 거주·전입 예정이거나 생활권이 평택시인 경우 함께 확인.",
      "site": "https://www.pyeongtaek.go.kr/health/mainChm.do?mId=0801000000",
      "phone": "031-658-9818",
      "source": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-007",
          "name": "정신건강 상담·사례관리",
          "category": "정신건강",
          "target": "{city} 주민(직영)",
          "description": "정신건강 상담, 사례관리, 위기 개입 연계. 대상 연령·거주지 조건과 접수 방법은 센터에 확인.",
          "method": "센터 전화 상담 후 안내. 위기 상황은 정신건강 위기상담 1577-0199·109.",
          "operation": "보건복지부 기초정신건강복지센터 목록 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청년",
              "중장년",
              "질환",
              "청소년"
            ],
            "need": [
              "정신건강",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "보건복지부 기초정신건강복지센터 목록 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-PTMH",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-PTMH",
        "dept": "",
        "phone": "031-658-9818",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.gg.go.kr/contents/contents.do?ciIdx=987035&menuId=1534188",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 평택시 평택5로, 평택시보건소 A동 2층",
      "addressSource": "https://www.mohw.go.kr/menu.es?mid=a10706040300",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "보건복지부 기초정신건강복지센터 목록 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-SWYCC",
      "name": "수원시청소년상담복지센터",
      "level": "경기도",
      "kind": "청소년상담복지센터",
      "summary": "수원시의 청소년상담복지센터(청소년안전망 중심기관). 오산 청소년의 생활권·학교가 수원시이거나 전입 예정일 때 함께 확인.",
      "site": "https://www.syf.or.kr/web/page.do?menuIdx=1207",
      "phone": "031-212-1318",
      "source": "https://www.data.go.kr/data/15154140/fileData.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-008",
          "name": "청소년 상담·위기 개입",
          "category": "정신건강",
          "target": "9~24세 청소년과 보호자",
          "description": "개인·가족 상담, 심리검사, 위기 청소년 긴급 개입과 청소년안전망 연계. 수원시 거주 여부 등 이용 조건은 센터에 확인. 오산 청소년은 오산시청소년상담복지센터가 먼저.",
          "method": "센터 전화 또는 청소년상담 1388.",
          "operation": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "정신건강",
              "안전·권리보호",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15154140/fileData.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-SWYCC",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-SWYCC",
        "dept": "",
        "phone": "031-212-1318",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.suwon.go.kr/sw-www/deptHome/dep_edu/culture02_02/culture02_02_03.jsp",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 수원시 팔달구 권광로 293, 수원시청소년재단 희망등대센터 3층",
      "addressSource": "https://www.data.go.kr/data/15154140/fileData.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-SWDREAM",
      "name": "수원시학교밖청소년지원센터",
      "level": "경기도",
      "kind": "학교밖청소년지원센터",
      "summary": "수원시의 학교밖청소년지원센터 꿈드림. 오산 청소년의 생활권이 수원시이거나 전입 예정일 때 함께 확인.",
      "site": "https://www.syf.or.kr/web/page.do?menuIdx=676",
      "phone": "031-236-1317",
      "source": "https://www.data.go.kr/data/15154140/fileData.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-009",
          "name": "학교 밖 청소년 지원(꿈드림)",
          "category": "교육",
          "target": "학교 밖 청소년(9~24세)",
          "description": "상담, 학업 복귀·검정고시, 직업체험·자립 지원. 수원시 거주 여부 등 이용 조건은 센터에 확인. 오산 청소년은 오산시학교밖청소년지원센터 꿈드림이 먼저.",
          "method": "센터 전화 또는 꿈드림 누리집.",
          "operation": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "교육",
              "고용·자립"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15154140/fileData.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-SWDREAM",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-SWDREAM",
        "dept": "",
        "phone": "031-236-1317",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.suwon.go.kr/sw-www/deptHome/dep_edu/culture02_02/culture02_02_03.jsp",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 수원시 팔달구 권광로 293",
      "addressSource": "https://www.data.go.kr/data/15154140/fileData.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-HSYCC",
      "name": "화성시청소년상담복지센터",
      "level": "경기도",
      "kind": "청소년상담복지센터",
      "summary": "화성시의 청소년상담복지센터(청소년안전망 중심기관). 오산 청소년의 생활권·학교가 화성시이거나 전입 예정일 때 함께 확인.",
      "site": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare4/Welfare4_4.jsp",
      "phone": "031-225-1318",
      "source": "https://www.data.go.kr/data/15154140/fileData.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-010",
          "name": "청소년 상담·위기 개입",
          "category": "정신건강",
          "target": "9~24세 청소년과 보호자",
          "description": "개인·가족 상담, 심리검사, 위기 청소년 긴급 개입과 청소년안전망 연계. 화성시 거주 여부 등 이용 조건은 센터에 확인. 오산 청소년은 오산시청소년상담복지센터가 먼저.",
          "method": "센터 전화 또는 청소년상담 1388.",
          "operation": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "정신건강",
              "안전·권리보호",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15154140/fileData.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-HSYCC",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-HSYCC",
        "dept": "",
        "phone": "031-225-1318",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15154140/fileData.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 화성시 태안로 145(병점동), 유앤아이센터 2층",
      "addressSource": "https://www.data.go.kr/data/15154140/fileData.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-HSDREAM",
      "name": "화성시학교밖청소년지원센터",
      "level": "경기도",
      "kind": "학교밖청소년지원센터",
      "summary": "화성시의 학교밖청소년지원센터 꿈드림. 오산 청소년의 생활권이 화성시이거나 전입 예정일 때 함께 확인.",
      "site": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare4/Welfare4_5.jsp",
      "phone": "031-278-0179",
      "source": "https://www.data.go.kr/data/15154140/fileData.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-011",
          "name": "학교 밖 청소년 지원(꿈드림)",
          "category": "교육",
          "target": "학교 밖 청소년(9~24세)",
          "description": "상담, 학업 복귀·검정고시, 직업체험·자립 지원. 화성시 거주 여부 등 이용 조건은 센터에 확인. 오산 청소년은 오산시학교밖청소년지원센터 꿈드림이 먼저.",
          "method": "센터 전화 또는 꿈드림 누리집.",
          "operation": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "교육",
              "고용·자립"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15154140/fileData.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-HSDREAM",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-HSDREAM",
        "dept": "",
        "phone": "031-278-0179",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15154140/fileData.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 화성시 봉담읍 효행로 212, 2층",
      "addressSource": "https://www.data.go.kr/data/15154140/fileData.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-PTYCC",
      "name": "평택시청소년상담복지센터",
      "level": "경기도",
      "kind": "청소년상담복지센터",
      "summary": "평택시의 청소년상담복지센터(청소년안전망 중심기관). 오산 청소년의 생활권·학교가 평택시이거나 전입 예정일 때 함께 확인.",
      "site": "https://pt1318.co.kr/",
      "phone": "031-656-1383",
      "source": "https://www.data.go.kr/data/15154140/fileData.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-012",
          "name": "청소년 상담·위기 개입",
          "category": "정신건강",
          "target": "9~24세 청소년과 보호자",
          "description": "개인·가족 상담, 심리검사, 위기 청소년 긴급 개입과 청소년안전망 연계. 평택시 거주 여부 등 이용 조건은 센터에 확인. 오산 청소년은 오산시청소년상담복지센터가 먼저.",
          "method": "센터 전화 또는 청소년상담 1388.",
          "operation": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "정신건강",
              "안전·권리보호",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15154140/fileData.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-PTYCC",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-PTYCC",
        "dept": "",
        "phone": "031-656-1383",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15154140/fileData.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 평택시 평남로 616, 청소년문화센터 4층",
      "addressSource": "https://www.data.go.kr/data/15154140/fileData.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-PTDREAM",
      "name": "평택시학교밖청소년지원센터",
      "level": "경기도",
      "kind": "학교밖청소년지원센터",
      "summary": "평택시의 학교밖청소년지원센터 꿈드림. 오산 청소년의 생활권이 평택시이거나 전입 예정일 때 함께 확인.",
      "site": "https://www.pyf.or.kr/web/lay1/S1T29C40/contents.do",
      "phone": "070-4159-5482",
      "source": "https://www.data.go.kr/data/15154140/fileData.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-013",
          "name": "학교 밖 청소년 지원(꿈드림)",
          "category": "교육",
          "target": "학교 밖 청소년(9~24세)",
          "description": "상담, 학업 복귀·검정고시, 직업체험·자립 지원. 평택시 거주 여부 등 이용 조건은 센터에 확인. 오산 청소년은 오산시학교밖청소년지원센터 꿈드림이 먼저.",
          "method": "센터 전화 또는 꿈드림 누리집.",
          "operation": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청소년"
            ],
            "need": [
              "교육",
              "고용·자립"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15154140/fileData.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-PTDREAM",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-PTDREAM",
        "dept": "",
        "phone": "070-4159-5482",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15154140/fileData.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 평택시 평남로 616, 청소년문화센터 2층",
      "addressSource": "https://www.data.go.kr/data/15154140/fileData.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-SWSHM",
      "name": "수원남자단기청소년쉼터(청소년달보듬터)",
      "level": "경기도",
      "kind": "청소년쉼터",
      "summary": "가정 밖 청소년(남자)의 일시 보호·숙식·상담을 하는 단기 청소년쉼터. 오산 안에서 맞는 쉼터를 찾기 어려울 때 가까운 쉼터로 확인. 입소 가능 여부·정원은 쉼터에 먼저 전화.",
      "site": "",
      "phone": "031-216-8353",
      "source": "https://www.data.go.kr/data/3084536/fileData.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-014",
          "name": "가정 밖 청소년 단기 보호",
          "category": "안전·권리보호",
          "target": "가정 밖 청소년(남자)",
          "description": "일시·단기 숙식 보호, 상담, 귀가·자립 지원 연계. 입소 기준·잔여 정원은 쉼터 확인.",
          "method": "쉼터 전화 또는 청소년상담 1388로 연계.",
          "operation": "여성가족부 청소년쉼터 현황(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청소년",
              "위기가구"
            ],
            "need": [
              "안전·권리보호",
              "주거",
              "정신건강"
            ],
            "form": [
              "시설 이용",
              "상담"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/3084536/fileData.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "여성가족부 청소년쉼터 현황(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-SWSHM",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-SWSHM",
        "dept": "",
        "phone": "031-216-8353",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/3084536/fileData.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 수원시 권선구 경수대로 261(세류동), 리치타워 3층",
      "addressSource": "https://www.data.go.kr/data/3084536/fileData.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "여성가족부 청소년쉼터 현황(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-SWSHF",
      "name": "수원여자단기청소년쉼터",
      "level": "경기도",
      "kind": "청소년쉼터",
      "summary": "가정 밖 청소년(여자)의 일시 보호·숙식·상담을 하는 단기 청소년쉼터. 오산 안에서 맞는 쉼터를 찾기 어려울 때 가까운 쉼터로 확인. 입소 가능 여부·정원은 쉼터에 먼저 전화.",
      "site": "",
      "phone": "031-232-7982",
      "source": "https://www.data.go.kr/data/3084536/fileData.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-015",
          "name": "가정 밖 청소년 단기 보호",
          "category": "안전·권리보호",
          "target": "가정 밖 청소년(여자)",
          "description": "일시·단기 숙식 보호, 상담, 귀가·자립 지원 연계. 입소 기준·잔여 정원은 쉼터 확인.",
          "method": "쉼터 전화 또는 청소년상담 1388로 연계.",
          "operation": "여성가족부 청소년쉼터 현황(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청소년",
              "위기가구"
            ],
            "need": [
              "안전·권리보호",
              "주거",
              "정신건강"
            ],
            "form": [
              "시설 이용",
              "상담"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/3084536/fileData.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "여성가족부 청소년쉼터 현황(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-SWSHF",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-SWSHF",
        "dept": "",
        "phone": "031-232-7982",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/3084536/fileData.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 수원시 팔달구 행궁로 77, 송산빌딩 3층",
      "addressSource": "https://www.data.go.kr/data/3084536/fileData.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "여성가족부 청소년쉼터 현황(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-PTSHM",
      "name": "평택남자단기청소년쉼터(청울터)",
      "level": "경기도",
      "kind": "청소년쉼터",
      "summary": "가정 밖 청소년(남자)의 일시 보호·숙식·상담을 하는 단기 청소년쉼터. 오산 안에서 맞는 쉼터를 찾기 어려울 때 가까운 쉼터로 확인. 입소 가능 여부·정원은 쉼터에 먼저 전화.",
      "site": "",
      "phone": "031-615-4630",
      "source": "https://www.data.go.kr/data/3084536/fileData.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-016",
          "name": "가정 밖 청소년 단기 보호",
          "category": "안전·권리보호",
          "target": "가정 밖 청소년(남자)",
          "description": "일시·단기 숙식 보호, 상담, 귀가·자립 지원 연계. 입소 기준·잔여 정원은 쉼터 확인.",
          "method": "쉼터 전화 또는 청소년상담 1388로 연계.",
          "operation": "여성가족부 청소년쉼터 현황(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청소년",
              "위기가구"
            ],
            "need": [
              "안전·권리보호",
              "주거",
              "정신건강"
            ],
            "form": [
              "시설 이용",
              "상담"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/3084536/fileData.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "여성가족부 청소년쉼터 현황(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-PTSHM",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-PTSHM",
        "dept": "",
        "phone": "031-615-4630",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/3084536/fileData.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 평택시 현신6길 61, 301~303호",
      "addressSource": "https://www.data.go.kr/data/3084536/fileData.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "여성가족부 청소년쉼터 현황(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-PTSHF",
      "name": "평택여자단기청소년쉼터",
      "level": "경기도",
      "kind": "청소년쉼터",
      "summary": "가정 밖 청소년(여자)의 일시 보호·숙식·상담을 하는 단기 청소년쉼터. 오산 안에서 맞는 쉼터를 찾기 어려울 때 가까운 쉼터로 확인. 입소 가능 여부·정원은 쉼터에 먼저 전화.",
      "site": "",
      "phone": "031-652-1384",
      "source": "https://www.data.go.kr/data/3084536/fileData.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-017",
          "name": "가정 밖 청소년 단기 보호",
          "category": "안전·권리보호",
          "target": "가정 밖 청소년(여자)",
          "description": "일시·단기 숙식 보호, 상담, 귀가·자립 지원 연계. 입소 기준·잔여 정원은 쉼터 확인.",
          "method": "쉼터 전화 또는 청소년상담 1388로 연계.",
          "operation": "여성가족부 청소년쉼터 현황(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청소년",
              "위기가구"
            ],
            "need": [
              "안전·권리보호",
              "주거",
              "정신건강"
            ],
            "form": [
              "시설 이용",
              "상담"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/3084536/fileData.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "여성가족부 청소년쉼터 현황(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-PTSHF",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-PTSHF",
        "dept": "",
        "phone": "031-652-1384",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/3084536/fileData.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 평택시 매봉산4길 26(비전동)",
      "addressSource": "https://www.data.go.kr/data/3084536/fileData.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "여성가족부 청소년쉼터 현황(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-HSSHF",
      "name": "화성시여자단기청소년쉼터",
      "level": "경기도",
      "kind": "청소년쉼터",
      "summary": "가정 밖 청소년(여자)의 일시 보호·숙식·상담을 하는 단기 청소년쉼터. 오산 안에서 맞는 쉼터를 찾기 어려울 때 가까운 쉼터로 확인. 입소 가능 여부·정원은 쉼터에 먼저 전화.",
      "site": "",
      "phone": "031-227-7935",
      "source": "https://www.data.go.kr/data/3084536/fileData.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-018",
          "name": "가정 밖 청소년 단기 보호",
          "category": "안전·권리보호",
          "target": "가정 밖 청소년(여자)",
          "description": "일시·단기 숙식 보호, 상담, 귀가·자립 지원 연계. 입소 기준·잔여 정원은 쉼터 확인.",
          "method": "쉼터 전화 또는 청소년상담 1388로 연계.",
          "operation": "여성가족부 청소년쉼터 현황(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청소년",
              "위기가구"
            ],
            "need": [
              "안전·권리보호",
              "주거",
              "정신건강"
            ],
            "form": [
              "시설 이용",
              "상담"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/3084536/fileData.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "여성가족부 청소년쉼터 현황(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-HSSHF",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-HSSHF",
        "dept": "",
        "phone": "031-227-7935",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/3084536/fileData.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 화성시 봉담읍 매봉로 478, 대호프라자 303호",
      "addressSource": "https://www.data.go.kr/data/3084536/fileData.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "여성가족부 청소년쉼터 현황(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-ERSTV",
      "name": "가톨릭대학교 성빈센트병원",
      "level": "경기도",
      "kind": "응급의료기관",
      "summary": "국립중앙의료원 응급의료기관 목록의 지역응급의료센터. 오산과 가까운 수원시 응급실. 실제 수용 가능 여부는 119·병원에 확인. 공공데이터 전화 표기는 031-1577-8588.",
      "site": "http://www.cmcvincent.or.kr",
      "phone": "1577-8588",
      "source": "https://www.data.go.kr/data/15000563/openapi.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-019",
          "name": "응급실 진료",
          "category": "의료·건강",
          "target": "응급 진료가 필요한 사람",
          "description": "지역응급의료센터 응급실. 이 목록은 응급 수용을 보장하지 않음. 생명이 위급하면 119.",
          "method": "응급 상황은 119. 병원 대표전화로 진료과 문의.",
          "operation": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "질환",
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15000563/openapi.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-ERSTV",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-ERSTV",
        "dept": "",
        "phone": "1577-8588",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15000563/openapi.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 수원시 팔달구 중부대로 93(지동)",
      "addressSource": "https://www.data.go.kr/data/15000563/openapi.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-ERDSW",
      "name": "동수원병원",
      "level": "경기도",
      "kind": "응급의료기관",
      "summary": "국립중앙의료원 응급의료기관 목록의 지역응급의료센터. 오산과 가까운 수원시 응급실. 실제 수용 가능 여부는 119·병원에 확인.",
      "site": "https://www.dswhosp.co.kr/",
      "phone": "031-210-0114",
      "source": "https://www.data.go.kr/data/15000563/openapi.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-020",
          "name": "응급실 진료",
          "category": "의료·건강",
          "target": "응급 진료가 필요한 사람",
          "description": "지역응급의료센터 응급실. 이 목록은 응급 수용을 보장하지 않음. 생명이 위급하면 119.",
          "method": "응급 상황은 119. 병원 대표전화로 진료과 문의.",
          "operation": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "질환",
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15000563/openapi.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-ERDSW",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-ERDSW",
        "dept": "",
        "phone": "031-210-0114",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15000563/openapi.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 수원시 팔달구 중부대로 165(우만동)",
      "addressSource": "https://www.data.go.kr/data/15000563/openapi.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-ERWILLS",
      "name": "윌스기념병원",
      "level": "경기도",
      "kind": "응급의료기관",
      "summary": "국립중앙의료원 응급의료기관 목록의 지역응급의료센터. 오산과 가까운 수원시 응급실. 실제 수용 가능 여부는 119·병원에 확인.",
      "site": "http://www.allspine.com",
      "phone": "031-223-2233",
      "source": "https://www.data.go.kr/data/15000563/openapi.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-021",
          "name": "응급실 진료",
          "category": "의료·건강",
          "target": "응급 진료가 필요한 사람",
          "description": "지역응급의료센터 응급실. 이 목록은 응급 수용을 보장하지 않음. 생명이 위급하면 119.",
          "method": "응급 상황은 119. 병원 대표전화로 진료과 문의.",
          "operation": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "질환",
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15000563/openapi.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-ERWILLS",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-ERWILLS",
        "dept": "",
        "phone": "031-223-2233",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15000563/openapi.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 수원시 팔달구 경수대로 437(인계동)",
      "addressSource": "https://www.data.go.kr/data/15000563/openapi.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-ERDUKSAN",
      "name": "수원덕산병원",
      "level": "경기도",
      "kind": "응급의료기관",
      "summary": "국립중앙의료원 응급의료기관 목록의 지역응급의료센터. 오산과 가까운 수원시 응급실. 실제 수용 가능 여부는 119·병원에 확인.",
      "site": "https://www.swdeoksanmc.com/",
      "phone": "031-686-2000",
      "source": "https://www.data.go.kr/data/15000563/openapi.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-022",
          "name": "응급실 진료",
          "category": "의료·건강",
          "target": "응급 진료가 필요한 사람",
          "description": "지역응급의료센터 응급실. 이 목록은 응급 수용을 보장하지 않음. 생명이 위급하면 119.",
          "method": "응급 상황은 119. 병원 대표전화로 진료과 문의.",
          "operation": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "질환",
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15000563/openapi.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-ERDUKSAN",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-ERDUKSAN",
        "dept": "",
        "phone": "031-686-2000",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15000563/openapi.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 수원시 권선구 서부로 1674(고색동)",
      "addressSource": "https://www.data.go.kr/data/15000563/openapi.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-ERHWAHONG",
      "name": "화홍병원",
      "level": "경기도",
      "kind": "응급의료기관",
      "summary": "국립중앙의료원 응급의료기관 목록의 지역응급의료센터. 오산과 가까운 수원시 응급실. 실제 수용 가능 여부는 119·병원에 확인.",
      "site": "",
      "phone": "031-278-0119",
      "source": "https://www.data.go.kr/data/15000563/openapi.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-023",
          "name": "응급실 진료",
          "category": "의료·건강",
          "target": "응급 진료가 필요한 사람",
          "description": "지역응급의료센터 응급실. 이 목록은 응급 수용을 보장하지 않음. 생명이 위급하면 119.",
          "method": "응급 상황은 119. 병원 대표전화로 진료과 문의.",
          "operation": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "질환",
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15000563/openapi.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-ERHWAHONG",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-ERHWAHONG",
        "dept": "",
        "phone": "031-278-0119",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15000563/openapi.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 수원시 권선구 호매실로90번길 98(호매실동)",
      "addressSource": "https://www.data.go.kr/data/15000563/openapi.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-ERGOODM",
      "name": "굿모닝병원",
      "level": "경기도",
      "kind": "응급의료기관",
      "summary": "국립중앙의료원 응급의료기관 목록의 지역응급의료센터. 오산과 가까운 평택시 응급실. 실제 수용 가능 여부는 119·병원에 확인.",
      "site": "https://www.goodmhospital.co.kr/app/hospital/tel.php",
      "phone": "031-5182-7700",
      "source": "https://www.data.go.kr/data/15000563/openapi.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-024",
          "name": "응급실 진료",
          "category": "의료·건강",
          "target": "응급 진료가 필요한 사람",
          "description": "지역응급의료센터 응급실. 이 목록은 응급 수용을 보장하지 않음. 생명이 위급하면 119.",
          "method": "응급 상황은 119. 병원 대표전화로 진료과 문의.",
          "operation": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "질환",
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15000563/openapi.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-ERGOODM",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-ERGOODM",
        "dept": "",
        "phone": "031-5182-7700",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15000563/openapi.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 평택시 중앙로 338(합정동)",
      "addressSource": "https://www.data.go.kr/data/15000563/openapi.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-ERPTSM",
      "name": "평택성모병원",
      "level": "경기도",
      "kind": "응급의료기관",
      "summary": "국립중앙의료원 응급의료기관 목록의 지역응급의료센터. 오산과 가까운 평택시 응급실. 실제 수용 가능 여부는 119·병원에 확인. 공공데이터 전화 표기는 031-1800-8800.",
      "site": "https://www.ptsm.co.kr/",
      "phone": "1800-8800",
      "source": "https://www.data.go.kr/data/15000563/openapi.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-025",
          "name": "응급실 진료",
          "category": "의료·건강",
          "target": "응급 진료가 필요한 사람",
          "description": "지역응급의료센터 응급실. 이 목록은 응급 수용을 보장하지 않음. 생명이 위급하면 119.",
          "method": "응급 상황은 119. 병원 대표전화로 진료과 문의.",
          "operation": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "질환",
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15000563/openapi.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-ERPTSM",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-ERPTSM",
        "dept": "",
        "phone": "1800-8800",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15000563/openapi.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 평택시 평택로 284(세교동)",
      "addressSource": "https://www.data.go.kr/data/15000563/openapi.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-ERPARK",
      "name": "박병원",
      "level": "경기도",
      "kind": "응급의료기관",
      "summary": "국립중앙의료원 응급의료기관 목록의 지역응급의료기관. 오산과 가까운 평택시 응급실. 실제 수용 가능 여부는 119·병원에 확인.",
      "site": "https://www.parkmedical.co.kr/",
      "phone": "1800-6119",
      "source": "https://www.data.go.kr/data/15000563/openapi.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-026",
          "name": "응급실 진료",
          "category": "의료·건강",
          "target": "응급 진료가 필요한 사람",
          "description": "지역응급의료기관 응급실. 이 목록은 응급 수용을 보장하지 않음. 생명이 위급하면 119.",
          "method": "응급 상황은 119. 병원 대표전화로 진료과 문의.",
          "operation": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "질환",
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15000563/openapi.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-ERPARK",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-ERPARK",
        "dept": "",
        "phone": "1800-6119",
        "fax": "031-665-7300",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.parkmedical.co.kr/",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 평택시 송탄로 33(장당동)",
      "addressSource": "https://www.data.go.kr/data/15000563/openapi.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-ERPAKAE",
      "name": "박애병원",
      "level": "경기도",
      "kind": "응급의료기관",
      "summary": "국립중앙의료원 응급의료기관 목록의 지역응급의료기관. 오산과 가까운 평택시 응급실. 실제 수용 가능 여부는 119·병원에 확인.",
      "site": "http://www.bagaehospital.com",
      "phone": "031-652-2121",
      "source": "https://www.data.go.kr/data/15000563/openapi.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-027",
          "name": "응급실 진료",
          "category": "의료·건강",
          "target": "응급 진료가 필요한 사람",
          "description": "지역응급의료기관 응급실. 이 목록은 응급 수용을 보장하지 않음. 생명이 위급하면 119.",
          "method": "응급 상황은 119. 병원 대표전화로 진료과 문의.",
          "operation": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "질환",
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15000563/openapi.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-ERPAKAE",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-ERPAKAE",
        "dept": "",
        "phone": "031-652-2121",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15000563/openapi.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 평택시 평택2로20번길 3(평택동)",
      "addressSource": "https://www.data.go.kr/data/15000563/openapi.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-ERWONK",
      "name": "원광종합병원",
      "level": "경기도",
      "kind": "응급의료기관",
      "summary": "국립중앙의료원 응급의료기관 목록의 지역응급의료기관. 오산과 가까운 화성시 응급실. 실제 수용 가능 여부는 119·병원에 확인.",
      "site": "",
      "phone": "031-8077-7200",
      "source": "https://www.data.go.kr/data/15000563/openapi.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-028",
          "name": "응급실 진료",
          "category": "의료·건강",
          "target": "응급 진료가 필요한 사람",
          "description": "지역응급의료기관 응급실. 이 목록은 응급 수용을 보장하지 않음. 생명이 위급하면 119.",
          "method": "응급 상황은 119. 병원 대표전화로 진료과 문의.",
          "operation": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "질환",
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15000563/openapi.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-ERWONK",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-ERWONK",
        "dept": "",
        "phone": "031-8077-7200",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15000563/openapi.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 화성시 화산북로 21(송산동, 병점)",
      "addressSource": "https://www.data.go.kr/data/15000563/openapi.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-ERHSCJ",
      "name": "화성중앙종합병원",
      "level": "경기도",
      "kind": "응급의료기관",
      "summary": "국립중앙의료원 응급의료기관 목록의 지역응급의료기관. 오산과 가까운 화성시 응급실. 실제 수용 가능 여부는 119·병원에 확인.",
      "site": "http://www.hjhospital.co.kr",
      "phone": "031-352-8114",
      "source": "https://www.data.go.kr/data/15000563/openapi.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-029",
          "name": "응급실 진료",
          "category": "의료·건강",
          "target": "응급 진료가 필요한 사람",
          "description": "지역응급의료기관 응급실. 이 목록은 응급 수용을 보장하지 않음. 생명이 위급하면 119.",
          "method": "응급 상황은 119. 병원 대표전화로 진료과 문의.",
          "operation": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "질환",
              "위기가구"
            ],
            "need": [
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "시설 이용"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15000563/openapi.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-ERHSCJ",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-ERHSCJ",
        "dept": "",
        "phone": "031-352-8114",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15000563/openapi.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 화성시 향남읍 발안로 5",
      "addressSource": "https://www.data.go.kr/data/15000563/openapi.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "국립중앙의료원 전국 응급의료기관 정보(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-SWPROB",
      "name": "수원보호관찰소",
      "level": "경기도",
      "kind": "보호관찰소",
      "summary": "법무부 소속 보호관찰소. 보호관찰·사회봉사·수강명령을 집행. 오산 거주 대상자의 관할 여부는 아직 공식 자료로 확인하지 못해 확인 필요.",
      "site": "https://www.cpo.go.kr/jsp/comm/OfficeContact.jsp",
      "phone": "031-8006-1400",
      "source": "https://www.data.go.kr/data/15060340/fileData.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-030",
          "name": "보호관찰 대상 청소년·성인 상담",
          "category": "안전·권리보호",
          "target": "보호관찰·사회봉사·수강명령 대상자와 가족",
          "description": "보호관찰 집행과 관련 상담. 오산 관할 여부와 연락처는 기관 확인 필요.",
          "method": "법무부 대표전화 1588-1100 또는 보호관찰소 문의.",
          "operation": "법무부 보호관찰소 현황(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청소년",
              "청년",
              "중장년"
            ],
            "need": [
              "안전·권리보호",
              "법률·금융"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15060340/fileData.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "법무부 보호관찰소 현황(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-SWPROB",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-SWPROB",
        "dept": "",
        "phone": "031-8006-1400",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.cpo.go.kr/jsp/comm/OfficeContact.jsp",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 수원시 팔달구 중부대로143번길 102",
      "addressSource": "https://www.data.go.kr/data/15060340/fileData.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "법무부 보호관찰소 현황(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-GGDREAM",
      "name": "경기도학교밖청소년지원센터",
      "level": "경기도",
      "kind": "학교밖청소년지원센터",
      "summary": "경기도 광역 학교밖청소년지원센터(꿈드림). 시·군 꿈드림을 지원하고 광역 프로그램을 운영.",
      "site": "http://www.gdream.or.kr",
      "phone": "031-253-1519",
      "source": "https://www.data.go.kr/data/15154140/fileData.do",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "경기도 광역",
      "services": [
        {
          "id": "SVC-NC25-031",
          "name": "경기도 학교 밖 청소년 광역 지원",
          "category": "교육",
          "target": "경기도 학교 밖 청소년",
          "description": "광역 프로그램과 시·군 꿈드림 연계. 개별 지원은 오산시학교밖청소년지원센터 꿈드림이 먼저.",
          "method": "센터 전화 또는 꿈드림 누리집.",
          "operation": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "청소년",
              "기관·실무자"
            ],
            "need": [
              "교육",
              "고용·자립"
            ],
            "form": [
              "상담",
              "정보 제공"
            ],
            "intake": [
              "전화",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15154140/fileData.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-GGDREAM",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-GGDREAM",
        "dept": "",
        "phone": "031-253-1519",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.data.go.kr/data/15154140/fileData.do",
        "verified_on": "2026-11-25"
      },
      "address": "경기도 수원시 영통구 광교로 156(이의동), 광교비즈니스센터 105호",
      "addressSource": "https://www.data.go.kr/data/15154140/fileData.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "한국청소년상담복지개발원 청소년안전망 센터 현황(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-GGDISPSY",
      "name": "경기 재난심리회복지원센터",
      "level": "경기도",
      "kind": "재난심리지원",
      "summary": "행정안전부 재난심리회복지원센터의 경기 센터(대한적십자사 경기지사 운영). 재난·사고 경험자의 심리 회복을 돕는다.",
      "site": "https://www.redcross.or.kr/recovery/main.do",
      "phone": "031-230-1636",
      "source": "https://www.data.go.kr/data/15130798/fileData.do",
      "scope": "경기도",
      "tier": "gyeonggi",
      "tierCity": "",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "경기도 광역",
      "services": [
        {
          "id": "SVC-NC25-032",
          "name": "재난 경험자 심리 상담",
          "category": "정신건강",
          "target": "재난·사고를 겪은 주민",
          "description": "재난 경험자 심리 상담·회복 지원. 대상 재난 범위와 이용 방법은 센터에 확인.",
          "method": "센터 전화로 상담 신청.",
          "operation": "행정안전부 재난심리회복지원센터 현황(공공데이터포털) 확인(2026-11-25). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "위기가구",
              "중장년",
              "청소년"
            ],
            "need": [
              "정신건강"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.data.go.kr/data/15130798/fileData.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-11-25",
            "method": "행정안전부 재난심리회복지원센터 현황(공공데이터포털) 대조",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-GGDISPSY",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-GGDISPSY",
        "dept": "",
        "phone": "031-230-1636",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://safekorea.go.kr/safekorea-kor/dspo/dpsy/prsy/psychologicalRecoverySupportYard.do?menuSn=80",
        "verified_on": "2026-12-04"
      },
      "address": "경기도 수원시 권선구 권광로 129, 대한적십자사 경기지사",
      "addressSource": "https://www.data.go.kr/data/15130798/fileData.do",
      "addressStatus": "공공·지도",
      "addressCheckedOn": "2026-11-25",
      "addressNote": "행정안전부 재난심리회복지원센터 현황(공공데이터포털) 2026-11-25 기준 수록 주소"
    },
    {
      "id": "ORG-NC25-SWCPA",
      "name": "수원아동보호전문기관",
      "level": "경기도",
      "kind": "아동보호전문기관",
      "summary": "수원시 소재 아동보호전문기관.",
      "site": "https://goodsuwon.gcps.or.kr/",
      "phone": "031-8009-0080",
      "source": "https://goodsuwon.gcps.or.kr/gngoodsuwon/html/cd101105100/default",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "수원시(경기일보 2025-01-01 기준)",
      "services": [
        {
          "id": "SVC-NC25-033",
          "name": "피해아동 보호·가족 사례관리",
          "category": "안전·권리보호",
          "target": "학대 피해 아동과 가족",
          "description": "아동학대 사례의 현장 조사 협력, 피해아동 보호·상담, 가족 사례관리..",
          "method": "아동학대 신고는 112. 기관 문의 031-8009-0080.",
          "operation": "기관 연락처 확인. 개별 서비스 접수 및 이용조건은 직접 확인 필요.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "안전·권리보호",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://kyeonggi.com/article/20250101580309",
          "verification": {
            "status": "미확인",
            "date": "2026-11-25",
            "method": "경기일보 2025-01-01 「우리 동네 아동보호전문기관 찾기」 확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-SWCPA",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-SWCPA",
        "dept": "",
        "phone": "031-8009-0080",
        "fax": "031-8009-0086",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://goodsuwon.gcps.or.kr/gngoodsuwon/html/cd101105100/default",
        "verified_on": "2026-12-05"
      },
      "address": "경기도 수원시 팔달구 수원천로 347, 2층",
      "addressSource": "https://goodsuwon.gcps.or.kr/gngoodsuwon/html/cd101105100/default",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-05",
      "addressNote": "기관 공식 오시는 길 안내 대조"
    },
    {
      "id": "ORG-NC25-HSCPA",
      "name": "화성시아동보호전문기관",
      "level": "경기도",
      "kind": "아동보호전문기관",
      "summary": "화성시 소재 아동보호전문기관.",
      "site": "https://hwaseong.gcps.or.kr/",
      "phone": "031-227-1310",
      "source": "https://hwaseong.gcps.or.kr/gnhwaseong/other/cd104105100/map",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "화성시(관할 확인 필요)",
      "services": [
        {
          "id": "SVC-NC25-034",
          "name": "피해아동 보호·가족 사례관리",
          "category": "안전·권리보호",
          "target": "학대 피해 아동과 가족",
          "description": "아동학대 사례의 현장 조사 협력, 피해아동 보호·상담, 가족 사례관리..",
          "method": "아동학대 신고는 112. 기관 문의 031-227-1310.",
          "operation": "기관 연락처 확인. 개별 서비스 접수 및 이용조건은 직접 확인 필요.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "안전·권리보호",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://hwaseong.goodneighbors.kr/",
          "verification": {
            "status": "미확인",
            "date": "2026-11-25",
            "method": "기관 누리집 주소(본문 열람 못 함) 확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-HSCPA",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-HSCPA",
        "dept": "",
        "phone": "031-227-1310",
        "fax": "031-297-6579",
        "email": "hwaseong@gnk.or.kr",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://hwaseong.gcps.or.kr/gnhwaseong/other/cd104105100/map",
        "verified_on": "2026-12-05"
      },
      "address": "경기도 화성시 효행구 봉담읍 삼천병마로 1334 송현빌딩 4층",
      "addressSource": "https://hwaseong.gcps.or.kr/gnhwaseong/other/cd104105100/map",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-05",
      "addressNote": "기관 공식 오시는 길 안내 대조"
    },
    {
      "id": "ORG-NC25-PTCPA",
      "name": "평택시아동보호전문기관",
      "level": "경기도",
      "kind": "아동보호전문기관",
      "summary": "종전 등록명 경기평택아동보호전문기관. 경기도 권역 목록의 현재 명칭과 관할을 반영함.",
      "site": "",
      "phone": "031-652-1391",
      "source": "https://gccpa.co.kr/sub/sub03_02.php?sk2=%ED%8F%89%ED%83%9D&sw=ad",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-11-25",
      "status": "미확인",
      "jurisdiction": "평택시",
      "services": [
        {
          "id": "SVC-NC25-035",
          "name": "피해아동 보호·가족 사례관리",
          "category": "안전·권리보호",
          "target": "학대 피해 아동과 가족",
          "description": "아동학대 사례의 현장 조사 협력, 피해아동 보호·상담, 가족 사례관리..",
          "method": "아동학대 신고는 112. 기관 문의 031-652-1391.",
          "operation": "기관 연락처 확인. 개별 서비스 접수 및 이용조건은 직접 확인 필요.",
          "editedOn": "2026-11-25",
          "tags": {
            "target": [
              "아동",
              "청소년",
              "가족·한부모"
            ],
            "need": [
              "안전·권리보호",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://kyeonggi.com/article/201509130675962",
          "verification": {
            "status": "미확인",
            "date": "2026-11-25",
            "method": "경기일보 2015-09-13 「경기평택아동보호전문기관 개관」 확인",
            "by": "자료 관리자",
            "next": "2027-02-24"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC25-PTCPA",
        "owner_type": "organization",
        "owner_id": "ORG-NC25-PTCPA",
        "dept": "",
        "phone": "031-652-1391",
        "fax": "031-656-1391",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://gccpa.co.kr/sub/sub03_02.php?sk2=%ED%8F%89%ED%83%9D&sw=ad",
        "verified_on": "2026-12-05"
      },
      "address": "경기도 평택시 소사1길 33 동방평택복지타운(소사동)",
      "addressSource": "https://gccpa.co.kr/sub/sub03_02.php?sk2=%ED%8F%89%ED%83%9D&sw=ad",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-05",
      "addressNote": "경기도거점아동보호전문기관의 경기권역 목록 대조"
    },
    {
      "id": "ORG-NC26-PTHJ",
      "name": "합정종합사회복지관",
      "level": "경기도",
      "kind": "종합사회복지관",
      "summary": "평택시 종합사회복지관. 사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "",
      "phone": "031-655-5337",
      "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0401030000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-001",
          "name": "지역 종합사회복지 서비스·사례관리",
          "category": "사례관리",
          "target": "지역 주민(저소득·위기가구 우선)",
          "description": "사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인.",
          "method": "복지관 전화·방문 상담 또는 동 행정복지센터 연계.",
          "operation": "평택시청 누리집 「종합사회복지관」 현황 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "가족·한부모",
              "노인",
              "아동"
            ],
            "need": [
              "사례관리",
              "가족지원",
              "지역참여·자원봉사",
              "돌봄"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화",
              "동 행정복지센터 경유"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0401030000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시청 누리집 「종합사회복지관」 현황 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTHJ",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTHJ",
        "dept": "",
        "phone": "031-655-5337",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0401030000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 평택로 22(평택합정3단지 관리동 내)",
      "addressSource": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0401030000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시청 누리집 「종합사회복지관」 현황 2026-12-17 확인. 분관: 비전2로 320, 031-655-5339(시청 페이지 표기)"
    },
    {
      "id": "ORG-NC26-PTBR",
      "name": "부락종합사회복지관",
      "level": "경기도",
      "kind": "종합사회복지관",
      "summary": "평택시 종합사회복지관. 사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "",
      "phone": "031-611-4820",
      "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0401030000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-002",
          "name": "지역 종합사회복지 서비스·사례관리",
          "category": "사례관리",
          "target": "지역 주민(저소득·위기가구 우선)",
          "description": "사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인.",
          "method": "복지관 전화·방문 상담 또는 동 행정복지센터 연계.",
          "operation": "평택시청 누리집 「종합사회복지관」 현황 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "가족·한부모",
              "노인",
              "아동"
            ],
            "need": [
              "사례관리",
              "가족지원",
              "지역참여·자원봉사",
              "돌봄"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화",
              "동 행정복지센터 경유"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0401030000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시청 누리집 「종합사회복지관」 현황 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTBR",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTBR",
        "dept": "",
        "phone": "031-611-4820",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0401030000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 서정로 303",
      "addressSource": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0401030000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시청 누리집 「종합사회복지관」 현황 2026-12-17 확인. 분관: 고덕순환대로 579, 031-611-1175(시청 페이지 표기)"
    },
    {
      "id": "ORG-NC26-PTFC",
      "name": "평택시가족센터",
      "level": "경기도",
      "kind": "가족센터",
      "summary": "평택시 가족센터. 가족관계 상담, 부모교육, 다문화가족 지원, 아이돌봄, 공동육아나눔터 등. 프로그램별 신청 방법은 센터 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "https://ptfc.familynet.or.kr/",
      "phone": "031-615-3952",
      "source": "https://ptfc.familynet.or.kr/center/index.do",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-003",
          "name": "가족 상담·교육·돌봄 지원",
          "category": "가족지원",
          "target": "지역 주민, 다문화가족, 한부모·1인가구",
          "description": "가족관계 상담, 부모교육, 다문화가족 지원, 아이돌봄, 공동육아나눔터 등. 프로그램별 신청 방법은 센터 확인.",
          "method": "누리집 신청, 방문, 전화.",
          "operation": "평택시가족센터 누리집 첫 화면 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "가족·한부모",
              "다문화",
              "영유아",
              "1인가구"
            ],
            "need": [
              "가족지원",
              "돌봄",
              "교육",
              "정신건강"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "온라인",
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://ptfc.familynet.or.kr/center/index.do",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시가족센터 누리집 첫 화면 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTFC",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTFC",
        "dept": "",
        "phone": "031-615-3952",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://ptfc.familynet.or.kr/center/index.do",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 서정로 295 북부복지타운 1층",
      "addressSource": "https://ptfc.familynet.or.kr/center/index.do",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시가족센터 누리집 첫 화면 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-PTVOL",
      "name": "평택시자원봉사센터",
      "level": "경기도",
      "kind": "자원봉사센터",
      "summary": "평택시 자원봉사센터. 자원봉사자 모집·교육·연계, 수요처 등록, 봉사단 지원. 활동 신청은 1365자원봉사포털과 함께 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "https://www.pyeongtaek.go.kr/pt1365/main.do",
      "phone": "031-8024-2675",
      "source": "https://www.pyeongtaek.go.kr/pt1365/contents.do?mid=0103000000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-004",
          "name": "자원봉사 연계·교육",
          "category": "지역참여·자원봉사",
          "target": "시민, 기관 실무자",
          "description": "자원봉사자 모집·교육·연계, 수요처 등록, 봉사단 지원. 활동 신청은 1365자원봉사포털과 함께 확인.",
          "method": "센터 전화 또는 1365자원봉사포털.",
          "operation": "평택시자원봉사센터 누리집(평택시청 도메인) 「찾아오시는 길」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "청년",
              "중장년",
              "노인",
              "기관·실무자"
            ],
            "need": [
              "지역참여·자원봉사"
            ],
            "form": [
              "정보 제공",
              "서비스 제공"
            ],
            "intake": [
              "온라인",
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/pt1365/contents.do?mid=0103000000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시자원봉사센터 누리집(평택시청 도메인) 「찾아오시는 길」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTVOL",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTVOL",
        "dept": "",
        "phone": "031-8024-2675",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/pt1365/contents.do?mid=0103000000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 중앙로 264 영중빌딩 5층",
      "addressSource": "https://www.pyeongtaek.go.kr/pt1365/contents.do?mid=0103000000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시자원봉사센터 누리집(평택시청 도메인) 「찾아오시는 길」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-PTJH",
      "name": "평택지역자활센터",
      "level": "경기도",
      "kind": "지역자활센터",
      "summary": "평택시 지역자활센터. 자활근로사업단, 자활기업 창업, 취업·자립 지원. 참여는 동 행정복지센터를 거쳐 의뢰. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "https://ptjahwal.or.kr/",
      "phone": "031-658-4788",
      "source": "https://ptjahwal.or.kr/",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-005",
          "name": "자활근로·자립 지원",
          "category": "고용·자립",
          "target": "근로 능력 있는 수급자·차상위",
          "description": "자활근로사업단, 자활기업 창업, 취업·자립 지원. 참여는 동 행정복지센터를 거쳐 의뢰.",
          "method": "거주지 동 행정복지센터 신청 후 의뢰.",
          "operation": "평택지역자활센터 누리집 하단 정보 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "중장년",
              "청년"
            ],
            "need": [
              "고용·자립",
              "소득·생계"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "동 행정복지센터 경유",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://ptjahwal.or.kr/",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택지역자활센터 누리집 하단 정보 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTJH",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTJH",
        "dept": "",
        "phone": "031-658-4788",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://ptjahwal.or.kr/",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 평택4로 26 2층",
      "addressSource": "https://ptjahwal.or.kr/",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택지역자활센터 누리집 하단 정보 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-PTSSEN",
      "name": "평택남부노인복지관",
      "level": "경기도",
      "kind": "노인복지관",
      "summary": "평택시 노인복지관. 평생교육, 경로식당, 노인사회활동, 상담·돌봄 연계. 이용 자격과 프로그램은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "http://www.ptsenior.or.kr/",
      "phone": "031-8036-4900",
      "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-006",
          "name": "노인 여가·교육·사회활동 지원",
          "category": "돌봄",
          "target": "지역 거주 노인(대체로 60세 이상)",
          "description": "평생교육, 경로식당, 노인사회활동, 상담·돌봄 연계. 이용 자격과 프로그램은 복지관 확인.",
          "method": "복지관 방문 또는 전화 문의.",
          "operation": "평택시청 누리집 「노인복지관·시니어클럽」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "노인"
            ],
            "need": [
              "돌봄",
              "교육",
              "지역참여·자원봉사",
              "의료·건강"
            ],
            "form": [
              "시설 이용",
              "서비스 제공"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시청 누리집 「노인복지관·시니어클럽」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTSSEN",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTSSEN",
        "dept": "",
        "phone": "031-8036-4900",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 평택5로 220",
      "addressSource": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시청 누리집 「노인복지관·시니어클럽」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-PTNSEN",
      "name": "평택북부노인복지관",
      "level": "경기도",
      "kind": "노인복지관",
      "summary": "평택시 노인복지관. 평생교육, 경로식당, 노인사회활동, 상담·돌봄 연계. 이용 자격과 프로그램은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "",
      "phone": "031-615-3915",
      "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-007",
          "name": "노인 여가·교육·사회활동 지원",
          "category": "돌봄",
          "target": "지역 거주 노인(대체로 60세 이상)",
          "description": "평생교육, 경로식당, 노인사회활동, 상담·돌봄 연계. 이용 자격과 프로그램은 복지관 확인.",
          "method": "복지관 방문 또는 전화 문의.",
          "operation": "평택시청 누리집 「노인복지관·시니어클럽」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "노인"
            ],
            "need": [
              "돌봄",
              "교육",
              "지역참여·자원봉사",
              "의료·건강"
            ],
            "form": [
              "시설 이용",
              "서비스 제공"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시청 누리집 「노인복지관·시니어클럽」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTNSEN",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTNSEN",
        "dept": "",
        "phone": "031-615-3915",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 서정로 295",
      "addressSource": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시청 누리집 「노인복지관·시니어클럽」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-PTWSEN",
      "name": "평택서부노인복지관",
      "level": "경기도",
      "kind": "노인복지관",
      "summary": "평택시 노인복지관. 평생교육, 경로식당, 노인사회활동, 상담·돌봄 연계. 이용 자격과 프로그램은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "http://www.sbnoin.net/",
      "phone": "031-660-7400",
      "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-008",
          "name": "노인 여가·교육·사회활동 지원",
          "category": "돌봄",
          "target": "지역 거주 노인(대체로 60세 이상)",
          "description": "평생교육, 경로식당, 노인사회활동, 상담·돌봄 연계. 이용 자격과 프로그램은 복지관 확인.",
          "method": "복지관 방문 또는 전화 문의.",
          "operation": "평택시청 누리집 「노인복지관·시니어클럽」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "노인"
            ],
            "need": [
              "돌봄",
              "교육",
              "지역참여·자원봉사",
              "의료·건강"
            ],
            "form": [
              "시설 이용",
              "서비스 제공"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시청 누리집 「노인복지관·시니어클럽」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTWSEN",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTWSEN",
        "dept": "",
        "phone": "031-660-7400",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 서동대로 1557",
      "addressSource": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시청 누리집 「노인복지관·시니어클럽」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-PTPSEN",
      "name": "평택팽성노인복지관",
      "level": "경기도",
      "kind": "노인복지관",
      "summary": "평택시 노인복지관. 평생교육, 경로식당, 노인사회활동, 상담·돌봄 연계. 이용 자격과 프로그램은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "",
      "phone": "031-650-2624",
      "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-009",
          "name": "노인 여가·교육·사회활동 지원",
          "category": "돌봄",
          "target": "지역 거주 노인(대체로 60세 이상)",
          "description": "평생교육, 경로식당, 노인사회활동, 상담·돌봄 연계. 이용 자격과 프로그램은 복지관 확인.",
          "method": "복지관 방문 또는 전화 문의.",
          "operation": "평택시청 누리집 「노인복지관·시니어클럽」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "노인"
            ],
            "need": [
              "돌봄",
              "교육",
              "지역참여·자원봉사",
              "의료·건강"
            ],
            "form": [
              "시설 이용",
              "서비스 제공"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시청 누리집 「노인복지관·시니어클럽」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTPSEN",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTPSEN",
        "dept": "",
        "phone": "031-650-2624",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 팽성읍 남산4길 6",
      "addressSource": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시청 누리집 「노인복지관·시니어클럽」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-PTSNC",
      "name": "평택시니어클럽",
      "level": "경기도",
      "kind": "시니어클럽",
      "summary": "평택시 시니어클럽. 노인일자리 전담기관. 공익활동·사회서비스형·시장형 일자리 모집 시기와 자격은 기관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "http://www.ptseniorclub.or.kr/",
      "phone": "031-656-3472",
      "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-010",
          "name": "노인 일자리 지원",
          "category": "고용·자립",
          "target": "노인(사업별 연령·소득 기준)",
          "description": "노인일자리 전담기관. 공익활동·사회서비스형·시장형 일자리 모집 시기와 자격은 기관 확인.",
          "method": "모집 공고 확인 후 방문·전화 신청.",
          "operation": "평택시청 누리집 「노인복지관·시니어클럽」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "노인"
            ],
            "need": [
              "고용·자립",
              "소득·생계"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "직접 방문",
              "전화",
              "공모"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시청 누리집 「노인복지관·시니어클럽」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTSNC",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTSNC",
        "dept": "",
        "phone": "031-656-3472",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 소사1길 33",
      "addressSource": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0403060000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시청 누리집 「노인복지관·시니어클럽」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-PTEBD",
      "name": "에바다장애인종합복지관",
      "level": "경기도",
      "kind": "장애인복지관",
      "summary": "평택시 장애인복지관. 상담, 재활, 직업지원, 사례관리, 가족지원 등 종합 재활서비스. 대기·이용 기준은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "",
      "phone": "031-692-2362",
      "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-011",
          "name": "장애인 종합 재활 서비스",
          "category": "돌봄",
          "target": "등록 장애인과 가족",
          "description": "상담, 재활, 직업지원, 사례관리, 가족지원 등 종합 재활서비스. 대기·이용 기준은 복지관 확인.",
          "method": "복지관 전화 상담 후 초기면접.",
          "operation": "평택시청 누리집 「장애인지원시설」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "장애인",
              "가족·한부모"
            ],
            "need": [
              "돌봄",
              "고용·자립",
              "사례관리",
              "가족지원"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화",
              "직접 방문",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시청 누리집 「장애인지원시설」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTEBD",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTEBD",
        "dept": "",
        "phone": "031-692-2362",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 팽성읍 노와길 447",
      "addressSource": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시청 누리집 「장애인지원시설」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-PTNDIS",
      "name": "평택북부장애인복지관",
      "level": "경기도",
      "kind": "장애인복지관",
      "summary": "평택시 장애인복지관. 상담, 재활, 직업지원, 사례관리, 가족지원 등 종합 재활서비스. 대기·이용 기준은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "",
      "phone": "031-615-3975",
      "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-012",
          "name": "장애인 종합 재활 서비스",
          "category": "돌봄",
          "target": "등록 장애인과 가족",
          "description": "상담, 재활, 직업지원, 사례관리, 가족지원 등 종합 재활서비스. 대기·이용 기준은 복지관 확인.",
          "method": "복지관 전화 상담 후 초기면접.",
          "operation": "평택시청 누리집 「장애인지원시설」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "장애인",
              "가족·한부모"
            ],
            "need": [
              "돌봄",
              "고용·자립",
              "사례관리",
              "가족지원"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화",
              "직접 방문",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시청 누리집 「장애인지원시설」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTNDIS",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTNDIS",
        "dept": "",
        "phone": "031-615-3975",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 서정로 295",
      "addressSource": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시청 누리집 「장애인지원시설」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-PTDFAM",
      "name": "평택시장애인가족지원센터",
      "level": "경기도",
      "kind": "장애인가족지원센터",
      "summary": "평택시 장애인가족지원센터. 장애인가족 상담, 가족 프로그램, 돌봄 부담 완화 지원. 세부 사업은 센터 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "",
      "phone": "031-8053-7979",
      "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-013",
          "name": "장애인 가족 상담·프로그램",
          "category": "가족지원",
          "target": "장애인 가족",
          "description": "장애인가족 상담, 가족 프로그램, 돌봄 부담 완화 지원. 세부 사업은 센터 확인.",
          "method": "센터 전화 상담.",
          "operation": "평택시청 누리집 「장애인지원시설」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "장애인",
              "가족·한부모"
            ],
            "need": [
              "가족지원",
              "정신건강",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시청 누리집 「장애인지원시설」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTDFAM",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTDFAM",
        "dept": "",
        "phone": "031-8053-7979",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 평남로 645, 4층",
      "addressSource": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시청 누리집 「장애인지원시설」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-PTSIGN",
      "name": "평택시수어통역센터",
      "level": "경기도",
      "kind": "수어통역센터",
      "summary": "평택시 수어통역센터. 수어통역(관공서·병원 등), 상담 서비스. 통역 예약 방법은 센터 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "",
      "phone": "031-657-2283",
      "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-014",
          "name": "수어통역·상담",
          "category": "안전·권리보호",
          "target": "청각·언어장애인",
          "description": "수어통역(관공서·병원 등), 상담 서비스. 통역 예약 방법은 센터 확인.",
          "method": "센터 전화·문자·영상통화 문의.",
          "operation": "평택시청 누리집 「장애인지원시설」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "장애인"
            ],
            "need": [
              "안전·권리보호",
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시청 누리집 「장애인지원시설」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTSIGN",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTSIGN",
        "dept": "",
        "phone": "031-657-2283",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 조개터로2번길 41",
      "addressSource": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시청 누리집 「장애인지원시설」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-PTDBW",
      "name": "동방재활근로복지관",
      "level": "경기도",
      "kind": "장애인직업재활시설",
      "summary": "평택시 장애인직업재활시설. 직업재활 훈련과 근로 기회 제공. 모집 여부·자격은 시설 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "",
      "phone": "031-652-2315",
      "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-015",
          "name": "장애인 직업재활·근로",
          "category": "고용·자립",
          "target": "근로를 원하는 장애인",
          "description": "직업재활 훈련과 근로 기회 제공. 모집 여부·자격은 시설 확인.",
          "method": "시설 전화 문의 후 상담.",
          "operation": "평택시청 누리집 「장애인지원시설」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "장애인"
            ],
            "need": [
              "고용·자립",
              "소득·생계"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시청 누리집 「장애인지원시설」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTDBW",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTDBW",
        "dept": "",
        "phone": "031-652-2315",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 소사1길 33",
      "addressSource": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0410050000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시청 누리집 「장애인지원시설」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-PTSV",
      "name": "평택성폭력상담소",
      "level": "경기도",
      "kind": "성폭력상담소",
      "summary": "평택시 성폭력상담소. 피해 상담, 의료·법률·수사 지원 연계, 보호시설 연계. 긴급 시 1366·112. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "",
      "phone": "031-658-6614",
      "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0405020000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-016",
          "name": "성폭력 피해 상담·지원",
          "category": "안전·권리보호",
          "target": "성폭력 피해자와 가족",
          "description": "피해 상담, 의료·법률·수사 지원 연계, 보호시설 연계. 긴급 시 1366·112.",
          "method": "상담소 전화 또는 여성긴급전화 1366.",
          "operation": "평택시청 누리집 「여성복지시설」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "가족·한부모",
              "청소년"
            ],
            "need": [
              "안전·권리보호",
              "법률·금융",
              "정신건강"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "직접 방문",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0405020000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시청 누리집 「여성복지시설」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTSV",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTSV",
        "dept": "",
        "phone": "031-658-6614",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0405020000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 원평로105번길 29(통복동)",
      "addressSource": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0405020000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시청 누리집 「여성복지시설」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-PTDV",
      "name": "평택가정상담센터",
      "level": "경기도",
      "kind": "가정폭력상담소",
      "summary": "평택시 가정폭력상담소. 피해 상담, 법률·의료 지원 연계, 보호시설 연계. 긴급 시 1366·112. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "",
      "phone": "031-667-5977",
      "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0405020000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-017",
          "name": "가정폭력 피해 상담·지원",
          "category": "안전·권리보호",
          "target": "가정폭력 피해자와 가족",
          "description": "피해 상담, 법률·의료 지원 연계, 보호시설 연계. 긴급 시 1366·112.",
          "method": "상담소 전화 또는 여성긴급전화 1366.",
          "operation": "평택시청 누리집 「여성복지시설」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "가족·한부모"
            ],
            "need": [
              "안전·권리보호",
              "법률·금융",
              "가족지원"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "직접 방문",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0405020000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시청 누리집 「여성복지시설」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTDV",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTDV",
        "dept": "",
        "phone": "031-667-5977",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0405020000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 이충로 84-6(이충동)",
      "addressSource": "https://www.pyeongtaek.go.kr/depart/contents.do?mid=0405020000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시청 누리집 「여성복지시설」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-PTLAW",
      "name": "평택시 마을변호사 무료법률상담",
      "level": "경기도",
      "kind": "무료법률상담",
      "summary": "평택시 무료법률상담. 민사·형사·가사·행정 등 생활 법률 상담(사전 예약). 재판 중 사건·서류 작성은 하지 않음. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "",
      "phone": "031-8024-2293",
      "source": "https://www.pyeongtaek.go.kr/pyeongtaek/contents.do?mid=0302020000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-018",
          "name": "마을변호사 무료법률상담",
          "category": "법률·금융",
          "target": "평택시 시민",
          "description": "민사·형사·가사·행정 등 생활 법률 상담(사전 예약). 재판 중 사건·서류 작성은 하지 않음.",
          "method": "전화·인터넷·방문 사전 예약.",
          "operation": "평택시청 누리집 「무료법률상담 신청」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "중장년",
              "노인"
            ],
            "need": [
              "법률·금융"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "온라인",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/pyeongtaek/contents.do?mid=0302020000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시청 누리집 「무료법률상담 신청」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTLAW",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTLAW",
        "dept": "",
        "phone": "031-8024-2293",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/pyeongtaek/contents.do?mid=0302020000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 평택시 경기대로 245 평택시청 본관 3층 소회의실",
      "addressSource": "https://www.pyeongtaek.go.kr/pyeongtaek/contents.do?mid=0302020000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "평택시청 누리집 「무료법률상담 신청」 2026-12-17 확인. 송탄출장소 031-8024-6111, 안중출장소 031-8024-8034에서도 월 2회 운영(시청 페이지 표기)"
    },
    {
      "id": "ORG-NC26-PTKLAC",
      "name": "대한법률구조공단 평택지원",
      "level": "경기도",
      "kind": "법률구조기관",
      "summary": "평택시 법률구조기관. 법률상담, 소송 대리 등 법률구조. 자격·비용은 공단 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 평택시에 살거나 생활권이 평택시인 경우 함께 확인.",
      "site": "",
      "phone": "031-656-9144",
      "source": "https://www.pyeongtaek.go.kr/pyeongtaek/contents.do?mid=0302020000",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "평택시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "평택시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-019",
          "name": "무료 법률상담·법률구조",
          "category": "법률·금융",
          "target": "법률 도움이 필요한 저소득층 등(자격 기준 확인)",
          "description": "법률상담, 소송 대리 등 법률구조. 자격·비용은 공단 확인.",
          "method": "국번없이 132 또는 지부 전화.",
          "operation": "평택시청 누리집 「무료법률상담 신청」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "중장년",
              "노인"
            ],
            "need": [
              "법률·금융"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "직접 방문",
              "온라인"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.pyeongtaek.go.kr/pyeongtaek/contents.do?mid=0302020000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "평택시청 누리집 「무료법률상담 신청」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-PTKLAC",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-PTKLAC",
        "dept": "",
        "phone": "031-656-9144",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.pyeongtaek.go.kr/pyeongtaek/contents.do?mid=0302020000",
        "verified_on": "2026-12-17"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "평택시청 무료법률상담 페이지에 전화번호만 표기, 주소 미확인"
    },
    {
      "id": "ORG-NC26-SWYM",
      "name": "연무사회복지관",
      "level": "경기도",
      "kind": "종합사회복지관",
      "summary": "수원시 종합사회복지관. 사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 수원시에 살거나 생활권이 수원시인 경우 함께 확인.",
      "site": "",
      "phone": "031-245-7576",
      "source": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-020",
          "name": "지역 종합사회복지 서비스·사례관리",
          "category": "사례관리",
          "target": "지역 주민(저소득·위기가구 우선)",
          "description": "사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인.",
          "method": "복지관 전화·방문 상담 또는 동 행정복지센터 연계.",
          "operation": "수원시청 누리집 「종합사회복지관 현황」(2026-03-06 수정) 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "가족·한부모",
              "노인",
              "아동"
            ],
            "need": [
              "사례관리",
              "가족지원",
              "지역참여·자원봉사",
              "돌봄"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화",
              "동 행정복지센터 경유"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "수원시청 누리집 「종합사회복지관 현황」(2026-03-06 수정) 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-SWYM",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-SWYM",
        "dept": "",
        "phone": "031-245-7576",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 수원시 장안구 창룡대로151번길 8",
      "addressSource": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "수원시청 누리집 「종합사회복지관 현황」(2026-03-06 수정) 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-SWUM",
      "name": "우만종합사회복지관",
      "level": "경기도",
      "kind": "종합사회복지관",
      "summary": "수원시 종합사회복지관. 사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 수원시에 살거나 생활권이 수원시인 경우 함께 확인.",
      "site": "",
      "phone": "031-254-1992",
      "source": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-021",
          "name": "지역 종합사회복지 서비스·사례관리",
          "category": "사례관리",
          "target": "지역 주민(저소득·위기가구 우선)",
          "description": "사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인.",
          "method": "복지관 전화·방문 상담 또는 동 행정복지센터 연계.",
          "operation": "수원시청 누리집 「종합사회복지관 현황」(2026-03-06 수정) 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "가족·한부모",
              "노인",
              "아동"
            ],
            "need": [
              "사례관리",
              "가족지원",
              "지역참여·자원봉사",
              "돌봄"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화",
              "동 행정복지센터 경유"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "수원시청 누리집 「종합사회복지관 현황」(2026-03-06 수정) 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-SWUM",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-SWUM",
        "dept": "",
        "phone": "031-254-1992",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 수원시 팔달구 창룡대로210번길 13",
      "addressSource": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "수원시청 누리집 「종합사회복지관 현황」(2026-03-06 수정) 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-SWYT",
      "name": "영통종합사회복지관",
      "level": "경기도",
      "kind": "종합사회복지관",
      "summary": "수원시 종합사회복지관. 사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 수원시에 살거나 생활권이 수원시인 경우 함께 확인.",
      "site": "",
      "phone": "031-201-8300",
      "source": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-022",
          "name": "지역 종합사회복지 서비스·사례관리",
          "category": "사례관리",
          "target": "지역 주민(저소득·위기가구 우선)",
          "description": "사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인.",
          "method": "복지관 전화·방문 상담 또는 동 행정복지센터 연계.",
          "operation": "수원시청 누리집 「종합사회복지관 현황」(2026-03-06 수정) 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "가족·한부모",
              "노인",
              "아동"
            ],
            "need": [
              "사례관리",
              "가족지원",
              "지역참여·자원봉사",
              "돌봄"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화",
              "동 행정복지센터 경유"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "수원시청 누리집 「종합사회복지관 현황」(2026-03-06 수정) 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-SWYT",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-SWYT",
        "dept": "",
        "phone": "031-201-8300",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 수원시 영통구 반달로 45",
      "addressSource": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "수원시청 누리집 「종합사회복지관 현황」(2026-03-06 수정) 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-SWGG",
      "name": "광교종합사회복지관",
      "level": "경기도",
      "kind": "종합사회복지관",
      "summary": "수원시 종합사회복지관. 사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 수원시에 살거나 생활권이 수원시인 경우 함께 확인.",
      "site": "",
      "phone": "031-212-7255",
      "source": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-023",
          "name": "지역 종합사회복지 서비스·사례관리",
          "category": "사례관리",
          "target": "지역 주민(저소득·위기가구 우선)",
          "description": "사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인.",
          "method": "복지관 전화·방문 상담 또는 동 행정복지센터 연계.",
          "operation": "수원시청 누리집 「종합사회복지관 현황」(2026-03-06 수정) 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "가족·한부모",
              "노인",
              "아동"
            ],
            "need": [
              "사례관리",
              "가족지원",
              "지역참여·자원봉사",
              "돌봄"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화",
              "동 행정복지센터 경유"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "수원시청 누리집 「종합사회복지관 현황」(2026-03-06 수정) 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-SWGG",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-SWGG",
        "dept": "",
        "phone": "031-212-7255",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 수원시 영통구 대학2로 41(이의동)",
      "addressSource": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "수원시청 누리집 「종합사회복지관 현황」(2026-03-06 수정) 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-SWNS",
      "name": "능실종합사회복지관",
      "level": "경기도",
      "kind": "종합사회복지관",
      "summary": "수원시 종합사회복지관. 사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 수원시에 살거나 생활권이 수원시인 경우 함께 확인.",
      "site": "",
      "phone": "031-291-8475",
      "source": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-024",
          "name": "지역 종합사회복지 서비스·사례관리",
          "category": "사례관리",
          "target": "지역 주민(저소득·위기가구 우선)",
          "description": "사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인.",
          "method": "복지관 전화·방문 상담 또는 동 행정복지센터 연계.",
          "operation": "수원시청 누리집 「종합사회복지관 현황」(2026-03-06 수정) 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "가족·한부모",
              "노인",
              "아동"
            ],
            "need": [
              "사례관리",
              "가족지원",
              "지역참여·자원봉사",
              "돌봄"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화",
              "동 행정복지센터 경유"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "수원시청 누리집 「종합사회복지관 현황」(2026-03-06 수정) 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-SWNS",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-SWNS",
        "dept": "",
        "phone": "031-291-8475",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 수원시 권선구 호매실로166번길 10",
      "addressSource": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare14/welfare14-05/welfare14-05-17.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "수원시청 누리집 「종합사회복지관 현황」(2026-03-06 수정) 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-SWFC",
      "name": "수원시건강가정지원센터",
      "level": "경기도",
      "kind": "가족센터",
      "summary": "수원시 가족센터. 가족관계 상담, 부모교육, 다문화가족 지원, 아이돌봄, 공동육아나눔터 등. 프로그램별 신청 방법은 센터 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 수원시에 살거나 생활권이 수원시인 경우 함께 확인.",
      "site": "",
      "phone": "031-245-1310",
      "source": "https://www.suwon.go.kr/sw-www/sw-1insuwon/sw-1insuwon-04.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-025",
          "name": "가족 상담·교육·돌봄 지원",
          "category": "가족지원",
          "target": "지역 주민, 다문화가족, 한부모·1인가구",
          "description": "가족관계 상담, 부모교육, 다문화가족 지원, 아이돌봄, 공동육아나눔터 등. 프로그램별 신청 방법은 센터 확인.",
          "method": "누리집 신청, 방문, 전화.",
          "operation": "수원시청 누리집 1인가구 지원기관 안내(가족정책과, 2026-06-26 수정) 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "가족·한부모",
              "다문화",
              "영유아",
              "1인가구"
            ],
            "need": [
              "가족지원",
              "돌봄",
              "교육",
              "정신건강"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "온라인",
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.suwon.go.kr/sw-www/sw-1insuwon/sw-1insuwon-04.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "수원시청 누리집 1인가구 지원기관 안내(가족정책과, 2026-06-26 수정) 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-SWFC",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-SWFC",
        "dept": "",
        "phone": "031-245-1310",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.suwon.go.kr/sw-www/sw-1insuwon/sw-1insuwon-04.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 수원시 팔달구 향교로 133 3층, 4층",
      "addressSource": "https://www.suwon.go.kr/sw-www/sw-1insuwon/sw-1insuwon-04.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "수원시청 누리집 1인가구 지원기관 안내(가족정책과, 2026-06-26 수정) 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-SWMUL",
      "name": "수원시다문화가족지원센터",
      "level": "경기도",
      "kind": "다문화가족지원센터",
      "summary": "수원시 다문화가족지원센터. 한국어교육, 가족상담, 통번역, 자녀 언어발달 지원 등. 세부 사업은 센터 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 수원시에 살거나 생활권이 수원시인 경우 함께 확인.",
      "site": "",
      "phone": "031-257-8504",
      "source": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare11/welfare11-06.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "수원시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "수원시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-026",
          "name": "다문화가족 지원",
          "category": "가족지원",
          "target": "결혼이민자, 다문화가족, 외국인주민",
          "description": "한국어교육, 가족상담, 통번역, 자녀 언어발달 지원 등. 세부 사업은 센터 확인.",
          "method": "센터 전화·방문.",
          "operation": "수원시청 누리집 「다문화가족지원센터」(2024-06-20 수정) 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "다문화",
              "가족·한부모"
            ],
            "need": [
              "가족지원",
              "교육",
              "안전·권리보호"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare11/welfare11-06.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "수원시청 누리집 「다문화가족지원센터」(2024-06-20 수정) 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-SWMUL",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-SWMUL",
        "dept": "",
        "phone": "031-257-8504",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.suwon.go.kr/sw-www/deptHome/dep_welfare/welfare11/welfare11-06.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "시청 페이지에 \"송원로63, 3~4층\"으로만 표기, 구 이름 미확인이라 주소는 비워 둠"
    },
    {
      "id": "ORG-NC26-HSWCSW",
      "name": "화성시서부종합사회복지관",
      "level": "경기도",
      "kind": "종합사회복지관",
      "summary": "화성시 종합사회복지관. 사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-366-7930",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-027",
          "name": "지역 종합사회복지 서비스·사례관리",
          "category": "사례관리",
          "target": "지역 주민(저소득·위기가구 우선)",
          "description": "사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인.",
          "method": "복지관 전화·방문 상담 또는 동 행정복지센터 연계.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "가족·한부모",
              "노인",
              "아동"
            ],
            "need": [
              "사례관리",
              "가족지원",
              "지역참여·자원봉사",
              "돌봄"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화",
              "동 행정복지센터 경유"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSWCSW",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSWCSW",
        "dept": "",
        "phone": "031-366-7930",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 만세구 송산면 사강로 145",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-HSNRW",
      "name": "화성시나래울종합사회복지관",
      "level": "경기도",
      "kind": "종합사회복지관",
      "summary": "화성시 종합사회복지관. 사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "https://www.narewul.or.kr",
      "phone": "031-8015-7300",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-028",
          "name": "지역 종합사회복지 서비스·사례관리",
          "category": "사례관리",
          "target": "지역 주민(저소득·위기가구 우선)",
          "description": "사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인.",
          "method": "복지관 전화·방문 상담 또는 동 행정복지센터 연계.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "가족·한부모",
              "노인",
              "아동"
            ],
            "need": [
              "사례관리",
              "가족지원",
              "지역참여·자원봉사",
              "돌봄"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화",
              "동 행정복지센터 경유"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSNRW",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSNRW",
        "dept": "",
        "phone": "031-8015-7300",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 동탄구 여울로2길 33 2층",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-HSSCSW",
      "name": "화성시남부종합사회복지관",
      "level": "경기도",
      "kind": "종합사회복지관",
      "summary": "화성시 종합사회복지관. 사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-366-0888",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-029",
          "name": "지역 종합사회복지 서비스·사례관리",
          "category": "사례관리",
          "target": "지역 주민(저소득·위기가구 우선)",
          "description": "사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인.",
          "method": "복지관 전화·방문 상담 또는 동 행정복지센터 연계.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "가족·한부모",
              "노인",
              "아동"
            ],
            "need": [
              "사례관리",
              "가족지원",
              "지역참여·자원봉사",
              "돌봄"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화",
              "동 행정복지센터 경유"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSSCSW",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSSCSW",
        "dept": "",
        "phone": "031-366-0888",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 만세구 향남읍 행정서로3길 50",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-HSDTOU",
      "name": "화성시동탄어울림종합사회복지관",
      "level": "경기도",
      "kind": "종합사회복지관",
      "summary": "화성시 종합사회복지관. 사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-376-5211",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-030",
          "name": "지역 종합사회복지 서비스·사례관리",
          "category": "사례관리",
          "target": "지역 주민(저소득·위기가구 우선)",
          "description": "사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인.",
          "method": "복지관 전화·방문 상담 또는 동 행정복지센터 연계.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "가족·한부모",
              "노인",
              "아동"
            ],
            "need": [
              "사례관리",
              "가족지원",
              "지역참여·자원봉사",
              "돌봄"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화",
              "동 행정복지센터 경유"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSDTOU",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSDTOU",
        "dept": "",
        "phone": "031-376-5211",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 동탄구 동탄대로시범길 133",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-HSDTCD",
      "name": "화성시동탄치동천종합사회복지관",
      "level": "경기도",
      "kind": "종합사회복지관",
      "summary": "화성시 종합사회복지관. 사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-378-8111",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-031",
          "name": "지역 종합사회복지 서비스·사례관리",
          "category": "사례관리",
          "target": "지역 주민(저소득·위기가구 우선)",
          "description": "사례관리, 가족기능 강화, 지역사회 보호, 교육문화, 주민조직화. 프로그램별 대상·비용은 복지관 확인.",
          "method": "복지관 전화·방문 상담 또는 동 행정복지센터 연계.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "가족·한부모",
              "노인",
              "아동"
            ],
            "need": [
              "사례관리",
              "가족지원",
              "지역참여·자원봉사",
              "돌봄"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "직접 방문",
              "전화",
              "동 행정복지센터 경유"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSDTCD",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSDTCD",
        "dept": "",
        "phone": "031-378-8111",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 동탄구 동탄순환대로24길 101",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-HSARD",
      "name": "화성시아르딤복지관",
      "level": "경기도",
      "kind": "장애인복지관",
      "summary": "화성시 장애인복지관. 상담, 재활, 직업지원, 사례관리, 가족지원 등 종합 재활서비스. 대기·이용 기준은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-5183-8900",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-032",
          "name": "장애인 종합 재활 서비스",
          "category": "돌봄",
          "target": "등록 장애인과 가족",
          "description": "상담, 재활, 직업지원, 사례관리, 가족지원 등 종합 재활서비스. 대기·이용 기준은 복지관 확인.",
          "method": "복지관 전화 상담 후 초기면접.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "장애인",
              "가족·한부모"
            ],
            "need": [
              "돌봄",
              "고용·자립",
              "사례관리",
              "가족지원"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화",
              "직접 방문",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSARD",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSARD",
        "dept": "",
        "phone": "031-5183-8900",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 만세구 향남읍 도이1길 104",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-HSDARD",
      "name": "화성시동탄아르딤복지관",
      "level": "경기도",
      "kind": "장애인복지관",
      "summary": "화성시 장애인복지관. 상담, 재활, 직업지원, 사례관리, 가족지원 등 종합 재활서비스. 대기·이용 기준은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-8077-0800",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-033",
          "name": "장애인 종합 재활 서비스",
          "category": "돌봄",
          "target": "등록 장애인과 가족",
          "description": "상담, 재활, 직업지원, 사례관리, 가족지원 등 종합 재활서비스. 대기·이용 기준은 복지관 확인.",
          "method": "복지관 전화 상담 후 초기면접.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "장애인",
              "가족·한부모"
            ],
            "need": [
              "돌봄",
              "고용·자립",
              "사례관리",
              "가족지원"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화",
              "직접 방문",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSDARD",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSDARD",
        "dept": "",
        "phone": "031-8077-0800",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 동탄구 동탄대로10길 17-12",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-HSDFAM",
      "name": "화성시장애인가족지원센터",
      "level": "경기도",
      "kind": "장애인가족지원센터",
      "summary": "화성시 장애인가족지원센터. 장애인가족 상담, 가족 프로그램, 돌봄 부담 완화 지원. 세부 사업은 센터 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-8059-3556",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-034",
          "name": "장애인 가족 상담·프로그램",
          "category": "가족지원",
          "target": "장애인 가족",
          "description": "장애인가족 상담, 가족 프로그램, 돌봄 부담 완화 지원. 세부 사업은 센터 확인.",
          "method": "센터 전화 상담.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "장애인",
              "가족·한부모"
            ],
            "need": [
              "가족지원",
              "정신건강",
              "사례관리"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSDFAM",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSDFAM",
        "dept": "",
        "phone": "031-8059-3556",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 만세구 향남읍 도이1길 104, 301호",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-HSFC",
      "name": "화성시건강가정지원센터",
      "level": "경기도",
      "kind": "가족센터",
      "summary": "화성시 가족센터. 가족관계 상담, 부모교육, 다문화가족 지원, 아이돌봄, 공동육아나눔터 등. 프로그램별 신청 방법은 센터 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-267-8787",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-035",
          "name": "가족 상담·교육·돌봄 지원",
          "category": "가족지원",
          "target": "지역 주민, 다문화가족, 한부모·1인가구",
          "description": "가족관계 상담, 부모교육, 다문화가족 지원, 아이돌봄, 공동육아나눔터 등. 프로그램별 신청 방법은 센터 확인.",
          "method": "누리집 신청, 방문, 전화.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "가족·한부모",
              "다문화",
              "영유아",
              "1인가구"
            ],
            "need": [
              "가족지원",
              "돌봄",
              "교육",
              "정신건강"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "온라인",
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSFC",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSFC",
        "dept": "",
        "phone": "031-267-8787",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 병점구 태안로 145",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-HSMUL",
      "name": "화성시다문화가족지원센터",
      "level": "경기도",
      "kind": "다문화가족지원센터",
      "summary": "화성시 다문화가족지원센터. 한국어교육, 가족상담, 통번역, 자녀 언어발달 지원 등. 세부 사업은 센터 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-267-8786",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-036",
          "name": "다문화가족 지원",
          "category": "가족지원",
          "target": "결혼이민자, 다문화가족, 외국인주민",
          "description": "한국어교육, 가족상담, 통번역, 자녀 언어발달 지원 등. 세부 사업은 센터 확인.",
          "method": "센터 전화·방문.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "다문화",
              "가족·한부모"
            ],
            "need": [
              "가족지원",
              "교육",
              "안전·권리보호"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSMUL",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSMUL",
        "dept": "",
        "phone": "031-267-8786",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 병점구 태안로 145",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-HSFRN",
      "name": "화성외국인복지센터",
      "level": "경기도",
      "kind": "외국인복지센터",
      "summary": "화성시 외국인복지센터. 노동·체류·생활 상담, 한국어 교육 등. 상담 언어와 운영 시간은 센터 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-8059-1261",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-037",
          "name": "외국인주민 상담·지원",
          "category": "안전·권리보호",
          "target": "외국인 근로자·주민",
          "description": "노동·체류·생활 상담, 한국어 교육 등. 상담 언어와 운영 시간은 센터 확인.",
          "method": "센터 전화·방문.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "다문화"
            ],
            "need": [
              "안전·권리보호",
              "고용·자립",
              "법률·금융"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSFRN",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSFRN",
        "dept": "",
        "phone": "031-8059-1261",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 만세구 향남읍 발안공단로 92-23",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-HSJH",
      "name": "화성시지역자활센터",
      "level": "경기도",
      "kind": "지역자활센터",
      "summary": "화성시 지역자활센터. 자활근로사업단, 자활기업 창업, 취업·자립 지원. 참여는 동 행정복지센터를 거쳐 의뢰. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-221-2407",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-038",
          "name": "자활근로·자립 지원",
          "category": "고용·자립",
          "target": "근로 능력 있는 수급자·차상위",
          "description": "자활근로사업단, 자활기업 창업, 취업·자립 지원. 참여는 동 행정복지센터를 거쳐 의뢰.",
          "method": "거주지 동 행정복지센터 신청 후 의뢰.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "위기가구",
              "중장년",
              "청년"
            ],
            "need": [
              "고용·자립",
              "소득·생계"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "동 행정복지센터 경유",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSJH",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSJH",
        "dept": "분소",
        "phone": "031-221-2407",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 병점구 떡전골로 145",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인. 본소(향남읍 향남로 470)는 시청 페이지 전화번호 자릿수가 맞지 않아 분소 번호만 수록"
    },
    {
      "id": "ORG-NC26-HSSSC",
      "name": "화성시사회복지협의회",
      "level": "경기도",
      "kind": "사회복지협의회",
      "summary": "화성시 사회복지협의회. 지역 복지기관 협력, 나눔·후원 연계, 복지 정보 제공. 사업별 내용은 협의회 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-366-4023",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-039",
          "name": "지역 복지 네트워크·나눔 연계",
          "category": "지역참여·자원봉사",
          "target": "지역 복지기관, 시민",
          "description": "지역 복지기관 협력, 나눔·후원 연계, 복지 정보 제공. 사업별 내용은 협의회 확인.",
          "method": "협의회 전화 문의.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "기관·실무자"
            ],
            "need": [
              "지역참여·자원봉사",
              "소득·생계"
            ],
            "form": [
              "정보 제공",
              "현물"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSSSC",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSSSC",
        "dept": "",
        "phone": "031-366-4023",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "시청 페이지에 전화번호만 표기, 주소 미확인"
    },
    {
      "id": "ORG-NC26-HSVOL",
      "name": "화성시자원봉사센터",
      "level": "경기도",
      "kind": "자원봉사센터",
      "summary": "화성시 자원봉사센터. 자원봉사자 모집·교육·연계, 수요처 등록, 봉사단 지원. 활동 신청은 1365자원봉사포털과 함께 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-8059-5682",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-040",
          "name": "자원봉사 연계·교육",
          "category": "지역참여·자원봉사",
          "target": "시민, 기관 실무자",
          "description": "자원봉사자 모집·교육·연계, 수요처 등록, 봉사단 지원. 활동 신청은 1365자원봉사포털과 함께 확인.",
          "method": "센터 전화 또는 1365자원봉사포털.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "청년",
              "중장년",
              "노인",
              "기관·실무자"
            ],
            "need": [
              "지역참여·자원봉사"
            ],
            "form": [
              "정보 제공",
              "서비스 제공"
            ],
            "intake": [
              "온라인",
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSVOL",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSVOL",
        "dept": "",
        "phone": "031-8059-5682",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "",
      "addressSource": "",
      "addressStatus": "미확인",
      "addressCheckedOn": "",
      "addressNote": "시청 페이지에 전화번호만 표기, 주소 미확인"
    },
    {
      "id": "ORG-NC26-HSWSEN",
      "name": "화성시서부노인복지관",
      "level": "경기도",
      "kind": "노인복지관",
      "summary": "화성시 노인복지관. 평생교육, 경로식당, 노인사회활동, 상담·돌봄 연계. 이용 자격과 프로그램은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-8077-2605",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-041",
          "name": "노인 여가·교육·사회활동 지원",
          "category": "돌봄",
          "target": "지역 거주 노인(대체로 60세 이상)",
          "description": "평생교육, 경로식당, 노인사회활동, 상담·돌봄 연계. 이용 자격과 프로그램은 복지관 확인.",
          "method": "복지관 방문 또는 전화 문의.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "노인"
            ],
            "need": [
              "돌봄",
              "교육",
              "지역참여·자원봉사",
              "의료·건강"
            ],
            "form": [
              "시설 이용",
              "서비스 제공"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSWSEN",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSWSEN",
        "dept": "",
        "phone": "031-8077-2605",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 남양읍 시청로 155(모두누림센터 4층)",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-HSDSEN",
      "name": "화성시동탄노인복지관",
      "level": "경기도",
      "kind": "노인복지관",
      "summary": "화성시 노인복지관. 평생교육, 경로식당, 노인사회활동, 상담·돌봄 연계. 이용 자격과 프로그램은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-8077-1800",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-042",
          "name": "노인 여가·교육·사회활동 지원",
          "category": "돌봄",
          "target": "지역 거주 노인(대체로 60세 이상)",
          "description": "평생교육, 경로식당, 노인사회활동, 상담·돌봄 연계. 이용 자격과 프로그램은 복지관 확인.",
          "method": "복지관 방문 또는 전화 문의.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "노인"
            ],
            "need": [
              "돌봄",
              "교육",
              "지역참여·자원봉사",
              "의료·건강"
            ],
            "form": [
              "시설 이용",
              "서비스 제공"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSDSEN",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSDSEN",
        "dept": "",
        "phone": "031-8077-1800",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 동탄대로8길 36(어울림센터 C동 1층)",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-HSSSEN",
      "name": "화성시남부노인복지관",
      "level": "경기도",
      "kind": "노인복지관",
      "summary": "화성시 노인복지관. 평생교육, 경로식당, 노인사회활동, 상담·돌봄 연계. 이용 자격과 프로그램은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-366-5678",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-043",
          "name": "노인 여가·교육·사회활동 지원",
          "category": "돌봄",
          "target": "지역 거주 노인(대체로 60세 이상)",
          "description": "평생교육, 경로식당, 노인사회활동, 상담·돌봄 연계. 이용 자격과 프로그램은 복지관 확인.",
          "method": "복지관 방문 또는 전화 문의.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "노인"
            ],
            "need": [
              "돌봄",
              "교육",
              "지역참여·자원봉사",
              "의료·건강"
            ],
            "form": [
              "시설 이용",
              "서비스 제공"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSSSEN",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSSSEN",
        "dept": "",
        "phone": "031-366-5678",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 향남읍 토성로 37-22",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-HSJJH",
      "name": "화성시정조효노인복지관",
      "level": "경기도",
      "kind": "노인복지관",
      "summary": "화성시 노인복지관. 평생교육, 경로식당, 노인사회활동, 상담·돌봄 연계. 이용 자격과 프로그램은 복지관 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-898-9833",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-044",
          "name": "노인 여가·교육·사회활동 지원",
          "category": "돌봄",
          "target": "지역 거주 노인(대체로 60세 이상)",
          "description": "평생교육, 경로식당, 노인사회활동, 상담·돌봄 연계. 이용 자격과 프로그램은 복지관 확인.",
          "method": "복지관 방문 또는 전화 문의.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "노인"
            ],
            "need": [
              "돌봄",
              "교육",
              "지역참여·자원봉사",
              "의료·건강"
            ],
            "form": [
              "시설 이용",
              "서비스 제공"
            ],
            "intake": [
              "직접 방문",
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSJJH",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSJJH",
        "dept": "",
        "phone": "031-898-9833",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 병점구 용주로152번길 27",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-HSFCOU",
      "name": "화성가정상담소",
      "level": "경기도",
      "kind": "가정상담소",
      "summary": "화성시 가정상담소. 부부·가족 상담, 가정폭력 상담, 법률·보호시설 연계. 상담 예약은 상담소 확인. 오산 거주자는 오산의 같은 종류 기관을 먼저 확인하고, 화성시에 살거나 생활권이 화성시인 경우 함께 확인.",
      "site": "",
      "phone": "031-296-1055",
      "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "scope": "인근 시",
      "tier": "near",
      "tierCity": "화성시",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "화성시 주민 대상(오산 거주자 이용 여부 확인 필요)",
      "services": [
        {
          "id": "SVC-NC26-045",
          "name": "가정 문제·가정폭력 상담",
          "category": "가족지원",
          "target": "가족 갈등·가정폭력 피해자와 가족",
          "description": "부부·가족 상담, 가정폭력 상담, 법률·보호시설 연계. 상담 예약은 상담소 확인.",
          "method": "상담소 전화 예약.",
          "operation": "화성시청 누리집 「복지관련 연락처」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "가족·한부모",
              "위기가구"
            ],
            "need": [
              "가족지원",
              "안전·권리보호",
              "정신건강"
            ],
            "form": [
              "상담"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "화성시청 누리집 「복지관련 연락처」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-HSFCOU",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-HSFCOU",
        "dept": "",
        "phone": "031-296-1055",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 화성시 효행구 매송면 화성로 2393",
      "addressSource": "https://www.hscity.go.kr/www/partInfo/femaleFamily/Welfare8/Welfare8_4.jsp",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "화성시청 누리집 「복지관련 연락처」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-OSIL",
      "name": "오산중증장애인자립생활센터",
      "level": "오산시",
      "kind": "장애인자립생활센터",
      "summary": "오산시 장애인자립생활센터. 동료상담, 자립생활 기술훈련, 권익옹호, 활동지원 연계 등. 세부 사업은 센터 확인.",
      "site": "",
      "phone": "031-377-1145",
      "source": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-NC26-046",
          "name": "장애인 자립생활·권익옹호",
          "category": "안전·권리보호",
          "target": "중증장애인",
          "description": "동료상담, 자립생활 기술훈련, 권익옹호, 활동지원 연계 등. 세부 사업은 센터 확인.",
          "method": "센터 전화 상담.",
          "operation": "오산시청 누리집 「복지시설현황」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "장애인"
            ],
            "need": [
              "안전·권리보호",
              "지역참여·자원봉사",
              "고용·자립"
            ],
            "form": [
              "상담",
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "오산시청 누리집 「복지시설현황」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-OSIL",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-OSIL",
        "dept": "",
        "phone": "031-377-1145",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 오산시 대호로157, 203호",
      "addressSource": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "오산시청 누리집 「복지시설현황」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-OSSIGN",
      "name": "오산시수어통역센터",
      "level": "오산시",
      "kind": "수어통역센터",
      "summary": "오산시 수어통역센터. 수어통역(관공서·병원 등), 상담 서비스. 통역 예약 방법은 센터 확인.",
      "site": "",
      "phone": "031-377-7133",
      "source": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-NC26-047",
          "name": "수어통역·상담",
          "category": "안전·권리보호",
          "target": "청각·언어장애인",
          "description": "수어통역(관공서·병원 등), 상담 서비스. 통역 예약 방법은 센터 확인.",
          "method": "센터 전화·문자·영상통화 문의.",
          "operation": "오산시청 누리집 「복지시설현황」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "장애인"
            ],
            "need": [
              "안전·권리보호",
              "의료·건강"
            ],
            "form": [
              "서비스 제공",
              "상담"
            ],
            "intake": [
              "전화",
              "직접 방문"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "오산시청 누리집 「복지시설현황」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-OSSIGN",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-OSSIGN",
        "dept": "",
        "phone": "031-377-7133",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 오산시 경기동로15, 종합운동장내",
      "addressSource": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "오산시청 누리집 「복지시설현황」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-OSBLIND",
      "name": "오산시 시각장애인 등 생활지원센터",
      "level": "오산시",
      "kind": "시각장애인 생활지원센터",
      "summary": "오산시 시각장애인 생활지원센터. 이동 지원, 생활 지원 서비스. 이용 자격과 예약 방법은 센터 확인.",
      "site": "",
      "phone": "031-372-5241",
      "source": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-NC26-048",
          "name": "시각장애인 등 이동·생활 지원",
          "category": "돌봄",
          "target": "시각장애인 등",
          "description": "이동 지원, 생활 지원 서비스. 이용 자격과 예약 방법은 센터 확인.",
          "method": "센터 전화 문의.",
          "operation": "오산시청 누리집 「복지시설현황」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "장애인"
            ],
            "need": [
              "돌봄",
              "안전·권리보호"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "전화"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "오산시청 누리집 「복지시설현황」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-OSBLIND",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-OSBLIND",
        "dept": "",
        "phone": "031-372-5241",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 오산시 충신이상재길8-16, 2층",
      "addressSource": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "오산시청 누리집 「복지시설현황」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-OSWIAN",
      "name": "위안장애인보호작업장",
      "level": "오산시",
      "kind": "장애인직업재활시설",
      "summary": "오산시 장애인직업재활시설. 직업재활 훈련과 근로 기회 제공. 모집 여부·자격은 시설 확인.",
      "site": "",
      "phone": "031-375-2434",
      "source": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-NC26-049",
          "name": "장애인 직업재활·근로",
          "category": "고용·자립",
          "target": "근로를 원하는 장애인",
          "description": "직업재활 훈련과 근로 기회 제공. 모집 여부·자격은 시설 확인.",
          "method": "시설 전화 문의 후 상담.",
          "operation": "오산시청 누리집 「복지시설현황」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "장애인"
            ],
            "need": [
              "고용·자립",
              "소득·생계"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "오산시청 누리집 「복지시설현황」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-OSWIAN",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-OSWIAN",
        "dept": "",
        "phone": "031-375-2434",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 오산시 은여울로 15, 3층",
      "addressSource": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "오산시청 누리집 「복지시설현황」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-OSGJ",
      "name": "공존보호작업장",
      "level": "오산시",
      "kind": "장애인직업재활시설",
      "summary": "오산시 장애인직업재활시설. 직업재활 훈련과 근로 기회 제공. 모집 여부·자격은 시설 확인.",
      "site": "",
      "phone": "031-373-3855",
      "source": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-NC26-050",
          "name": "장애인 직업재활·근로",
          "category": "고용·자립",
          "target": "근로를 원하는 장애인",
          "description": "직업재활 훈련과 근로 기회 제공. 모집 여부·자격은 시설 확인.",
          "method": "시설 전화 문의 후 상담.",
          "operation": "오산시청 누리집 「복지시설현황」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "장애인"
            ],
            "need": [
              "고용·자립",
              "소득·생계"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "오산시청 누리집 「복지시설현황」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-OSGJ",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-OSGJ",
        "dept": "",
        "phone": "031-373-3855",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 오산시 궐리사로 8, 208, 209, 211호(궐동, 센트하임)",
      "addressSource": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "오산시청 누리집 「복지시설현황」 2026-12-17 확인"
    },
    {
      "id": "ORG-NC26-OSSS",
      "name": "성심보호작업장",
      "level": "오산시",
      "kind": "장애인직업재활시설",
      "summary": "오산시 장애인직업재활시설. 직업재활 훈련과 근로 기회 제공. 모집 여부·자격은 시설 확인.",
      "site": "",
      "phone": "031-372-8362",
      "source": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
      "scope": "오산시",
      "tier": "osan",
      "tierCity": "",
      "reviewed": "2026-12-17",
      "status": "미확인",
      "jurisdiction": "",
      "services": [
        {
          "id": "SVC-NC26-051",
          "name": "장애인 직업재활·근로",
          "category": "고용·자립",
          "target": "근로를 원하는 장애인",
          "description": "직업재활 훈련과 근로 기회 제공. 모집 여부·자격은 시설 확인.",
          "method": "시설 전화 문의 후 상담.",
          "operation": "오산시청 누리집 「복지시설현황」 확인(2026-12-17). 실제 접수·대상은 기관 확인.",
          "editedOn": "2026-12-17",
          "tags": {
            "target": [
              "장애인"
            ],
            "need": [
              "고용·자립",
              "소득·생계"
            ],
            "form": [
              "서비스 제공"
            ],
            "intake": [
              "전화",
              "협력기관 추천"
            ]
          },
          "operationType": "상시",
          "localAvailable": "확인 필요",
          "source": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
          "verification": {
            "status": "사업별 확인 필요",
            "date": "2026-12-17",
            "method": "오산시청 누리집 「복지시설현황」 대조",
            "by": "자료 관리자",
            "next": "2027-03-17"
          },
          "contacts": [],
          "rounds": []
        }
      ],
      "contact": {
        "contact_id": "CON-NC26-OSSS",
        "owner_type": "organization",
        "owner_id": "ORG-NC26-OSSS",
        "dept": "",
        "phone": "031-372-8362",
        "fax": "",
        "email": "",
        "hours": "",
        "note": "대표전화",
        "source_url": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
        "verified_on": "2026-12-17"
      },
      "address": "경기도 오산시 독산성로140-22",
      "addressSource": "https://www.osan.go.kr/depart/welfareFacilities/list.do?mId=0401020000",
      "addressStatus": "공식",
      "addressCheckedOn": "2026-12-17",
      "addressNote": "오산시청 누리집 「복지시설현황」 2026-12-17 확인"
    }
  ]
};
