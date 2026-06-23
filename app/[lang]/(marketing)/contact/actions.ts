"use server";

import { getDictionary } from "@/app/_lib/dictionaries";
import { isLocale, defaultLocale } from "@/app/_lib/i18n";

export type ContactState = {
  ok: boolean;
  message: string;
};

/**
 * Contact form submission. In a real deployment this would persist the
 * enquiry / notify the team; here it validates and acknowledges (localized).
 */
export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const lang = String(formData.get("lang") ?? "");
  const locale = isLocale(lang) ? lang : defaultLocale;
  const c = (await getDictionary(locale)).contact;

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return { ok: false, message: c.errIncomplete };
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return { ok: false, message: c.errEmail };
  }

  // TODO: persist to CRM / send notification.
  return { ok: true, message: c.success.replace("{name}", name) };
}
