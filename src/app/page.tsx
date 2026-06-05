import Link from "next/link";
import { ArrowUpRight, X, Check } from "lucide-react";

import { siteConfig, canonicalUrl } from "@/lib/site-config";
import { prestations } from "@/data/prestations";
import { faq } from "@/data/faq";

import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { HeroHome } from "@/components/public/hero-home";
import { SectionHeading } from "@/components/public/section-heading";
import { PrestationCard } from "@/components/public/prestation-card";
import { StatsEditorial } from "@/components/public/stats-editorial";
import { ProcessSteps } from "@/components/public/process-steps";
import { InclusGrid } from "@/components/public/inclus-grid";
import { AboutSection } from "@/components/public/about-section";
import { SavoirFaireGrid } from "@/components/public/savoir-faire-grid";
import { TemoignagesSection } from "@/components/public/temoignages-section";
import { FaqAccordion } from "@/components/public/faq-accordion";
import { CtaBandeau } from "@/components/public/cta-bandeau";
import { StickyMobileCTA } from "@/components/public/sticky-mobile-cta";

import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { StaggerReveal, StaggerItem } from "@/components/motion/stagger-reveal";

import { JsonLd } from "@/components/seo/json-ld";
import type { FAQPage, ProfessionalService, WithContext } from "schema-dts";

const serviceSchema: WithContext<ProfessionalService> = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteConfig.url}#service`,
  name: `${siteConfig.name} — ${siteConfig.role}`,
  description: siteConfig.description,
  url: siteConfig.url,
  image: `${siteConfig.url}/opengraph-image`,
  email: siteConfig.contact.email,
  priceRange: "€€€",
  areaServed: { "@type": "Country", name: "France" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Les 5 fronts de l'accompagnement",
    itemListElement: prestations.map((p) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: p.title,
        description: p.summary,
        url: canonicalUrl(`/methode#${p.slug}`),
      },
    })),
  },
};

const faqSchema: WithContext<FAQPage> = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const avant = [
  "« C'est super intéressant, je vais réfléchir. »",
  "4 relances qui finissent toutes en « vu ».",
  "Des calls avec des prospects tièdes, jamais prêts.",
  "Une offre que le prospect doit décoder.",
];
const apres = [
  "Des prospects qui arrivent déjà convaincus.",
  "Des décisions claires, à la fin du call.",
  "Un agenda rempli de gens chauds et qualifiés.",
  "Une offre désirable dès la première phrase.",
];

export default function HomePage() {
  return (
    <>
      <JsonLd schema={serviceSchema} />
      <JsonLd schema={faqSchema} />
      <Header transparentOnTop />
      <main id="main-content">
        <HeroHome />

        {/* ───────── Manifeste : le vrai problème */}
        <section className="relative overflow-hidden bg-paper py-24 lg:py-32">
          <div aria-hidden className="aurora opacity-40" />
          <div className="container-narrow relative text-center">
            <ScrollReveal>
              <p className="eyebrow eyebrow--center">Le vrai problème</p>
              <h2 className="fluid-h2 mt-5 text-ivory">
                Le problème, ce n&apos;est pas ton closing.{" "}
                <span className="italic-display gradient-gold">C&apos;est ta structure.</span>
              </h2>
              <p className="fluid-lead mx-auto mt-6 max-w-2xl text-stone-500">
                J&apos;ai accompagné plus de 10 indépendants qui pensaient tous avoir un problème
                de vente. Ils avaient un problème de structure. On a tout repris de zéro — et
                aujourd&apos;hui leurs prospects se closent eux-mêmes, sans qu&apos;ils aient à
                les pousser.
              </p>
              <div className="ornament mt-10" aria-hidden />
            </ScrollReveal>

            {/* Avant / Après */}
            <ScrollReveal delay={0.05}>
              <div className="mt-12 grid gap-5 text-left sm:grid-cols-2">
                <div className="glass-card p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">
                    Aujourd&apos;hui
                  </p>
                  <ul className="mt-5 space-y-3">
                    {avant.map((t) => (
                      <li key={t} className="flex items-start gap-3 text-sm text-cream-100/80">
                        <X size={16} aria-hidden className="mt-0.5 shrink-0 text-error" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="glass-card gradient-ring relative overflow-hidden p-7">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-gold-500/12 via-transparent to-violet/12"
                  />
                  <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                    Avec la mécanique
                  </p>
                  <ul className="relative mt-5 space-y-3">
                    {apres.map((t) => (
                      <li key={t} className="flex items-start gap-3 text-sm text-cream-100/90">
                        <Check size={16} aria-hidden className="mt-0.5 shrink-0 text-success" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ───────── Les 5 fronts */}
        <section className="relative bg-bone py-24 lg:py-32">
          <div aria-hidden className="dot-pattern pointer-events-none absolute inset-0 opacity-30" />
          <div className="container-soft relative">
            <div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end">
              <ScrollReveal className="lg:col-span-8">
                <SectionHeading
                  eyebrow="La méthode — 30 jours"
                  title={
                    <>
                      En 30 jours, on attaque{" "}
                      <span className="italic-display gradient-gold">5 fronts</span>.
                    </>
                  }
                  intro="Une seule mécanique, installée sous ta façon de vendre. Tu gardes ton ton ; on répare ce qui fait fuir tes prospects avant même le closing."
                />
              </ScrollReveal>
              <ScrollReveal delay={0.05} className="lg:col-span-4 lg:text-right">
                <Link
                  href="/methode"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-gold-300 transition-colors hover:text-gold-200"
                >
                  Voir la méthode en détail
                  <ArrowUpRight size={15} aria-hidden className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </ScrollReveal>
            </div>
            <StaggerReveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {prestations.map((p) => (
                <StaggerItem key={p.slug} className="h-full">
                  <PrestationCard prestation={p} />
                </StaggerItem>
              ))}
            </StaggerReveal>
          </div>
        </section>

        {/* ───────── Chiffres clés (dark) */}
        <section className="section-noir grain relative overflow-hidden py-20 lg:py-24">
          <div aria-hidden className="fil-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="container-soft relative">
            <ScrollReveal className="mb-12 max-w-2xl">
              <p className="eyebrow eyebrow--light">En quelques chiffres</p>
              <h2 className="fluid-h2 mt-4 text-ivory">
                Du concret, pas de{" "}
                <span className="italic-display gradient-gold">promesses en l&apos;air</span>.
              </h2>
            </ScrollReveal>
            <StatsEditorial tone="dark" />
          </div>
        </section>

        {/* ───────── Comment on travaille */}
        <section className="relative overflow-hidden bg-paper py-24 lg:py-32">
          <div aria-hidden className="dot-pattern pointer-events-none absolute inset-0 opacity-30" />
          <div className="container-soft relative">
            <ScrollReveal className="mb-16 max-w-2xl">
              <SectionHeading
                eyebrow="Comment on travaille"
                title="Une mécanique, posée en 4 temps."
                intro="Du diagnostic à la mesure sur tes vrais calls, chaque étape sert un seul objectif : que ça close tout seul."
              />
            </ScrollReveal>
            <ProcessSteps tone="dark" />
          </div>
        </section>

        {/* ───────── Inclus */}
        <section className="relative bg-bone py-24 lg:py-32">
          <div className="container-soft">
            <ScrollReveal className="mb-14">
              <SectionHeading
                eyebrow="Ce qui est inclus"
                title="Un vrai 1:1, pas une formation en boîte."
                intro="Accès direct, calls analysés un par un, et une garantie qui m'engage sur ton résultat."
              />
            </ScrollReveal>
            <InclusGrid />
          </div>
        </section>

        {/* ───────── À propos (dark) */}
        <AboutSection />

        {/* ───────── Ce que tu gagnes */}
        <section className="relative bg-paper py-24 lg:py-32">
          <div className="container-soft">
            <ScrollReveal className="mb-14">
              <SectionHeading
                eyebrow="Ce que tu gagnes"
                title="Concrètement, ce qui change."
                intro="Pas de théorie : des résultats visibles sur tes prochaines conversations de vente."
              />
            </ScrollReveal>
            <SavoirFaireGrid />
          </div>
        </section>

        {/* ───────── Témoignages */}
        <section className="relative bg-bone py-24 lg:py-32">
          <div className="container-soft">
            <ScrollReveal className="mb-14">
              <SectionHeading
                eyebrow="Ils sont passés par là"
                title="Des indépendants qui ne poussent plus."
                intro="Quelques retours d'accompagnements (exemples illustratifs, à remplacer par de vrais avis)."
              />
            </ScrollReveal>
            <TemoignagesSection />
          </div>
        </section>

        {/* ───────── FAQ */}
        <section className="relative bg-paper py-24 lg:py-32">
          <div className="container-soft grid gap-12 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Questions fréquentes"
                title="Ce que tu te demandes sûrement."
                intro="Une autre question ? Écris-moi, je réponds vite."
              />
              <Link
                href="/contact"
                className="mt-8 hidden items-center gap-2 text-sm font-medium text-gold-300 hover:text-gold-200 lg:inline-flex"
              >
                Poser ma question
                <ArrowUpRight size={15} aria-hidden />
              </Link>
            </ScrollReveal>
            <div className="lg:col-span-7">
              <FaqAccordion entries={faq} />
            </div>
          </div>
        </section>

        <CtaBandeau />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
