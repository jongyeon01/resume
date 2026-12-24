"use client";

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

  // 라벨은 CSS가 고른다. 서버는 테마를 몰라 상태로 렌더하면 하이드레이션이 어긋난다
  return (
    <button type="button" onClick={toggle} className="tool">
      <span className="dark:hidden">다크 모드</span>
      <span className="hidden dark:inline">라이트 모드</span>
    </button>
  );
}
