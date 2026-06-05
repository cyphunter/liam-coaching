/**
 * Chiffres clés affichés en bandeau éditorial.
 *
 * ⚠️ Les volumes sont ILLUSTRATIFS (issus du pitch : « +10 indépendants
 * accompagnés », « +100 calls analysés »). À ajuster avec Liam pour refléter
 * les vrais chiffres avant mise en ligne.
 */

export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  sub?: string;
};

export const stats: readonly Stat[] = [
  {
    value: 10,
    suffix: "+",
    label: "Indépendants accompagnés",
    sub: "coachs, consultants, freelances",
  },
  {
    value: 100,
    suffix: "+",
    label: "Calls de vente analysés",
    sub: "décortiqués un par un",
  },
  {
    value: 30,
    suffix: " j",
    label: "Pour tout réinstaller",
    sub: "5 fronts, une seule mécanique",
  },
  {
    value: 2,
    prefix: "×",
    label: "Rentabilité garantie",
    sub: "je reste avec toi jusque-là",
  },
];
