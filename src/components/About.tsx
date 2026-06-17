"use client";

import { motion } from "framer-motion";
import Section from "./Section";
import { about } from "@/data/about";

/**
 * About 섹션 — 자기소개 제목 + 문단 + 하단 통계 3개.
 * portfolio의 About에서 프로필 이미지를 제외한 텍스트 영역만 사용.
 */
export default function About() {
  return (
    <Section id="about" index="01" label="About">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-3xl"
      >
        <h2 className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight tracking-tight mb-6 sm:mb-8 whitespace-pre-line">
          {about.headingLead}
          <span className="text-accent">{about.headingAccent}</span>
          {about.headingTrail}
        </h2>

        <div className="space-y-4 sm:space-y-5 text-text-muted leading-[1.8] text-sm sm:text-[15px]">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-3 gap-4 sm:gap-6 border-t border-border pt-6 sm:pt-8">
          {about.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
            >
              <div className="font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-extrabold text-accent">
                {stat.value}
              </div>
              <div className="mt-1 text-[10px] sm:text-xs uppercase tracking-widest text-text-muted">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
