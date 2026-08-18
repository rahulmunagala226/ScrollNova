import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ScrollNova — Turn Your Scroll Into Your Skill Path",
  description:
    "ScrollNova is an AI-powered platform that converts your passive social-media scrolling into structured skill pathways, knowledge gap analysis, and career match insights.",
  keywords: ["learning", "AI", "TikTok", "skills", "career", "edtech"],
  openGraph: {
    title: "ScrollNova",
    description: "Turn your scroll into your skill path.",
    type: "website",
  },
};

import { AppStateProvider } from "@/store/store-context";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} dark h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#030308] text-[#f4f4f9]">
        <AppStateProvider>
          {children}
        </AppStateProvider>
      </body>
    </html>
  );
}
