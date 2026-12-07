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
          "전자책 1권당 평균 2~5일이 소요되는 검수 및 수정 작업을 자동화하기 위해 Python 규칙 기반 검수와 LLM 기반 검수 2가지 방식을 순차적으로 검증",
          "100권의 도서 편집 오류 유형을 대상으로 검증한 결과, 도서마다 다른 편집 특성으로 인해 검수 기준의 범용화가 어렵다는 점을 확인하고, 완전 자동화에서 작업자의 검수와 수정을 지원하는 반자동 방식으로 전환",
          "PDF.js와 epub.js를 활용한 원본·변환본 대조 뷰어를 구현하고, 텍스트·폰트·이미지 편집을 포함한 총 4개의 편집 기능 및 도서 전체 일괄 적용 기능 개발 (xhtml로 구현되어 있는데 class를 줘서 수정)",
          "JSZip을 활용해 별도의 서버 처리 없이 프론트엔드에서 EPUB 수정 및 재패키징이 가능하도록 구현",
          "반자동 편집 도구를 통해 도서 1권당 검수 및 수정 시간을 2~5일에서 6시간으로 단축",
          "2개월간의 R&D를 통해 기술적 구현 가능성과 남은 개발 범위를 검증했으며, 회사의 수익화 일정에 따라 프로젝트 종료",
        ],
        skills: ["Python", "Next.js", "TypeScript", "Tailwind CSS"],
      },
      {
        title: "출판사 관리 CMS 개발 참여",
        period: "2026.02 — 2026.03",
        role: "",
        description: [
          "운영자(Master)와 출판사(Publisher) 2개 사용자 역할의 기능 요구사항을 기반으로 총 11종의 관리 화면과 13개의 API 엔드포인트를 설계하고, 1개월간 프론트엔드부터 백엔드까지 단독 개발하여 기능 점검 단계까지 완료",
          "운영자용 4종, 출판사용 7종의 관리 화면을 구성하고, 사용자 역할별 데이터 접근 범위 및 라우팅 구조 설계",
          "PostgreSQL 기반 8개의 데이터베이스 테이블을 설계하고 백엔드 API와 연동",
          "TanStack Query와 Zustand를 활용해 서버 데이터와 클라이언트 상태를 분리하고, 목록·상세 화면 간 데이터 재요청 및 캐시 갱신 기준을 일원화하여 일관된 데이터 관리 구조 구현",
          "사용자 역할별 기능 테스트를 수행하여 주요 기능의 정상 동작과 데이터 접근 범위의 적절성을 검증",
        ],
        skills: ["Next.js", "TypeScript", "Tailwind CSS", "TanStack Query", "Zustand", "Node.js", "Express", "PostgreSQL(AWS RDS)"],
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
          "외주 개발자 2명이 2개월간 개발한 유아 영어 교육 서비스를 동일한 디자인·API 명세를 기반으로 1인 25일 만에 재구현하여 개발 생산성 검증",
          "구독·비구독 2가지 사용자 유형의 영상 접근 권한, 실제 API 연동 및 TossPayments 테스트 결제를 구현하여 기존 서비스와의 기능 동등성 검증",
          "Figma Make와 Claude Code 2가지 코딩 도구의 역할 분담 및 생성 코드의 실사용 적합성을 검증하고 개발 프로세스 재설계",
          "R&D 과정에서 검증한 프롬프트 작성 패턴과 개발 프로세스를 표준화하여 주니어 개발자 온보딩 가이드로 배포",
        ],
        skills: ["Next.js", "TypeScript", "Tailwind CSS", "Figma Make", "Claude Code"],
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
          "게스트·호스트·운영자 3개 사용자 역할의 요구사항을 화면 단위 명세로 구체화하고 프로토타입 개발",
          "백엔드 구축 없이 LocalStorage를 활용하여 예약·매물 등록·정산 3가지 핵심 서비스 검증",
          "Kakao Maps API와 TossPayments 테스트 결제를 연동하여 지도 기반 매물 탐색부터 결제까지의 사용자 경험 구현",
          "프로토타입 시연 피드백을 반영하여 정산 주체를 운영자에서 호스트로 변경하고, 역할별 권한 및 서비스 이용 흐름 재설계",
        ],
        skills: ["Next.js", "TypeScript", "Tailwind CSS", "LocalStorage", "Kakao Maps API", "TossPayments"],
      },
    ],
  },
];
