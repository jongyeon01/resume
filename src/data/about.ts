export interface AboutStat {
  value: string;
  label: string;
}

export interface About {
  /** 강조 단어 앞 텍스트 */
  headingLead: string;
  /** accent 색으로 강조할 단어 */
  headingAccent: string;
  /** 강조 단어 뒤 텍스트 */
  headingTrail: string;
  /** 소개 문단(여러 개) */
  paragraphs: string[];
  /** 하단 통계 3개 */
  stats: AboutStat[];
}

export const about: About = {
  headingLead: "코드로 경험을\n",
  headingAccent: "설계",
  headingTrail: "합니다",
  paragraphs: [
    "사용자 중심의 웹 애플리케이션을 만드는 개발자입니다. 깔끔한 코드와 직관적인 UI/UX를 추구하며, 기술적 깊이와 디자인 감각의 균형을 중요하게 생각합니다.",
    "다양한 프로젝트 경험을 통해 프론트엔드부터 백엔드까지 폭넓은 기술 역량을 갖추고 있으며, 문제를 분석하고 최적의 솔루션을 도출하는 과정을 즐깁니다.",
  ],
  stats: [
    { value: "3+", label: "Years Exp." },
    { value: "10+", label: "Projects" },
    { value: "∞", label: "Curiosity" },
  ],
};
