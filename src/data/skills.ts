import type { SectionHeading } from "./section";

/** 숙련도 3단계 — 3=주력(굵게)·1=학습 중(연한 폰트) */
export type SkillLevel = 1 | 2 | 3;

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export const skillsHeading: SectionHeading = {
  headingLead: "제품을 구현하는 ",
  headingAccent: "기술과 도구",
  headingTrail: "",
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Coding Agent",
    items: [{ name: "Claude Code", level: 3 }],
  },
  {
    category: "Frontend",
    items: [
      { name: "React", level: 3 },
      { name: "Next.js", level: 3 },
      { name: "TypeScript", level: 2 },
      { name: "Tailwind CSS", level: 2 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Supabase", level: 3 },
      { name: "Node.js", level: 2 },
      { name: "Express", level: 2 },
      { name: "PostgreSQL", level: 2 },
      { name: "AWS RDS", level: 2 },
      { name: "AWS EC2", level: 2 },
    ],
  },
  {
    category: "Deployment",
    items: [
      { name: "Vercel", level: 2 },
      { name: "Cloudflare", level: 2 },
    ],
  },
  {
    category: "State & Data",
    items: [
      { name: "Zustand", level: 2 },
      { name: "TanStack Query", level: 2 },
    ],
  },
];
