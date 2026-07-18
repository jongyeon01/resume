"use client";

import { motion } from "framer-motion";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { staggerList, fadeUpItem } from "@/lib/motion";
import { renderAccent } from "@/lib/accent";
import { projects, projectsHeading } from "@/data/projects";

/**
 * 프로젝트 섹션 — 더블 베젤 + 스포트라이트 카드, 스태거 등장.
 * 첫 카드는 Featured(2칸)로 키워 시선의 착지점을 만든다.
 * 세부 항목은 @/data/projects에서 교체.
 */
export default function Projects() {
  return (
    <Section id="projects" index="03" label="Projects">
      <SectionHeading {...projectsHeading} />
      <motion.div
        variants={staggerList}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid gap-6 sm:grid-cols-2"
      >
        {projects.map((project, i) => {
          const featured = i === 0;
          return (
            <motion.div
              key={project.title}
              variants={fadeUpItem}
              className={featured ? "sm:col-span-2" : undefined}
            >
              <SpotlightCard className="h-full rounded-[1.5rem] border border-white/[0.08] bg-white/[0.03] p-1.5 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:border-accent/25 hover:shadow-[0_0_48px_rgba(241,116,0,0.10)]">
                <div
                  className={`h-full rounded-[calc(1.5rem-0.375rem)] bg-bg-elevated shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] ${featured ? "p-6 sm:p-8" : "p-6"}`}
                >
                  {featured && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                      Featured
                    </span>
                  )}
                  <h3
                    className={`font-[family-name:var(--font-syne)] font-bold ${featured ? "mt-2 text-xl sm:text-2xl" : "text-lg sm:text-xl"}`}
                  >
                    {project.title}
                  </h3>
                  {project.highlight && (
                    <p className="mt-3 font-[family-name:var(--font-syne)] text-lg sm:text-xl font-bold text-gradient-accent">
                      {project.highlight}
                    </p>
                  )}
                  <p className="mt-3 text-sm text-text-muted leading-[1.8]">
                    {renderAccent(project.description)}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.05em] text-text-muted">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-border px-2.5 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
