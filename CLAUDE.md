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
- 프리미엄 다크 스타일: 헤어라인(white/10) 보더, 카드·프로필은 더블 베젤(외피+동심원 radius), 버튼은 pill(주 CTA는 중첩 원형 아이콘), 모션은 `y:12` 페이드 + `cubic-bezier(0.32,0.72,0,1)`.
- 분위기 레이어: `body::before` 앰비언트 광원(드리프트 애니메이션) + `body::after` 필름 그레인, accent 강조는 `.text-gradient-accent`(이름·강조 단어·통계) — 셋 다 인쇄 시 제거/단색 폴백.
- 모션 토큰은 `src/lib/motion.ts`(EASE·staggerList·fadeUpItem) 공용. 카드 스포트라이트는 `SpotlightCard` 재사용. Skills는 비대칭 Bento(첫 카드 2칸), Projects 첫 카드는 Featured(2칸+`highlight` 성과 한 줄).
- 데이터 문자열의 `**키워드**`는 `renderAccent`(`src/lib/accent.tsx`)로 accent 강조 — summary·About 문단·프로젝트 설명에 적용.
- 폰트: 제목 Syne, 본문 Outfit (`layout.tsx`에서 next/font).
- 섹션 순서: 기본정보(Hero)→소개(01)→기술스택(02)→프로젝트(03)→경력(04)→교육(05). Hero는 프로필 이미지+가치 제안 헤드라인(`headlineLead/Trail`)+핵심 지표 스트립(`profile.stats`, `StatValue` 카운트업)+하단 단일 CTA(프로젝트 보기).
- 본문 섹션은 `Section.tsx` 래퍼(인덱스/라벨/디바이더) 재사용. 추가 시 index 증가.
- 애니메이션은 framer-motion. `"use client"` 필수.
- 인쇄(@media print): 다크→라이트 반전, `[style*="opacity/transform"]` 무력화로 모션 잔재 제거, `.print-hidden`으로 화면 전용 요소 숨김.
- 경로 별칭 `@/*` → `src/*`.
- 실제 내용은 `src/data/*.ts`의 플레이스홀더 직접 교체.

## 프로젝트 트리
```
src/
  app/           layout.tsx, page.tsx(섹션 조립), globals.css(테마·인쇄)
  components/    Hero, About, Skills, Projects, Experience, Education, Footer,
                 Section(공통 래퍼), SpotlightCard(커서 추적 카드),
                 StatValue(카운트업), PrintButton
  data/          profile, about, experiences, projects, skills, education(콘텐츠)
  lib/           motion.ts(공용 모션 토큰), accent.tsx(마커→accent 렌더)
public/          profile-placeholder.svg(프로필 이미지)
docs/            history.md(작업 기록)
```
