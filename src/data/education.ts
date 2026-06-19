import type { SectionHeading } from "./section";

export interface Education {
  period: string;
  school: string;
  degree: string;
}

export const educationHeading: SectionHeading = {
  headingLead: "배움의\n",
  headingAccent: "발자취",
  headingTrail: "입니다",
};

export const education: Education[] = [
  {
    period: "2016 — 2020",
    school: "학교명 / 전공",
    degree: "학위 / 비고를 여기에 작성합니다.",
  },
];
