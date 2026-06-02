"use client";

import Section from "./Section";

/**
 * 프로젝트 섹션 — 대표 프로젝트 카드.
 * 세부 항목은 추후 데이터로 교체(플레이스홀더 1건만 표시).
 */
export default function Projects() {
  return (
    <Section id="projects" index="02" label="Projects">
      <div className="grid gap-6 sm:grid-cols-2">
        {/* TODO: 실제 프로젝트 항목으로 교체 / 반복 */}
        <div className="rounded-sm border border-border bg-bg-elevated p-6 transition-colors hover:border-border-accent">
          <h3 className="font-[family-name:var(--font-syne)] text-lg sm:text-xl font-bold">
            프로젝트명
          </h3>
          <p className="mt-3 text-sm text-text-muted leading-[1.8]">
            프로젝트 설명을 여기에 작성합니다.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-[10px] uppercase tracking-widest text-text-muted">
            <span className="rounded-sm border border-border px-2 py-1">Tech</span>
          </div>
        </div>
      </div>
    </Section>
  );
}
