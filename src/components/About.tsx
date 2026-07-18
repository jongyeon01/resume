"use client";

import { motion } from "framer-motion";
import Section from "./Section";
import { EASE } from "@/lib/motion";
import { renderAccent } from "@/lib/accent";
import { about } from "@/data/about";

/**
 * About 섹션 — 자기소개 제목 + 문단. 통계는 Hero 지표 스트립으로 이동.
 */
export default function About() {
  return (
    <Section id="about" index="01" label="About">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE }}
        className="max-w-3xl"
      >
        <h2 className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-6 sm:mb-8 whitespace-pre-line">
          {about.headingLead}
          <span className="text-gradient-accent">{about.headingAccent}</span>
          {about.headingTrail}
        </h2>

        <div className="space-y-4 sm:space-y-5 text-text-muted leading-[1.8] text-sm sm:text-[15px]">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{renderAccent(paragraph)}</p>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
