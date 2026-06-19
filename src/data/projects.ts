import type { SectionHeading } from "./section";

export interface Project {
  title: string;
  description: string;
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
    title: "프로젝트명",
    description: "프로젝트 설명을 여기에 작성합니다.",
    tags: ["Tech"],
  },
];
