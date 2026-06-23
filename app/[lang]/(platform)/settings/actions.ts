"use server";

export type ProfileState = { ok: boolean };

/**
 * Demo profile save. A real app would persist to the user store and
 * revalidate; here we validate shape and return a status so the client form
 * can show a success message. No secrets logged.
 */
export async function saveProfile(
  _prev: ProfileState,
  formData: FormData,
): Promise<ProfileState> {
  const name = String(formData.get("fullname") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();

  if (!name || !email) return { ok: false };

  // Simulate persistence latency so the pending state is visible in the demo.
  await new Promise((resolve) => setTimeout(resolve, 500));
  return { ok: true };
}
