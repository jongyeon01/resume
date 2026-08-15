/**
 * 사이트 절대 URL의 단일 출처 — /qr 페이지(QR 내용)가 쓴다.
 * portfolio 레포 `lib/site.ts`와 같은 3단 규칙.
 */
export const siteUrl =
  // ① 명시 설정이 언제나 이긴다(Vercel 밖 배포 시 이 변수 하나만 넣는다)
  process.env.NEXT_PUBLIC_SITE_URL ||
  // ② Vercel이 프로덕션 도메인을 자동 주입
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : // ③ 로컬 개발
      "http://localhost:3000");

// 배포에서 localhost로 굳으면 QR이 쓸모없어진다 — 빌드 로그에 남긴다
if (
  process.env.NODE_ENV === "production" &&
  siteUrl.startsWith("http://localhost")
) {
  console.warn(
    "[QR] siteUrl이 localhost다 — 배포처에 NEXT_PUBLIC_SITE_URL을 설정하라.",
  );
}
