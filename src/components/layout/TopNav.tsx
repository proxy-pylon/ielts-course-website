"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cloud, CloudOff, GraduationCap } from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { useVocab } from "@/components/providers/VocabProvider";
import { isAdminEmail } from "@/lib/auth/admin";
import { getMissedQuestionIds } from "@/lib/engine/mastery";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

export function TopNav() {
  const pathname = usePathname();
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

  const navLinkClass = (active: boolean) =>
    cn(
      "inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1.5 text-sm transition-colors sm:px-2.5",
      active
        ? "font-semibold text-neutral-950 dark:text-white"
        : "font-medium text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
    );

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200/80 bg-white/95 backdrop-blur dark:border-neutral-800/80 dark:bg-[#0e0e0e]/95">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3 sm:gap-6">
          <Link
            href="/"
            aria-label="IELTS Practice Home"
            className="flex shrink-0 items-center gap-2.5 text-neutral-950 transition-opacity hover:opacity-80 dark:text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="hidden font-serif text-base font-semibold tracking-tight sm:inline">
              IELTS Practice
            </span>
          </Link>

          <nav className="flex items-center gap-0.5 overflow-x-auto sm:gap-1">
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
              <span className="sm:hidden">Words</span>
              <span className="hidden sm:inline">Word Bank</span>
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
        </div>
      </div>
    </header>
  );
}
