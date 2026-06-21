import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Cinephilia — Movie Discovery",
  description: "Browse, search, and save your favorite films.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        <Header />
        {children}
        <footer className="border-t border-white/8 bg-[#0e0e0e] py-8 px-5 md:px-16">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-xs font-mono text-[#af8782]">Built for Jeevan — Cinephilia v1.0</p>
            <p className="text-xs font-mono text-[#353534]">Data from The Movie Database (TMDB)</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
