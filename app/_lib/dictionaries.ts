import "server-only";
import type { Locale } from "./i18n";
import type { Dictionary } from "./dictionaries/en";

// Lazily load only the requested locale's dictionary on the server.
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.default),
  th: () => import("./dictionaries/th").then((m) => m.default),
};

export const getDictionary = async (locale: Locale): Promise<Dictionary> =>
  dictionaries[locale]();

export type { Dictionary };
