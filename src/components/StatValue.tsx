"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { EASE } from "@/lib/motion";

/** "3+", "60%" 등 숫자 부분만 카운트업. 숫자 없으면 그대로 표시. */
export default function StatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const parsed = /^(\d+)(.*)$/.exec(value);
  const target = parsed ? Number(parsed[1]) : null;
  const suffix = parsed ? parsed[2] : "";
  const [num, setNum] = useState<number | null>(null);

  useEffect(() => {
    if (!inView || target === null) return;
    const controls = animate(0, target, {
      duration: 1.2,
      ease: EASE,
      onUpdate: (v) => setNum(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target]);

  // 인쇄·no-JS에서도 최종값이 보이도록 시작 전엔 원본 렌더
  if (target === null || num === null) return <span ref={ref}>{value}</span>;
  return <span ref={ref}>{`${num}${suffix}`}</span>;
}
