"use client";

import { profile } from "@/data/profile";

/**
 * 이력서 하단 — 연락처 / 출력 안내.
 */
export default function Footer() {
  return (
    <footer className="border-t border-border px-5 sm:px-6 md:px-8 lg:px-10 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-text-muted">
          © 2026 {profile.name}
        </p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
          Built with the portfolio design system
        </p>
      </div>
    </footer>
  );
}
