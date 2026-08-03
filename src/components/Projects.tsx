import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { renderAccent } from "@/lib/accent";
import { projects, projectsHeading } from "@/data/projects";

/**
 * 프로젝트 섹션 — 카드 없이 헤어라인으로 나눈 인덱스 리스트.
 * 첫 항목은 Featured로 제목을 키우고 `highlight` 성과를 한 줄 노출한다.
 */
export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading {...projectsHeading} />

      {/* max-w — 우측 SideNav 밴드를 침범하지 않는 콘텐츠 폭 */}
      <ol className="max-w-5xl border-t border-white/[0.08]">
        {projects.map((project, i) => {
          const featured = i === 0;
          return (
            <li
              key={project.title}
              className="group grid gap-x-8 gap-y-2 border-b border-white/[0.08] py-8 md:grid-cols-12 md:py-10"
            >
              <div className="md:col-span-2">
                <span className="font-mono text-xs font-medium tabular-nums text-text-muted transition-colors duration-300 group-hover:text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {featured && (
                  <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.2em] text-accent md:ml-0 md:mt-2 md:block">
                    Featured
                  </span>
                )}
              </div>

              <div className="md:col-span-10">
                <h3
                  className={`font-[family-name:var(--font-syne)] font-bold transition-transform duration-300 group-hover:translate-x-1 ${
                    featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                  }`}
                >
                  {project.title}
                </h3>
                {project.highlight && (
                  <p className="mt-2 font-[family-name:var(--font-syne)] text-lg font-bold text-gradient-accent sm:text-xl">
                    {project.highlight}
                  </p>
                )}
                <p className="mt-3 max-w-[62ch] text-sm leading-[1.85] text-text-muted sm:text-[15px]">
                  {renderAccent(project.description)}
                </p>
                {/* pill 제거 — 구분자로 이은 플레인 라벨 */}
                <p className="mt-4 font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-text-muted">
                  {project.tags.join(" · ")}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
