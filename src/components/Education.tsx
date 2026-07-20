"use client";

import { motion } from "framer-motion";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { EASE } from "@/lib/motion";
import { education, educationHeading } from "@/data/education";

/**
 * 학력 / 자격 섹션.
 * 세부 항목은 @/data/education에서 가져온다.
 */
export default function Education() {
  return (
    <Section id="education" index="05" label="Education">
      <SectionHeading {...educationHeading} />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE }}
        className="space-y-8"
      >
        {education.map((edu) => (
          <div key={edu.school} className="grid gap-2 md:grid-cols-4">
            <div className="md:col-span-1 font-mono text-xs sm:text-sm text-text-muted">
              {edu.period}
            </div>
            <div className="md:col-span-3">
              <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold">
                {edu.school}
              </h3>
              <p className="mt-2 text-sm text-text-muted leading-[1.8]">
                {edu.degree}
              </p>
            </div>
          </div>
        ))}
      </motion.div>
    </Section>
  );
}
