import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rameez Shaikh | Freelance Full-Stack Developer",
  description:
    "Explore websites, online stores and Android apps by Rameez Shaikh. See live projects, browse source code and get in touch about freelance work.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      style={{ "--font-jetbrains": "Menlo, monospace" } as React.CSSProperties}
    >
      <body>{children}</body>
    </html>
  );
}
