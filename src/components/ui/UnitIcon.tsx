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
    <IconComponent
      className={cn("shrink-0 text-neutral-500", iconSize)}
      strokeWidth={1.75}
    />
  );
}
