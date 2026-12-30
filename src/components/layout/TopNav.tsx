"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bookmark,
  Cloud,
  CloudOff,
  Flame,
  GraduationCap,
  Infinity as InfinityIcon,
  LogIn,
  LogOut,
  RotateCcw,
  Shield,
} from "lucide-react";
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

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-neutral-950 transition-opacity hover:opacity-80"
        >
          <span className="flex h-7.5 w-7.5 items-center justify-center rounded-lg bg-neutral-900 text-white">
            <GraduationCap className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold tracking-tight sm:text-[15px]">
            IELTS Practice
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-1.5">
          <Link
            href="/"
            className={cn(
              "rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors",
              pathname === "/"
                ? "bg-neutral-100 text-neutral-950"
                : "text-neutral-500 hover:bg-neutral-100/70 hover:text-neutral-950"
            )}
          >
            Skills
          </Link>

          <Link
            href="/practice/all"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors",
              pathname === "/practice/all"
                ? "bg-neutral-100 text-neutral-950"
                : "text-neutral-500 hover:bg-neutral-100/70 hover:text-neutral-950"
            )}
          >
            <InfinityIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Mixed</span>
          </Link>

          <Link
            href="/review"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors",
              pathname === "/review"
                ? "bg-neutral-100 text-neutral-950"
                : "text-neutral-500 hover:bg-neutral-100/70 hover:text-neutral-950"
            )}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Review</span>
            {missedCount > 0 && (
              <span className="rounded-full bg-neutral-200/80 px-1.5 py-0.5 text-[11px] font-semibold text-neutral-800 tabular-nums">
                {missedCount}
              </span>
            )}
          </Link>

          <Link
            href="/word-bank"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors",
              pathname === "/word-bank"
                ? "bg-neutral-100 text-neutral-950"
                : "text-neutral-500 hover:bg-neutral-100/70 hover:text-neutral-950"
            )}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Word Bank</span>
            {vocabCount > 0 && (
              <span className="rounded-full bg-neutral-200/80 px-1.5 py-0.5 text-[11px] font-semibold text-neutral-800 tabular-nums">
                {vocabCount}
              </span>
            )}
          </Link>

          {showAdmin && (
            <Link
              href="/admin"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors",
                pathname === "/admin"
                  ? "bg-neutral-100 text-neutral-950"
                  : "text-neutral-500 hover:bg-neutral-100/70 hover:text-neutral-950"
              )}
            >
              <Shield className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
          )}

          <div
            className="hidden items-center gap-1 rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-700 tabular-nums md:inline-flex"
            title="Daily practice streak"
          >
            <Flame className="h-3.5 w-3.5 text-neutral-500" />
            <span>{isLoaded ? progress.streakDays : 0}d</span>
          </div>

          {!authLoading &&
            (user ? (
              <div className="ml-1 flex items-center gap-1.5">
                <span
                  className={cn(
                    "hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium sm:inline-flex",
                    syncStatus === "error"
                      ? "border-neutral-300 bg-neutral-100 text-neutral-800"
                      : "border-neutral-200 bg-neutral-50 text-neutral-600"
                  )}
                  title={
                    syncStatus === "error"
                      ? `Sync error: ${syncError ?? "Run supabase/schema.sql"}`
                      : `Synced as ${user.email ?? "account"}`
                  }
                >
                  {syncStatus === "error" ? (
                    <CloudOff className="h-3.5 w-3.5 text-neutral-500" />
                  ) : (
                    <Cloud className="h-3.5 w-3.5 text-neutral-500" />
                  )}
                  <span className="max-w-28 truncate">
                    {user.email?.split("@")[0] ?? "Account"}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-medium text-neutral-600 transition-colors hover:border-neutral-300 hover:bg-neutral-50 hover:text-neutral-950"
                  title="Sign out"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Sign out</span>
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className={cn(
                  "ml-1 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm",
                  pathname === "/login"
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-200 bg-white text-neutral-800 hover:border-neutral-400 hover:bg-neutral-50 hover:text-neutral-950"
                )}
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Sign in</span>
              </Link>
            ))}
        </nav>
      </div>
    </header>
  );
}
