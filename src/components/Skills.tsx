"use client";

import { motion } from "framer-motion";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import { staggerList, fadeUpItem } from "@/lib/motion";
import { skillCategories, skillsHeading } from "@/data/skills";

/**
 * 스킬 섹션 — 비대칭 Bento 그리드(첫 카드 2칸) + 스포트라이트 카드.
 * 기술 항목은 pill 칩으로 표시. 세부 항목은 @/data/skills에서 교체.
 */
export default function Skills() {
  return (
    <Section id="skills" index="02" label="Skills">
      <SectionHeading {...skillsHeading} />
      <motion.div
        variants={staggerList}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid gap-4 sm:gap-5 md:grid-cols-3"
      >
        {skillCategories.map(({ category, items }, i) => (
          <motion.div
            key={category}
            variants={fadeUpItem}
            className={i === 0 ? "md:col-span-2" : undefined}
          >
            <SpotlightCard className="h-full rounded-[1.5rem] border border-white/[0.08] bg-white/[0.03] p-1.5">
              <div className="h-full rounded-[calc(1.5rem-0.375rem)] bg-bg-elevated p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <h3 className="font-[family-name:var(--font-syne)] text-sm font-bold uppercase tracking-widest text-accent">
                  {category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border px-3 py-1.5 text-xs text-text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
