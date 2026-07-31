import { useColorScheme as useSystemColorScheme } from "react-native";

import { getTheme, type Theme, type ThemeMode } from "@/lib/theme";
import { useSettingsStore } from "@/store/settingsStore";

export function useThemeMode(): ThemeMode {
  const preference = useSettingsStore((s) => s.colorScheme);
  const system = useSystemColorScheme();
  if (preference === "system") return system === "dark" ? "dark" : "light";
  return preference;
}

export function useTheme(): Theme {
  const mode = useThemeMode();
  return getTheme(mode);
}
