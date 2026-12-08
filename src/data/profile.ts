/** Footer 외부 링크 — label은 표시 텍스트, href는 대상 URL */
export interface ContactLink {
  label: string;
  href: string;
}

export interface Profile {
  position: string;
  name: string;
  /** Hero 메인 문구 — \n 줄바꿈·"**키워드**" accent 허용 */
  headline: string;
  /** "**키워드**" 마커로 accent 강조 — 강조는 문장당 2개까지 */
  summary: string;
  /** Footer 복사 버튼으로 노출되는 이메일 */
  email: string;
  /** Footer에 노출되는 외부 링크 */
  contacts: ContactLink[];
  /** Footer Contact 헤드라인 — [앞, accent, 뒤], \n 줄바꿈 허용 */
  footerHeadline: [string, string, string];
}

export const profile: Profile = {
  position: "Product Engineer",
  name: "김종연",
  headline: "**불편함**을 발견하고,\n**제품**으로 해결합니다.",
  summary:
    "AI 에이전트를 활용해 아이디어를 빠르게 구현하고, **기술적 의사결정과 데이터 기반 검증**을 통해 제품을 발전시킵니다.",
  email: "somaindev@gmail.com",
  contacts: [
    { label: "GitHub", href: "https://github.com/jongyeon01" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/%EC%A2%85%EC%97%B0-%EA%B9%80-a02aa2327/" },
    { label: "Threads", href: "https://www.threads.com/@soma.in.dev" },
    { label: "Blog", href: "https://velog.io/@kjjyyy01" },
    { label: "Portfolio", href: "https://www.jongyeon.dev" },
  ],
  footerHeadline: ["함께 해결할 문제가 있다면,\n", "이야기", " 나누고 싶습니다."],
};
