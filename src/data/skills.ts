import type { SectionHeading } from "./section";

/** 숙련도 3단계 — 3이 가장 높음(게이지 채움 칸 수와 동일) */
export type SkillLevel = 1 | 2 | 3;

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

/** 숙련도 레벨 → 표시 라벨(카드 우측·범례 공용) */
export const skillLevelLabels: Record<SkillLevel, string> = {
  3: "능숙",
  2: "활용",
  1: "학습 중",
};

export const skillsHeading: SectionHeading = {
  headingLead: "기술로 기반을\n",
  headingAccent: "다집니다",
  headingTrail: "",
};

export const skillCategories: SkillCategory[] = [
  {
    category: "프론트엔드",
    items: [
      { name: "React", level: 3 },
      { name: "Next.js", level: 3 },
      { name: "TypeScript", level: 2 },
      { name: "Tailwind CSS", level: 2 },
    ],
  },
  {
    category: "백엔드",
    items: [
      { name: "SUPABASE", level: 3 },
      { name: "Node.js", level: 2 },
      { name: "Express", level: 2 },
      { name: "POSTGRESQL", level: 2 },
      { name: "AWS RDS", level: 2 },
    ],
  },
  {
    category: "상태관리",
    items: [
      { name: "Zustand", level: 2 },
      { name: "Tanstack Query", level: 2 },
    ],
  },
  {
    category: "애니메이션",
    items: [{ name: "GSAP", level: 1 }],
  },
];
