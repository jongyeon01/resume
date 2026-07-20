"use client";

import { MotionConfig } from "framer-motion";

/**
 * framer-motion 전역 reduced-motion 설정.
 * OS "모션 줄이기" 시 transform 애니메이션을 opacity로 대체(§14 접근성).
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
