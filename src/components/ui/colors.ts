import type { BrandColor } from "@/types/content";

/** Class lookups per brand color (kept as full strings so Tailwind can see them). */
export const brand: Record<BrandColor, { text: string; bg: string; tint: string; border: string; hex: string }> = {
  blue: { text: "text-google-blue", bg: "bg-google-blue", tint: "bg-blue-tint", border: "border-google-blue", hex: "#4285f4" },
  red: { text: "text-google-red", bg: "bg-google-red", tint: "bg-red-tint", border: "border-google-red", hex: "#ea4335" },
  yellow: { text: "text-google-yellow", bg: "bg-google-yellow", tint: "bg-yellow-tint", border: "border-google-yellow", hex: "#fbbc04" },
  green: { text: "text-google-green", bg: "bg-google-green", tint: "bg-green-tint", border: "border-google-green", hex: "#34a853" },
};

export const brandCycle: BrandColor[] = ["blue", "red", "yellow", "green"];
