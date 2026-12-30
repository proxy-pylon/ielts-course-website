"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cloud, CloudOff, GraduationCap, Menu, X } from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { useVocab } from "@/components/providers/VocabProvider";
import { isAdminEmail } from "@/lib/auth/admin";
import { getMissedQuestionIds } from "@/lib/engine/mastery";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

export function TopNav() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {
    progress,
    isLoaded,
    user,
    authLoading,
    syncStatus,
    syncError,
    signOut,
  } = useProgress();
  const { cards, isLoaded: vocabLoaded } = useVocab();
  const missedCount = isLoaded
    ? getMissedQuestionIds(progress.attempts).length
    : 0;
  const vocabCount = vocabLoaded ? cards.length : 0;
  const showAdmin = isAdminEmail(user?.email);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinkClass = (active: boolean) =>
    cn(
      "inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm transition-colors",
      active
        ? "font-semibold text-neutral-950 dark:text-white"
        : "font-medium text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
    );

  const mobileLinkClass = (active: boolean) =>
    cn(
      "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors",
      active
        ? "bg-neutral-100 font-semibold text-neutral-950 dark:bg-neutral-800/80 dark:text-white"
        : "font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white"
    );

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200/80 bg-white/95 backdrop-blur dark:border-neutral-800/80 dark:bg-[#0e0e0e]/95">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-6">
          <Link
            href="/"
            aria-label="IELTS Practice Home"
            className="flex shrink-0 items-center gap-2.5 text-neutral-950 transition-opacity hover:opacity-80 dark:text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="font-serif text-base font-semibold tracking-tight">
              IELTS Practice
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 sm:flex">
            <Link href="/" className={navLinkClass(pathname === "/")}>
              Skills
            </Link>

            <Link
              href="/practice/all"
              className={navLinkClass(pathname === "/practice/all")}
            >
              Mixed
            </Link>

            <Link
              href="/review"
              className={navLinkClass(pathname === "/review")}
            >
              <span>Review</span>
              {missedCount > 0 && (
                <span className="font-sans text-xs font-medium text-neutral-400 tabular-nums dark:text-neutral-500">
                  {missedCount}
                </span>
              )}
            </Link>

            <Link
              href="/word-bank"
              className={navLinkClass(pathname === "/word-bank")}
            >
              <span>Word Bank</span>
              {vocabCount > 0 && (
                <span className="font-sans text-xs font-medium text-neutral-400 tabular-nums dark:text-neutral-500">
                  {vocabCount}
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

          {!authLoading &&
            (user ? (
              <div className="flex items-center gap-2.5">
                <span
                  className="hidden items-center gap-1.5 font-sans text-xs text-neutral-500 md:inline-flex dark:text-neutral-400"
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
                  className="cursor-pointer rounded-lg border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-600 transition-colors hover:border-neutral-400 hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-white"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className={cn(
                  "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                  pathname === "/login"
                    ? "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950"
                    : "border-neutral-200 bg-white text-neutral-800 hover:border-neutral-900 hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200 dark:hover:border-neutral-500 dark:hover:text-white"
                )}
              >
                Sign in
              </Link>
            ))}

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 sm:hidden dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white"
          >
            {mobileMenuOpen ? (
              <X className="h-4.5 w-4.5" />
            ) : (
              <Menu className="h-4.5 w-4.5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-neutral-200/80 bg-white px-4 py-3 sm:hidden dark:border-neutral-800/80 dark:bg-[#0e0e0e]"
        >
          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={mobileLinkClass(pathname === "/")}
            >
              <span>Skills</span>
            </Link>

            <Link
              href="/practice/all"
              onClick={() => setMobileMenuOpen(false)}
              className={mobileLinkClass(pathname === "/practice/all")}
            >
              <span>Mixed Practice</span>
            </Link>

            <Link
              href="/review"
              onClick={() => setMobileMenuOpen(false)}
              className={mobileLinkClass(pathname === "/review")}
            >
              <span>Review</span>
              {missedCount > 0 && (
                <span className="font-sans text-xs font-medium text-neutral-400 tabular-nums dark:text-neutral-500">
                  {missedCount}
                </span>
              )}
            </Link>

            <Link
              href="/word-bank"
              onClick={() => setMobileMenuOpen(false)}
              className={mobileLinkClass(pathname === "/word-bank")}
            >
              <span>Word Bank</span>
              {vocabCount > 0 && (
                <span className="font-sans text-xs font-medium text-neutral-400 tabular-nums dark:text-neutral-500">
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
          </div>
        </nav>
      )}
    </header>
  );
}
