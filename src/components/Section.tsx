"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

interface SectionProps {
  /** 섹션 앵커 id (예: "experience") */
  id: string;
  /** 라벨 앞 인덱스 (예: "01") */
  index: string;
  /** 섹션 라벨 (예: "Experience") */
  label: string;
  children: React.ReactNode;
}

/**
 * 절제된 섹션 골격을 재사용하는 래퍼.
 * - 1px 플랫 디바이더
 * - "01 — Label" 형태의 섹션 헤더 (스크롤 인 애니메이션)
 */
export default function Section({ id, index, label, children }: SectionProps) {
  return (
    <section
      id={id}
      className="relative overflow-x-clip px-5 sm:px-6 md:px-8 lg:px-10 py-20 sm:py-24 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* 디바이더 그리기 — 시머 라인이 좌→우로 그어진다 */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE }}
          className="section-divider origin-left mb-12 sm:mb-16 md:mb-20"
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-10 sm:mb-12 md:mb-16 flex items-center gap-3"
        >
          <span className="font-mono text-xs tracking-widest text-accent">{index}</span>
          <span className="block h-px w-12 bg-gradient-to-r from-accent/70 to-transparent" />
          <span className="font-[family-name:var(--font-syne)] text-sm font-bold uppercase tracking-[0.2em] text-text-muted">
            {label}
          </span>
        </motion.div>

        {children}
      </div>
    </section>
  );
}
