import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mina Atelier | Interactive Portfolio",
  description: "A one-page interactive portfolio built with Next.js."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
