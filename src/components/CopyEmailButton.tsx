"use client";

import { useState } from "react";

const labels = { idle: "복사", copied: "복사됨", failed: "복사 실패" };

export default function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<keyof typeof labels>("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      onBlur={() => setStatus("idle")}
      className="copy"
    >
      <span className="sr-only">이메일 주소 </span>
      <span aria-live="polite">{labels[status]}</span>
    </button>
  );
}
