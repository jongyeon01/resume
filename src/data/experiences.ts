import type { SectionHeading } from "./section";

/** 재직 중 이룬 개별 성과 — 제목·기간·설명 단위 */
export interface Achievement {
  title: string;
  /** 성과 수행 기간(회사 재직 기간 내 구간) */
  period: string;
  /** 이 프로젝트에서 맡은 직책·역할 */
  role?: string;
  /** 항목별 설명(대시 목록) — "**키워드**" 마커로 accent 강조 */
  description: string[];
  /** 사용 기술 — `·`로 이은 플레인 라벨 */
  skills?: string[];
}

export interface Experience {
  period: string;
  company: string;
  /** 재직 형태 — 정규직·계약직·인턴 등 */
  employmentType: string;
  /** 직무 — 담당 업무 영역 */
  jobFunction: string;
  /** 직책 — 없으면 생략(인턴 등) */
  position?: string;
  achievements: Achievement[];
}

export const experiencesHeading: SectionHeading = {
  headingLead: "실무에서의 ",
  headingAccent: "구현과 검증",
  headingTrail: "",
};

export const experiences: Experience[] = [
  {
    period: "2026.01 — 2026.03",
    company: "멘탯",
    employmentType: "계약직",
    jobFunction: "웹 개발",
    position: "개발자",
    achievements: [
      {
        title: "전자책 제작 자동화 R&D 및 사내 편집 도구 개발",
        period: "2026.01 — 2026.02",
        role: "",
        description: [
          "PDF/인디자인 원본의 EPUB 자동 변환을 검증 (2월 중순부터 전 과정 단독 담당).\nPython 규칙 기반 검수와 LLM 검수를 순차 시도했으나, 특정 도서에 맞춘 기준이 다른 도서로 이전되기 어려움을 확인하고 반자동 구조로 방향 전환",
          "사내 검증용 EPUB 편집 도구 개발. PDF.js, epub.js 기반 원본·변환본 대조 뷰어, 텍스트·폰트·이미지 수정 및 도서 전체 일괄 적용, JSZip 기반 EPUB 재패키징을 프론트엔드에서 처리",
        ],
        skills: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Python"],
      },
      {
        title: "출판사 관리 CMS 개발 참여",
        period: "2026.02 — 2026.03",
        role: "",
        description: [
          "운영자·출판사 2개 역할이 서로 다른 데이터 범위를 갖는 관리 서비스를 화면 11종 규모로 설계하고, 프론트엔드부터 API까지 단독 개발해 기능 점검 단계까지 완료",
          "Master(운영자)·Publisher(출판사) 역할을 분리하고 로그인 시 역할에 따라 어드민 영역과 출판사 영역으로 분기하는 라우팅 구조 설계",
          "출판사 자율 가입 후 운영자가 승인하는 계정 발급 플로우를 구현해, 운영자가 계정을 수동 생성하던 절차를 제거",
        ],
        skills: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Node.js", "Express", "PostgreSQL(AWS RDS)"],
      },
    ],
  },
  {
    period: "2025.11 — 2026.01",
    company: "팀스파르타",
    employmentType: "계약직",
    jobFunction: "프론트엔드 개발",
    position: "개발자",
    achievements: [
      {
        title: "코딩 에이전트 기반 개발 프로세스 R&D 및 가이드 구축",
        period: "2025.11 — 2026.01",
        role: "",
        description: [
          "외주 개발자 2명이 2개월간 개발한 유아 영어 교육 서비스를, 동일한 디자인·API 명세를 기준으로 1인 25일 만에 재구현하며 개발 속도 차이를 실측",
          "구독·비구독 사용자의 영상 접근 권한을 실제 API 연동 기준으로 구현하고 TossPayments 테스트 결제까지 연결해, 화면 재현이 아닌 기능 동등성 확보를 검증 조건으로 설정",
          "Figma Make로 프론트엔드, Claude Code로 백엔드를 담당하는 조합을 검증한 결과 Figma Make 산출 코드는 실제 구현에 부적합하다고 판단, 도구 구성을 재조정",
        ],
        skills: ["Claude", "Figma Make", "TossPayments MCP"],
      },
    ],
  },
  {
    period: "2025.09 — 2025.10",
    company: "(주)시소",
    employmentType: "인턴",
    jobFunction: "프론트엔드 개발자",
    achievements: [
      {
        title: "단기 임대 서비스 프로토타입 개발",
        period: "2025.09 — 2025.10",
        role: "",
        description: [
          "게스트·호스트·운영자 3개 역할의 화면 흐름을 페이지 단위 명세로 분해하고, 코딩 에이전트를 활용해 동작 가능한 프로토타입으로 구현",
          "백엔드 없이 localstorage 기반으로 예약·매물 등록·정산 흐름을 검증, 카카오맵 API로 공간 목록·지도 연동 및 TossPayments 테스트 결제 연동",
          "시연 후 피드백을 반영해 정산 주체를 운영자에서 호스트로 변경하고, 운영자는 확인·승인만 담당하도록 역할별 권한과 화면 흐름을 재구성",
        ],
        skills: ["Next.js", "TypeScript", "Kakao Maps API", "TossPayments MCP", "Claude Code"],
      },
    ],
  },
];
