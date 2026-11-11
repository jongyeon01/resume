import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { education, educationHeading } from "@/data/education";

/**
 * 학력 / 자격 섹션 — 좌측 기간+학위 태그 / 우측 학교·전공(공통 12칼럼 행 구조).
 */
export default function Education() {
  return (
    <Section id="education">
      <SectionHeading {...educationHeading} />
      <ol className="border-t border-border">
        {education.map((edu) => {
          // "학교 / 전공" 문자열을 제목·서브라인으로 분리(데이터는 그대로)
          const [school, ...major] = edu.school.split(" / ");
          return (
            <li
              key={edu.school}
              className="grid gap-x-8 gap-y-2 border-b border-border py-8 md:grid-cols-12 md:py-10 print:py-4"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-xs font-medium tabular-nums text-text-muted sm:text-[13px]">
                  {edu.period}
                </p>
                <span className="mt-2.5 inline-block rounded-[5px] border border-accent/25 bg-accent/[0.07] px-2 py-1 text-[10px] font-medium tracking-[0.12em] text-accent">
                  {edu.degree}
                </span>
              </div>
              <div className="md:col-span-9">
                <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold sm:text-2xl">
                  {school}
                </h3>
                {major.length > 0 && (
                  <p className="mt-1.5 text-sm font-medium text-text-body">{major.join(" / ")}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
