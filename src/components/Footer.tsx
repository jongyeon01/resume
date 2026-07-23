import { profile } from "@/data/profile";

/**
 * 이력서 하단 — 저작권 + 이메일(텍스트) + 외부 링크(GitHub·LinkedIn·Blog).
 * 이메일은 복사용 텍스트, 나머지는 새 탭 링크.
 */
export default function Footer() {
  return (
    <footer className="border-t border-border px-5 sm:px-6 md:px-8 lg:px-10 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <p className="text-xs text-text-muted">© 2026 {profile.name}</p>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {/* 이메일은 복사용 텍스트 — 모바일에선 전용 줄 차지 */}
          <span className="w-full select-all font-mono text-[11px] text-text-muted sm:w-auto">
            {profile.email}
          </span>
          {profile.contacts.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded font-mono text-[11px] font-medium uppercase tracking-widest text-text-muted transition-colors duration-300 hover:text-accent active:text-accent/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
