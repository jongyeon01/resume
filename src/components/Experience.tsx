"use client";

import Section from "./Section";

/**
 * 경력 섹션 — 회사 / 기간 / 역할 / 성과.
 * 세부 항목은 추후 데이터로 교체(플레이스홀더 1건만 표시).
 */
export default function Experience() {
  return (
    <Section id="experience" index="01" label="Experience">
      <div className="space-y-12">
        {/* TODO: 실제 경력 항목으로 교체 / 반복 */}
        <div className="grid gap-2 md:grid-cols-4">
          <div className="md:col-span-1 font-mono text-xs sm:text-sm text-text-muted">
            2023 — 현재
          </div>
          <div className="md:col-span-3">
            <h3 className="font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-bold">
              회사명 <span className="text-accent">·</span>{" "}
              <span className="text-text-muted text-base font-normal">직책</span>
            </h3>
            <ul className="mt-4 space-y-2 text-sm sm:text-[15px] text-text-muted leading-[1.8] list-disc pl-5">
              <li>주요 업무 및 성과를 여기에 작성합니다.</li>
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
