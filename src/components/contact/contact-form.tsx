"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContactForm, type ContactFormState } from "@/app/[locale]/contact/actions";

const initialState: ContactFormState = { status: "idle", errors: {} };

export function ContactForm() {
  const t = useTranslations("contact.form");
  const [state, formAction, pending] = useActionState(submitContactForm, initialState);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">{t("name")}</Label>
          <Input
            id="name"
            name="name"
            placeholder={t("namePlaceholder")}
            aria-invalid={state.errors.name || undefined}
            required
          />
          {state.errors.name && (
            <p className="text-xs text-destructive">{t("errors.name")}</p>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">{t("email")}</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder={t("emailPlaceholder")}
            aria-invalid={state.errors.email || undefined}
            required
          />
          {state.errors.email && (
            <p className="text-xs text-destructive">{t("errors.email")}</p>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="company">{t("company")}</Label>
          <Input id="company" name="company" placeholder={t("companyPlaceholder")} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="phone">{t("phone")}</Label>
          <Input id="phone" name="phone" type="tel" placeholder={t("phonePlaceholder")} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="message">{t("message")}</Label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          placeholder={t("messagePlaceholder")}
          aria-invalid={state.errors.message || undefined}
          required
        />
        {state.errors.message && (
          <p className="text-xs text-destructive">{t("errors.message")}</p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={pending} className="self-start">
        {pending ? t("submitting") : t("submit")}
      </Button>

      <div aria-live="polite">
        {state.status === "success" && (
          <p className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="size-4 shrink-0" />
            {t("success")}
          </p>
        )}
        {state.status === "error" && Object.keys(state.errors).length === 0 && (
          <p className="flex items-center gap-2 text-sm text-destructive">
            <XCircle className="size-4 shrink-0" />
            {t("error")}
          </p>
        )}
      </div>
    </form>
  );
}
