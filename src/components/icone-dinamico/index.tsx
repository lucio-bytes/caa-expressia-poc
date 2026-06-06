import { createElement } from "react";
import { icons, HelpCircle, type LucideIcon } from "lucide-react";
import type { IconeDinamicoProps } from "./types";

const ICON_ALIASES: Record<string, string> = {
  HelpCircle: "CircleQuestionMark",
};

const ICON_COMPONENTS = icons as Record<string, LucideIcon>;

function resolveIcon(name: string): LucideIcon {
  const resolvedName = ICON_ALIASES[name] ?? name;
  return ICON_COMPONENTS[resolvedName] ?? HelpCircle;
}

export function IconeDinamico({ name, className }: IconeDinamicoProps) {
  return createElement(resolveIcon(name), { className });
}
