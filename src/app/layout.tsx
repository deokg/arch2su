import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "건축사 사무소 이수 — 실용적이고 합리적인 설계",
    template: "%s | 건축사 사무소 이수",
  },
  description:
    "200+ 설계 경험의 이재길 건축사. 설계공모·숙박·상가·주택·리모델링까지 — 건물의 이쁜 곳에만 치중하지 않는, 실용적이고 합리적인 설계를 추구합니다.",
  keywords: [
    "건축사 사무소 이수",
    "이재길 건축사",
    "울산 건축사",
    "설계공모",
    "숙박시설 설계",
    "상가 설계",
    "주택 설계",
    "리모델링 설계",
    "arch2su",
  ],
  authors: [{ name: "건축사 사무소 이수" }],
  openGraph: {
    title: "건축사 사무소 이수 — 실용적이고 합리적인 설계",
    description:
      "200+ 설계 경험. 설계공모·숙박·상가·주택·리모델링 5개 분야 특화 건축사사무소.",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full bg-cream text-charcoal-900">
        {children}
      </body>
    </html>
  );
}
