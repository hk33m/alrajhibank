import { getServerLanguage } from "@/lib/serverLanguage";
import { translations } from "@/utils/translations";

export async function generateMetadata() {
  const lang = await getServerLanguage();
  const t = translations[lang];

  return {
    title: t.verifyTitle,
    description: t.verifyDescription,
  };
}

export default function EDocumentLayout({ children }) {
  return <>{children}</>;
}
