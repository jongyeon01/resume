"use client";

import Section from "./Section";

/**
 * 스킬 섹션 — 카테고리별 기술 스택.
 * 세부 항목은 추후 데이터로 교체(플레이스홀더만 표시).
 */
export default function Skills() {
  return (
    <Section id="skills" index="03" label="Skills">
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
        {/* TODO: 실제 스킬 카테고리로 교체 / 반복 */}
        <div>
          <h3 className="font-[family-name:var(--font-syne)] text-sm font-bold uppercase tracking-widest text-accent">
            카테고리
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-text-muted">
            <li>스킬 항목</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}
