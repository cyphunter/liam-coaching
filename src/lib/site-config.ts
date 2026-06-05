/**
 * Source unique de vérité pour les informations du site de Liam.
 *
 * Liam (ou Kevin) peut éditer ce fichier pour mettre à jour coordonnées,
 * baseline, navigation, réseaux sociaux et mentions légales — sans toucher au
 * reste du code. Structure plate, commentée, typée `as const`.
 *
 * Le contenu plus volumineux (5 fronts, méthode, stats, faq, témoignages,
 * inclus) est dans `src/data/*.ts` — un fichier par sujet.
 *
 * ⚠️ Les valeurs marquées « PLACEHOLDER » sont à confirmer/remplacer par les
 * vraies informations de Liam avant mise en ligne.
 */

export const siteConfig = {
  // ─── Identité ─────────────────────────────────────────────────────
  name: "Liam",
  shortName: "Liam",
  legalName: "Liam", // PLACEHOLDER — nom légal complet à renseigner
  role: "Coach en closing & setting",
  baseline: "Coach en closing & setting pour indépendants",
  tagline: "Tes prospects se closent eux-mêmes.",
  description:
    "Liam installe la mécanique de vente qui manque aux indépendants. En 30 jours, on restructure ton offre, on installe un setting qui filtre, on écrit ton process de vente et on traite tes objections en amont — pour que tes prospects se closent d'eux-mêmes, sans que tu aies à les pousser. 1:1 illimité, garantie de résultat.",

  // ─── URL & locale ────────────────────────────────────────────────
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://liam-closing.fr",
  locale: "fr-FR",
  language: "fr",

  // ─── Contact ─────────────────────────────────────────────────────
  contact: {
    phone: "+33600000000", // PLACEHOLDER
    phoneDisplay: "06 00 00 00 00", // PLACEHOLDER
    email: "contact@liam-closing.fr", // PLACEHOLDER
    whatsapp: "https://wa.me/33600000000", // PLACEHOLDER — accès WhatsApp direct des clients
    city: "Paris", // PLACEHOLDER (accompagnement 100 % en ligne)
    postalCode: "75000", // PLACEHOLDER
    region: "Île-de-France",
    department: "Paris",
    country: "FR",
    countryName: "France",
    geo: { latitude: 48.8566, longitude: 2.3522 },
    primaryServiceArea: "100 % en ligne",
    serviceAreaLabel: "100 % en ligne · France & francophonie",
    availabilityLabel: "Accompagnement 1:1 · places limitées",
  },

  // ─── Réseaux sociaux (laisser vide si non utilisé) ───────────────
  social: {
    linkedin: "https://www.linkedin.com/in/liam/", // PLACEHOLDER — URL réelle à renseigner
    instagram: "", // PLACEHOLDER
    youtube: "", // PLACEHOLDER
  },

  // ─── Mentions légales ────────────────────────────────────────────
  legal: {
    structure: "Entreprise individuelle (micro-entreprise)",
    siret: "000 000 000 00000", // PLACEHOLDER — SIRET réel à renseigner
    publisher: "Liam",
    foundedYear: 2024,
    host: {
      name: "Cloudflare Inc.",
      address: "101 Townsend Street, San Francisco, CA 94107, USA",
      url: "https://www.cloudflare.com",
    },
    dpoEmail: "contact@liam-closing.fr",
  },

  // ─── Navigation principale ───────────────────────────────────────
  // « Accueil » n'est pas listé : le logo en haut à gauche y ramène déjà.
  navigation: [
    { label: "La méthode", href: "/methode" },
    { label: "Résultats", href: "/resultats" },
  ],

  // ─── Navigation footer (légal) ───────────────────────────────────
  footerNavigation: [
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "Politique de confidentialité", href: "/confidentialite" },
  ],

  // ─── SEO / branding ──────────────────────────────────────────────
  seo: {
    globalKeywords: [
      "closing",
      "coach closing",
      "formation closing",
      "setting",
      "process de vente",
      "structurer son offre",
      "traiter les objections",
      "vendre sans forcer",
      "coach en vente",
      "vente pour indépendants",
      "vente pour freelance",
      "vente pour coach",
      "vente pour consultant",
      "taux de closing",
      "analyse de calls",
      "scaling",
      "accompagnement vente 1:1",
    ] as readonly string[],
    brandColors: {
      primary: "#06070f",
      accent: "#6366f1",
      paper: "#06070f",
    },
    twitterHandle: "" as string,
    googleSiteVerification: "" as string,
    bingSiteVerification: "" as string,
  },
} as const;

export type SiteConfig = typeof siteConfig;

/**
 * Construit une URL absolue canonique à partir d'un chemin.
 * Ex: canonicalUrl("/methode") → "https://liam-closing.fr/methode"
 */
export function canonicalUrl(path: string): string {
  const base = siteConfig.url.replace(/\/+$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean === "/" ? "" : clean}`;
}
