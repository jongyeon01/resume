"use client";

import { Moon, Sun } from "./icons";

export default function ThemeToggle() {
  function toggle() {
    const next =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // 저장이 막혀도 이번 화면의 전환은 유지한다
    }
  }

  // 아이콘과 이름은 CSS가 고른다. 서버는 테마를 몰라 상태로 렌더하면 하이드레이션이 어긋난다.
  // aria-label을 넣으면 테마에 따라 바뀌는 이름을 덮어쓰므로 쓰지 않는다
  return (
    <button
      type="button"
      onClick={toggle}
      className="tool"
      title="화면 색 바꾸기"
    >
      <Moon className="dark:hidden" />
      <span className="sr-only dark:hidden">다크 모드로 바꾸기</span>
      <Sun className="hidden dark:block" />
      <span className="sr-only hidden dark:inline">라이트 모드로 바꾸기</span>
    </button>
  );
}
