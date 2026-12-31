/** 숙련도 — 3=주력(굵게), 2=사용 가능 */
export type SkillLevel = 2 | 3;

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "AI Tool & Coding Agent",
    // 작업 흐름 순서(아이디어 스케치 → 개발) — 동률이라 정렬 후에도 유지
    items: [
      { name: "ChatGPT", level: 3 },
      { name: "Claude Code", level: 3 },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React", level: 3 },
      { name: "Next.js", level: 3 },
      { name: "TypeScript", level: 2 },
      { name: "Tailwind CSS", level: 2 },
      { name: "TanStack Query", level: 2 },
      { name: "Zustand", level: 2 },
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
    category: "Testing",
    items: [{ name: "Playwright", level: 2 }],
  },
  {
    category: "Deployment",
    items: [
      { name: "Vercel", level: 3 },
      { name: "Cloudflare", level: 3 },
    ],
  },
];
