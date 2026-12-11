"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Globe, X } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { LanguageCode } from "../lib/i18n/languages";

export default function LanguageModal() {
  const {
    language,
    setLanguage,
    isLanguageModalOpen,
    closeLanguageModal,
    languages,
    t,
  } = useLanguage();

  const handleSelectLanguage = (code: LanguageCode) => {
    setLanguage(code);
  };

  const handleConfirm = () => {
    closeLanguageModal();
  };

  return (
    <AnimatePresence>
      {isLanguageModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLanguageModal}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md bg-zinc-950 border border-zinc-800 text-white rounded-xl shadow-2xl overflow-hidden z-10"
          >
            {/* Header */}
            <div className="p-6 pb-4 border-b border-zinc-800 flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300">
                  <Globe className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Juan Transport Services</span>
                </div>
                <h2 className="text-xl font-display font-bold tracking-tight text-white">
                  {t.modalWelcomeHeader}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {t.modalWelcomeSubtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={closeLanguageModal}
                className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors"
                aria-label={t.closeModal}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Language Selection List */}
            <div className="p-6 space-y-2.5">
              {languages.map((lang) => {
                const isSelected = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => handleSelectLanguage(lang.code)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-lg border text-left text-sm font-medium transition-all ${
                      isSelected
                        ? "bg-zinc-900 border-white text-white shadow-md"
                        : "bg-zinc-950 border-zinc-800 text-zinc-300 hover:bg-zinc-900 hover:border-zinc-700 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl" role="img" aria-label={lang.label}>
                        {lang.flag}
                      </span>
                      <div>
                        <div className="font-semibold">{lang.nativeName}</div>
                        <div className="text-xs text-zinc-400">{lang.label}</div>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-white text-zinc-950 flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4 stroke-[2.5]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Modal Footer */}
            <div className="p-6 pt-2 border-t border-zinc-800 bg-zinc-950/80 flex flex-col gap-3">
              <button
                type="button"
                onClick={handleConfirm}
                className="w-full py-3 px-4 bg-white text-zinc-950 text-sm font-semibold rounded-lg hover:bg-zinc-200 active:scale-[0.99] transition-all text-center"
              >
                {t.modalConfirmLanguage}
              </button>
              <p className="text-[11px] text-center text-zinc-400">
                {t.modalChangeLanguageNote}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
