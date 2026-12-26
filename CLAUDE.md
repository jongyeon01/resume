# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요
Next.js 16 App Router + React 19 + Tailwind v4 기반 1페이지 프로덕트 엔지니어 이력서.

## 개발 명령어
- `npm run dev` 개발 서버
- `npm run build` / `npm start` 빌드·실행
- `npm run lint` ESLint (eslint-config-next)
- `npm run pdf` 빌드 후 로컬 Chrome으로 `public/resume.pdf` 생성

## 핵심 원칙
- 디자인 기준은 `../bankan-brand/docs/resume/RESUME-DESIGN-SPEC.md`(시안 A). 바꿀 때는 규격을 먼저 고친다.
- 색·글꼴 토큰은 `src/app/design-tokens.css`이며 `bankan-brand/tokens/design-tokens.css`의 복사본이다. 직접 고치지 않는다. 구분선 색만 `globals.css`의 `--web-line`. 색은 토큰을 거쳐야 다크 모드와 인쇄에서 함께 바뀐다.
- 글꼴: 본문 Pretendard(npm), 섹션 제목 Newsreader(next/font, `opsz` 축 포함).
- 주황색은 직함, 기간과 내용 사이 1px 세로선, 링크 아이콘·hover·포커스에만 쓴다. 그라데이션, 배경 빛, 등장 효과, 둥근 모서리는 쓰지 않는다.
- 배치 CSS는 `globals.css`의 `@layer components` 한 곳에 있다. 기간+세로선+내용은 `Row`를 재사용한다.
- 섹션 순서: 첫 화면 → About → Experience → Projects → Skills → Education. 제목은 영문만.
- 기본은 밝은 화면이다. 시스템 설정은 따르지 않고 `ThemeToggle`로 고른 값만 `localStorage`에 남긴다. 상단 버튼은 아이콘이며, 화면 전환 아이콘은 누르면 바뀔 화면을 나타낸다.
- 연락처는 상단에만 둔다. 화면은 아이콘만, PDF는 아이콘과 주소를 함께 보인다. 이메일은 복사만 하고 메일 앱을 열지 않는다. 아이콘은 라이브러리 없이 `icons.tsx`에 SVG로 둔다. 맨 위로 버튼(`.to-top`)은 CSS sticky라 스크립트가 없고, 한 화면 내린 뒤부터 보인다.
- PDF는 미리 만든 `public/resume.pdf`를 바로 내려받는다. **내용이나 인쇄 규칙을 바꾸면 `npm run pdf`로 다시 만들어 함께 커밋한다.** `@media print`는 레이어 밖에 두어 화면 규칙을 이기고, 항상 밝은 색으로 바꾼다. 본문 9.4pt, **2쪽**. 내용을 고치면 쪽수를 다시 확인한다.
- 내용은 `src/data/*.ts`에서만 고친다. 기간은 `시작 – 끝`(en dash)으로 쓴다. `Row`가 이 구분자로 나눈다. 개발과 운영처럼 구간이 둘이면 ` · `로 잇는다. 프로젝트 기간과 수치는 포트폴리오와 같아야 한다.
- 프로젝트·경력의 `skills`는 핵심만 5개 이내. 전체 목록은 포트폴리오가 맡는다.
- `/qr`은 `lib/site.ts`의 `siteUrl`(`NEXT_PUBLIC_SITE_URL` → Vercel 주입 → localhost)을 쓴다. 스캔을 위해 흰 바탕을 유지한다.
- 경로 별칭 `@/*` → `src/*`.
- 지식 정리: **얻은 지식(재사용할 판단·원칙)은 Obsidian 볼트(`~/obsidian/resume`)에**, **트러블슈팅(증상·원인·해결)은 Notion에** 정리한다. Obsidian은 원자 노트+링크(문장형 제목), Notion은 페이지 단위.

## 프로젝트 트리
```
src/
  app/           layout.tsx, page.tsx(섹션 조립), globals.css(배치·인쇄), design-tokens.css(토큰 복사본),
                 qr/page.tsx, not-found.tsx
  components/    Hero, About, Experience, Projects, Skills, Education, Footer,
                 Section(제목), Row(기간+세로선+내용, Tech·Points), EditorialLink, icons,
                 ThemeToggle, CopyEmailButton
  data/          profile, about, experiences, projects, skills, education
  lib/           site.ts(siteUrl)
scripts/         make-pdf.mjs(PDF 생성)
docs/            history.md(작업 기록, git 제외)
```
