# Liam — site vitrine (closing & setting)

Site Next.js 16 + Cloudflare Workers — **showcase pur** (pas de DB). Coach en closing
pour indépendants.

> Référence agence : voir `../CLAUDE.md` et `../CONVENTIONS.md` à la racine de `freelance/`.
> Spécifique projet : voir `./CLAUDE.md`.

## Démarrage rapide

```bash
npm install
npm run dev            # localhost:3000  (heap cappée 4 Go)
npm run dev:webpack    # fallback si fuite Turbopack
npm run preview        # build OpenNext + preview Workers local
```

## Stack

- **Next.js 16** App Router + React 19 + TypeScript strict
- **Cloudflare Workers** via `@opennextjs/cloudflare`
- **Tailwind v4** (CSS-first via `@theme`, dark-first navy + accent bleu/indigo/violet)
- **Framer Motion** + CSS pour les animations (scroll natif, `prefers-reduced-motion` respecté)
- **Resend** + React Email (formulaire de candidature)
- **Zod** validation, **sanitize-html** sur l'input, honeypot `liam_hp`
- **schema-dts** JSON-LD (ProfessionalService + FAQPage + Person)
- Polices : **Space Grotesk** (display) + **Inter** (body)

Pas de D1 / R2 / KV : aucune donnée persistée, médias bundlés dans `public/`.

## Scripts

| Script | Effet |
|---|---|
| `npm run dev` | Serveur dev Next.js (localhost:3000), heap cappée |
| `npm run dev:webpack` | Dev sans Turbopack (fallback fuite mémoire) |
| `npm run dev:clean` | `clean` + `dev` |
| `npm run build:next` | Build Next.js (validation) |
| `npm run build` | Build OpenNext (production Workers) |
| `npm run preview` | Build + preview Workers local |
| `npm run deploy` | Build + deploy Workers prod |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run download-assets` | (Re)génère les .webp depuis `../liam-linkedin/` via ffmpeg |

## Contenu éditable (sans toucher au code)

- **`src/lib/site-config.ts`** — nom, baseline, coordonnées, navigation, réseaux, mentions légales.
- **`src/data/*.ts`** — un fichier par sujet :
  - `prestations.ts` → les **5 fronts** de la méthode
  - `process.ts` → les 4 temps de l'accompagnement
  - `parcours.ts` → `methodPhases` (déroulé 30 j) + `references` (profils accompagnés)
  - `stats.ts`, `faq.ts`, `temoignages.ts` (⚠ placeholders), `savoir-faire.ts`, `inclus.ts`
- **Images** : `public/images/portrait-liam.webp` + `public/images/hero/banner.webp`.

## Pages

`/` (landing) · `/methode` · `/resultats` · `/contact` (candidature) · `/mentions-legales` · `/confidentialite`

## Avant livraison

Voir [`PRELAUNCH.md`](./PRELAUNCH.md) et [`LIVRAISON.md`](./LIVRAISON.md).

## À faire avant mise en ligne

- Confirmer le **nom légal complet**, le **SIRET**, l'**email** et le **domaine** réels (placeholders dans `site-config.ts`).
- Remplacer les **témoignages** placeholders par de vrais retours (avec accord).
- Renseigner le **secret Resend** : `wrangler secret put RESEND_API_KEY`.
- Vérifier le domaine d'envoi Resend (`RESEND_FROM_EMAIL`).
- Lancer **Lighthouse mobile** (cible ≥ 95) et soumettre le sitemap (Search Console / Bing).
