import type { Metadata } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-noto-sans-kr",
  fallback: [
    "Apple SD Gothic Neo",
    "Malgun Gothic",
    "Noto Sans KR",
    "sans-serif",
  ],
  preload: false,
});

const notoSerifKr = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-noto-serif-kr",
  fallback: ["Batang", "Noto Serif KR", "serif"],
  preload: false,
});

export const metadata: Metadata = {
  title: "MBTI 카드 테스트",
  description:
    "카드를 넘기며 나의 성향을 알아보는 한국어 MBTI 카드 테스트입니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${notoSansKr.variable} ${notoSerifKr.variable} h-full antialiased`}
    >
      <body className={`${notoSansKr.className} min-h-full`}>{children}</body>
    </html>
  );
}
