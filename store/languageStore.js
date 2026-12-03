import { create } from "zustand";
import { persist } from "zustand/middleware";

export const syncLanguageArtifacts = (lang) => {
  if (typeof document === "undefined") return;

  const normalized = lang === "ar" ? "ar" : "en";
  document.documentElement.lang = normalized;
  document.documentElement.dir = normalized === "ar" ? "rtl" : "ltr";
  document.cookie = `app-language=${normalized}; path=/; max-age=31536000; SameSite=Lax`;

  const manifestLink = document.querySelector('link[rel="manifest"]');
  if (manifestLink) {
    manifestLink.setAttribute("href", `/manifest.webmanifest?lang=${normalized}`);
  }
};

export const applyPageMeta = (lang, title, description) => {
  if (typeof document === "undefined") return;

  syncLanguageArtifacts(lang);

  if (title) {
    document.title = title;
  }

  if (description) {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", description);
    }
  }
};

export const useLanguageStore = create(
  persist(
    (set) => ({
      language: "en",

      setLanguage: (lang) => {
        const normalized = lang === "ar" ? "ar" : "en";
        syncLanguageArtifacts(normalized);
        set({ language: normalized });
      },

      toggleLanguage: () =>
        set((state) => {
          const nextLang = state.language === "ar" ? "en" : "ar";
          syncLanguageArtifacts(nextLang);
          return { language: nextLang };
        }),
    }),
    {
      name: "language-storage",
      onRehydrateStorage: () => (state) => {
        if (state?.language) {
          syncLanguageArtifacts(state.language);
        }
      },
    }
  )
);
