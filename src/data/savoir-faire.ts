/**
 * Ce que tu gagnes concrètement — bénéfices de l'accompagnement.
 */

export type SavoirFaire = {
  title: string;
  description: string;
  /** Clé d'icône lucide-react (mappée dans le composant). */
  icon:
    | "Target"
    | "Filter"
    | "MessageSquare"
    | "ShieldCheck"
    | "TrendingUp"
    | "Infinity";
};

export const savoirFaire: readonly SavoirFaire[] = [
  {
    title: "Une offre qui se vend seule",
    description:
      "Claire et désirable dès la première phrase. Le prospect comprend, se projette, et arrive au call déjà à moitié convaincu.",
    icon: "Target",
  },
  {
    title: "Un agenda de prospects prêts",
    description:
      "Le setting filtre en amont. Tu ne passes plus tes journées en call avec des curieux : seulement des gens chauds et décidés.",
    icon: "Filter",
  },
  {
    title: "Un process clair, pas un script",
    description:
      "Tu gardes ton ton et ta personnalité. En dessous, une mécanique guide chaque conversation vers une décision nette.",
    icon: "MessageSquare",
  },
  {
    title: "Des objections désamorcées",
    description:
      "« Je vais réfléchir », « c'est trop cher » : traités en amont, dans le déroulé, avant qu'ils ne fassent dérailler la vente.",
    icon: "ShieldCheck",
  },
  {
    title: "Un closing qui décolle",
    description:
      "Moins de relances qui finissent en vu, plus de oui francs. Tes prospects se closent d'eux-mêmes, sans que tu aies à pousser.",
    icon: "TrendingUp",
  },
  {
    title: "Un accompagnement qui ne lâche pas",
    description:
      "1:1 illimité, WhatsApp direct, et je reste jusqu'à ce que tu aies rentabilisé 2× l'accompagnement. Pas avant.",
    icon: "Infinity",
  },
];
