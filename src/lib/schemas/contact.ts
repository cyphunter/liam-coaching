import { z } from "zod";

/** Type d'activité du candidat. */
export const ACTIVITY_TYPES = [
  "Coach",
  "Consultant",
  "Freelance",
  "Prestataire de service",
  "Infopreneur",
  "Agence",
  "Autre",
] as const;
export type ActivityType = (typeof ACTIVITY_TYPES)[number];

/** Tranche de taux de closing actuel. */
export const CLOSING_RATES = [
  "Moins de 20 %",
  "20 à 40 %",
  "40 à 60 %",
  "Plus de 60 %",
  "Je ne sais pas encore",
] as const;
export type ClosingRate = (typeof CLOSING_RATES)[number];

export const contactSchema = z.object({
  name: z.string().min(2, "Nom trop court").max(120, "Nom trop long"),
  email: z.string().email("Email invalide").max(254),
  phone: z
    .string()
    .max(20, "Numéro trop long")
    .regex(/^[\d\s+()-]*$/, "Numéro invalide")
    .optional()
    .or(z.literal("")),
  activity: z.enum(ACTIVITY_TYPES, {
    errorMap: () => ({ message: "Choisis ton activité" }),
  }),
  closingRate: z.enum(CLOSING_RATES, {
    errorMap: () => ({ message: "Choisis ton taux de closing actuel" }),
  }),
  /** Réseau / lien (LinkedIn, Insta, site) — optionnel. */
  link: z.string().max(200, "Lien trop long").optional().or(z.literal("")),
  message: z
    .string()
    .min(20, "Message trop court (20 caractères min)")
    .max(5000, "Message trop long"),
  // Consentement RGPD (case non pré-cochée, obligatoire)
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Tu dois accepter la politique de confidentialité",
    }),
  }),
  // Honeypot anti-spam (champ caché — doit rester vide)
  liam_hp: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
