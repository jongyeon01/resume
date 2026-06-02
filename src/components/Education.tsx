"use client";

import Section from "./Section";

/**
 * 학력 / 자격 섹션.
 * 세부 항목은 추후 데이터로 교체(플레이스홀더 1건만 표시).
 */
export default function Education() {
  return (
    <Section id="education" index="04" label="Education">
      <div className="space-y-8">
        {/* TODO: 실제 학력 / 자격 항목으로 교체 / 반복 */}
        <div className="grid gap-2 md:grid-cols-4">
          <div className="md:col-span-1 font-mono text-xs sm:text-sm text-text-muted">
            2016 — 2020
          </div>
          <div className="md:col-span-3">
            <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold">
              학교명 / 전공
            </h3>
            <p className="mt-2 text-sm text-text-muted leading-[1.8]">
              학위 / 비고를 여기에 작성합니다.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
