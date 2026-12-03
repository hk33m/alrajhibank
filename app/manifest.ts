import type { MetadataRoute } from "next";
import { getServerLanguage } from "@/lib/serverLanguage";

export const dynamic = "force-dynamic";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const lang = await getServerLanguage();
  const isAr = lang === "ar";

  return {
    name: isAr ? "مصرف الراجحي" : "Al Rajhi Bank",
    short_name: isAr ? "الراجحي" : "Al Rajhi",
    description: isAr
      ? "الخدمات المصرفية الرقمية لمصرف الراجحي"
      : "Al Rajhi Bank digital banking services",
    lang: isAr ? "ar" : "en",
    dir: isAr ? "rtl" : "ltr",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#4A2C11",
    orientation: "portrait",
    icons: [
      {
        src: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
