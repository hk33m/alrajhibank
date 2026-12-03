
"use client";

import { useEffect } from "react";
import { useLanguageStore } from "@/store/languageStore";

export default function Home() {
  const language = useLanguageStore((state) => state.language);

  useEffect(() => {
    if (!language) return;

    const destination =
      language === "ar"
        ? "https://www.alrajhibank.com.sa/ar"
        : "https://www.alrajhibank.com.sa/en";

    window.location.replace(destination);
  }, [language]);

  return (
    <main >
      
    </main>
  );
}

