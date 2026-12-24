"use client";

import { useState } from "react";
import { Mail } from "./icons";

export default function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        onBlur={() => setStatus("idle")}
        className="contact"
        aria-label="이메일 주소 복사"
        title="이메일 주소 복사"
      >
        <Mail />
        <span className="hidden print:inline">{email}</span>
      </button>
      {/* 화면에 주소가 없으므로 복사에 실패하면 주소를 보여 준다 */}
      <span role="status" className="copy-status">
        {status === "copied" && "이메일 주소를 복사했습니다"}
        {status === "failed" && email}
      </span>
    </>
  );
}
