import { profile } from "@/data/profile";
import PrintButton from "./PrintButton";
import CopyEmailButton from "./CopyEmailButton";
import type { IconType } from "react-icons";
import { FaBriefcase, FaGithub, FaLinkedin, FaThreads } from "react-icons/fa6";
import { SiVelog } from "react-icons/si";

/* contacts label → 아이콘 매핑 (데이터는 그대로 유지) */
const contactIcons: Record<string, IconType> = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Blog: SiVelog,
  Portfolio: FaBriefcase,
  Threads: FaThreads,
};

/**
 * 이력서 하단 — 번호 없는 Contact 블록(헤드라인 + 이메일 복사·PDF) + 하단 바(외부 링크·©).
 * 지면에선 Contact 블록과 링크를 빼고 ©만 한 줄로 남긴다(globals.css footer 3rem).
 */
export default function Footer() {
  const [lead, accent, trail] = profile.footerHeadline;

  return (
    <footer className="border-t border-border px-5 sm:px-6 md:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        {/* Contact — 다음 행동(이메일·PDF) 블록 */}
        <div className="grid gap-10 py-16 md:py-20 lg:grid-cols-12 lg:gap-x-8 print:hidden">
          <div className="lg:col-span-8">
            {/* 섹션 헤더와 같은 라벨 — 번호 없이 */}
            <p className="font-[family-name:var(--font-syne)] text-sm font-bold uppercase tracking-[0.2em] text-text-muted">
              Contact
            </p>
            <h2 className="mt-6 whitespace-pre-line font-[family-name:var(--font-syne)] text-2xl font-bold leading-snug sm:text-3xl">
              {lead}
              <span className="text-gradient-accent">{accent}</span>
              {trail}
            </h2>
          </div>

          {/* 액션 — 이메일(accent) > PDF(outline) 위계. 2단은 lg부터(md는 버튼 폭 부족) */}
          <div className="flex w-full max-w-sm flex-col gap-3 lg:col-span-4 lg:max-w-none lg:self-end">
            <CopyEmailButton email={profile.email} />
            <PrintButton />
          </div>
        </div>

        {/* 하단 바 — 외부 링크 · 저작권 */}
        <div className="flex flex-col gap-4 border-t border-border py-8 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between print:border-0 print:py-0">
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 print:hidden">
            {profile.contacts.map(({ label, href }) => {
              const Icon = contactIcons[label]; // 매핑 없는 라벨은 텍스트만
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded font-mono font-medium uppercase tracking-widest transition-colors duration-300 hover:text-accent active:text-accent/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  {Icon && <Icon className="text-sm" aria-hidden />}
                  {label}
                </a>
              );
            })}
          </nav>
          <p>© 2026 {profile.name}</p>
        </div>
      </div>
    </footer>
  );
}
