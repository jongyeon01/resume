"use client";

/** 브라우저 인쇄 대화상자의 "PDF로 저장"을 쓴다. 지면 모양은 globals.css의 @media print가 정한다 */
export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="tool">
      PDF 저장
    </button>
  );
}
