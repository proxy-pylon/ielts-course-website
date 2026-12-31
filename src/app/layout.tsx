import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Playfair_Display, Source_Serif_4 } from "next/font/google";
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

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["normal", "italic"],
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
      className={`${inter.variable} ${sourceSerif.variable} ${playfair.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col bg-[#f9f8f4] font-serif text-[#121212] antialiased dark:bg-[#0d0d0d] dark:text-[#eceae4]">
        <AppProvider>
          <VocabProvider>
            <TopNav />
            <main className="flex-1">{children}</main>
            <footer className="mt-12 bg-[#f9f8f4] pb-8 pt-1 dark:bg-[#0d0d0d]">
              <div className="mx-auto max-w-5xl px-4 sm:px-6">
                <div className="border-t-2 border-neutral-900 pt-[3px] dark:border-neutral-200">
                  <div className="border-t border-neutral-300 pt-6 dark:border-neutral-700">
                    <div className="flex flex-col items-center gap-2.5 text-center">
                      <p className="font-display text-sm text-neutral-500 italic dark:text-neutral-400">
                        Your daily dose of IELTS improvement
                      </p>
                      <div className="flex items-center justify-center gap-3 font-sans text-[11px] font-medium tracking-[0.12em] text-neutral-500 uppercase dark:text-neutral-400">
                        <Link
                          href="/about"
                          className="transition-colors hover:text-neutral-950 dark:hover:text-neutral-100"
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
                          className="transition-colors hover:text-neutral-950 dark:hover:text-neutral-100"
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
                          className="transition-colors hover:text-neutral-950 dark:hover:text-neutral-100"
                        >
                          Privacy Policy
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </footer>
          </VocabProvider>
        </AppProvider>
      </body>
    </html>
  );
}
