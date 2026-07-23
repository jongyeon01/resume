"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Lenis 부드러운 스크롤(사이트 전역).
 * 모션 줄이기 사용자는 네이티브 스크롤 그대로 유지.
 */
export default function SmoothScroll() {
  useEffect(() => {
    // reduced-motion이면 Lenis 미기동 → CSS 폴백 사용
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ anchors: true, autoRaf: true });
    return () => lenis.destroy();
  }, []);

  return null;
}
