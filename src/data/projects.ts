import type { SectionHeading } from "./section";

export interface Project {
  title: string;
  /** "**키워드**" 마커로 accent 강조 */
  description: string;
  /** 핵심 성과 한 줄 — Featured 카드에서 크게 노출 */
  highlight?: string;
  tags: string[];
  github?: string;
  demo?: string;
}

export const projectsHeading: SectionHeading = {
  headingLead: "아이디어를\n",
  headingAccent: "현실",
  headingTrail: "로 만듭니다",
};

export const projects: Project[] = [
  {
    title: "대표 프로젝트명",
    description: "가장 자신 있는 프로젝트 설명을 여기에 작성합니다. **핵심 성과**는 마커로 강조합니다.",
    highlight: "핵심 지표 00% 개선",
    tags: ["Tech"],
  },
  {
    title: "프로젝트명",
    description: "프로젝트 설명을 여기에 작성합니다.",
    tags: ["Tech"],
  },
];
