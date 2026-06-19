"use client";

import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { projects, projectsHeading } from "@/data/projects";

/**
 * 프로젝트 섹션 — 대표 프로젝트 카드.
 * 세부 항목은 추후 데이터로 교체(플레이스홀더 1건만 표시).
 */
export default function Projects() {
  return (
    <Section id="projects" index="03" label="Projects">
      <SectionHeading {...projectsHeading} />
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.title}
            className="rounded-sm border border-border bg-bg-elevated p-6 transition-colors hover:border-border-accent"
          >
            <h3 className="font-[family-name:var(--font-syne)] text-lg sm:text-xl font-bold">
              {project.title}
            </h3>
            <p className="mt-3 text-sm text-text-muted leading-[1.8]">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-[10px] uppercase tracking-widest text-text-muted">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-sm border border-border px-2 py-1">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
