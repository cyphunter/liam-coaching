/**
 * Témoignages clients.
 *
 * ⚠️ PLACEHOLDERS — exemples à remplacer par de vrais retours d'indépendants
 * accompagnés (avec leur accord). Ne pas publier en l'état sur le site définitif.
 */

export type Temoignage = {
  quote: string;
  author: string;
  context: string;
  /** Résultat chiffré court (ex : closing 22 % → 48 %). */
  result?: string;
  rating?: number;
  placeholder?: boolean;
};

export const temoignages: readonly Temoignage[] = [
  {
    quote:
      "Je pensais que je vendais mal. En fait mon offre était illisible et j'acceptais n'importe quel call. En 30 jours on a tout repris : aujourd'hui mes prospects arrivent déjà convaincus.",
    author: "Coach business",
    context: "Accompagnement 30 jours",
    result: "Closing 24 % → 51 %",
    rating: 5,
    placeholder: true,
  },
  {
    quote:
      "Le setting a tout changé. Je fais moitié moins de calls, mais ils signent. J'ai arrêté de courir après des gens qui n'allaient jamais acheter.",
    author: "Consultant indépendant",
    context: "Accompagnement 30 jours",
    result: "2× moins de calls, 2× plus de ventes",
    rating: 5,
    placeholder: true,
  },
  {
    quote:
      "L'analyse de mes vrais calls, un par un, c'est ce qui m'a fait basculer. Liam m'a montré le moment exact où je perdais la vente — un truc que je ne voyais pas du tout.",
    author: "Freelance créatif",
    context: "Accompagnement 30 jours",
    result: "Accompagnement rentabilisé en 3 semaines",
    rating: 5,
    placeholder: true,
  },
];
