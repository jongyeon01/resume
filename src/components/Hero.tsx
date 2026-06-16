"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

/**
 * 이력서 상단 헤더(기본정보) — 사각형 프로필 이미지 + 이름·직함·소개·연락처.
 * 데스크톱은 좌(이미지)/우(텍스트) 2단, 모바일은 세로 스택.
 */
export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[70vh] flex-col justify-center overflow-x-clip px-5 sm:px-6 md:px-8 lg:px-10 pt-28 pb-16 sm:pt-32 md:pt-36"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-12 lg:gap-16">
          {/* 좌측: 사각형 프로필 이미지 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="shrink-0"
          >
            <div className="relative h-40 w-40 overflow-hidden rounded-sm border-2 border-accent sm:h-48 sm:w-48 md:h-56 md:w-56 lg:h-64 lg:w-64">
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
          <div className="min-w-0">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-mono text-xs sm:text-sm tracking-widest text-accent"
            >
              {profile.position}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 font-[family-name:var(--font-syne)] text-5xl sm:text-6xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight"
            >
              {profile.name}
              <br />
              <span className="text-accent">Resume</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 sm:mt-8 max-w-xl text-text-muted leading-[1.8] text-sm sm:text-base"
            >
              {profile.summary}
            </motion.p>

            {/* 연락처 + 포트폴리오 버튼 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm text-text-muted"
            >
              {profile.contacts.map((contact) => (
                <span key={contact}>{contact}</span>
              ))}
              <a
                href={profile.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-accent px-3 py-1.5 font-mono text-xs tracking-widest text-accent transition-colors hover:bg-accent hover:text-bg"
              >
                Portfolio
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
