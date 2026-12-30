import type { Metadata } from "next";
import Link from "next/link";
import { AppProvider } from "@/components/providers/AppProvider";
import { VocabProvider } from "@/components/providers/VocabProvider";
import { TopNav } from "@/components/layout/TopNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "IELTS Practice",
  description:
    "Targeted IELTS practice for True/False/Not Given, Yes/No/Not Given, Grammar, Punctuation, Linking Words, and Vocabulary.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#fafafa] font-sans text-neutral-900 antialiased">
        <AppProvider>
          <VocabProvider>
            <TopNav />
            <main className="flex-1">{children}</main>
            <footer className="border-t border-neutral-200/80 bg-white py-5">
              <div className="mx-auto flex max-w-5xl items-center justify-between px-4 text-xs text-neutral-500 sm:px-6">
                <span>IELTS Practice</span>
                <div className="flex items-center gap-4">
                  <Link
                    href="/about"
                    className="font-medium text-neutral-500 transition-colors hover:text-neutral-950 hover:underline"
                  >
                    About
                  </Link>
                  <Link
                    href="/privacy"
                    className="font-medium text-neutral-500 transition-colors hover:text-neutral-950 hover:underline"
                  >
                    Privacy Policy
                  </Link>
                </div>
              </div>
            </footer>
          </VocabProvider>
        </AppProvider>
      </body>
    </html>
  );
}
