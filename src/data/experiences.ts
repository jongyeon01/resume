import type { SectionHeading } from "./section";

/** 재직 중 이룬 개별 성과 — 제목·기간·설명 단위 */
export interface Achievement {
  title: string;
  /** 성과 수행 기간(회사 재직 기간 내 구간) */
  period: string;
  /** 이 프로젝트에서 맡은 직책·역할 */
  role?: string;
  /** "**키워드**" 마커로 accent 강조 */
  description: string;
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
  headingLead: "경험으로\n",
  headingAccent: "성장",
  headingTrail: "했습니다",
};

export const experiences: Experience[] = [
  {
    period: "2026.01 — 2026.03",
    company: "멘탯",
    employmentType: "정규직",
    jobFunction: "웹 개발",
    position: "개발자",
    achievements: [
      {
        title: "RAG 기반 LLM 서비스용 CMS 개발",
        period: "2026.01 — 2026.02",
        role: "CMS 설계·개발",
        description:
          "심리상담 전문 LLM 서비스의 도서 데이터를 관리하는 **CMS를 설계·개발**했습니다. 출판사 계약·도서·인사이트 관리 기능을 구현하고, 출판사별 관리자 계정을 발급해 데이터를 직접 관리할 수 있도록 했습니다.",
        skills: ["Next.js", "TypeScript", "Tailwind CSS"],
      },
      {
        title: "전자책 제작 자동화 R&D 및 사내 편집 도구 개발",
        period: "2026.02 — 2026.03",
        role: "R&D·편집 도구 개발",
        description:
          "인디자인 파일 기반 전자책 제작 공정을 수기(권당 10만원·1주일)에서 **자동화(권당 2만원·1시간)**로 전환했습니다. Marker 라이브러리로 EPUB→MD 변환과 자동 검수·수정 파이프라인을 설계했고, 책마다 편집 성향이 달라 완전 자동화가 어렵다고 판단해 웹 기반 반자동 편집 도구로 방향을 바꿔 **자동화율 80%**를 달성했습니다.",
        skills: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Python"],
      },
    ],
  },
  {
    period: "2025.11 — 2025.12",
    company: "팀스파르타",
    employmentType: "계약직",
    jobFunction: "프론트엔드 개발",
    position: "개발자",
    achievements: [
      {
        title: "바이브 코딩 기반 개발 프로세스 R&D 및 가이드 구축",
        period: "2025.11 — 2025.12",
        role: "R&D·가이드 작성",
        description:
          "협력사·주니어 개발자의 온보딩 속도를 높이기 위해 **바이브 코딩 가이드 문서**를 제작했습니다. 제작 과정 자체를 R&D 대상으로 삼아 개발 흐름을 구조화하고, 기획 → 구현 → 배포로 이어지는 **반복 가능한 AI 기반 개발 프로세스**를 정립했습니다.",
        skills: ["Claude Code"],
      },
    ],
  },
  {
    period: "2025.09 — 2025.10",
    company: "씨소(seeso)",
    employmentType: "인턴",
    jobFunction: "프론트엔드 개발",
    achievements: [
      {
        title: "단기 임대 웹 서비스 프로토타이핑 & 문서화",
        period: "2025.09 — 2025.10",
        role: "프로토타이핑·문서화",
        description:
          "요구사항을 페이지 단위 명세로 전환해 **코딩 에이전트와 협업 가능한 구조**를 설계했습니다. 에이전트 환경에서 tosspayments MCP를 붙여 결제·테스트 흐름 프로토타입을 구현했습니다.",
        skills: ["Claude Code", "Tosspayments MCP"],
      },
    ],
  },
];
