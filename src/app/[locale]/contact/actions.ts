"use server";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  errors: Partial<Record<"name" | "email" | "message", true>>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const errors: ContactFormState["errors"] = {};
  if (!name) errors.name = true;
  if (!EMAIL_RE.test(email)) errors.email = true;
  if (!message) errors.message = true;

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors };
  }

  // TODO: wire up to an email/CRM provider once one is chosen; for now the
  // submission is only validated server-side.

  return { status: "success", errors: {} };
}
