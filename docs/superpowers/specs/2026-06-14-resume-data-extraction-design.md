# resume 하드코딩 콘텐츠를 src/data/로 분리 설계

작성일: 2026-06-14

## 목표

resume 컴포넌트에 하드코딩된 콘텐츠(플레이스홀더)를 `src/data/`로 분리한다. portfolio가 이미 검증한 패턴(`interface` + `export const`)을 따르되, resume의 현재 마크업에 맞춘다.

UI·섹션 순서·디자인·애니메이션·인쇄 로직은 일절 변경하지 않는다. 컴포넌트는 하드코딩 값을 제거하고 `@/data/*`에서 import해 `.map()`으로 렌더한다.

## 생성할 데이터 파일 (`src/data/`)

| 파일 | 형태 | 필드 | 소비처 |
|---|---|---|---|
| `profile.ts` | 단일 객체 | `position`, `name`, `summary`, `contacts: { label, href }[]` | Hero, Footer(name) |
| `experiences.ts` | 배열 | `period`, `company`, `role`, `highlights: string[]` | Experience |
| `projects.ts` | 배열 | `title`, `description`, `tags: string[]`, 선택 `github?`, `demo?` | Projects |
| `skills.ts` | 배열 | `category`, `items: string[]` (형태 B, 중첩) | Skills |
| `education.ts` | 배열 | `period`, `school`, `degree` | Education |

### skills.ts — 형태 B (중첩) 확정

resume의 Skills는 아이콘 없는 텍스트 리스트라 평면배열+filter(portfolio 방식)가 불필요. 카테고리가 항목을 직접 품는 구조로 둔다.

```typescript
export interface SkillCategory {
  category: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  { category: "카테고리", items: ["스킬 항목"] },
];
```

소비 측은 `skillCategories.map(({ category, items }) => ... items.map(...))`로 filter 없이 렌더.

### profile.ts 형태

```typescript
export interface Contact {
  label: string;
  href: string;
}

export interface Profile {
  position: string;
  name: string;
  summary: string;
  contacts: Contact[];
}

export const profile: Profile = {
  position: "POSITION",
  name: "홍길동",
  summary: "한 줄 소개를 여기에 작성합니다.",
  contacts: [
    { label: "email@example.com", href: "mailto:email@example.com" },
    { label: "github.com/username", href: "https://github.com/username" },
  ],
};
```

## 컴포넌트 변경 (5개)

각 컴포넌트에서:
- 하드코딩된 플레이스홀더 JSX 제거
- 해당 데이터 import
- 배열 데이터는 `.map()`으로 반복 렌더 (현재 "1건만 표시 + TODO 반복" 주석을 실제 반복으로 대체)
- Hero는 `profile` 객체 필드 참조, Footer는 `profile.name` 참조

데이터 파일의 값은 현재 컴포넌트의 플레이스홀더를 **그대로 옮기기만** 한다(내용 작성 아님).

## 비목표 (YAGNI)

- 섹션 순서 재배치·포트폴리오 버튼·프로필 이미지 추가 (2026-06-02 설계는 별도 작업으로 보류)
- 디자인/애니메이션/인쇄 로직 변경
- 실제 콘텐츠 작성
- lucide 아이콘 등 새 의존성 추가

## 검증

- `npm run build` 타입·빌드 통과
- `npm run lint` 통과
- 화면 렌더 결과가 변경 전과 동일(플레이스홀더 그대로 표시)
