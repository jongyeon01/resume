import { profile } from "@/data/profile";
import PrintButton from "./PrintButton";
import type { IconType } from "react-icons";
import { FaBriefcase, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiVelog } from "react-icons/si";

/* contacts label → 아이콘 매핑 (데이터는 그대로 유지) */
const contactIcons: Record<string, IconType> = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Blog: SiVelog,
  Portfolio: FaBriefcase,
};

/**
 * 이력서 하단 — 저작권 + 이메일(텍스트) + 외부 링크(GitHub·LinkedIn·Blog·Portfolio).
 * 이메일은 복사용 텍스트, 나머지는 새 탭 링크.
 */
export default function Footer() {
  return (
    <footer className="border-t border-border px-5 sm:px-6 md:px-8 lg:px-10 py-12">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 sm:flex-row">
        <p className="text-xs text-text-muted">© 2026 {profile.name}</p>
        {/* 이메일~PDF 버튼 묶음 — 지면에선 클릭 불가라 통째로 제외 */}
        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-start print:hidden">
          {/* 이메일은 복사용 텍스트 — 모바일에선 전용 줄 차지 */}
          <span className="inline-flex w-full items-center justify-center gap-1.5 font-mono text-xs text-text-muted sm:w-auto sm:justify-start">
            <FaEnvelope className="text-sm" aria-hidden />
            <span className="select-all">{profile.email}</span>
          </span>
          {profile.contacts.map(({ label, href }) => {
            const Icon = contactIcons[label]; // 매핑 없는 라벨은 텍스트만
            return (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded font-mono text-xs font-medium uppercase tracking-widest text-text-muted transition-colors duration-300 hover:text-accent active:text-accent/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                {Icon && <Icon className="text-sm" aria-hidden />}
                {label}
              </a>
            );
          })}
          <PrintButton />
        </nav>
      </div>
    </footer>
  );
}
