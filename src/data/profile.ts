/** Footer 외부 링크 — label은 표시 텍스트, href는 대상 URL */
export interface ContactLink {
  label: string;
  href: string;
}

export interface Profile {
  position: string;
  name: string;
  /** 이름 앞 가치 제안 문구 — \n 줄바꿈 허용 */
  headlineLead: string;
  /** 이름 뒤 마무리 문구 */
  headlineTrail: string;
  /** "**키워드**" 마커로 accent 강조 — 강조는 문장당 2개까지 */
  summary: string;
  /** Footer에 텍스트로 노출되는 이메일(링크 아님, 복사용) */
  email: string;
  /** Footer에 노출되는 외부 링크 */
  contacts: ContactLink[];
}

export const profile: Profile = {
  position: "Frontend Developer",
  name: "김종연",
  headlineLead: "AI 에이전트로\n제품 전 과정을 만드는 ",
  headlineTrail: "입니다.",
  summary:
    "**AI 에이전트**를 도구가 아니라 개발 프로세스로 다룹니다. 기획·설계·구현을 한 흐름으로 이어 **제품을 완성**합니다.",
  email: "tyjysong0712@gmail.com",
  contacts: [
    { label: "GitHub", href: "https://github.com/kjjyyy01" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/%EC%A2%85%EC%97%B0-%EA%B9%80-a02aa2327/" },
    { label: "Blog", href: "https://velog.io/@kjjyyy01" },
    { label: "Portfolio", href: "https://www.jongyeon.dev" },
  ],
};
