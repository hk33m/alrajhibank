import "./globals.css";
import { getServerLanguage } from "@/lib/serverLanguage";
import { translations } from "@/utils/translations";

export async function generateMetadata() {
  const lang = await getServerLanguage();
  const t = translations[lang];

  return {
    title: t.homeTitle,
    description: t.homeDescription,
  };
}

export default async function RootLayout({ children }) {
  const lang = await getServerLanguage();

  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
