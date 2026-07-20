export interface ProfileStat {
  value: string;
  label: string;
}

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
  /** "**키워드**" 마커로 accent 강조 */
  summary: string;
  /** Footer에 텍스트로 노출되는 이메일(링크 아님, 복사용) */
  email: string;
  /** Footer에 노출되는 외부 링크 */
  contacts: ContactLink[];
  /** Hero 하단 핵심 성과 지표 스트립(2~3개 권장) */
  stats: ProfileStat[];
}

export const profile: Profile = {
  position: "POSITION",
  name: "홍길동",
  headlineLead: "사용자 경험을\n숫자로 증명하는 ",
  headlineTrail: "입니다.",
  summary: "한 줄 소개를 여기에 작성합니다. **핵심 키워드**는 이렇게 강조합니다.",
  email: "email@example.com",
  contacts: [
    { label: "GitHub", href: "https://github.com/username" },
    { label: "LinkedIn", href: "https://linkedin.com/in/username" },
    { label: "Blog", href: "https://blog.example.com" },
  ],
  stats: [
    { value: "3+", label: "Years Exp." },
    { value: "10+", label: "Projects" },
    { value: "60%", label: "LCP Improved" },
  ],
};
