import { cookies, headers } from "next/headers";

/**
 * Resolves the active language ("ar" | "en") on the server from the
 * `app-language` cookie, falling back to the `Accept-Language` header.
 */
export async function getServerLanguage() {
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get("app-language")?.value;
  if (cookieLang === "ar" || cookieLang === "en") {
    return cookieLang;
  }

  const headerStore = await headers();
  const acceptLang = headerStore.get("accept-language") || "";
  return acceptLang.toLowerCase().startsWith("ar") ? "ar" : "en";
}
