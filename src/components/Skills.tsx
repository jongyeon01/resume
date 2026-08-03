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
            step <= level ? "bg-accent" : "bg-white/[0.12]"
          }`}
        />
      ))}
    </span>
  );
}

/**
 * 스킬 섹션 — 카테고리별 카드 안에 "이름 · 게이지 · 숙련도" 행으로 표시.
 * 단순 나열(pill) 대신 숙련도 내림차순 정렬로 강점이 먼저 읽히게 한다.
 */
export default function Skills() {
  const multiple = skillCategories.length > 1;

  return (
    <Section id="skills">
      <SectionHeading {...skillsHeading} />

      {/* 게이지 의미를 알려주는 범례 — 제목 바로 아래에 붙인다 */}
      <div className="-mt-2 mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 sm:mb-10">
        {([3, 2, 1] as SkillLevel[]).map((level) => (
          <span
            key={level}
            className="flex items-center gap-2 text-[11px] font-medium tracking-wide text-text-muted"
          >
            <LevelGauge level={level} />
            {skillLevelLabels[level]}
          </span>
        ))}
      </div>

      <div className={`grid gap-4 sm:gap-5 ${multiple ? "md:grid-cols-3" : ""}`}>
        {skillCategories.map(({ category, items }, i) => {
          const featured = multiple && i === 0;
          // 숙련도 높은 순 정렬(동률은 데이터 순서 유지)
          const sorted = [...items].sort((a, b) => b.level - a.level);

          return (
            <div
              key={category}
              className={`h-full rounded-[1.5rem] border border-white/[0.08] bg-white/[0.03] p-1.5 ${featured ? "md:col-span-2" : ""} ${multiple ? "" : "lg:max-w-4xl"}`}
            >
              <div className="h-full rounded-[calc(1.5rem-0.375rem)] bg-bg-elevated p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-7">
                <h3 className="font-[family-name:var(--font-syne)] text-sm font-bold uppercase tracking-widest text-accent">
                  {category}
                </h3>

                {/* 좁은 카드(1칸)만 1열 — 나머지는 2열로 나눠 행 길이를 줄인다 */}
                <ul
                  className={`mt-4 grid gap-x-10 sm:mt-5 ${multiple && !featured ? "" : "sm:grid-cols-2"}`}
                >
                  {sorted.map(({ name, level }) => (
                    <li key={name} className="flex items-center gap-3 py-2.5 sm:gap-4">
                      {/* 고정 폭 — 게이지 시작 x좌표를 행마다 맞춘다 */}
                      <span className="w-32 shrink-0 truncate text-sm sm:w-36">{name}</span>
                      <LevelGauge level={level} />
                      <span className="text-[11px] font-medium text-text-muted">
                        {skillLevelLabels[level]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
