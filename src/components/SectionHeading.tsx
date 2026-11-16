import type { SectionHeading as SectionHeadingData } from "@/data/section";
import { renderAccent } from "@/lib/accent";

/**
 * 섹션 본문 상단의 큰 제목 — About의 "코드로 경험을 설계합니다" 패턴 공용화.
 * accent 강조 단어 1개 + headingLead 안 "**키워드**" 추가 강조, \n 줄바꿈은 whitespace-pre-line.
 */
export default function SectionHeading({
  headingLead,
  headingAccent,
  headingTrail,
}: SectionHeadingData) {
  return (
    <h2 className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-8 sm:mb-10 md:mb-12 print:mb-4 print:text-2xl whitespace-pre-line">
      {renderAccent(headingLead, "text-gradient-accent")}
      <span className="text-gradient-accent">{headingAccent}</span>
      {headingTrail}
    </h2>
  );
}
