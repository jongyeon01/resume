import Image from "next/image";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { renderAccent } from "@/lib/accent";
import { projects, projectsHeading } from "@/data/projects";
import { profile } from "@/data/profile";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

/** 대시 목록 — 설명·성과 공용 */
function DashList({ items }: { items: string[] }) {
  return (
    <ul className="max-w-[62ch] space-y-2 text-[15px] leading-[1.85] text-text-body sm:text-base">
      {items.map((line) => (
        <li key={line} className="relative whitespace-pre-line pl-4 before:absolute before:left-0 before:content-['-']">
          {renderAccent(line)}
        </li>
      ))}
    </ul>
  );
}

/** 블록 라벨 — 핵심 가치·성과 머리말 */
const labelClass = "mb-2 text-[11px] font-medium tracking-[0.12em] text-text-muted";

/**
 * 프로젝트 섹션 — 카드 없이 헤어라인으로 나눈 인덱스 리스트.
 * 좌측 번호·기간 / 우측 제목→highlight→핵심 기술→핵심 가치→설명→성과. 빈 필드는 생략.
 */
export default function Projects() {
  // 포트폴리오 주소 — Footer와 같은 contacts 단일 출처
  const portfolio = profile.contacts.find((c) => c.label === "Portfolio")?.href;

  return (
    <Section id="projects">
      <SectionHeading {...projectsHeading} />

      <ol className="divide-y divide-border">
        {projects.map((project, i) => (
            <li
              key={project.title}
              className="group grid gap-x-8 gap-y-2 py-8 md:grid-cols-12 md:py-10 print:py-4"
            >
              {/* col-span-3 — 전 섹션 공통 메타 칼럼 폭 */}
              <div className="md:col-span-3">
                <span className="font-mono text-xs font-medium tabular-nums text-text-muted transition-colors duration-300 group-hover:text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {project.period && (
                  <p className="mt-2 font-mono text-xs font-medium tabular-nums text-text-muted sm:text-[13px]">
                    {project.period}
                  </p>
                )}
              </div>

              <div className="md:col-span-9">
                {/* 제목 행 — 로고(선택) + 제목 */}
                <div className="flex items-center gap-3">
                  {project.logo && (
                    // 장식 이미지 — 이름은 옆 제목이 말한다
                    <Image
                      src={project.logo}
                      alt=""
                      width={40}
                      height={40}
                      className="size-8 shrink-0 rounded-[8px] object-contain sm:size-10"
                    />
                  )}
                  <h3 className="text-xl font-bold sm:text-2xl">
                    {project.title}
                  </h3>
                </div>
                {project.highlight && (
                  <p className="mt-2 text-lg font-bold text-gradient-accent sm:text-xl">
                    {project.highlight}
                  </p>
                )}
                {/* 핵심 기술 — 본문 글꼴·원래 대소문자(mono 대문자는 Next.js·npm 표기를 깨뜨림) */}
                {project.skills && project.skills.length > 0 && (
                  <p className="mt-2 text-[13px] font-medium text-text-muted">
                    {/* 이름 안·구분점 앞 공백은 NBSP — 줄바꿈은 구분점 뒤에서만 */}
                    {project.skills.map((s) => s.replaceAll(" ", "\u00A0")).join("\u00A0· ")}
                  </p>
                )}
                {/* 핵심 가치 — 라벨 + 한두 문장 */}
                {project.value && (
                  <div className="mt-5 max-w-[62ch]">
                    <p className={labelClass}>핵심 가치</p>
                    <p className="text-[15px] leading-[1.85] text-text-body sm:text-base">
                      {renderAccent(project.value)}
                    </p>
                  </div>
                )}
                {/* 설명 — 본문 설명 토큰, 한 단계 크게 */}
                <div className="mt-5">
                  <DashList items={project.description} />
                </div>
                {/* 성과 — 라벨 + 대시 목록 */}
                {project.achievements && project.achievements.length > 0 && (
                  <div className="mt-5">
                    <p className={labelClass}>성과</p>
                    <DashList items={project.achievements} />
                  </div>
                )}
              </div>
            </li>
        ))}
      </ol>

      {/* 포트폴리오 CTA — 프로젝트를 다 읽은 지점 */}
      {portfolio && (
        <div className="mt-6 md:grid md:grid-cols-12 md:gap-x-8 print:hidden">
          <a
            href={portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "accent" }), "gap-2 font-[family-name:var(--font-schibsted)] text-sm normal-case tracking-normal md:col-span-9 md:col-start-4 md:justify-self-start")}
          >
            포트폴리오에서 더 보기
            <FaArrowUpRightFromSquare className="text-sm" aria-hidden />
          </a>
        </div>
      )}
    </Section>
  );
}
