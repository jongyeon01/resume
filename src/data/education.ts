import type { SectionHeading } from "./section";

export interface Education {
  period: string;
  school: string;
  degree: string;
}

export const educationHeading: SectionHeading = {
  headingLead: "개발 역량의 ",
  headingAccent: "출발점",
  headingTrail: "",
};

export const education: Education[] = [
  {
    period: "2020.03 — 2025.02",
    school: "동서울대학교 / 컴퓨터통신과",
    degree: "전문학사",
  },
  {
    period: "2025.01 — 2025.05",
    school: "내일배움캠프 / 웹 프론트엔드 개발 React 9기",
    degree: "수료",
  },
];
