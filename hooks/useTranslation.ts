import { translate, type TranslationKey } from "@/lib/i18n";
import { useSettingsStore } from "@/store/settingsStore";
import type { Language } from "@/types";

export function useTranslation(): { t: (key: TranslationKey) => string; language: Language } {
  const language = useSettingsStore((s) => s.language);
  return { t: (key: TranslationKey) => translate(key, language), language };
}
