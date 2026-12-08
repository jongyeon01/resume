import type { SectionHeading } from "./section";

export interface Project {
  title: string;
  /** 로고 경로(public 기준, 예: "/projects/stackd.svg") — 제목 좌측 */
  logo?: string;
  /** 항목별 설명(대시 목록) — "**키워드**" 마커로 accent 강조 */
  description: string[];
  /** 핵심 성과 한 줄 — 제목 아래 accent로 노출 */
  highlight?: string;
  /** 개발 기간 — 좌측 번호 아래 mono로 노출 */
  period?: string;
  /** 핵심 가치 — 문제·해결 요지 한두 문장 */
  value?: string;
  /** 성과 — 수치 중심 대시 목록 */
  achievements?: string[];
  /** 사용 기술 — 현재 화면 미표시(데이터만 보관) */
  skills?: string[];
}

export const projectsHeading: SectionHeading = {
  headingLead: "직접 기획하고 구현한 ",
  headingAccent: "제품",
  headingTrail: "",
};

export const projects: Project[] = [
  {
    title: "stackd",
    logo: "/stackd-logo.png",
    description: [
      "문제 정의 및 제품 방향 전환: AI 도구의 실제 활용 과정이 공유되지 않는 문제를 발견하고, 단순 도구 목록에서 상황·실행 순서 중심의 워크플로우 공유 서비스로 재설계",
      "End-to-End 제품 개발: Next.js·Supabase 기반 워크플로우 빌더, 카드 갤러리, GitHub OAuth 인증 및 링크·이미지 공유 기능 구현",
      "사용자 관점의 품질 검증: 신규 사용자 계정과 iOS Safari 환경에서 실제 사용 흐름을 검증하고, 주요 결함 8건 발견 및 수정",
      "실측 기반 성능 개선: Vercel 서버리스 함수 리전을 서울로 변경하여 TTFB를 574~1,402ms에서 133~138ms로 단축",
    ],
    highlight: "",
    period: "2026.08.12 ~ 2026.09.10",
    value: "실제 개발자들이 어떤 상황에서, 어떤 순서로 agent를 쓰는지, 그 워크플로우를 카드 한 장으로 공유한다.",
    achievements: [],
    skills: [
      "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "GSAP", "React ViewTransition",
      "Supabase", "GitHub OAuth", "RLS",
      "Vercel", "Sentry",
      "GA4", "Microsoft Clarity",
    ],
  },
  {
    title: "scored",
    logo: "/scored-logo.png",
    description: [
      "문제 정의 및 제품 기획: AI 코딩 활동을 직관적으로 돌아보기 어려운 문제를 발견하고, 사용 기록을 성적표와 통계 대시보드로 시각화하는 서비스 기획",
      "CLI·웹 통합 제품 개발: Next.js 기반 웹과 npm CLI를 연계하여 명령어 한 줄로 세션 분석부터 성적표 생성·공유까지 이어지는 사용자 경험 구현",
      "프라이버시 중심 아키텍처 설계: 로컬 데이터 분석과 URL Fragment 기반 데이터 전달을 통해 대화 원문을 서버로 전송하지 않는 구조 구현",
      "데이터 신뢰성 및 품질 개선: 중복 세션 제거 로직을 구현하여 통계 정확성을 높이고, 단위 테스트와 Playwright E2E 테스트로 핵심 기능 검증",
    ],
    highlight: "",
    period: "2026.08.11 ~ 09.10",
    value: "내가 오늘 Claude Code를 어떻게 썼는지를 스탯 카드와 대시보드로 보고 공유한다.",
    achievements: [],
    skills: [
      "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui",
      "Node.js", "npm",
      "Vercel",
      "Sentry", "GA4", "Microsoft Clarity",
      "node:test", "Playwright",
    ],
  },
];
