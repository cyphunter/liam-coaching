/**
 * Comment on travaille ensemble — 4 temps sur 30 jours.
 */

export type ProcessStep = {
  num: string;
  title: string;
  description: string;
  icon: "Search" | "Hammer" | "Dumbbell" | "LineChart";
};

export const processSteps: readonly ProcessStep[] = [
  {
    num: "01",
    title: "On diagnostique",
    description:
      "On audite ton offre, ton setting et tes calls réels. On trouve précisément où la vente fuit — la plupart du temps, ce n'est pas là où tu crois.",
    icon: "Search",
  },
  {
    num: "02",
    title: "On réinstalle",
    description:
      "Offre, setting, process, objections : on reconstruit la mécanique de bout en bout. Pas de rustine — une structure propre, posée sous ta façon de vendre.",
    icon: "Hammer",
  },
  {
    num: "03",
    title: "On entraîne",
    description:
      "On rejoue tes situations, on corrige en direct. 1:1 illimité et WhatsApp direct : tu n'es jamais seul face à un call important.",
    icon: "Dumbbell",
  },
  {
    num: "04",
    title: "On mesure",
    description:
      "On analyse tes vrais calls un par un, avec feedback précis, jusqu'à ce que tes prospects se closent d'eux-mêmes. Je reste jusqu'à 2× l'accompagnement rentabilisé.",
    icon: "LineChart",
  },
];
