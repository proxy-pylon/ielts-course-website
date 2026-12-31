import type { Metadata } from "next";
import { WordBankClient } from "@/components/vocab/WordBankClient";

export const metadata: Metadata = {
  title: "Word Bank — IELTS Daily",
};

export default function WordBankPage() {
  return <WordBankClient />;
}
