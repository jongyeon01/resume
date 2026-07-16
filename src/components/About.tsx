"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import Section from "./Section";
import { EASE } from "@/lib/motion";
import { about } from "@/data/about";

/** "3+", "10+" 같은 값의 숫자 부분만 0부터 카운트업. 숫자가 없으면(∞ 등) 그대로 표시. */
function StatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const parsed = /^(\d+)(.*)$/.exec(value);
  const target = parsed ? Number(parsed[1]) : null;
  const suffix = parsed ? parsed[2] : "";
  const [num, setNum] = useState<number | null>(null);

  useEffect(() => {
    if (!inView || target === null) return;
    const controls = animate(0, target, {
      duration: 1.2,
      ease: EASE,
      onUpdate: (v) => setNum(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target]);

  // 인쇄·no-JS에서도 최종값이 보이도록 애니메이션 시작 전에는 원본 값을 렌더
  if (target === null || num === null) return <span ref={ref}>{value}</span>;
  return <span ref={ref}>{`${num}${suffix}`}</span>;
}

/**
 * About 섹션 — 자기소개 제목 + 문단 + 하단 통계 카드 3개(카운트업).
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
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-3 gap-3 sm:gap-4">
          {about.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.08, ease: EASE }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 sm:p-5"
            >
              <div className="font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-bold text-gradient-accent">
                <StatValue value={stat.value} />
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
