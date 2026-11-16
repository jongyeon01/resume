import type { Metadata } from "next";
import { Syne, Outfit } from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import SmoothScroll from "@/components/SmoothScroll";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Resume | Product Engineer",
  description: "프로덕트 엔지니어 이력서",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={`${syne.variable} ${outfit.variable}`}>
      {/* 확장 프로그램이 body에 속성을 주입해 하이드레이션 경고 발생 → 억제 */}
      <body
        className="font-[family-name:var(--font-outfit)] bg-bg text-text antialiased"
        suppressHydrationWarning
      >
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
