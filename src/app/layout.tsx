import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import SmoothScroll from "@/components/SmoothScroll";

// 제목·본문 단일 영문 폰트 — Syne·Outfit은 일부 알파벳이 잘려 교체
const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  display: "swap",
});

export const metadata: Metadata = {
  title: "김종연 이력서",
  description: "프로덕트 엔지니어 이력서",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={schibsted.variable}>
      {/* 확장 프로그램이 body에 속성을 주입해 하이드레이션 경고 발생 → 억제 */}
      <body
        className="font-[family-name:var(--font-schibsted)] bg-bg text-text antialiased"
        suppressHydrationWarning
      >
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
