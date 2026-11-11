import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { renderAccent } from "@/lib/accent";
import { projects, projectsHeading } from "@/data/projects";

/**
 * 프로젝트 섹션 — 카드 없이 헤어라인으로 나눈 인덱스 리스트.
 * 모든 항목을 같은 위계로 나열하고, `highlight`가 있으면 한 줄 노출한다.
 */
export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading {...projectsHeading} />

      <ol className="border-t border-border">
        {projects.map((project, i) => (
            <li
              key={project.title}
              className="group grid gap-x-8 gap-y-2 border-b border-border py-8 md:grid-cols-12 md:py-10 print:py-4"
            >
              {/* col-span-3 — 전 섹션 공통 메타 칼럼 폭 */}
              <div className="md:col-span-3">
                <span className="font-mono text-xs font-medium tabular-nums text-text-muted transition-colors duration-300 group-hover:text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="md:col-span-9">
                <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold sm:text-2xl">
                  {project.title}
                </h3>
                {project.highlight && (
                  <p className="mt-2 font-[family-name:var(--font-syne)] text-lg font-bold text-gradient-accent sm:text-xl">
                    {project.highlight}
                  </p>
                )}
                {/* 설명 — 본문 설명 토큰, 한 단계 크게 */}
                <ul className="mt-3 max-w-[62ch] space-y-2 text-[15px] leading-[1.85] text-text-body sm:text-base">
                  {project.description.map((line) => (
                    <li key={line} className="relative whitespace-pre-line pl-4 before:absolute before:left-0 before:content-['-']">
                      {renderAccent(line)}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
        ))}
      </ol>
    </Section>
  );
}
