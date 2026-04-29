import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "SEO Austin TX — Local SEO Agency for Google, Bing & AI Search",
    template: "%s | SEO Austin TX",
  },
  description:
    "Austin's top local SEO agency. We help local businesses rank higher on Google Maps, Google Search, and AI platforms like ChatGPT and Perplexity. 60-day performance guarantee.",
  keywords: ["local SEO Austin TX", "Austin SEO agency", "Google Maps optimization Austin", "AI search optimization", "Austin local SEO"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.className}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
