"use client";

import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";

/**
 * 우측 하단 플로팅 "맨 위로" 버튼(모바일·태블릿 전용).
 * Hero(#top)가 뷰포트를 벗어나면 표시 — 데스크톱은 SideNav 담당.
 */
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Hero가 화면에서 벗어났을 때만 버튼 노출
    const el = document.getElementById("top");
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShow(!entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href="#top"
      aria-label="맨 위로 이동"
      className={`fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-bg/80 text-text-muted backdrop-blur transition-opacity duration-300 hover:text-accent active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 lg:hidden print:hidden ${
        show ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <FaArrowUp aria-hidden />
    </a>
  );
}
