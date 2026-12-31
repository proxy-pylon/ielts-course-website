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
  title: "IELTS Daily",
  description: "Your daily dose of IELTS improvement",
  openGraph: {
    title: "IELTS Daily",
    description: "Your daily dose of IELTS improvement",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "IELTS Daily",
    description: "Your daily dose of IELTS improvement",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{if(localStorage.getItem("ielts-theme")==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${sourceSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col bg-[#fafafa] font-serif text-neutral-900 antialiased dark:bg-[#0a0a0a] dark:text-neutral-100">
        <AppProvider>
          <VocabProvider>
            <TopNav />
            <main className="flex-1">{children}</main>
            <footer className="border-t border-neutral-200/80 bg-white py-6 dark:border-neutral-800/80 dark:bg-[#0e0e0e]">
              <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-4 text-center sm:px-6">
                <p className="font-serif text-xs text-neutral-400 italic dark:text-neutral-500">
                  Your daily dose of IELTS improvement
                </p>
                <div className="flex items-center justify-center gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                  <Link
                    href="/about"
                    className="font-medium text-neutral-500 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
                  >
                    About
                  </Link>
                  <span
                    className="text-neutral-300 dark:text-neutral-700"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                  <Link
                    href="/resources"
                    className="font-medium text-neutral-500 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
                  >
                    Resources
                  </Link>
                  <span
                    className="text-neutral-300 dark:text-neutral-700"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                  <Link
                    href="/privacy"
                    className="font-medium text-neutral-500 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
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
