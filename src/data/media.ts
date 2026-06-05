/**
 * Chemins centralisés des images du site.
 *
 * Le portrait et la bannière proviennent du dossier `../liam-linkedin/`.
 * Le reste de l'identité visuelle est en CSS (gradients, glass, glow) — pas de
 * photo de stock, pour rester 100 % personnel. Quand Liam fournit l'URL de son
 * site, scraper les visuels et les déposer aux mêmes chemins dans `public/images/`.
 *
 * Le script `npm run download-assets` prépare/convertit les fichiers en .webp.
 */

export const media = {
  /** Bannière LinkedIn (dégradé bleu/violet) — fond décoratif. */
  hero: "/images/hero/banner.webp",
  /** Portrait de Liam. */
  portrait: "/images/portrait-liam.webp",
} as const;
