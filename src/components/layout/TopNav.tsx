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
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-15 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-xs">
            <GraduationCap className="h-4.5 w-4.5" />
          </span>
          <span className="text-sm font-bold tracking-tight sm:text-base">
            IELTS Practice
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/"
            className={cn(
              "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              pathname === "/"
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            )}
          >
            Skills
          </Link>

          <Link
            href="/practice/all"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              pathname === "/practice/all"
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            )}
          >
            <InfinityIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Mixed</span>
          </Link>

          <Link
            href="/review"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              pathname === "/review"
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            )}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Review</span>
            {missedCount > 0 && (
              <span className="rounded-full bg-rose-100 px-1.5 py-0.5 text-xs font-semibold text-rose-700">
                {missedCount}
              </span>
            )}
          </Link>

          <Link
            href="/word-bank"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              pathname === "/word-bank"
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            )}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Word Bank</span>
            {vocabCount > 0 && (
              <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-xs font-semibold text-amber-800">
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
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <Shield className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
          )}

          <div
            className="hidden items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 md:inline-flex"
            title="Daily practice streak"
          >
            <Flame
              className={cn(
                "h-3.5 w-3.5",
                progress.streakDays > 0 ? "text-amber-500" : "text-slate-400"
              )}
            />
            <span>{isLoaded ? progress.streakDays : 0}d</span>
          </div>

          {!authLoading &&
            (user ? (
              <div className="ml-1 flex items-center gap-1.5">
                <span
                  className={cn(
                    "hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium sm:inline-flex",
                    syncStatus === "error"
                      ? "border-amber-200 bg-amber-50 text-amber-800"
                      : "border-slate-200 bg-slate-50 text-slate-700"
                  )}
                  title={
                    syncStatus === "error"
                      ? `Sync error: ${syncError ?? "Run supabase/schema.sql"}`
                      : `Synced as ${user.email ?? "account"}`
                  }
                >
                  {syncStatus === "error" ? (
                    <CloudOff className="h-3.5 w-3.5 text-amber-600" />
                  ) : (
                    <Cloud
                      className={cn(
                        "h-3.5 w-3.5",
                        syncStatus === "synced"
                          ? "text-emerald-600"
                          : "text-blue-500"
                      )}
                    />
                  )}
                  <span className="max-w-32 truncate">
                    {user.email?.split("@")[0] ?? "Account"}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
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
                  "ml-1 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm",
                  pathname === "/login"
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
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
