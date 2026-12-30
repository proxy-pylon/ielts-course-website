"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cloud, CloudOff, Flame, GraduationCap } from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { useVocab } from "@/components/providers/VocabProvider";
import { isAdminEmail } from "@/lib/auth/admin";
import { getMissedQuestionIds } from "@/lib/engine/mastery";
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
      "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm transition-colors",
      active
        ? "font-semibold text-neutral-950"
        : "font-medium text-neutral-500 hover:text-neutral-950"
    );

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-neutral-950 transition-opacity hover:opacity-80"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-900 text-white">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="font-serif text-base font-semibold tracking-tight">
              IELTS Practice
            </span>
          </Link>

          <nav className="flex items-center gap-0.5 sm:gap-1">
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
                <span className="text-xs font-medium text-neutral-400 tabular-nums">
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
                <span className="text-xs font-medium text-neutral-400 tabular-nums">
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

        <div className="flex items-center gap-3">
          <span
            className="hidden items-center gap-1 text-xs font-medium text-neutral-500 tabular-nums md:inline-flex"
            title="Daily practice streak"
          >
            <Flame className="h-3.5 w-3.5 text-neutral-400" />
            <span>{isLoaded ? progress.streakDays : 0}d</span>
          </span>

          {!authLoading &&
            (user ? (
              <div className="flex items-center gap-3">
                <span
                  className="hidden items-center gap-1.5 text-xs text-neutral-500 sm:inline-flex"
                  title={
                    syncStatus === "error"
                      ? `Sync error: ${syncError ?? "Run supabase/schema.sql"}`
                      : `Synced as ${user.email ?? "account"}`
                  }
                >
                  {syncStatus === "error" ? (
                    <CloudOff className="h-3.5 w-3.5 text-neutral-400" />
                  ) : (
                    <Cloud className="h-3.5 w-3.5 text-neutral-400" />
                  )}
                  <span className="max-w-28 truncate">
                    {user.email?.split("@")[0] ?? "Account"}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="cursor-pointer rounded-lg border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-600 transition-colors hover:border-neutral-400 hover:text-neutral-950"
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
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-200 bg-white text-neutral-800 hover:border-neutral-900 hover:text-neutral-950"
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
