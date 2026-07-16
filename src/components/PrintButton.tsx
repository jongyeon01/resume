"use client";

import { FileDown } from "lucide-react";

/**
 * 우상단 고정 PDF 저장 버튼.
 * 브라우저 인쇄 대화상자를 통해 PDF로 저장한다.
 * PDF 출력(인쇄) 시에는 print-hidden으로 숨겨진다.
 */
export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print-hidden fixed right-5 top-5 z-50 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-medium text-text backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-accent/60 hover:text-accent active:scale-[0.98]"
      aria-label="PDF로 저장"
    >
      <FileDown className="h-4 w-4" />
      PDF
    </button>
  );
}
