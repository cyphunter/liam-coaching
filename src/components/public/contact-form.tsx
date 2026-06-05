"use client";

import { useId, useState, useTransition } from "react";
import { Check, Loader2, Send } from "lucide-react";
import { sendContactMessage } from "@/lib/actions/contact";
import { ACTIVITY_TYPES, CLOSING_RATES, type ContactInput } from "@/lib/schemas/contact";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string; fieldErrors?: Record<string, string> };

export function ContactForm() {
  const formId = useId();
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function handleSubmit(formData: FormData) {
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      activity: String(formData.get("activity") ?? ""),
      closingRate: String(formData.get("closingRate") ?? ""),
      link: String(formData.get("link") ?? ""),
      message: String(formData.get("message") ?? ""),
      consent: formData.get("consent") === "on",
      liam_hp: String(formData.get("liam_hp") ?? ""),
    } as unknown as ContactInput;

    setStatus({ kind: "submitting" });
    startTransition(async () => {
      const result = await sendContactMessage(payload);
      if (result.ok) {
        setStatus({ kind: "success" });
      } else {
        setStatus({ kind: "error", message: result.error, fieldErrors: result.fieldErrors });
      }
    });
  }

  if (status.kind === "success") {
    return (
      <div className="glass rounded-2xl p-8 text-ivory ring-1 ring-gold-500/40 sm:p-10">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold-500 text-white">
          <Check size={22} aria-hidden />
        </div>
        <h2 className="mt-6 font-display text-2xl text-ivory">Candidature reçue. 🤝</h2>
        <p className="mt-3 text-cream-100/85">
          Je lis chaque candidature personnellement. Si on est faits pour travailler ensemble,
          je reviens vers toi très vite avec les prochaines étapes.
        </p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="mt-6 inline-flex items-center gap-2 text-sm text-gold-300 underline-offset-4 hover:underline"
        >
          Envoyer une autre candidature
        </button>
      </div>
    );
  }

  const isSubmitting = status.kind === "submitting" || pending;
  const errors = status.kind === "error" ? status.fieldErrors ?? {} : {};

  return (
    <form action={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot anti-spam (caché) */}
      <input
        type="hidden"
        name="liam_hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${formId}-name`} name="name" label="Nom et prénom" required autoComplete="name" error={errors.name} />
        <Field id={`${formId}-email`} name="email" type="email" label="Email" required autoComplete="email" error={errors.email} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${formId}-phone`} name="phone" type="tel" label="Téléphone" autoComplete="tel" error={errors.phone} />
        <Field
          id={`${formId}-link`}
          name="link"
          label="LinkedIn / Insta / site"
          placeholder="Ton lien (facultatif)"
          autoComplete="off"
          error={errors.link}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor={`${formId}-activity`} required>
            Ton activité
          </FieldLabel>
          <Select
            id={`${formId}-activity`}
            name="activity"
            required
            defaultValue=""
            invalid={Boolean(errors.activity)}
            className="mt-1.5"
            aria-describedby={errors.activity ? `${formId}-activity-error` : undefined}
          >
            <option value="" disabled>
              Choisis…
            </option>
            {ACTIVITY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
          <FieldError id={`${formId}-activity-error`} error={errors.activity} />
        </div>
        <div>
          <FieldLabel htmlFor={`${formId}-closingRate`} required>
            Ton closing actuel
          </FieldLabel>
          <Select
            id={`${formId}-closingRate`}
            name="closingRate"
            required
            defaultValue=""
            invalid={Boolean(errors.closingRate)}
            className="mt-1.5"
            aria-describedby={errors.closingRate ? `${formId}-closingRate-error` : undefined}
          >
            <option value="" disabled>
              Choisis…
            </option>
            {CLOSING_RATES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
          <FieldError id={`${formId}-closingRate-error`} error={errors.closingRate} />
        </div>
      </div>

      <div>
        <FieldLabel htmlFor={`${formId}-message`} required>
          Où ça bloque aujourd&apos;hui ?
        </FieldLabel>
        <Textarea
          id={`${formId}-message`}
          name="message"
          rows={6}
          required
          minLength={20}
          maxLength={5000}
          className="mt-1.5"
          placeholder="Parle-moi de ton offre, de tes leads, et de ce qui se passe (ou ne se passe pas) après tes calls. Plus tu es précis, mieux je peux t'aider."
          invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${formId}-message-error` : undefined}
        />
        <FieldError id={`${formId}-message-error`} error={errors.message} />
      </div>

      <label className="flex items-start gap-3 text-sm text-stone-500">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-1 h-4 w-4 rounded border-white/30 bg-transparent text-gold-500 focus:ring-gold-500"
        />
        <span>
          J&apos;accepte que mes données soient utilisées pour être recontacté(e) au sujet de
          ma candidature. Voir la{" "}
          <a
            href="/confidentialite"
            className="font-medium text-gold-700 underline-offset-4 hover:underline"
          >
            politique de confidentialité
          </a>
          .
        </span>
      </label>
      {errors.consent ? <p className="text-xs text-error">{errors.consent}</p> : null}

      {status.kind === "error" ? (
        <div role="alert" className="rounded-md bg-error/10 p-4 text-sm text-error">
          {status.message}
        </div>
      ) : null}

      <Button type="submit" size="lg" variant="accent" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 size={16} aria-hidden className="animate-spin" />
            Envoi en cours…
          </>
        ) : (
          <>
            <Send size={16} aria-hidden />
            Envoyer ma candidature
          </>
        )}
      </Button>
    </form>
  );
}

function FieldLabel({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-ink">
      {children} {required ? <span className="text-gold-300">*</span> : null}
    </label>
  );
}

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-1.5 text-xs text-error">
      {error}
    </p>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  required = false,
  autoComplete,
  placeholder,
  error,
}: {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email" | "tel";
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div>
      <FieldLabel htmlFor={id} required={required}>
        {label}
      </FieldLabel>
      <Input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="mt-1.5"
        invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}
