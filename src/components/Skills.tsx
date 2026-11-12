import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { skillCategories, skillsHeading, type SkillLevel } from "@/data/skills";

/** 숙련도 → 글자 위계(주력=굵게, 학습 중=muted) */
const levelClass: Record<SkillLevel, string> = {
  3: "font-semibold text-text",
  2: "text-text-body",
  1: "text-text-muted",
};

/**
 * 스킬 섹션 — 카드 없이 헤어라인으로 나눈 2열 그리드.
 * 공통 12열 행 골격의 유일한 예외: 카테고리가 짧아 2열이 높이를 절반으로 줄인다.
 */
export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading {...skillsHeading} />

      <dl className="grid border-t border-border md:grid-cols-2">
        {skillCategories.map(({ category, items }) => {
          // 숙련도 높은 순 정렬(동률은 데이터 순서 유지)
          const sorted = [...items].sort((a, b) => b.level - a.level);

          return (
            <div
              key={category}
              className="border-b border-border py-6 md:py-8 md:odd:pr-8 md:even:border-l md:even:pl-8 print:py-3"
            >
              <dt className="font-[family-name:var(--font-syne)] text-sm font-bold uppercase tracking-widest text-accent">
                {category}
              </dt>
              <dd className="mt-4 space-y-1.5">
                {sorted.map(({ name, level }) => (
                  <p key={name} className={`text-sm sm:text-[15px] ${levelClass[level]}`}>
                    {name}
                  </p>
                ))}
              </dd>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}
