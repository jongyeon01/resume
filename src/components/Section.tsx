import { sections } from "@/data/section";

interface SectionProps {
  /** 섹션 앵커 id — 레지스트리에 있는 id만 허용(오타는 빌드 에러) */
  id: (typeof sections)[number]["id"];
  children: React.ReactNode;
}

/**
 * 절제된 섹션 골격을 재사용하는 래퍼.
 * - "01 — Label" 형태의 섹션 헤더만 두고 구분선은 없음
 */
export default function Section({ id, children }: SectionProps) {
  // 인덱스·라벨은 sections 레지스트리에서 조회(SideNav와 단일 출처 공유)
  const { index, label } = sections.find((s) => s.id === id)!;
  return (
    <section
      id={id}
      className="relative overflow-x-clip px-5 sm:px-6 md:px-8 lg:px-10 py-20 sm:py-24 md:py-28 lg:py-32 print:py-0"
    >
      {/* max-w-5xl — 전 섹션 공통 폭. 우측 SideNav 밴드를 침범하지 않는다 */}
      {/* pt-* — 제거된 구분선이 갖고 있던 여백 승계(마진 상쇄 회피용 패딩) */}
      <div className="mx-auto max-w-5xl pt-12 sm:pt-16 md:pt-20 print:pt-0">
        <div className="mb-10 sm:mb-12 md:mb-16 print:mb-4 print:break-after-avoid flex items-center gap-3">
          <span className="font-mono text-xs tracking-widest text-accent">{index}</span>
          <span className="block h-px w-12 bg-gradient-to-r from-accent/70 to-transparent" />
          <span className="font-[family-name:var(--font-syne)] text-sm font-bold uppercase tracking-[0.2em] text-text-muted">
            {label}
          </span>
        </div>

        {children}
      </div>
    </section>
  );
}
