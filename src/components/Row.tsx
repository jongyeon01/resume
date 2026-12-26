import type { ReactNode } from "react";

/** 왼쪽 기간, 주황색 세로선, 오른쪽 내용. 경력·프로젝트·교육이 함께 쓴다 */
export default function Row({
  period,
  note,
  children,
}: {
  period: string;
  /** 기간 아래 한 줄(재직 형태) */
  note?: string;
  children: ReactNode;
}) {
  return (
    <article className="row">
      <div className="meta">
        {/* 두 조각으로 나눠야 좁은 칸에서 날짜 중간이 아니라 – 뒤에서 줄이 바뀐다 */}
        {period.split(" · ").map((range, i) => {
          const [start, end] = range.split(" – ");
          return (
            <p key={range}>
              {/* 휴대폰에서만 두 구간이 한 줄에 놓인다 */}
              {i > 0 && <span className="md:hidden print:hidden">· </span>}
              <span>{start} –</span> <span>{end}</span>
            </p>
          );
        })}
        {note && <p>{note}</p>}
      </div>
      <div className="body">{children}</div>
    </article>
  );
}

export function Tech({ items = [] }: { items?: string[] }) {
  if (!items.length) return null;
  // 이름 안과 구분점 앞은 NBSP라 줄바꿈이 구분점 뒤에서만 일어난다
  return (
    <p className="sub">
      {items.map((s) => s.replaceAll(" ", "\u00A0")).join("\u00A0· ")}
    </p>
  );
}

export function Points({ items = [] }: { items?: string[] }) {
  if (!items.length) return null;
  return (
    <ul>
      {items.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}
