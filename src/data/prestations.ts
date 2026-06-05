/**
 * Les 5 fronts de l'accompagnement (30 jours).
 *
 * Le type s'appelle encore `Prestation` (héritage du template) mais représente
 * ici un PILIER de la méthode. Édition libre par Liam.
 */

/** Clés d'icônes (mappées vers lucide-react dans les composants). */
export type PrestationIcon =
  | "Layers"
  | "Filter"
  | "Route"
  | "ShieldCheck"
  | "PhoneCall";

export type Prestation = {
  slug: string;
  /** Numéro de front (01 → 05). */
  num: string;
  title: string;
  /** Phrase courte pour les cartes. */
  summary: string;
  /** Paragraphe détaillé (page méthode). */
  description: string;
  icon: PrestationIcon;
  points: readonly string[];
  /** La douleur que ce front résout, en une ligne. */
  pain: string;
};

export const prestations: readonly Prestation[] = [
  {
    slug: "offre",
    num: "01",
    title: "On restructure ton offre",
    summary:
      "Une offre lisible et désirable dès la première phrase — au lieu d'un paragraphe que le prospect doit décoder.",
    description:
      "Si ton prospect doit faire un effort pour comprendre ce que tu vends, tu as déjà perdu la moitié de la vente. On reprend ton offre de zéro : on clarifie la promesse, on la rend désirable dès la première phrase, et on l'aligne sur ce que tes meilleurs clients achètent vraiment. Une offre qui se vend à moitié toute seule avant même le call.",
    icon: "Layers",
    pain: "« C'est super intéressant, je vais réfléchir. »",
    points: [
      "Promesse claire en une phrase",
      "Positionnement et différenciation",
      "Offre alignée sur tes meilleurs clients",
      "Pricing et structure qui tiennent",
    ],
  },
  {
    slug: "setting",
    num: "02",
    title: "On installe un setting qui filtre",
    summary:
      "Ne plus accepter en call que des prospects vraiment prêts — pour arrêter de brûler tes créneaux avec des curieux.",
    description:
      "Un call avec un prospect tiède, c'est une heure perdue et une énergie en moins pour les bons. On installe un setting qui qualifie et filtre en amont : tu n'as plus en visio que des gens chauds, informés et prêts à décider. Moins de calls, mais des calls qui closent.",
    icon: "Filter",
    pain: "Tu enchaînes les calls qui n'aboutissent jamais.",
    points: [
      "Qualification avant le call",
      "Messages de setting qui filtrent",
      "Prospects informés et engagés",
      "Agenda nettoyé des curieux",
    ],
  },
  {
    slug: "process",
    num: "03",
    title: "On écrit ton process de vente",
    summary:
      "Un déroulé de vente de bout en bout, sans script artificiel — tu gardes ton ton, on installe la structure dessous.",
    description:
      "Tu n'as pas un problème de closing, tu as un problème de structure. On écrit ton process de vente de bout en bout : ouverture, découverte, présentation, engagement. Pas un script récité — une mécanique qui suit ta façon de parler et guide le prospect vers une décision claire, à chaque fois.",
    icon: "Route",
    pain: "Chaque call part dans une direction différente.",
    points: [
      "Déroulé call étape par étape",
      "Questions de découverte qui ouvrent",
      "Transition naturelle vers l'offre",
      "Conclusion qui amène la décision",
    ],
  },
  {
    slug: "objections",
    num: "04",
    title: "On traite tes objections en amont",
    summary:
      "Désamorcer les objections avant qu'elles n'arrivent — au lieu de les subir à la fin, quand il est trop tard.",
    description:
      "« Je vais réfléchir », « c'est trop cher », « je dois en parler » : ces objections ne se traitent pas à la fin, elles se désamorcent avant même qu'elles n'arrivent. On cartographie tes objections récurrentes et on les neutralise tout au long du call — pour qu'à la fin, il ne reste qu'une décision à prendre.",
    icon: "ShieldCheck",
    pain: "Tes 4 relances finissent en « vu ».",
    points: [
      "Cartographie de tes objections réelles",
      "Désamorçage en amont, dans le déroulé",
      "Réponses qui rassurent sans pousser",
      "Fin de call sans « je vais réfléchir »",
    ],
  },
  {
    slug: "calls",
    num: "05",
    title: "On analyse tes calls réels",
    summary:
      "Tes vrais calls décortiqués un par un, avec un feedback précis — pas de théorie, ton terrain à toi.",
    description:
      "La théorie ne suffit pas : c'est sur tes vrais calls que tout se joue. On les analyse un par un, ensemble, avec un feedback précis — ce qui a marché, ce qui a fait fuir, le moment exact où la vente s'est jouée. Tu progresses sur ton terrain réel, call après call, jusqu'à ce que la mécanique tourne seule.",
    icon: "PhoneCall",
    pain: "Tu ne sais pas où, exactement, ça décroche.",
    points: [
      "Analyse de tes enregistrements réels",
      "Feedback précis, moment par moment",
      "Correction sur ton terrain, pas en théorie",
      "Progression mesurable call après call",
    ],
  },
];
