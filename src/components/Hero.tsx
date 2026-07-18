"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { EASE } from "@/lib/motion";
import { renderAccent } from "@/lib/accent";
import StatValue from "./StatValue";

const headChar = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/** \n은 <br>로, 글자는 스태거 span으로. 공백은 nbsp 유지 */
const staggerChars = (text: string, prefix: string) =>
  text.split("\n").flatMap((line, li) => [
    ...(li > 0 ? [<br key={`${prefix}-br${li}`} />] : []),
    ...line.split("").map((ch, ci) => (
      <motion.span key={`${prefix}${li}-${ci}`} variants={headChar} className="inline-block">
        {ch === " " ? "\u00A0" : ch}
      </motion.span>
    )),
  ]);

/**
 * 이력서 상단 헤더(기본정보).
 * - 헤드라인은 글자 단위 스태거 리빌, 이름은 그라데이션+글로우 단일 유닛
 * - 프로필은 더블 베젤 + 회전 conic 링(화면 전용)
 * - 주 CTA는 마그네틱 + 샤인 스윕 + accent 글로우
 * - 스크롤 시 이미지/텍스트가 다른 속도로 밀리는 미세 패럴랙스
 * - glow·도트 그리드·링·스크롤 인디케이터는 화면 전용(.print-hidden)
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const handleMagnet = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) * 0.2;
    const dy = (e.clientY - rect.top - rect.height / 2) * 0.3;
    e.currentTarget.style.transform = `translate(${dx}px, ${dy}px)`;
  };
  const resetMagnet = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.transform = "";
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-screen items-center overflow-x-clip px-5 sm:px-6 md:px-8 lg:px-10"
    >
      {/* Background glow */}
      <div className="print-hidden pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] md:w-[800px] md:h-[800px] rounded-full bg-accent/[0.06] blur-[80px] sm:blur-[100px] md:blur-[120px]" />

      {/* Dot grid — 중앙만 은은하게 드러나는 점 패턴 */}
      <div className="print-hidden pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_65%_60%_at_50%_45%,black,transparent)]" />

      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:gap-12 lg:gap-16">
          {/* 좌측: 프로필 이미지 — conic 링 프레임 + 더블 베젤 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
            style={{ y: photoY }}
            className="shrink-0"
          >
            <div className="relative w-fit overflow-hidden rounded-[2rem] p-px">
              {/* 회전 conic 링 — 셸의 불투명 배경이 중앙을 가려 1px 프레임만 보인다 */}
              <div className="print-hidden pointer-events-none absolute inset-0">
                <div className="animate-ring-spin absolute left-1/2 top-1/2 aspect-square w-[160%] [background:conic-gradient(from_0deg,transparent_0%,rgba(241,116,0,0.55)_10%,transparent_22%)]" />
              </div>
              <div className="relative rounded-[calc(2rem-1px)] border border-white/10 bg-bg-elevated p-2 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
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
            </div>
          </motion.div>

          {/* 우측: 텍스트 */}
          <motion.div style={{ y: textY }} className="max-w-3xl">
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

            {/* 글자 단위 스태거 리빌 — 이름은 그라데이션+글로우 단일 유닛 */}
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.035, delayChildren: 0.15 } } }}
              className="font-[family-name:var(--font-syne)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight"
            >
              {staggerChars(profile.headlineLead, "l")}
              {/* 이름+마무리는 한 어절로 묶어 중간 줄바꿈 방지 */}
              <span className="whitespace-nowrap">
                <motion.span
                  variants={headChar}
                  className="glow-accent text-gradient-accent inline-block"
                >
                  {profile.name}
                </motion.span>
                {staggerChars(profile.headlineTrail, "t")}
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

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65, ease: EASE }}
              className="mt-8 sm:mt-10 flex flex-wrap gap-3 sm:gap-4"
            >
              <a
                href="#projects"
                onMouseMove={handleMagnet}
                onMouseLeave={resetMagnet}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-accent py-2 pl-6 pr-2 text-sm font-semibold text-bg shadow-[0_0_36px_rgba(241,116,0,0.3)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-accent/90 hover:shadow-[0_0_56px_rgba(241,116,0,0.45)] active:scale-[0.98]"
              >
                {/* 샤인 스윕 — hover 시 하이라이트가 표면을 훑고 지나간다 */}
                <span
                  aria-hidden
                  className="print-hidden pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-full"
                />
                프로젝트 보기
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/15 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
              </a>
              <a
                href={profile.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-white/10 px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-semibold text-text transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-accent/60 hover:text-accent active:scale-[0.98]"
              >
                연락하기
              </a>
            </motion.div>

            {/* 핵심 성과 지표 스트립 — 첫 화면에서 근거 숫자 노출 */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8, ease: EASE }}
              className="mt-10 sm:mt-12 flex flex-wrap gap-x-10 gap-y-4 sm:gap-x-14 border-t border-white/10 pt-6 sm:pt-7"
            >
              {profile.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-bold text-gradient-accent">
                    <StatValue value={stat.value} />
                  </div>
                  <div className="mt-1 font-mono text-[10px] sm:text-xs uppercase tracking-widest text-text-muted">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator — 정적 라인 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="print-hidden absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-text-muted">
          Scroll
        </span>
        <div className="h-8 w-px bg-gradient-to-b from-text-muted/50 to-transparent" />
      </motion.div>
    </section>
  );
}
