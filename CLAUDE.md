# Liam — instructions Claude (spécifiques projet)

> Règles agence : voir `../CLAUDE.md` à la racine de `freelance/`.
> Référence détaillée : voir `../CONVENTIONS.md`.

## Identité du projet

- **Client** : Liam — coach en closing / setting pour indépendants.
- **Activité** : accompagnement 1:1 (30 jours) qui restructure l'offre, installe un setting, écrit le process de vente, traite les objections en amont et analyse les calls réels. Garantie : rester jusqu'à 2× l'accompagnement rentabilisé.
- **Cible** : indépendants (coachs, consultants, freelances, prestataires de service) qui ont des leads chauds mais des prospects qui « réfléchissent ».
- **Site** : `https://liam-closing.fr` (domaine PLACEHOLDER — à confirmer).
- **SITE_ID** : `liam`
- **Type** : **Showcase pur** — pas de DB / R2 / KV. Candidature via Server Action + Resend.
- **Email expéditeur** : `contact@liam-closing.fr` (Resend, PLACEHOLDER).

## Direction artistique

- **Palette** : dark-first. Navy profond (`noir-*`, `paper`, `bone`) + texte clair (`ivory`, `cream-*`, `ink`, `stone-*` redéfinis CLAIRS) + accent **bleu électrique → indigo → violet** (`gold-*` redéfini en indigo + tokens `blue-*`/`violet-*` natifs Tailwind). Glassmorphism, halos `aurora` bleu/violet, glow.
- **Polices** : Inter (body) + Space Grotesk (display geometric sans).
- **Ton** : direct, tutoiement, punchy, « founder/closer ». Tout en français.
- **Animations** : Framer Motion + CSS. Scroll natif (pas de Lenis). `prefers-reduced-motion` respecté.

## Astuce technique — remap de tokens

Le projet est cloné de `liparo` (thème clair or/ivoire). Pour basculer en dark-first sans
réécrire toutes les classes, les **valeurs** des tokens ont été réassignées dans `globals.css` :
`gold-*` = accent indigo/violet, `noir-*` = navy, `paper`/`bone` = navy sombre,
`ink`/`stone-*`/`cream-*`/`ivory` = teintes CLAIRES. La plupart des composants suivent
automatiquement. Les cartes `bg-ivory` et les champs de formulaire ont été passés en glass sombre.

## Sources de contenu client-éditables

- **`src/lib/site-config.ts`** — identité, coordonnées, navigation, social, mentions légales.
- **`src/data/*.ts`** — `prestations` = les 5 fronts (piliers), `processSteps` = méthode 30 j,
  `experiences` = phases de la méthode, `references` = types de clients, `stats`, `faq`,
  `temoignages`, `savoirFaire` = ce que tu gagnes, `inclus` = ce qui est inclus + garantie.

## Points d'attention spécifiques

- **Contenu** issu du pitch LinkedIn de Liam (5 fronts en 30 j, closing < 40 % → candidate, 1:1 illimité, WhatsApp direct, garantie 2×).
- **Images** : portrait de Liam (`public/images/portrait-liam.webp`) + bannière (`public/images/hero/banner.webp`) issues de `../liam-linkedin/`. Le reste du visuel est CSS (gradients, glass, glow) — pas de stock photo. Quand le client fournit l'URL de son site, scraper les visuels et remplacer aux mêmes chemins.
- **Honeypot** formulaire : champ caché `liam_hp` + check serveur (faux succès si rempli).
- **Témoignages** : placeholders marqués — à remplacer par de vrais retours.
- Pas de bandeau cookies (aucun cookie tiers ; analytics Cloudflare si besoin).
- **CTA principal partout** : « Candidater » (et non « devis »).
