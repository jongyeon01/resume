# 이력서 섹션 재구성 설계

작성일: 2026-06-02

## 목표

이력서 섹션을 다음 순서로 재배치하고, 빠진 요소를 추가한다.

1. 기본정보 (프로필이미지 + 이름 + 자기소개 + 포트폴리오 링크 버튼)
2. 기술스택
3. 프로젝트
4. 경력
5. 교육

포트폴리오는 별도 섹션이 아니라 **기본정보(Hero) 안의 외부 링크 버튼**으로 처리한다. 클릭 시 새 탭으로 외부 URL로 이동한다.

## 최종 섹션 구조

| 순서 | 컴포넌트 | index | 내용 |
|---|---|---|---|
| 1 | `Hero` (기본정보) | 헤더(번호 없음) | 사각형 프로필이미지 + 이름·직함·자기소개 좌우 배치 + 포트폴리오 외부 링크 버튼 |
| 2 | `Skills` (기술스택) | `01` | 카테고리별 기술 스택 |
| 3 | `Projects` (프로젝트) | `02` | 내가 만든 결과물 카드 |
| 4 | `Experience` (경력) | `03` | 회사/기간/역할/성과 |
| 5 | `Education` (교육) | `04` | 학력/자격 |

## 컴포넌트별 변경

### Hero (기본정보) — 개편

- 레이아웃: 데스크톱 가로 2단(좌 이미지 / 우 텍스트), 모바일 세로 스택.
- 좌측: **사각형 프로필 이미지**. `rounded-sm` + accent 보더. 실제 파일은 추후 `public/`에 추가하므로 지금은 placeholder 박스(`next/image` 또는 div).
- 우측: 직함(POSITION) → 이름 → 자기소개 → 연락처.
- 연락처 줄: 이메일·GitHub 등과 **같은 줄에 포트폴리오 버튼** 배치.
  - `<a href={portfolioUrl} target="_blank" rel="noopener noreferrer">`
  - accent 보더 버튼 + `lucide-react`의 `ArrowUpRight` 아이콘.
  - `portfolioUrl`은 placeholder(`https://example.com`)로 두고 추후 교체.
- 기존 framer-motion 진입 애니메이션 유지.

### Skills / Projects / Experience / Education — index 재번호만

- Skills: 03 → 01
- Projects: 02 → 02 (유지)
- Experience: 01 → 03
- Education: 04 → 04 (유지)

각 컴포넌트의 `<Section index="..." />` 값만 변경. 내용 플레이스홀더는 그대로 둔다.

### page.tsx — 조립 순서 변경

```
PrintButton
main:
  Hero
  Skills
  Projects
  Experience
  Education
Footer
```

## 인쇄(@media print) 고려

- 포트폴리오 버튼은 외부 링크이므로 인쇄 시 URL 자체가 필요할 수 있으나, 종이 이력서에서는 링크 클릭이 불가하다. 버튼 텍스트("Portfolio")는 유지하되 별도 URL 노출 처리는 하지 않는다(YAGNI).
- 프로필 이미지는 인쇄 시 그대로 출력되도록 기존 print 색상 강제 규칙(`-webkit-print-color-adjust: exact`)을 따른다.

## 비목표 (YAGNI)

- 별도 Portfolio 섹션/컴포넌트 생성하지 않음.
- 실제 텍스트 내용·이미지 파일 채우기는 이번 범위 밖(플레이스홀더 유지).
- 코드 리팩터링(데이터 상수화 등)은 하지 않음.
