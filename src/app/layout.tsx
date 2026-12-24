import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

// opsz(광학 크기) 축은 기본으로 빠진다. 없으면 큰 제목도 본문용 뭉툭한 자형으로 나온다
const newsreader = Newsreader({
  axes: ["opsz"],
  subsets: ["latin"],
  variable: "--font-newsreader",
});

export const metadata: Metadata = {
  title: "김종연 이력서",
  description: "프로덕트 엔지니어 이력서",
};

// 기본은 밝은 화면이고 직접 고른 값만 되살린다. 시스템 설정은 따르지 않는다(이력서 규격)
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 위 스크립트가 하이드레이션 전에 data-theme을 바꾸므로 이 요소만 경고를 끈다
    <html
      lang="ko"
      data-theme="light"
      className={newsreader.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      {/* 브라우저 확장이 하이드레이션 전에 body 속성을 바꾸는 경우가 있어 이 요소만 경고를 끈다 */}
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
