export const THEME_KEY = "theme";

export type Theme = "light" | "dark";

export function resolveTheme(
  stored: string | null,
  systemPrefersDark: boolean,
): Theme {
  if (stored === "light" || stored === "dark") return stored;
  return systemPrefersDark ? "dark" : "light";
}

export function nextTheme(current: Theme): Theme {
  return current === "dark" ? "light" : "dark";
}

export function saveTheme(
  theme: Theme,
  storage: Pick<Storage, "setItem">,
  root: { dataset: DOMStringMap },
): void {
  root.dataset.theme = theme;
  storage.setItem(THEME_KEY, theme);
}
