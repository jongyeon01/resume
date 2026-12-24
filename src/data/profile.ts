/** 첫 화면 외부 링크 — label은 표시 텍스트, href는 대상 URL */
export interface ContactLink {
  label: string;
  href: string;
}

export interface Profile {
  position: string;
  name: string;
  /** 슬로건 */
  headline: string;
  /** 첫 화면에 주소와 복사 버튼으로 노출 */
  email: string;
  /** 첫 화면에 배열 순서대로 노출 */
  contacts: ContactLink[];
}

export const profile: Profile = {
  position: "Product Engineer",
  name: "김종연",
  headline: "불편함을 발견하고, 제품으로 해결합니다.",
  email: "me@jongyeon.dev",
  contacts: [
    { label: "Portfolio", href: "https://www.jongyeon.dev" },
    { label: "GitHub", href: "https://github.com/jongyeon01" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/%EC%A2%85%EC%97%B0-%EA%B9%80-a02aa2327/" },
    { label: "Blog", href: "https://velog.io/@kjjyyy01" },
    { label: "Threads", href: "https://www.threads.com/@bankan.in.dev" },
  ],
};
