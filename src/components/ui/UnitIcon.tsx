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

const MONOCHROME_STYLE = {
  bg: "bg-neutral-100",
  text: "text-neutral-700",
  ring: "ring-neutral-200/80",
  bar: "bg-neutral-900",
};

export function getUnitAccent(_accent: UnitMetadata["accent"]) {
  return MONOCHROME_STYLE;
}

export function UnitIcon({
  icon,
  size = "md",
}: {
  icon: UnitMetadata["icon"];
  accent: UnitMetadata["accent"];
  size?: "sm" | "md" | "lg";
}) {
  const boxSize =
    size === "sm" ? "h-8 w-8" : size === "lg" ? "h-12 w-12" : "h-9 w-9";
  const iconSize =
    size === "sm" ? "h-4 w-4" : size === "lg" ? "h-5 w-5" : "h-4.5 w-4.5";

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
        "flex shrink-0 items-center justify-center rounded-xl border border-neutral-200/80 bg-neutral-50 text-neutral-700",
        boxSize
      )}
    >
      <IconComponent className={iconSize} />
    </div>
  );
}
