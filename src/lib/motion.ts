/**
 * 공용 모션 토큰 — 모든 전환이 동일한 이징·리듬을 공유하도록 한 곳에서 관리.
 */
export const EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

/** 그리드·리스트 컨테이너용: 자식을 80ms 간격으로 순차 등장시킨다. */
export const staggerList = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

/** staggerList의 자식 아이템용 페이드업. */
export const fadeUpItem = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};
