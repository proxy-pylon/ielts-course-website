import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Source_Serif_4 } from "next/font/google";
import { AppProvider } from "@/components/providers/AppProvider";
import { VocabProvider } from "@/components/providers/VocabProvider";
import { TopNav } from "@/components/layout/TopNav";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "IELTS Practice",
  description:
    "Targeted IELTS practice for Listening, Reading, Writing, Grammar, and Vocabulary.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#fafafa] font-serif text-neutral-900 antialiased">
        <AppProvider>
          <VocabProvider>
            <TopNav />
            <main className="flex-1">{children}</main>
            <footer className="border-t border-neutral-200/80 bg-white py-5">
              <div className="mx-auto flex max-w-5xl items-center justify-center gap-3 px-4 text-xs text-neutral-500 sm:px-6">
                <Link
                  href="/about"
                  className="font-medium text-neutral-500 transition-colors hover:text-neutral-950"
                >
                  About
                </Link>
                <span className="text-neutral-300" aria-hidden="true">
                  ·
                </span>
                <Link
                  href="/privacy"
                  className="font-medium text-neutral-500 transition-colors hover:text-neutral-950"
                >
                  Privacy Policy
                </Link>
              </div>
            </footer>
          </VocabProvider>
        </AppProvider>
      </body>
    </html>
  );
}
