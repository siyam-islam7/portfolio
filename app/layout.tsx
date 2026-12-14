import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Siyam | Full-Stack Web Developer",
  description: "Portfolio of Siyam, a full-stack web developer.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}