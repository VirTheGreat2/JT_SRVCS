export type LanguageCode = "en" | "zh" | "ja" | "ko" | "ms";

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeName: string;
  flag: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English", nativeName: "English (Default)", flag: "🇺🇸" },
  { code: "zh", label: "Chinese", nativeName: "中文", flag: "🇨🇳" },
  { code: "ja", label: "Japanese", nativeName: "日本語", flag: "🇯🇵" },
  { code: "ko", label: "Korean", nativeName: "한국어", flag: "🇰🇷" },
  { code: "ms", label: "Bahasa Malaysia", nativeName: "Bahasa Malaysia", flag: "🇲🇾" },
];

export const DEFAULT_LANGUAGE: LanguageCode = "en";
export const LANGUAGE_STORAGE_KEY = "jt_preferred_language_v1";
