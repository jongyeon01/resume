import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { renderAccent } from "@/lib/accent";
import { aboutHeading, aboutParagraphs } from "@/data/about";

/**
 * About 섹션 — 소개 문단(공통 12칼럼 행 구조, 본문 칼럼에 정렬).
 */
export default function About() {
  return (
    <Section id="about">
      <SectionHeading {...aboutHeading} />
      {/* 구분선 없음 — 문단 하나뿐이라 행 구분이 불필요 */}
      <div className="grid gap-x-8 md:grid-cols-12">
        {/* col-start-4 — 좌측 메타가 없어도 본문 시작 x를 다른 섹션과 맞춘다 */}
        <div className="max-w-[62ch] space-y-4 text-sm leading-[1.85] text-text-muted sm:space-y-5 sm:text-[15px] md:col-span-9 md:col-start-4">
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{renderAccent(paragraph)}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
