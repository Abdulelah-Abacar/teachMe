import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Arabic } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import { LevelProvider } from "@/contexts/level-context";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "علمني - تعلم اللغة الإنجليزية",
  description: "منصة تعليم اللغة الإنجليزية للناطقين بالعربية",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/GraduationCap.ico",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/GraduationCap.ico",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/GraduationCap.ico",
        type: "image/ico",
      },
    ],
    apple: "/GraduationCap.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LevelProvider>{children}</LevelProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
