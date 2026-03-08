import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "200 YTT | Shanti Island — Школа Йоги",
  description: "5-дневная обучающая программа по йоге. Пранаяма, асаны, медитация, философия йоги. Начните свой путь трансформации.",
  keywords: "йога, обучение йоге, пранаяма, медитация, 200 YTT, Shanti Island",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
