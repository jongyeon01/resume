/**
 * 공용 모션 토큰 — 모든 전환이 동일한 이징·리듬을 공유하도록 한 곳에서 관리.
 */
export const EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

/** 섹션 본문 공용 등장 모션 — 뷰포트 진입 시 통 페이드업(1회) */
export const revealUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: EASE },
};
