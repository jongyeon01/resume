"use client";

import { motion } from "framer-motion";

interface SectionProps {
  /** 섹션 앵커 id (예: "experience") */
  id: string;
  /** 배경에 크게 깔리는 인덱스 + 라벨 앞 인덱스 (예: "01") */
  index: string;
  /** 섹션 라벨 (예: "Experience") */
  label: string;
  children: React.ReactNode;
}

/**
 * 포트폴리오 디자인의 섹션 골격을 재사용하는 래퍼.
 * - 좌상단 거대한 배경 인덱스 숫자
 * - 그라데이션 디바이더
 * - "01 — Label" 형태의 섹션 헤더 (스크롤 인 애니메이션)
 */
export default function Section({ id, index, label, children }: SectionProps) {
  return (
    <section
      id={id}
      className="relative overflow-x-clip px-5 sm:px-6 md:px-8 lg:px-10 py-20 sm:py-24 md:py-28 lg:py-32"
    >
      {/* Background index */}
      <div className="pointer-events-none absolute left-4 sm:left-6 md:left-8 top-12 sm:top-16 md:top-20 font-[family-name:var(--font-syne)] text-[7rem] sm:text-[10rem] md:text-[12rem] lg:text-[14rem] font-black text-white/[0.05] leading-none select-none">
        {index}
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="section-divider mb-12 sm:mb-16 md:mb-20" />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 sm:mb-12 md:mb-16 flex items-center gap-3"
        >
          <span className="font-mono text-xs tracking-widest text-accent">{index}</span>
          <span className="block h-px w-8 bg-accent/40" />
          <span className="font-[family-name:var(--font-syne)] text-sm font-bold uppercase tracking-[0.2em] text-text-muted">
            {label}
          </span>
        </motion.div>

        {children}
      </div>
    </section>
  );
}
