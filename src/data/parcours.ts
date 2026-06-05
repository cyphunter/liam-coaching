/**
 * Le déroulé semaine par semaine de l'accompagnement 30 jours (timeline)
 * + les types de clients accompagnés (badges de confiance).
 *
 * Édition libre par Liam.
 */

export type MethodPhase = {
  /** Repère temporel, ex : « Semaine 1 ». */
  period: string;
  title: string;
  description: string;
  /** Étiquette courte (livrable / focus). */
  tag?: string;
  /** Mise en avant visuelle (phase « cœur »). */
  current?: boolean;
};

export const methodPhases: readonly MethodPhase[] = [
  {
    period: "Semaine 1",
    title: "Diagnostic & offre",
    tag: "Front 01",
    description:
      "On met tout à plat : offre, positionnement, calls passés. On reconstruit une offre lisible et désirable dès la première phrase.",
    current: true,
  },
  {
    period: "Semaine 2",
    title: "Setting & filtrage",
    tag: "Front 02",
    description:
      "On installe le setting qui qualifie en amont. Fini les calls avec des curieux : tu n'as plus en visio que des prospects prêts à décider.",
  },
  {
    period: "Semaine 3",
    title: "Process & objections",
    tag: "Fronts 03 — 04",
    description:
      "On écrit ton process de vente de bout en bout et on désamorce tes objections en amont. Tu gardes ton ton, on pose la structure dessous.",
  },
  {
    period: "Semaine 4",
    title: "Calls réels & ajustements",
    tag: "Front 05",
    description:
      "On analyse tes vrais calls un par un, avec feedback précis. On affine jusqu'à ce que la mécanique tourne sans que tu aies à pousser.",
  },
  {
    period: "Au-delà",
    title: "Jusqu'à 2× rentabilisé",
    tag: "Garantie",
    description:
      "1:1 illimité et WhatsApp direct : je reste avec toi jusqu'à ce que tu aies rentabilisé 2× l'accompagnement. Pas avant.",
  },
];

/**
 * Profils accompagnés — affichés en bandeau de confiance (marquee) +
 * en grille sur la page Résultats.
 */
export const references: readonly string[] = [
  "Coachs",
  "Consultants",
  "Freelances",
  "Prestataires de service",
  "Infopreneurs",
  "Agences",
];
