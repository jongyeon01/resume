"use client";

import { FaFilePdf } from "react-icons/fa6";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * PDF 저장 버튼 — 브라우저 인쇄 대화상자의 "PDF로 저장" 사용.
 * 실제 지면 스타일은 globals.css의 `@media print`가 담당한다.
 */
export default function PrintButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={cn(buttonVariants({ variant: "outline" }), "cursor-pointer gap-2 print:hidden", className)}
    >
      <FaFilePdf className="text-sm" aria-hidden />
      이력서 PDF
    </button>
  );
}
