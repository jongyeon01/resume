import type { SectionHeading } from "./section";

export interface Experience {
  period: string;
  company: string;
  role: string;
  highlights: string[];
}

export const experiencesHeading: SectionHeading = {
  headingLead: "경험으로\n",
  headingAccent: "성장",
  headingTrail: "했습니다",
};

export const experiences: Experience[] = [
  {
    period: "2023 — 현재",
    company: "회사명",
    role: "직책",
    highlights: ["주요 업무 및 성과를 여기에 작성합니다."],
  },
];
