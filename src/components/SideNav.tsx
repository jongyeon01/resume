"use client";

import { useEffect, useState } from "react";

/** 사이드 네비 대상 섹션 — 앵커 id와 표시 라벨(섹션 인덱스 재사용) */
const sections = [
  { id: "top", index: "", label: "Intro" },
  { id: "about", index: "01", label: "About" },
  { id: "skills", index: "02", label: "Skills" },
  { id: "projects", index: "03", label: "Projects" },
  { id: "experience", index: "04", label: "Experience" },
  { id: "education", index: "05", label: "Education" },
];

/**
 * 우측 고정 사이드 네비게이션(데스크톱 전용).
 * - 인덱스+라벨 상시 노출, 현재 섹션만 accent + 오른쪽 대시 강조
 * - IntersectionObserver로 뷰포트 중앙을 지나는 섹션을 active 처리(스크롤스파이)
 */
export default function SideNav() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    // 뷰포트 중앙선(-50%/-50%)을 지나는 섹션 하나만 교차 판정 → active
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    for (const { id } of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="섹션 네비게이션"
      // 인트로 구간에선 숨김 → About(top 외 섹션)부터 페이드인
      className={`fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 transition-opacity duration-500 lg:flex ${
        active === "top" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {sections.map(({ id, index, label }) => {
        const isActive = active === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-current={isActive ? "true" : undefined}
            className="group flex items-center justify-end gap-3 rounded-md py-0.5 pl-2 transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            <span className="flex items-baseline gap-2">
              {index && (
                <span
                  className={`font-mono text-[9px] font-medium transition-colors duration-200 ${
                    isActive ? "text-accent" : "text-text-muted/60"
                  }`}
                >
                  {index}
                </span>
              )}
              <span
                className={`font-mono text-[10px] font-medium uppercase tracking-widest transition-colors duration-200 ${
                  isActive ? "text-text" : "text-text-muted group-hover:text-text"
                }`}
              >
                {label}
              </span>
            </span>
            {/* 오른쪽 대시 — active는 길고 accent, 그 외는 짧고 흐림 */}
            <span
              className={`h-px transition-all duration-300 ease-out ${
                isActive ? "w-4 bg-accent" : "w-2 bg-white/20 group-hover:bg-white/40"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
