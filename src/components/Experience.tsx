"use client";

import { motion } from "framer-motion";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { staggerList, fadeUpItem } from "@/lib/motion";
import { experiences, experiencesHeading } from "@/data/experiences";

/**
 * 경력 섹션 — 회사 / 기간 / 역할 / 성과.
 * 세부 항목은 추후 데이터로 교체(플레이스홀더 1건만 표시).
 */
export default function Experience() {
  return (
    <Section id="experience" index="04" label="Experience">
      <SectionHeading {...experiencesHeading} />
      <motion.div
        variants={staggerList}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-12"
      >
        {experiences.map((exp) => (
          <motion.div key={exp.company} variants={fadeUpItem} className="grid gap-2 md:grid-cols-4">
            <div className="md:col-span-1 font-mono text-xs sm:text-sm text-text-muted">
              {exp.period}
            </div>
            <div className="md:col-span-3">
              <h3 className="font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-bold">
                {exp.company} <span className="text-accent">·</span>{" "}
                <span className="text-text-muted text-base font-normal">{exp.role}</span>
              </h3>
              <ul className="mt-4 space-y-2 text-sm sm:text-[15px] text-text-muted leading-[1.8] list-disc pl-5">
                {exp.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
