import Image from "next/image";
import CopyEmailButton from "./CopyEmailButton";
import { profile } from "@/data/profile";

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
      <dl className="contacts">
        <div>
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyEmailButton email={profile.email} />
          </dd>
        </div>
        {profile.contacts.map(({ label, href }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <a href={href} target="_blank" rel="noreferrer">
                {readable(href)}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
