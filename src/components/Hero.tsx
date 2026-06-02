"use client";

import { motion } from "framer-motion";

/**
 * 이력서 상단 헤더 — 이름 / 직함 / 한 줄 소개 / 연락처.
 * 포트폴리오 Hero의 타이포그래피 스케일을 그대로 사용한다.
 * 세부 내용은 추후 채운다(플레이스홀더).
 */
export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[70vh] flex-col justify-center overflow-x-clip px-5 sm:px-6 md:px-8 lg:px-10 pt-28 pb-16 sm:pt-32 md:pt-36"
    >
      <div className="mx-auto w-full max-w-7xl">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs sm:text-sm tracking-widest text-accent"
        >
          {/* TODO: 직함 / 포지션 (예: Frontend Developer) */}
          POSITION
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 font-[family-name:var(--font-syne)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight"
        >
          {/* TODO: 이름 */}
          홍길동
          <br />
          <span className="text-accent">Resume</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 sm:mt-8 max-w-xl text-text-muted leading-[1.8] text-sm sm:text-base"
        >
          {/* TODO: 한 줄 소개 / 요약 */}
          한 줄 소개를 여기에 작성합니다.
        </motion.p>

        {/* 연락처 — 추후 실제 정보로 교체 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 sm:mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-text-muted"
        >
          {/* TODO: 이메일 / 전화 / GitHub / 블로그 */}
          <span>email@example.com</span>
          <span>github.com/username</span>
        </motion.div>
      </div>
    </section>
  );
}
