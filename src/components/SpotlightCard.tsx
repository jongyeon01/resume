"use client";

interface SpotlightCardProps {
  className?: string;
  children: React.ReactNode;
}

/**
 * hover 시 커서를 따라가는 accent 스포트라이트를 내장한 카드 래퍼.
 * CSS 변수(--mx/--my)만 갱신하므로 리렌더 없이 60fps로 동작한다.
 * 스포트라이트 레이어는 화면 전용(print-hidden).
 */
export default function SpotlightCard({ className = "", children }: SpotlightCardProps) {
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div onMouseMove={handleMove} className={`group relative overflow-hidden ${className}`}>
      <div className="print-hidden pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(240px_circle_at_var(--mx)_var(--my),rgba(241,116,0,0.12),transparent_70%)]" />
      {children}
    </div>
  );
}
