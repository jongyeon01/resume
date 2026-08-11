"use client";

import { FaFilePdf } from "react-icons/fa6";

/**
 * PDF 저장 버튼 — 브라우저 인쇄 대화상자의 "PDF로 저장" 사용.
 * 실제 지면 스타일은 globals.css의 `@media print`가 담당한다.
 */
export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded font-mono text-xs font-medium uppercase tracking-widest text-text-muted transition-colors duration-300 hover:text-accent active:text-accent/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg print:hidden"
    >
      <FaFilePdf className="text-sm" aria-hidden />
      PDF Download
    </button>
  );
}
