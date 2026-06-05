/**
 * Ce qui est inclus dans l'accompagnement — mis en avant en bandeau « inclus ».
 */

export type Inclus = {
  title: string;
  description: string;
  icon: "Infinity" | "MessageCircle" | "PhoneCall" | "ShieldCheck";
  /** Met la carte en avant (la garantie). */
  highlight?: boolean;
};

export const inclus: readonly Inclus[] = [
  {
    title: "1:1 illimité",
    description:
      "Autant d'échanges qu'il faut, sur ton activité réelle. Pas de coaching de groupe noyé dans la masse : on bosse sur TON cas.",
    icon: "Infinity",
  },
  {
    title: "Accès WhatsApp direct",
    description:
      "Une question avant un call important ? Tu m'écris, je réponds. Tu n'es jamais seul face à une décision de vente.",
    icon: "MessageCircle",
  },
  {
    title: "Tes calls analysés un par un",
    description:
      "On décortique tes vrais enregistrements avec un feedback précis. On corrige sur ton terrain, pas en théorie.",
    icon: "PhoneCall",
  },
  {
    title: "Garantie : 2× rentabilisé",
    description:
      "Je reste avec toi jusqu'à ce que tu aies rentabilisé 2× l'accompagnement. L'objectif, ce n'est pas de finir le programme — c'est que ça te rapporte.",
    icon: "ShieldCheck",
    highlight: true,
  },
];
