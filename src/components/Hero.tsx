import Image from "next/image";
import CopyEmailButton from "./CopyEmailButton";
import { Briefcase, GitHub, LinkedIn, Threads, Velog } from "./icons";
import { profile } from "@/data/profile";

const icons = {
  Portfolio: Briefcase,
  GitHub,
  LinkedIn,
  Blog: Velog,
  Threads,
};

/** PDF에서도 읽히도록 링크 이름 대신 주소를 보여 준다 */
function readable(href: string) {
  return decodeURIComponent(href)
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/$/, "");
}

export default function Hero() {
  return (
    <header className="identity">
      <Image
        src="/profile.jpg"
        alt={`${profile.name} 프로필 사진`}
        width={104}
        height={128}
        priority
      />
      <div>
        <p className="role">{profile.position}</p>
        <h1>{profile.name}</h1>
        <p className="slogan">{profile.headline}</p>
      </div>
      <div className="contacts">
        <CopyEmailButton email={profile.email} />
        {profile.contacts.map(({ label, href }) => {
          const Icon = icons[label];
          return (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="contact"
              aria-label={`${label} (새 탭)`}
              title={`${label} (새 탭)`}
            >
              <Icon />
              <span className="hidden print:inline">{readable(href)}</span>
            </a>
          );
        })}
      </div>
    </header>
  );
}
