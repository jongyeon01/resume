"use client";

import { motion } from "framer-motion";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { revealUp } from "@/lib/motion";
import { renderAccent } from "@/lib/accent";
import { aboutHeading, aboutParagraphs } from "@/data/about";

/**
 * About 섹션 — 자기소개 제목(SectionHeading 공용) + 문단. 통계는 Hero 지표 스트립으로 이동.
 */
export default function About() {
  return (
    <Section id="about">
      <SectionHeading {...aboutHeading} />
      <motion.div
        {...revealUp}
        className="max-w-3xl space-y-4 sm:space-y-5 text-text-muted leading-[1.8] text-sm sm:text-[15px]"
      >
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph}>{renderAccent(paragraph)}</p>
        ))}
      </motion.div>
    </Section>
  );
}
