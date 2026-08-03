import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { renderAccent } from "@/lib/accent";
import { experiences, experiencesHeading } from "@/data/experiences";

/**
 * 경력 섹션 — 좌측 기간·재직형태(스티키) + 우측 회사·성과 타임라인.
 * 성과는 제목 / 기간 / 설명 단위로 레일 위에 쌓인다.
 */
export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading {...experiencesHeading} />
      <div className="space-y-14 sm:space-y-16 md:space-y-20">
        {experiences.map((exp) => (
          <article key={exp.company} className="grid gap-x-8 gap-y-4 md:grid-cols-12">
            {/* 좌측 메타 — 데스크톱에서는 스크롤을 따라 고정 */}
            <div className="md:col-span-3 md:sticky md:top-24 md:self-start">
              <p className="font-mono text-xs font-medium tabular-nums text-text-muted sm:text-[13px]">
                {exp.period}
              </p>
              <span className="mt-2.5 inline-block rounded-[5px] border border-accent/25 bg-accent/[0.07] px-2 py-1 text-[10px] font-medium tracking-[0.12em] text-accent">
                {exp.employmentType}
              </span>
            </div>

            <div className="md:col-span-9">
              <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold sm:text-2xl">
                {exp.company}
              </h3>
              {/* 직무 · 직책 — 직책은 없으면 생략 */}
              <p className="mt-1.5 text-sm font-medium text-text-muted">
                {exp.jobFunction}
                {exp.position && (
                  <>
                    <span className="mx-2 text-white/20">·</span>
                    {exp.position}
                  </>
                )}
              </p>

              <ol className="mt-7 space-y-7 border-l border-white/[0.08] pl-6">
                {exp.achievements.map((achievement) => (
                  <li key={achievement.title} className="group relative">
                    {/* 레일 위 마커 — hover 시 accent로 점등 */}
                    <span className="absolute -left-[26px] top-[5px] h-1.5 w-1.5 rounded-full bg-white/25 transition-colors duration-300 group-hover:bg-accent" />
                    {/* 기간은 제목 위 — 우측 정렬 시 SideNav와 겹친다 */}
                    <p className="font-mono text-[11px] font-medium tabular-nums text-text-muted">
                      {achievement.period}
                    </p>
                    <h4 className="mt-1.5 font-[family-name:var(--font-syne)] text-[15px] font-bold sm:text-base">
                      {achievement.title}
                    </h4>
                    <p className="mt-2.5 max-w-[62ch] text-sm leading-[1.85] text-text-muted sm:text-[15px]">
                      {renderAccent(achievement.description)}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
