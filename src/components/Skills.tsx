"use client";

import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { skillCategories, skillsHeading } from "@/data/skills";

/**
 * 스킬 섹션 — 카테고리별 기술 스택.
 * 세부 항목은 추후 데이터로 교체(플레이스홀더만 표시).
 */
export default function Skills() {
  return (
    <Section id="skills" index="02" label="Skills">
      <SectionHeading {...skillsHeading} />
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
        {skillCategories.map(({ category, items }) => (
          <div key={category}>
            <h3 className="font-[family-name:var(--font-syne)] text-sm font-bold uppercase tracking-widest text-accent">
              {category}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-text-muted">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
