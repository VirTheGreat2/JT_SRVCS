"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  LanguageCode,
  LANGUAGES,
  LanguageOption,
} from "../lib/i18n/languages";
import { TRANSLATIONS, TranslationDictionary } from "../lib/i18n/translations";

interface LanguageContextValue {
  language: LanguageCode;
  t: TranslationDictionary;
  setLanguage: (code: LanguageCode) => void;
  isLanguageModalOpen: boolean;
  openLanguageModal: () => void;
  closeLanguageModal: () => void;
  languages: LanguageOption[];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(DEFAULT_LANGUAGE);
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const [hasInitialized, setHasInitialized] = useState(false);

  useEffect(() => {
    try {
      const storedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY) as LanguageCode | null;
      if (storedLang && LANGUAGES.some((l) => l.code === storedLang)) {
        setLanguageState(storedLang);
      } else {
        // First visit
        setIsLanguageModalOpen(true);
      }
    } catch {
      // localStorage disabled/unavailable
    } finally {
      setHasInitialized(true);
    }
  }, []);

  const setLanguage = useCallback((code: LanguageCode) => {
    if (LANGUAGES.some((l) => l.code === code)) {
      setLanguageState(code);
      try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
      } catch {
        // ignore
      }
    }
  }, []);

  const openLanguageModal = useCallback(() => {
    setIsLanguageModalOpen(true);
  }, []);

  const closeLanguageModal = useCallback(() => {
    setIsLanguageModalOpen(false);
    // Mark as visited if closed
    try {
      if (!localStorage.getItem(LANGUAGE_STORAGE_KEY)) {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
      }
    } catch {
      // ignore
    }
  }, [language]);

  const t = useMemo(() => {
    return TRANSLATIONS[language] || TRANSLATIONS[DEFAULT_LANGUAGE];
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      t,
      setLanguage,
      isLanguageModalOpen,
      openLanguageModal,
      closeLanguageModal,
      languages: LANGUAGES,
    }),
    [
      language,
      t,
      setLanguage,
      isLanguageModalOpen,
      openLanguageModal,
      closeLanguageModal,
    ]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
