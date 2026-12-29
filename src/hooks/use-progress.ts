"use client";

import { useAppContext } from "@/components/providers/AppProvider";

export function useProgress() {
  return useAppContext();
}
