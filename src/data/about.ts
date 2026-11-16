import type { SectionHeading } from "./section";

/** About 섹션 제목 — 다른 섹션과 동일하게 SectionHeading 공용 타입 사용 */
export const aboutHeading: SectionHeading = {
  headingLead: "기획, 설계\n",
  headingAccent: "배포까지 해내는",
  headingTrail: " 프로덕트 엔지니어",
};

/** 소개 문단(여러 개) — "**키워드**" 마커로 accent 강조 */
export const aboutParagraphs: string[] = [
  "프론트엔드 개발 경험을 기반으로, 제품의 전체 라이프사이클을 주도하는 프로덕트 엔지니어입니다.",
  "단순한 기능 구현을 넘어 제품을 만드는 이유와 해결해야 할 사용자 문제에 집중합니다. Claude Code 기반의 Agentic Workflow와 MCP, Skills 등을 활용해 문제 정의, 기획, 설계, 개발, 배포부터 사용자 데이터 분석과 개선까지 제품 개발 전 과정을 주도합니다.",
  "빠른 실행으로 가설을 검증하고, 사용자 피드백을 바탕으로 제품을 지속적으로 개선하며 실질적인 가치를 만들어내는 것을 중요하게 생각합니다.",
];
