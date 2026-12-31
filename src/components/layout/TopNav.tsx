"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cloud, CloudOff, Menu, X } from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { useVocab } from "@/components/providers/VocabProvider";
import { isAdminEmail } from "@/lib/auth/admin";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

export function TopNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [todayDate, setTodayDate] = useState("");
  const { user, authLoading, syncStatus, syncError, signOut } = useProgress();
  const { cards, isLoaded: vocabLoaded } = useVocab();
  const vocabCount = vocabLoaded ? cards.length : 0;
  const showAdmin = isAdminEmail(user?.email);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const formatted = new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(new Date());
    setTodayDate(formatted);
  }, []);

  const navLinkClass = (active: boolean) =>
    cn(
      "inline-flex shrink-0 items-center gap-1.5 px-2 py-1 font-sans text-[11px] tracking-[0.11em] uppercase transition-colors",
      active
        ? "font-semibold text-neutral-950 underline decoration-neutral-950 decoration-1 underline-offset-[6px] dark:text-white dark:decoration-white"
        : "font-medium text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
    );

  const mobileLinkClass = (active: boolean) =>
    cn(
      "flex items-center justify-between border-b border-neutral-200/80 py-3 font-sans text-xs tracking-[0.1em] uppercase transition-colors last:border-b-0 dark:border-neutral-800/80",
      active
        ? "font-semibold text-neutral-950 dark:text-white"
        : "font-medium text-neutral-600 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
    );

  const authControls = !authLoading && (
    <>
      {user ? (
        <div className="flex items-center gap-2.5">
          <span
            className="hidden items-center gap-1.5 font-sans text-[11px] text-neutral-500 md:inline-flex dark:text-neutral-400"
            title={
              syncStatus === "error"
                ? `Sync error: ${syncError ?? "Run supabase/schema.sql"}`
                : `Synced as ${user.email ?? "account"}`
            }
          >
            {syncStatus === "error" ? (
              <CloudOff className="h-3.5 w-3.5 text-neutral-400 dark:text-neutral-500" />
            ) : (
              <Cloud className="h-3.5 w-3.5 text-neutral-400 dark:text-neutral-500" />
            )}
            <span className="max-w-28 truncate">
              {user.email?.split("@")[0] ?? "Account"}
            </span>
          </span>
          <button
            type="button"
            onClick={() => void signOut()}
            className="cursor-pointer border border-neutral-300 bg-transparent px-2.5 py-1 font-sans text-[11px] font-medium tracking-[0.08em] text-neutral-700 uppercase transition-colors hover:border-neutral-950 hover:text-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-200 dark:hover:text-white"
          >
            Sign out
          </button>
        </div>
      ) : (
        <Link
          href="/login"
          className={cn(
            "border px-3 py-1 font-sans text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors",
            pathname === "/login"
              ? "border-neutral-950 bg-neutral-950 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950"
              : "border-neutral-900 bg-transparent text-neutral-950 hover:bg-neutral-950 hover:text-white dark:border-neutral-200 dark:text-neutral-100 dark:hover:bg-neutral-100 dark:hover:text-neutral-950"
          )}
        >
          Sign in
        </Link>
      )}
    </>
  );

  const mobileDrawer = mobileMenuOpen && (
    <nav
      aria-label="Mobile navigation"
      className="border-t border-neutral-200 bg-[#f9f8f4] px-4 py-2 sm:hidden dark:border-neutral-800 dark:bg-[#0d0d0d]"
    >
      <Link
        href="/"
        onClick={() => setMobileMenuOpen(false)}
        className={mobileLinkClass(pathname === "/")}
      >
        <span>Skills</span>
      </Link>

      <Link
        href="/word-bank"
        onClick={() => setMobileMenuOpen(false)}
        className={mobileLinkClass(pathname === "/word-bank")}
      >
        <span>Word Bank</span>
        {vocabCount > 0 && (
          <span className="font-sans text-[11px] font-medium text-neutral-400 tabular-nums dark:text-neutral-500">
            {vocabCount}
          </span>
        )}
      </Link>

      {showAdmin && (
        <Link
          href="/admin"
          onClick={() => setMobileMenuOpen(false)}
          className={mobileLinkClass(pathname === "/admin")}
        >
          <span>Admin</span>
        </Link>
      )}
    </nav>
  );

  if (isHome) {
    return (
      <header className="bg-[#f9f8f4] dark:bg-[#0d0d0d]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {/* Top Utility Strip: Date + Navigation & Auth */}
          <div className="flex h-11 items-center justify-between gap-3 border-b border-neutral-200/90 dark:border-neutral-800">
            <time className="font-sans text-[10px] font-medium tracking-[0.12em] text-neutral-500 uppercase sm:text-[11px] dark:text-neutral-400">
              {todayDate || "\u00A0"}
            </time>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <nav className="hidden items-center gap-1 sm:flex">
                <Link href="/word-bank" className={navLinkClass(false)}>
                  <span>Word Bank</span>
                  {vocabCount > 0 && (
                    <span className="font-sans text-[11px] font-normal text-neutral-400 tabular-nums dark:text-neutral-500">
                      ({vocabCount})
                    </span>
                  )}
                </Link>

                {showAdmin && (
                  <Link href="/admin" className={navLinkClass(false)}>
                    Admin
                  </Link>
                )}
              </nav>

              <ThemeToggle />
              {authControls}

              <button
                type="button"
                onClick={() => setMobileMenuOpen((open) => !open)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                className="flex h-8 w-8 cursor-pointer items-center justify-center text-neutral-700 transition-colors hover:text-neutral-950 sm:hidden dark:text-neutral-300 dark:hover:text-white"
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {mobileDrawer}

          {/* Centered Broadsheet Masthead */}
          <div className="py-5 text-center sm:py-7">
            <Link
              href="/"
              aria-label="IELTS Daily Home"
              className="inline-block font-display text-4xl font-bold tracking-tight text-neutral-950 transition-opacity hover:opacity-80 sm:text-5xl dark:text-[#eceae4]"
            >
              IELTS Daily
            </Link>
          </div>

          {/* Signature Double Broadsheet Rule */}
          <div className="border-b-2 border-neutral-950 pb-[3px] dark:border-neutral-200">
            <div className="border-b border-neutral-300 dark:border-neutral-700" />
          </div>
        </div>
      </header>
    );
  }

  // Compact sticky editorial bar on inner pages (maximises room for practice & reading)
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-900/15 bg-[#f9f8f4]/95 backdrop-blur dark:border-neutral-800 dark:bg-[#0d0d0d]/95">
      <div className="mx-auto flex h-13 max-w-5xl items-center justify-between gap-2 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-6">
          <Link
            href="/"
            aria-label="IELTS Daily Home"
            className="shrink-0 font-display text-xl font-bold tracking-tight text-neutral-950 transition-opacity hover:opacity-80 dark:text-[#eceae4]"
          >
            IELTS Daily
          </Link>

          <nav className="hidden items-center gap-2 sm:flex">
            <Link href="/" className={navLinkClass(pathname === "/")}>
              Skills
            </Link>

            <Link
              href="/word-bank"
              className={navLinkClass(pathname === "/word-bank")}
            >
              <span>Word Bank</span>
              {vocabCount > 0 && (
                <span className="font-sans text-[11px] font-normal text-neutral-400 tabular-nums dark:text-neutral-500">
                  ({vocabCount})
                </span>
              )}
            </Link>

            {showAdmin && (
              <Link
                href="/admin"
                className={navLinkClass(pathname === "/admin")}
              >
                Admin
              </Link>
            )}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          {authControls}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="flex h-8 w-8 cursor-pointer items-center justify-center text-neutral-700 transition-colors hover:text-neutral-950 sm:hidden dark:text-neutral-300 dark:hover:text-white"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {mobileDrawer}
    </header>
  );
}
