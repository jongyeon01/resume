export interface Project {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    title: "프로젝트명",
    description: "프로젝트 설명을 여기에 작성합니다.",
    tags: ["Tech"],
  },
];
