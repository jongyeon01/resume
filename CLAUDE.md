# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요
Next.js 16 App Router + React 19 + Tailwind v4 기반 1페이지 프로덕트 엔지니어 이력서.

## 개발 명령어
- `npm run dev` 개발 서버
- `npm run build` / `npm start` 빌드·실행
- `npm run lint` ESLint (eslint-config-next)

## 핵심 원칙
- 다크 테마(bg `#121212`·text `#fafafa`·muted `#828282`) + accent `#e8863a` — **portfolio 프로젝트와 동일 토큰**, 바꿀 땐 양쪽 함께. 색·폰트는 `globals.css` CSS 변수와 `@theme inline`으로 관리하고 그라디언트·글로우도 `color-mix`로 accent 토큰에서 파생(하드코딩 hex 금지).
- 프리미엄 다크 스타일: 헤어라인 보더 + 여백으로 구획. 프레임·베젤은 쓰지 않고, Hero 프로필도 라운드 마스크(`rounded-[1.5rem]`)만 둔다.
- 분위기 레이어: `body::before` 앰비언트 광원(정적), accent 강조는 `.text-gradient-accent`(이름·강조 단어·통계).
- **공통 행 골격(전 본문 섹션 동일)**: `divide-y divide-border` 리스트(행 사이에만 선, 위·아래 끝선 없음) + 각 행 `grid gap-x-8 py-8 md:grid-cols-12 md:py-10` — 좌측 메타 `col-span-3`(mono `tabular-nums` 기간 + 사각 accent 태그 `rounded-[5px] border-accent/25 bg-accent/[0.07]`) / 우측 본문 `col-span-9`(굵은 제목 + muted 서브라인 + 설명 `max-w-[62ch]`). About=문단만(태그·구분선 없음), Skills=**유일한 예외** — `<dl>` 2열 헤어라인 그리드(`border-t` + 셀 `border-b` 유지, `md:border-l`로 열 사이 세로선·개수가 홀수면 첫 칸이 윗줄 전체(`md:col-span-2`), 카테고리 accent / 기술 세로 목록, 숙련도는 글자 위계: 주력=굵게·학습 중=muted 폰트(라벨 없음), 게이지 없음), Projects=`<ol>`(`01` 번호+개발 기간(`period?`)/로고(`logo?`, public 경로, 제목 좌측 32/40px 라운드 마스크·장식 `alt=""`)+제목→highlight→핵심 기술(`skills?`, 아래 Experience 항목의 공통 규칙)→핵심 가치(`value?`, 라벨+문장)→설명(`string[]` 대시 목록, `text-[15px] sm:text-base`로 한 단계 크게)→성과(`achievements?`, 라벨+대시 목록), 빈 필드는 생략, 태그 없음, 전 항목 동일 위계, 목록 뒤 포트폴리오 CTA — `buttonVariants` accent·본문 글꼴(mono 해제)·본문 칸(`md:col-start-4`) 정렬, 주소는 `profile.contacts`의 Portfolio, 인쇄 숨김), Experience=기간+재직형태/회사·성과 목록, Education=기간+학위/학교·전공.
- 폭은 `Section`의 `max-w-5xl` **한 곳**에서 결정 — Hero·Footer도 같은 값이라 페이지 전체가 좌측 정렬 축 하나를 공유하고, 우측 SideNav 밴드(x≥1285 @1440px)와 겹치지 않는다. 개별 컴포넌트에 `max-w`를 따로 두지 않는다.
- 헤어라인은 `border-border`(globals.css `--color-border`, 0.14) 단일 토큰 — `white/10`·`white/[0.08]` 임의값을 쓰지 않는다. 태그·배지는 pill 금지(사각 `rounded-[5px]`), 기술 스택 나열은 `·`로 이은 플레인 라벨.
- Experience는 좌측 기간+재직형태 태그 / 우측 회사·`직무 · 직책`, 성과는 점 마커(연결선 없음)와 함께 `기간 → 제목 → 직책(role?) → 핵심 기술(skills?) → 설명(`string[]`, `-` 대시 목록·`\n` 줄바꿈·62ch)`. 우측 정렬 텍스트는 SideNav와 겹치므로 쓰지 않는다. **핵심 기술(Projects·Experience 공통)**: 제목 바로 아래 한 줄, 본문 글꼴 `text-[13px] font-medium text-text-muted`(mono·uppercase 금지 — Next.js·npm 같은 고유 표기가 깨짐), `·` 구분·이름 안과 구분점 앞 공백은 NBSP(` `)라 줄바꿈은 `·` 뒤에서만. `skills`는 **핵심만 5개 이내**(언어·프레임워크·데이터/백엔드 위주, 스타일링·모니터링·분석 도구 제외 — 전체 목록은 포트폴리오).
- 데이터 문자열의 `**키워드**`는 `renderAccent`(`src/lib/accent.tsx`)로 accent 강조 — Hero headline·summary·About 문단·프로젝트 설명에 적용. 섹션 제목 `headingLead`도 같은 마커를 지원(두 번째 인자로 `text-gradient-accent` 전달).
- 폰트: 제목·본문 모두 Schibsted Grotesk 단일(`layout.tsx`의 next/font, `--font-schibsted`를 body에 적용 — 제목에 폰트 클래스를 따로 두지 않는다). Syne·Outfit은 일부 알파벳 글리프가 잘려 교체. 기간·라벨용 `font-mono`(시스템 모노)는 별개로 유지. 작은 muted 라벨(지표·SideNav·태그·Footer 링크)은 색을 밝히지 않고 `font-medium`으로 가독성 확보(§15). 읽어야 할 본문 설명(About 문단·Projects·Experience 설명 목록·Education 전공)은 **`text-text-body` 토큰**(globals.css `--color-text-body` = text 80% `color-mix`, 인쇄 시 자동 반전) — 새 설명 텍스트도 이 토큰을 쓰고 `text-text/80` 같은 임의 투명도는 쓰지 않는다. 기간·직무·스택 같은 메타는 `text-text-muted`.
- 섹션 순서: 기본정보(Hero)→소개(01)→기술스택(02)→프로젝트(03)→경력(04)→교육(05). Hero는 프로필 이미지+이름·직무 태그 한 줄(`profile.name` 굵게 + `position` 사각 태그 — PDF 첫 장 신원 표시는 이 줄이 담당)+가치 제안 헤드라인(`headline`, 이름 없이 한 문장·`**불편함**`·`**제품**` 마커를 `renderAccent(…, "text-gradient-accent")`로 강조 — 글로우(drop-shadow)는 눈부심 때문에 제거, 다시 넣지 않는다)+요약 한 줄(`summary`). 지표 스트립은 제거 — 숫자는 Experience 성과에서만 말한다.
- 본문 섹션은 `Section.tsx` 래퍼("01 라벨" 헤더) 재사용 — 섹션 구분선은 두지 않는다(여백만으로 구획). `<Section id>`만 넘기면 index·label은 레지스트리에서 조회. 큰 제목은 `SectionHeading`(`headingLead/Accent/Trail`) 공용.
- 섹션 메타(id·index·label)는 `src/data/section.ts`의 `sections` 레지스트리 **단일 출처** — `Section` 헤더·`SideNav`가 함께 참조. 섹션 추가 시 이 배열 한 곳만 갱신. `Section`의 `id` prop은 이 배열에서 파생된 리터럴 유니온이라 오타는 빌드 타임에 잡힘.
- 더블 베젤 카드는 전 구간에서 제거됐다 — Hero 프로필 포함 어디에도 카드·프레임을 두지 않고 헤어라인+여백으로만 구획한다.
- 우측 사이드 네비(`SideNav`, 데스크톱): 판 없는 플레인 라벨(전 섹션 배경이 검정이라 별도 머티리얼 불필요). 인덱스+라벨 상시 노출, 현재 섹션만 accent+대시 강조. IntersectionObserver 스크롤스파이. 섹션 목록은 위 `sections` 레지스트리 공유.
- 애니메이션 없음 — 등장 모션·카운트업·framer-motion 의존성 전부 제거. 인터랙션은 hover·press CSS 트랜지션만. 스크롤은 Lenis(`SmoothScroll`, reduced-motion 시 미기동·CSS 폴백). `"use client"`는 SideNav·BackToTop·SmoothScroll·PrintButton·CopyEmailButton만.
- 접근성: 인터랙티브 요소(SideNav·Footer 링크)에 `active:` 눌림+`focus-visible:` 링. 모션 줄이기는 globals.css 미디어쿼리로 대응. 장식 카드엔 press 미부여.
- 경로 별칭 `@/*` → `src/*`.
- 지식 정리: **얻은 지식(재사용할 판단·원칙)은 Obsidian 볼트(`~/obsidian/resume`)에**, **트러블슈팅(증상·원인·해결)은 Notion에** 정리한다. Obsidian은 원자 노트+링크(문장형 제목), Notion은 페이지 단위.
- 실제 내용은 `src/data/*.ts`의 플레이스홀더 직접 교체. Footer는 번호 없는 Contact 블록(라벨→굵은 헤드라인 `profile.footerHeadline`[앞,accent,뒤] / `lg`부터 우측에 `CopyEmailButton`(accent, 클릭 시 클립보드·2초 "복사됨")>`PrintButton`(outline) 위계) + 하단 바(`profile.contacts` 외부 링크 / ©). 인쇄 시 Contact 블록·링크는 숨기고 하단 바 한 줄(3rem)만 남음. `06` 정식 섹션으로 만들지 않는다(SideNav 미포함) — 아이콘은 react-icons(fa6·si), Footer의 `contactIcons` 맵이 label로 매핑(없는 라벨은 텍스트만).
- 모바일·태블릿(`lg` 미만)은 `BackToTop` 플로팅 버튼(#top 앵커)이 SideNav 대체.
- 버튼은 `components/ui/button.tsx`의 `buttonVariants`(shadcn **패턴만** — cva+`cn()`, shadcn 본체·radix·components.json 없음. shadcn `--accent`가 무채색 hover 틴트라 이 팔레트와 토큰 이름이 충돌해 `npx shadcn add`는 쓰지 않는다). variant는 accent 예산 등급 `accent`(틴트) / `outline` / `bare`, 링크에는 `className={buttonVariants(...)}`. `cn()`은 `lib/utils.ts`.
- `not-found.tsx`: 404 라벨 → 굵은 제목 → muted 설명 → `buttonVariants()` HOME — portfolio와 동일 구성.
- `/qr`(`app/qr/page.tsx`): 이력서 URL QR — Server Component에서 `qrcode`로 빌드 타임 SVG(클라이언트 JS 0), URL은 `lib/site.ts`의 `siteUrl`(`NEXT_PUBLIC_SITE_URL` → Vercel 주입 → localhost) 단일 출처. 흰 카드+검은 모듈은 스캔 신뢰성 우선 예외. UI(라벨→카드→outline 버튼)는 portfolio `/qr`과 동일. `robots noindex`.
- PDF 저장은 라이브러리 없이 브라우저 인쇄(`PrintButton`의 `window.print()`) — 지면 스타일은 globals.css `@media print`가 `:root` 색 변수를 라이트 팔레트로 덮어 전체 반전. 배경 의존 스타일(`.text-gradient-accent`)은 단색 폴백, 고정 요소(SideNav·BackToTop·버튼 자신)는 `print:hidden`. 배경색은 브라우저가 인쇄에서 생략하므로 `print-color-adjust: exact`로 강제. **`white/20` 같은 하드코딩 색은 변수를 경유하지 않아 인쇄에서 반전되지 않으니 반드시 토큰(`text-text-muted`·`bg-border`)을 쓴다.** 지면 분할은 `main > section { break-before: page }` — 섹션마다 새 페이지, Hero만 예외(`:first-child`). 섹션 안에서는 `li`·제목 `break-inside: avoid`, 제목 `break-after: avoid`, 섹션 라벨 `print:break-after-avoid`로 행 잘림·제목 고아 방지. Footer는 마지막 장 하단 고정 — 마지막 섹션 `min-height: calc(100vh - footer 높이 - 2px)`(인쇄 시 100vh = 지면 1장, footer 높이는 globals.css에서 3rem 고정). 화면용 큰 여백은 `print:` 변형(`Section`·`SectionHeading`·각 행 `print:py-4`)으로 압축 — 인쇄 여백 조정은 이 공용 컴포넌트에서 한다.

## 프로젝트 트리
```
src/
  app/           layout.tsx, page.tsx(섹션 조립), globals.css(테마), qr/page.tsx(URL QR),
                 not-found.tsx(404)
  components/    Hero, About, Skills, Projects, Experience, Education, Footer,
                 Section(공통 래퍼), SectionHeading(큰 제목), SideNav(우측 네비),
                 BackToTop(모바일 플로팅 TOP 버튼), SmoothScroll(Lenis 기동),
                 PrintButton(PDF 저장)·CopyEmailButton(이메일 복사), ui/button.tsx(buttonVariants)
  data/          profile, about, experiences, projects, skills, education(콘텐츠),
                 section(SectionHeading 타입 + sections 레지스트리)
  lib/           accent.tsx(마커→accent 렌더), site.ts(siteUrl 단일 출처), utils.ts(cn)
public/          profile.jpg(프로필 이미지)
docs/            history.md(작업 기록)
```
