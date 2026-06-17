# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요
Next.js 16 App Router + React 19 + Tailwind v4 기반 1페이지 개발자 이력서. 브라우저 인쇄(A4) PDF 출력 전제.

## 개발 명령어
- `npm run dev` 개발 서버
- `npm run build` / `npm start` 빌드·실행
- `npm run lint` ESLint (eslint-config-next)

## 핵심 원칙
- 다크 테마 + accent `#f17400`. 색·폰트는 `globals.css` CSS 변수와 `@theme inline`으로 관리.
- 폰트: 제목 Syne, 본문 Outfit (`layout.tsx`에서 next/font).
- 섹션 순서: 기본정보(Hero)→소개(01)→기술스택(02)→프로젝트(03)→경력(04)→교육(05). Hero는 프로필 이미지+포트폴리오 외부링크 버튼 포함.
- 본문 섹션은 `Section.tsx` 래퍼(인덱스/라벨/디바이더) 재사용. 추가 시 index 증가.
- 애니메이션은 framer-motion. `"use client"` 필수.
- 인쇄(@media print): 다크→라이트 반전, 노이즈 제거, `[style*="opacity/transform"]` 무력화로 모션 잔재 제거, `.print-hidden`으로 화면 전용 요소 숨김.
- 경로 별칭 `@/*` → `src/*`.
- 실제 내용은 `src/data/*.ts`의 플레이스홀더 직접 교체.

## 프로젝트 트리
```
src/
  app/           layout.tsx, page.tsx(섹션 조립), globals.css(테마·인쇄)
  components/    Hero, About, Skills, Projects, Experience, Education, Footer,
                 Section(공통 래퍼), PrintButton(window.print)
  data/          profile, about, experiences, projects, skills, education(콘텐츠)
public/          profile-placeholder.svg(프로필 이미지)
docs/            history.md(작업 기록)
```
