// 사이트의 모든 내용은 이 파일에서 관리합니다.
// [대괄호] 안의 자리표시자는 아직 채워지지 않은 내용입니다.

export interface Career {
  company: string;
  title: string;
  period: string;
  current?: boolean;
  highlights: string[];
}

export interface Project {
  /** 주소(#id)에 쓰이는 영문 식별자. 프로젝트마다 달라야 합니다. */
  id: string;
  name: string;
  company: string;
  /** 구분: 구축 / 고도화 / 운영 */
  kind: string;
  period?: string;
  url?: string;
  summary: string;
  /** 상세에 불릿으로 나열되는 주요 업무 */
  tasks: string[];
  /** 이 프로젝트에서 얻은 것 */
  lesson?: string;
  /** 대표 프로젝트 순서(1부터). 값이 있으면 큰 카드로 위에 표시됩니다. */
  featured?: number;
  /** 대표 카드에 바로 보이는 핵심 기여 2~3줄 */
  highlights?: string[];
  stack: string[];
}

export interface Resume {
  name: string;
  role: string;
  tagline: string;
  intro: string[];
  /** public/ 폴더 기준 사진 경로. 비워 두면 이니셜 원이 표시됩니다. */
  photo?: string;
  contacts: { label: string; value: string; href?: string }[];
  skillGroups: { label: string; items: string[] }[];
  education: { school: string; detail: string; period: string }[];
  certificates: { name: string; org: string; period: string }[];
  careers: Career[];
  /** 개발자 전향 이전 경력 */
  earlierCareers: Career[];
  activities: { kind: string; org: string; period: string; detail: string }[];
  projects: Project[];
}

export const resume: Resume = {
  name: '정기성',
  role: '외유내강한 개발자',
  tagline: '외유내강(外柔內剛): 겉으로 보기에는 부드러우나 안은 굳셈',
  // 문단 안의 줄바꿈은 화면에 그대로 반영됩니다. 첫 문단은 크게 표시됩니다.
  intro: [
    `화면은 사용자에게 친숙하게, 내부 처리는 빠르고 정확하게.
겉은 부드럽고 속은 단단한 외유내강한 시스템을 만들고 싶은 개발자 정기성입니다.`,
    `Java/Spring 백엔드와 React/TypeScript 프론트엔드를 함께 다루며,
제조 MES부터 대기업 주문 시스템, 지자체 데이터 플랫폼까지 구축과 운영을 모두 경험했습니다.
화면 개발에서 끝나지 않고 DB 설계, 배치, 서버 운영, 배포, 장애 대응까지
서비스가 실제로 돌아가는 데 필요한 일을 끝까지 맡아 왔습니다.`,
  ],
  photo: '/profile.jpg',
  contacts: [
    { label: '이메일', value: 'jgs5027@naver.com', href: 'mailto:jgs5027@naver.com' },
    { label: '지역', value: '경기도 수원시' },
  ],
  skillGroups: [
    { label: '언어 · 프레임워크', items: ['Java', 'Spring Framework', 'Spring Boot', 'JSP', 'JavaScript', 'React', 'TypeScript'] },
    { label: '데이터', items: ['Oracle', 'MSSQL', 'MySQL', 'MariaDB', 'MyBatis', 'JPA', 'QueryDSL'] },
    { label: '인프라 · 도구', items: ['Linux', 'Tomcat', 'Jenkins', 'AWS', 'Git', 'JIRA', 'eXERD'] },
  ],
  education: [
    { school: '세종사이버대학교', detail: '컴퓨터AI공학과 (3학년 편입) · 재학', period: '2026.03 –' },
    { school: '남서울대학교', detail: '관광경영학과 · 졸업', period: '2010.03 – 2018.02' },
  ],
  certificates: [
    { name: 'SQLD (SQL 개발자)', org: '한국데이터산업진흥원', period: '2021.06' },
  ],
  careers: [
    {
      company: '비즈데이터',
      title: '대리',
      period: '2024.11 – 현재',
      current: true,
      highlights: [
        '공공기관·기업 대상 웹 서비스의 개발과 운영',
        'Spring Boot + React/TypeScript 기반 신규 구축 및 고도화, Spring/JSP 기반 기존 시스템 유지보수',
        'Linux 서버, Tomcat/JBoss, Jenkins 배포, Crontab 배치, 운영 장애 및 DB Connection 오류 대응',
      ],
    },
    {
      company: '한영디에스',
      title: '대리',
      period: '2021.09 – 2024.11',
      highlights: [
        '주문관리(OMS), 전자계약서, 생산관리(MES), 기준정보(MDC), 시공관리(CMS) 시스템의 개발과 운영',
        'Spring Boot + JPA/QueryDSL + React 기반 MES 신규 구축 2건',
        'Jenkins CI/CD 및 Linux Web/WAS 환경 구성, 회사 홈페이지 구축과 서버 이전',
      ],
    },
  ],
  earlierCareers: [
    {
      company: '유아림',
      title: '주임',
      period: '2019.02 – 2020.06',
      highlights: ['키즈락페스티벌', '유아교육박람회', '맘앤베이비엑스포'],
    },
    {
      company: '펀팩',
      title: '사원(인턴)',
      period: '2018.05 – 2018.11',
      highlights: ['산학협력엑스포', '친환경대전', 'G푸드'],
    },
  ],
  activities: [
    { kind: '교육', org: '아이티윌', period: '2021.03 – 2021.08', detail: '오라클을 활용한 자바 스프링 프레임워크 개발자 양성과정 수료' },
    { kind: '해외봉사', org: '한국대학생선교회', period: '2016.01 – 2016.12', detail: '인도 뉴델리 해외선교 봉사활동' },
    { kind: '군복무', org: '육군', period: '2012.02 – 2013.11', detail: '2기갑여단 장갑차 정비병 병장 전역' },
  ],
  projects: [
    {
      id: 'uiseong-datacenter',
      featured: 3,
      highlights: [
        '현안사업, 성과평가, 보도자료 3개 모듈과 신규 화면 16종 개발',
        '신규 테이블 설계와 DDL, 테이블정의서 작성',
        '테스트케이스 143건 작성·수행으로 결함 기록 및 조치',
      ],
      name: '의성군 데이터정보센터 고도화',
      company: '비즈데이터',
      kind: '고도화',
      period: '2026.06 – 2026.09',
      summary: '군 행정 데이터 통합 시스템에 현안사업, 성과평가, 보도자료 모듈과 예산·복지 분야 신규 화면을 추가한 고도화 개발',
      tasks: [
        '현안사업 모듈 신규 개발: 부서 현황, 보고서, 관리자 총괄, 월별 보고 화면과 동적 섹션 편집, 테이블 6종 설계',
        '성과평가 모듈 신규 개발: 조회 화면과 관리자 엑셀 업로드, 테이블 3종 설계',
        '보도자료 모듈 신규 개발: 조회 화면과 행정 시스템 SOAP 수집 배치',
        '예산 분야: 신속집행 달성현황, 소비투자 조회(원천 Oracle 쿼리를 MariaDB로 변환), 사업담당자 관리(엑셀 일괄 등록·갱신)',
        '복지 분야: 고독사 취약가구 알림 설정 화면, 산불피해 복구지원 관리(엑셀 일괄 등록)',
        '신규 화면 16종에 대한 테이블 설계와 DDL, 테이블정의서 작성',
        '고도화 기능 테스트케이스 143건 작성·수행 및 결함 기록',
        '현안사업 보고서 출력을 외부 문서 서비스 연동에서 docx 직접 생성 방식으로 교체',
      ],
      stack: ['Java', 'Spring MVC', 'Spring Security', 'Spring Batch', 'MyBatis', 'JSP', 'jQuery', 'RealGrid', 'TinyMCE', 'MariaDB', 'Apache POI'],
    },
    {
      id: 'yangpyeong-brand',
      featured: 1,
      highlights: [
        '초기 세팅과 DB 설계부터 관리자·사용자 포털 개발, 운영 배포까지 전 과정 수행',
        'Spring Security + JWT 인증과 본인인증 연동, 공통 응답·로그 구조 표준화',
        '기존 인증현황 데이터를 검증·롤백 스크립트와 함께 이관',
      ],
      name: '양평군 브랜드 인증 서비스 구축',
      company: '비즈데이터',
      kind: '구축',
      period: '2025.12 – 2026.09',
      url: 'https://yp21cert.com/',
      summary: '지역 농업인이 인증마크를 신청하고 심의를 거쳐 발급받는 사용자 포털과 관리자 포털을 초기 세팅부터 운영 배포까지 신규 구축',
      tasks: [
        '프론트·백엔드 초기 세팅과 표준화: 디렉토리 구조, 공통 응답 DTO, 로그 AOP, 개발 가이드 작성',
        'DB 설계: ERD 작성과 논리·물리명 표준화, 인증신청서·심의결과 등 테이블 설계, 테이블정의서 작성',
        '관리자 포털 개발: 신청서 설정·현황 관리, 심의 승인 관리, 오프라인 신청서 등록, 회원 관리, 공통코드·공지사항 관리, 엑셀 다운로드',
        '사용자 포털 개발: 인증신청서 작성, 마이페이지 신청내역, 본인인증 연동, 공지·자료실',
        'Spring Security + JWT 인증, 에디터·로딩·브레드크럼 등 공통 컴포넌트 개발',
        '운영 배포: 빌드 프로필과 운영 설정, 도메인·SSL 설정, 로그 설정',
        '기존 인증현황 데이터 이관: 검증·롤백 스크립트를 포함한 이관 SQL 작성, 개인정보 컬럼 사전 암호화',
        '운영 중 특정 도메인 접속 차단 원인(CORS 허용 목록 누락) 분석 및 조치',
      ],
      stack: ['Java 17', 'Spring Boot', 'Spring Security', 'JWT', 'MyBatis', 'MariaDB', 'React', 'TypeScript', 'Vite', 'Zustand', 'React Hook Form'],
    },
    {
      id: 'admin-service',
      name: '전자세금계산서 관리자 포털 개발 및 운영',
      company: '비즈데이터',
      kind: '개발 · 운영',
      period: '2025.01 – 현재',
      summary: '자사 전자세금계산서 서비스의 사내 관리자 포털에서 신규 관리 기능 개발과 데이터 적재·운영을 담당',
      tasks: [
        '고객센터 이슈관리 신규 개발: 등록·상세, 파일 업로드·다운로드, Slack 알림, 작업내역과 변경이력, 고객 연락처 암호화',
        '권한관리 체계 개발: 권한정책 등록·수정 화면, AOP 기반 액션 단위 권한 체크, 화면별 액션 정의',
        '공급자 분석대상(화이트·블랙리스트) 분류관리 화면을 기획부터 개발, 단계별 배포까지 수행',
        '회원·발행 관리(회원 권한 변경, 비밀번호 초기화, 중복발행 조회), 로그 조회, 배포관리, 연동업체 대시보드 화면 개발',
        '월별 세금계산서 데이터 적재와 원천 대조 검증, 대용량 파일 분할·정제, 적재 지연 원인(미커밋 트랜잭션 잠금) 분석',
        '조회 성능 분석: 집계 화면 지연 원인을 대용량 테이블 전체 스캔으로 규명하고 커버링 인덱스안 작성',
        '전자세금계산서 출력 양식과 뷰어(OZ Report) 개발, 서비스 ERD·테이블 변경 관리',
        'JSP 화면을 React + TypeScript로 전환하는 개편안 목업과 제안서 작성',
      ],
      stack: ['Java 17', 'Spring Boot', 'Spring Security', 'MyBatis', 'MSSQL', 'JSP', 'jQuery', 'RealGrid', 'AWS S3', 'OZ Report'],
    },
    {
      id: 'hitejinro-eorder',
      featured: 2,
      highlights: [
        '외부 주문 플랫폼으로 마스터 데이터 6종을 매일 대량 송신하는 배치 인터페이스 개발',
        '이중화된 운영 서버를 순차 무중단으로 교체 배포',
        '대용량 청크만 실패하는 연계 오류를 요청 본문 크기 대조로 좁혀 원인 후보 확인',
      ],
      name: '하이트진로 E-오더 서비스 운영',
      company: '비즈데이터',
      kind: '운영 · 개발',
      period: '2025.01 – 현재',
      summary: '주류 도매 거래처가 온라인으로 주문하고 ERP와 연계되는 B2B 전자발주시스템의 운영과 신규 연계 개발',
      tasks: [
        '외부 플랫폼 연계 배치 신규 개발: 마스터 데이터 6종(거래처, 배송지, 제품, 브랜드, 부서, 임직원)을 매일 청크 단위로 송신하고, 인증 토큰 만료 시 재발급 후 재시도, 청크별 송수신 로그 적재',
        '연계 오류 원인 분석: 대용량 청크만 실패하는 현상을 요청 본문 크기 대조로 좁혀 상대 시스템의 용량 제한 가능성을 확인하고 전달',
        '운영·개발 서버 OS 교체 대응: 테스트 시나리오 정리, 설정 수정, 이중화된 운영 서버(WAS, 인터페이스)의 순차 무중단 교체 배포, 기동 스크립트와 절차 정비',
        '관리자 URI 체계 일괄 변경: 보안 정책 대응을 위해 영향 범위를 분석하고 153개 파일(컨트롤러 매핑, 권한별 허용 URL, 필터, JSP) 수정 및 검증',
        'JDK 보안 업데이트: TLS 암호군, 루트 CA 변경과 외부 연동별 영향도를 분석한 뒤 적용',
        '테스트: 개발 테스트 215건 선정·수행과 결과 기록, 배포 전 주요 기능 회귀 테스트',
        '운영 문의 대응: 배치 중단, 알림톡 오발송·미수신 등의 로그·이력 추적과 원인 분석',
      ],
      stack: ['Java 17', 'Spring Boot', 'Spring Security', 'MyBatis', 'JSP', 'jQuery', 'RealGrid', 'Oracle', 'Redis', 'JWT', 'AWS EC2', 'Linux'],
    },
    {
      id: 'uiseong-datacenter-ops',
      name: '의성군 데이터정보센터 운영',
      company: '비즈데이터',
      kind: '운영',
      period: '2024.11 – 현재',
      summary: '군 행정 데이터(농업, 복지, 예산 등)를 수집·통합해 조회·통계·지도로 제공하는 지자체 내부 업무 시스템을 맡아 2년간 운영 요청 100건 이상을 처리',
      tasks: [
        '운영 요청(VOC) 100건 이상 처리: 오류 수정, 기능 개선·추가, 데이터 작업, 월 정기점검을 관리대장으로 기록·관리 (2026년 기록분 70건)',
        '대시보드 로딩 성능 개선: 집계 테이블을 만들고 매일 새벽 배치로 적재해, 화면이 집계 테이블만 조회하도록 변경',
        '대용량 엑셀 다운로드 장애 해결: 대량 건수 다운로드 시 힙 메모리 부족으로 서버가 내려가던 문제를 부하 유발 로직 정리와 조회 범위 제한으로 해결',
        '농업경영체·작물별 재배농지 조회 개선: 인덱스 생성과 쿼리 수정, 페이지 이동 시 전체가 아닌 테이블 영역만 다시 불러오도록 변경',
        '원천 시스템 전환 대응: 농업 행정 연계 시스템 교체에 따라 수집 API 이관, 응답 형식 차이(빈 문자열, 가족 구성원 농지 중복)로 인한 건수 불일치와 집계 중복 수정',
        '수집 배치 안정화: 한 수집 작업이 다른 수집을 막던 직렬 구조를 병렬로 분리, 지연 이관분을 다시 가져오도록 이관 조건 보완, 연계 DB 버전 변경에 따른 커넥터 교체',
        '고독사 위험 알림 문자 기능 개발: 수도 사용량 급감·급증으로 위험 상황을 판단, 임계값 설정을 위한 데이터 추출과 운영 중 조건 조정',
        '보안 점검 조치: CSRF 적용과 OPTIONS 메서드 차단, DB·연계 계정과 API 키를 외부 설정 파일로 분리하고 AES-GCM 암복호화 로더 구현',
        '권한 체계 정비: 총괄관리자·읍면담당자 등 권한별 메뉴 노출과 수정·삭제 범위 제어, 권한 유형과 변경 로그 확장',
        'DB 품질 개선: 테이블정의서와 ERD 현행화, 품질 진단 도구 세팅 지원, 로그 분석을 통한 삭제 데이터 복원',
        'AI 질의응답 패널 PoC: 화면 질문을 받아 로컬 LLM이 조회 도구를 선택하고 기존 조회 쿼리를 읽기 전용으로 실행해 답하는 구조 (FastAPI, Tool Calling)',
      ],
      stack: ['Java', 'Spring MVC', 'Spring Security', 'Spring Batch', 'MyBatis', 'JSP', 'jQuery', 'RealGrid', 'MariaDB', 'Tomcat', 'Linux', 'Python', 'FastAPI'],
    },
    {
      id: 'yangju-agri',
      name: '양주시 농업 빅데이터 플랫폼 유지보수',
      company: '비즈데이터',
      kind: '운영',
      period: '2024.11 – 현재',
      summary: '농업경영체, 축산, 보조금, GIS 등을 다루는 지자체 행정망 내 농업 데이터플랫폼의 API·화면·수집 배치 유지보수',
      tasks: [
        '프로젝트 인수 후 AWS에서 IDC로 인프라 이관에 따른 설정 변경',
        '외부 농업 행정 시스템 전환에 따른 연계 수집 모듈 개발과 수집 후 반영 로직 추가',
        '수집 반영 실패 원인(빈 문자열 숫자 변환 예외) 규명, 변환 유틸과 테스트 추가, 개발 DB 리허설 후 반영',
        '조회 화면 페이징 적용, 엑셀 다운로드·업로드 오류 수정, 대시보드 현행화, 회의실 예약 기능 오류 수정',
        '프론트 리팩토링: 그리드 공통 훅으로 22개 페이지 전환, 조회 훅 분리와 캐시 무효화 키 체계 정리, lint·커밋 훅 도입',
        '보안 대응: 방화벽 허용 IP·포트 산정, Java 취약점 패치와 기동 스크립트 정비',
      ],
      stack: ['Java 17', 'Spring Boot', 'JPA', 'Spring Security', 'Gradle', 'MySQL', 'React', 'MUI', 'RealGrid', 'TanStack Query', 'ECharts'],
    },
    {
      id: 'enerever-mes',
      name: '에너에버배터리솔루션 MES 구축',
      company: '한영디에스',
      kind: '구축',
      period: '2024.07 – 2024.10',
      summary: 'MES 신규 구축에서 품질검사 영역의 API와 화면을 담당',
      tasks: [
        'Spring Boot 기반 품질검사 영역 API 개발',
        'JPA / QueryDSL을 활용한 데이터 조회 및 처리',
        'React / TypeScript 기반 품질검사 화면 개발 및 API 연동: 출하검사 관리, 출하검사 항목 지정·매핑, QC 기준정보',
        'Linux Web/WAS 환경 구성',
        'Jenkins 기반 CI/CD 환경 구축 및 관리',
      ],
      stack: ['Java', 'Spring Boot', 'JPA', 'QueryDSL', 'React', 'TypeScript', 'Linux', 'Jenkins', 'Git'],
    },
    {
      id: 'seoyong-mes',
      name: '서용 MES 구축',
      company: '한영디에스',
      kind: '구축',
      period: '2023.08 – 2024.01',
      summary: 'Spring Boot와 React로 MES를 신규 구축하고 CI/CD 환경까지 구성',
      tasks: [
        'Spring Boot 기반 백엔드 프로젝트 구축',
        'JPA / QueryDSL을 활용한 REST API 개발',
        '공통, 기준정보, 영업관리 기능 개발',
        'React 기반 영업관리, 기준정보, 관리자 화면 개발',
        'Linux Web/WAS 환경 구성 및 Gabia G-Cloud 서버 관리',
        'Jenkins 기반 CI/CD 환경 구축',
        'JIRA를 활용한 프로젝트 관리',
      ],
      stack: ['Java', 'Spring Boot', 'JPA', 'QueryDSL', 'React', 'JavaScript', 'Linux', 'Jenkins', 'G-Cloud', 'Git', 'JIRA'],
    },
    {
      id: 'hanyoungds-homepage',
      name: '한영디에스 회사 홈페이지 구축',
      company: '한영디에스',
      kind: '구축',
      period: '2022.09 – 2022.11',
      url: 'http://hyds.kr/',
      summary: 'React로 회사 홈페이지를 개발하고 AWS 환경 구축과 서버 이전을 수행',
      tasks: [
        'React 기반 회사 홈페이지 개발 (메인, 회사소개 페이지)',
        'AWS EC2 서버 환경 구축',
        'Route 53 도메인 및 DNS 설정',
        'AWS에서 Gabia G-Cloud로 서버 이전',
        'JIRA를 활용한 프로젝트 일정 및 이슈 관리',
      ],
      stack: ['React', 'JavaScript', 'AWS EC2', 'Route 53', 'Linux', 'G-Cloud', 'JIRA'],
    },
    {
      id: 'hanyoungds-operations',
      name: '제조·영업 업무 시스템 5종 개발 및 운영',
      company: '한영디에스',
      kind: '운영 · 개발',
      period: '2021.09 – 2024.11',
      summary: '주문관리(OMS), 전자계약서, 생산관리(MES), 기준정보관리(MDC), 시공관리(CMS) 시스템을 함께 맡아 운영하며 신규 기능을 개발',
      tasks: [
        'MES: 생산지시 자동화 기능 개발, Jenkins Scheduler와 Crontab 기반 배치 운영, 자동화 작업 모니터링 화면 개발',
        'MDC: 기준정보 SAP 전송 관리 기능 개발, 물류 기준정보 관리 화면 개발',
        'OMS: 영업 관련 신규 기능·화면 개발, 주문 및 영업 데이터 조회 기능 개발',
        '전자계약서: 한샘 제품 주문 시 작성하는 전자계약 시스템(포시에스 e-Form 솔루션 기반)의 운영을 이어받아 PDF 계약서 양식 관리, 양식 디자이너로 양식과 데이터 매핑 XML 작성, 계약 데이터를 조회하는 MyBatis 쿼리와 Java 로직을 양식에 연결',
        'CMS: 시공관리 시스템 운영과 기존 기능 개선',
        '5개 시스템 공통: 사용자 요청사항과 운영 오류 대응, DB 조회 및 데이터 처리, Linux 서버와 Web/WAS 운영',
      ],
      lesson: '짧은 기간에 여러 시스템을 맡아 운영하면서 생산, 물류, 영업, 시공에 걸친 도메인 지식을 쌓았고, 상황에 따라 원인을 찾고 대처하는 방법을 배웠습니다.',
      stack: ['Java', 'JSP', 'JavaScript', 'jQuery', 'MyBatis', 'Oracle', 'MSSQL', 'Linux', 'Jenkins', 'e-Form'],
    },
  ],
};
