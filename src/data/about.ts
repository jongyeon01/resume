import type { SectionHeading } from "./section";

/** About 섹션 제목 — 다른 섹션과 동일하게 SectionHeading 공용 타입 사용 */
export const aboutHeading: SectionHeading = {
  headingLead: "코드로 경험을\n",
  headingAccent: "설계",
  headingTrail: "합니다",
};

/** 소개 문단(여러 개) — "**키워드**" 마커로 accent 강조 */
export const aboutParagraphs: string[] = [
  "안녕하세요, Claude Code 기반의 Agentic Workflow로 기획부터 개발까지 완수하는 프론트엔드 개발자 김종연입니다.",
  "MCP, Skills 등 최신 AI 에이전트 생태계를 활용한 Agentic Workflow를 구축하여 기획, PRD 작성, 디자인 프로토타이핑, 프론트엔드 개발에 이르는 제품 개발 전 과정을 주도합니다.",
  "단순한 코드 구현을 넘어, AI 파이프라인을 다루는 감각으로 아이디어를 빠르게 명세화하고 고품질의 서비스로 완성해 내는 엔드투엔드(End-to-End) 실행력을 갖추었습니다. 신기술을 민첩하게 흡수하여, 개인 단위에서도 제품 전체를 완결성 있게 구축할 수 있는 압도적인 생산성을 지향합니다.",
];
