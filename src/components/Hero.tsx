"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";

/**
 * 이력서 상단 헤더(기본정보) — portfolio Hero 디자인을 그대로 사용.
 * - 폰트 크기·CTA 버튼 배치는 portfolio와 100% 동일
 * - 프로필 이미지는 텍스트 섹션 "왼쪽"에 배치 (데스크톱 2단, 모바일 세로 스택)
 * - glow·scroll 인디케이터는 화면 전용(.print-hidden)
 */
export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-x-clip px-5 sm:px-6 md:px-8 lg:px-10"
    >
      {/* Background glow */}
      <div className="print-hidden pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] md:w-[800px] md:h-[800px] rounded-full bg-accent/[0.03] blur-[80px] sm:blur-[100px] md:blur-[120px]" />

      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:gap-12 lg:gap-16">
          {/* 좌측: 사각형 프로필 이미지 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="shrink-0"
          >
            <div className="relative h-[165px] w-[165px] overflow-hidden rounded-sm border-2 border-accent sm:h-[197px] sm:w-[197px] md:h-[229px] md:w-[229px] lg:h-[261px] lg:w-[261px]">
              <Image
                src="/profile-placeholder.svg"
                alt={`${profile.name} 프로필 사진`}
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          {/* 우측: 텍스트 */}
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-6 flex items-center gap-3"
            >
              <span className="block h-px w-12 bg-accent" />
              <span className="font-mono text-xs sm:text-sm tracking-widest text-accent uppercase">
                {profile.position}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-[family-name:var(--font-syne)] text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.1] tracking-tight"
            >
              안녕하세요,
              <br />
              <span className="text-accent">{profile.name}</span>입니다.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 sm:mt-8 max-w-xl text-base sm:text-lg md:text-xl leading-relaxed text-text-muted"
            >
              {profile.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-8 sm:mt-10 flex flex-wrap gap-3 sm:gap-4"
            >
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 rounded-none bg-accent px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-semibold text-bg transition-all hover:bg-accent/90"
              >
                프로젝트 보기
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </a>
              <a
                href={profile.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-none border border-border-accent px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-semibold text-accent transition-all hover:bg-accent-10 hover:border-accent"
              >
                연락하기
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="print-hidden absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-text-muted">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="h-8 w-px bg-gradient-to-b from-accent to-transparent"
        />
      </motion.div>
    </section>
  );
}
