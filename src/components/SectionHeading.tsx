"use client";

import { motion } from "framer-motion";
import type { SectionHeading as SectionHeadingData } from "@/data/section";

/**
 * 섹션 본문 상단의 큰 제목 — About의 "코드로 경험을 설계합니다" 패턴 공용화.
 * accent 강조 단어 1개를 포함하며, \n 줄바꿈은 whitespace-pre-line으로 처리.
 */
export default function SectionHeading({
  headingLead,
  headingAccent,
  headingTrail,
}: SectionHeadingData) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
      className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-8 sm:mb-10 md:mb-12 whitespace-pre-line"
    >
      {headingLead}
      <span className="text-gradient-accent">{headingAccent}</span>
      {headingTrail}
    </motion.h2>
  );
}
