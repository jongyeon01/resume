/** 첫 화면 외부 링크 — 화면에는 아이콘, PDF에는 주소가 함께 나온다 */
export interface ContactLink {
  /** 아이콘을 고르는 이름(Hero의 icons) */
  label: "Portfolio" | "GitHub" | "LinkedIn" | "Blog" | "Threads";
  href: string;
}

export interface Profile {
  position: string;
  name: string;
  /** 슬로건 */
  headline: string;
  /** 화면에서는 복사 버튼, PDF에서는 주소로 노출 */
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
