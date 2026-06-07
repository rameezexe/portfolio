import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rameez Shaikh — developer · security + apps",
  description:
    "Console-themed portfolio of Rameez Shaikh. Projects: Kitten Buddy, a local RAG codebase assistant, a Wazuh SIEM home lab, and the PPSA TB app.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <body className="crt-overlay antialiased">{children}</body>
    </html>
  );
}
