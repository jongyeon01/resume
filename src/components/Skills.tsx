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
 * 스킬 섹션 — 카드 없이 헤어라인으로 구분한 정의형 목록.
 * 왼쪽 카테고리 / 오른쪽 "이름 · 게이지 · 숙련도" 행(숙련도 내림차순).
 */
export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading {...skillsHeading} />

      {/* 게이지 의미를 알려주는 범례 — 제목 바로 아래에 붙인다 */}
      <div className="-mt-2 mb-10 flex flex-wrap items-center gap-x-6 gap-y-2 sm:mb-12">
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

      {/* max-w — 우측 SideNav 밴드를 침범하지 않는 콘텐츠 폭 */}
      <dl className="max-w-5xl border-t border-white/[0.08]">
        {skillCategories.map(({ category, items }) => {
          // 숙련도 높은 순 정렬(동률은 데이터 순서 유지)
          const sorted = [...items].sort((a, b) => b.level - a.level);

          return (
            <div
              key={category}
              className="grid gap-x-8 gap-y-3 border-b border-white/[0.08] py-6 md:grid-cols-12 md:py-8"
            >
              {/* col-span-2 — Projects 인덱스 칼럼과 시작 x좌표를 맞춘다 */}
              <dt className="font-[family-name:var(--font-syne)] text-sm font-bold uppercase tracking-widest text-accent md:col-span-2">
                {category}
              </dt>
              <dd className="md:col-span-10">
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
