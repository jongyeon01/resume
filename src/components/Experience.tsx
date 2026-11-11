import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { renderAccent } from "@/lib/accent";
import { experiences, experiencesHeading } from "@/data/experiences";

/**
 * 경력 섹션 — 좌측 기간·재직형태 + 우측 회사·성과 목록.
 * 성과는 점 마커와 함께 기간 / 제목 / 직책 / 설명 / 스택 순으로 쌓인다.
 */
export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading {...experiencesHeading} />
      <ol className="border-t border-border">
        {experiences.map((exp) => (
          <li
            key={exp.company}
            className="grid gap-x-8 gap-y-4 border-b border-border py-8 md:grid-cols-12 md:py-12 print:py-4"
          >
            {/* 좌측 메타 — 기간 + 재직형태 태그 */}
            <div className="md:col-span-3">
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
                    <span className="mx-2 text-text-muted/50">·</span>
                    {exp.position}
                  </>
                )}
              </p>

              <ol className="mt-7 space-y-7 pl-6 print:mt-4 print:space-y-4">
                {exp.achievements.map((achievement) => (
                  <li key={achievement.title} className="group relative">
                    {/* 성과 마커 — 연결선 없이 점만, hover 시 accent로 점등 */}
                    <span className="absolute -left-[22px] top-[5px] h-1.5 w-1.5 rounded-full bg-text-muted/60 transition-colors duration-300 group-hover:bg-accent" />
                    {/* 기간은 제목 위 — 우측 정렬 시 SideNav와 겹친다 */}
                    <p className="font-mono text-[11px] font-medium tabular-nums text-text-muted">
                      {achievement.period}
                    </p>
                    <h4 className="mt-1.5 font-[family-name:var(--font-syne)] text-[15px] font-bold sm:text-base">
                      {achievement.title}
                    </h4>
                    {/* 직책 — 없으면 생략 */}
                    {achievement.role && (
                      <p className="mt-1 text-[13px] font-medium text-text-muted">
                        {achievement.role}
                      </p>
                    )}
                    {/* 설명 — 대시 목록, \n은 항목 내 줄바꿈 */}
                    <ul className="mt-2.5 max-w-[62ch] space-y-2 text-sm leading-[1.85] text-text-body sm:text-[15px]">
                      {achievement.description.map((line) => (
                        <li key={line} className="relative whitespace-pre-line pl-4 before:absolute before:left-0 before:content-['-']">
                          {renderAccent(line)}
                        </li>
                      ))}
                    </ul>
                    {/* 기술 스택 — `·`로 이은 mono 라벨 */}
                    {achievement.skills && (
                      <p className="mt-3 font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-text-muted">
                        {achievement.skills.join(" · ")}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
