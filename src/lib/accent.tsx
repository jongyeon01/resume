import type { ReactNode } from "react";

/** 데이터 문자열의 "**키워드**"를 굵게 바꾼다. 강조색은 링크와 선에만 쓴다 */
export function renderAccent(text: string): ReactNode[] {
  return text
    .split(/\*\*(.+?)\*\*/g)
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}
