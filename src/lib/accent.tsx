import type { ReactNode } from "react";

/** 데이터 문자열의 "**키워드**" 마커를 accent span으로 렌더(className으로 강조 스타일 교체) */
export function renderAccent(text: string, className = "font-medium text-accent"): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className={className}>
        {part}
      </span>
    ) : (
      part
    )
  );
}
