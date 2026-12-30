import {
  BookOpen,
  Headphones,
  Library,
  Mic,
  PenTool,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { UnitMetadata } from "@/types";

const ACCENT_STYLES: Record<
  UnitMetadata["accent"],
  { bg: string; text: string; ring: string; bar: string }
> = {
  sky: {
    bg: "bg-sky-50",
    text: "text-sky-700",
    ring: "ring-sky-100",
    bar: "bg-sky-600",
  },
  blue: {
    bg: "bg-blue-50",
    text: "text-blue-700",
    ring: "ring-blue-100",
    bar: "bg-blue-600",
  },
  emerald: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    ring: "ring-emerald-100",
    bar: "bg-emerald-600",
  },
  amber: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    ring: "ring-amber-100",
    bar: "bg-amber-500",
  },
  violet: {
    bg: "bg-violet-50",
    text: "text-violet-700",
    ring: "ring-violet-100",
    bar: "bg-violet-600",
  },
  rose: {
    bg: "bg-rose-50",
    text: "text-rose-700",
    ring: "ring-rose-100",
    bar: "bg-rose-600",
  },
};

export function getUnitAccent(accent: UnitMetadata["accent"]) {
  return ACCENT_STYLES[accent];
}

export function UnitIcon({
  icon,
  accent,
  size = "md",
}: {
  icon: UnitMetadata["icon"];
  accent: UnitMetadata["accent"];
  size?: "sm" | "md" | "lg";
}) {
  const styles = ACCENT_STYLES[accent];
  const boxSize =
    size === "sm" ? "h-8 w-8" : size === "lg" ? "h-12 w-12" : "h-10 w-10";
  const iconSize =
    size === "sm" ? "h-4 w-4" : size === "lg" ? "h-6 w-6" : "h-5 w-5";

  const IconComponent =
    icon === "headphones"
      ? Headphones
      : icon === "book-open"
      ? BookOpen
      : icon === "pen-tool"
      ? PenTool
      : icon === "mic"
      ? Mic
      : icon === "sparkles"
      ? Sparkles
      : Library;

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xl ring-1",
        boxSize,
        styles.bg,
        styles.text,
        styles.ring
      )}
    >
      <IconComponent className={iconSize} />
    </div>
  );
}
