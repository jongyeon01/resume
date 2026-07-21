"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { EASE } from "@/lib/motion";
import { renderAccent } from "@/lib/accent";
import StatValue from "./StatValue";

/**
 * 이력서 상단 헤더(기본정보).
 * - 헤드라인은 통 페이드업, 이름은 그라데이션+글로우 단일 유닛
 * - 프로필은 더블 베젤 프레임(보더 셸 + 동심원 radius)
 */
export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-x-clip px-5 sm:px-6 md:px-8 lg:px-10"
    >
      {/* Dot grid — 중앙만 은은하게 드러나는 점 패턴 */}
      <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_65%_60%_at_50%_45%,black,transparent)]" />

      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:gap-12 lg:gap-16">
          {/* 좌측: 프로필 이미지 — 더블 베젤 프레임 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
            className="shrink-0"
          >
            <div className="w-fit rounded-[2rem] border border-white/10 bg-bg-elevated p-2 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
              <div className="relative h-[165px] w-[165px] overflow-hidden rounded-[calc(2rem-0.5rem)] sm:h-[197px] sm:w-[197px] md:h-[229px] md:w-[229px] lg:h-[261px] lg:w-[261px]">
                <Image
                  src="/profile-placeholder.svg"
                  alt={`${profile.name} 프로필 사진`}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>

          {/* 우측: 텍스트 */}
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span className="font-mono text-[10px] sm:text-xs tracking-[0.2em] text-accent uppercase">
                  {profile.position}
                </span>
              </span>
            </motion.div>

            {/* 헤드라인 통 페이드업 — 이름은 그라데이션+글로우 단일 유닛 */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
              className="font-[family-name:var(--font-syne)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight whitespace-pre-line"
            >
              {profile.headlineLead}
              {/* 이름+마무리는 한 어절로 묶어 중간 줄바꿈 방지 */}
              <span className="whitespace-nowrap">
                <span className="glow-accent text-gradient-accent">{profile.name}</span>
                {profile.headlineTrail}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
              className="mt-6 sm:mt-8 max-w-xl text-base sm:text-lg md:text-xl leading-relaxed text-text-muted"
            >
              {renderAccent(profile.summary)}
            </motion.p>

            {/* 핵심 성과 지표 스트립 — 첫 화면에서 근거 숫자 노출 */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65, ease: EASE }}
              className="mt-8 sm:mt-10 flex flex-wrap gap-x-10 gap-y-4 sm:gap-x-14 border-t border-white/10 pt-6 sm:pt-7"
            >
              {profile.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-bold text-gradient-accent">
                    <StatValue value={stat.value} />
                  </div>
                  <div className="mt-1 font-mono text-[10px] sm:text-xs font-medium uppercase tracking-widest text-text-muted">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator — 정적 라인 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-text-muted">Scroll</span>
        <div className="h-8 w-px bg-gradient-to-b from-text-muted/50 to-transparent" />
      </motion.div>
    </section>
  );
}
