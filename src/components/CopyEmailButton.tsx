"use client";

import { useState } from "react";
import { FaCheck, FaEnvelope } from "react-icons/fa6";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** 이메일 복사 버튼 — 클릭 시 클립보드, 2초간 "복사됨" */
export default function CopyEmailButton({ email, className }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 권한 거부 등 — 주소가 버튼에 보이므로 수동 입력 가능
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(buttonVariants({ variant: "accent" }), "cursor-pointer gap-2 whitespace-nowrap normal-case tracking-normal", className)}
    >
      {copied ? <FaCheck className="text-sm" aria-hidden /> : <FaEnvelope className="text-sm" aria-hidden />}
      <span>{email}</span>
      {/* 상태 알림 — 스크린리더용 */}
      <span aria-live="polite" className="text-text-muted">
        {copied ? "복사됨" : "복사"}
      </span>
    </button>
  );
}
