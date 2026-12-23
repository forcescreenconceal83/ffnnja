// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "es", "pt", "de", "fr", "tr", "ru", "ja", "fa"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type AppLocale = (typeof routing.locales)[number];
