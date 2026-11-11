import Section from "./Section";
import SectionHeading from "./SectionHeading";
import {
  skillCategories,
  skillLevelLabels,
  skillsHeading,
  type SkillLevel,
} from "@/data/skills";

/** 숙련도 3칸 게이지 — 채운 칸은 accent, 빈 칸은 헤어라인 */
function LevelGauge({ level }: { level: SkillLevel }) {
  return (
    <span className="flex items-center gap-1" aria-hidden>
      {[1, 2, 3].map((step) => (
        <span
          key={step}
          className={`h-[3px] w-4 rounded-full sm:w-5 ${
            step <= level ? "bg-accent" : "bg-border"
          }`}
        />
      ))}
    </span>
  );
}

/**
 * 스킬 섹션 — 카드 없이 헤어라인으로 구분한 정의형 목록.
 * 왼쪽 카테고리 / 오른쪽 "이름 · 게이지 · 숙련도" 행(숙련도 내림차순).
 */
export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading {...skillsHeading} />

      <dl className="border-t border-border">
        {skillCategories.map(({ category, items }) => {
          // 숙련도 높은 순 정렬(동률은 데이터 순서 유지)
          const sorted = [...items].sort((a, b) => b.level - a.level);

          return (
            <div
              key={category}
              className="grid gap-x-8 gap-y-3 border-b border-border py-8 md:grid-cols-12 md:py-10 print:py-4"
            >
              {/* col-span-3 — 전 섹션 공통 메타 칼럼 폭 */}
              <dt className="font-[family-name:var(--font-syne)] text-sm font-bold uppercase tracking-widest text-accent md:col-span-3">
                {category}
              </dt>
              <dd className="md:col-span-9">
                <ul className="grid gap-x-10 sm:grid-cols-2">
                  {sorted.map(({ name, level }) => (
                    <li key={name} className="flex items-center gap-3 py-2 sm:gap-4">
                      {/* 고정 폭 — 게이지 시작 x좌표를 행마다 맞춘다 */}
                      <span className="w-32 shrink-0 truncate text-sm sm:w-36">{name}</span>
                      <LevelGauge level={level} />
                      <span className="text-[11px] font-medium text-text-muted">
                        {skillLevelLabels[level]}
                      </span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}
