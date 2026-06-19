import type { SectionHeading } from "./section";

export interface SkillCategory {
  category: string;
  items: string[];
}

export const skillsHeading: SectionHeading = {
  headingLead: "기술로 기반을\n",
  headingAccent: "다집니다",
  headingTrail: "",
};

export const skillCategories: SkillCategory[] = [
  { category: "카테고리", items: ["스킬 항목"] },
];
