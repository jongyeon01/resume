export interface SectionHeading {
  /** 강조 단어 앞 텍스트 (개행은 \n, "**키워드**"로 추가 강조) */
  headingLead: string;
  /** accent 색으로 강조할 단어 */
  headingAccent: string;
  /** 강조 단어 뒤 텍스트 */
  headingTrail: string;
}

/** 섹션 레지스트리 — 앵커 id·인덱스·라벨 단일 출처(Section 헤더·SideNav 공용) */
export const sections = [
  { id: "top", index: "", label: "Intro" },
  { id: "about", index: "01", label: "About" },
  { id: "skills", index: "02", label: "Skills" },
  { id: "projects", index: "03", label: "Projects" },
  { id: "experience", index: "04", label: "Experience" },
  { id: "education", index: "05", label: "Education" },
] as const;
