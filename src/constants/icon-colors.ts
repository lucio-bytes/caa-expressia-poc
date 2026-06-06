import type { IconColorPalette } from "./types";

const DEFAULT_COLORS: IconColorPalette = {
  bg: "bg-slate-50 dark:bg-slate-900/20",
  border: "border-slate-200 dark:border-slate-800/50",
  text: "text-slate-700 dark:text-slate-300",
  badge: "bg-slate-200 dark:bg-slate-800/80",
  ring: "focus:ring-slate-400",
  accentBg: "bg-slate-100 dark:bg-slate-800/30",
};

const ICON_COLOR_MAP: Record<string, IconColorPalette> = {
  Smile: {
    bg: "bg-amber-50 dark:bg-amber-950/20",
    border: "border-amber-200 dark:border-amber-900/50",
    text: "text-amber-700 dark:text-amber-400",
    badge: "bg-amber-200 dark:bg-amber-800/80",
    ring: "focus:ring-amber-400",
    accentBg: "bg-amber-100 dark:bg-amber-900/30",
  },
  Utensils: {
    bg: "bg-orange-50 dark:bg-orange-950/20",
    border: "border-orange-200 dark:border-orange-900/50",
    text: "text-orange-700 dark:text-orange-400",
    badge: "bg-orange-200 dark:bg-orange-800/80",
    ring: "focus:ring-orange-400",
    accentBg: "bg-orange-100 dark:bg-orange-900/30",
  },
  Accessibility: {
    bg: "bg-emerald-50 dark:bg-emerald-950/20",
    border: "border-emerald-200 dark:border-emerald-900/50",
    text: "text-emerald-700 dark:text-emerald-400",
    badge: "bg-emerald-200 dark:bg-emerald-800/80",
    ring: "focus:ring-emerald-400",
    accentBg: "bg-emerald-100 dark:bg-emerald-900/30",
  },
  Heart: {
    bg: "bg-rose-50 dark:bg-rose-950/20",
    border: "border-rose-200 dark:border-rose-900/50",
    text: "text-rose-700 dark:text-rose-400",
    badge: "bg-rose-200 dark:bg-rose-800/80",
    ring: "focus:ring-rose-400",
    accentBg: "bg-rose-100 dark:bg-rose-900/30",
  },
  Sparkles: {
    bg: "bg-purple-50 dark:bg-purple-950/20",
    border: "border-purple-200 dark:border-purple-900/50",
    text: "text-purple-700 dark:text-purple-400",
    badge: "bg-purple-200 dark:bg-purple-800/80",
    ring: "focus:ring-purple-400",
    accentBg: "bg-purple-100 dark:bg-purple-900/30",
  },
  Home: {
    bg: "bg-blue-50 dark:bg-blue-950/20",
    border: "border-blue-200 dark:border-blue-900/50",
    text: "text-blue-700 dark:text-blue-400",
    badge: "bg-blue-200 dark:bg-blue-800/80",
    ring: "focus:ring-blue-400",
    accentBg: "bg-blue-100 dark:bg-blue-900/30",
  },
  BookOpen: {
    bg: "bg-indigo-50 dark:bg-indigo-950/20",
    border: "border-indigo-200 dark:border-indigo-900/50",
    text: "text-indigo-700 dark:text-indigo-400",
    badge: "bg-indigo-200 dark:bg-indigo-800/80",
    ring: "focus:ring-indigo-400",
    accentBg: "bg-indigo-100 dark:bg-indigo-900/30",
  },
  Music: {
    bg: "bg-violet-50 dark:bg-violet-950/20",
    border: "border-violet-200 dark:border-violet-900/50",
    text: "text-violet-700 dark:text-violet-400",
    badge: "bg-violet-200 dark:bg-violet-800/80",
    ring: "focus:ring-violet-400",
    accentBg: "bg-violet-100 dark:bg-violet-900/30",
  },
  Sun: {
    bg: "bg-yellow-50 dark:bg-yellow-950/20",
    border: "border-yellow-200 dark:border-yellow-900/50",
    text: "text-yellow-700 dark:text-yellow-400",
    badge: "bg-yellow-200 dark:bg-yellow-800/80",
    ring: "focus:ring-yellow-400",
    accentBg: "bg-yellow-100 dark:bg-yellow-900/30",
  },
};

export function getColorsByIcon(iconName: string): IconColorPalette {
  return ICON_COLOR_MAP[iconName] ?? DEFAULT_COLORS;
}
