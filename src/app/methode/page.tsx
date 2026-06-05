import type { Metadata } from "next";
import Link from "next/link";
import {
  Check,
  Layers,
  Filter,
  Route,
  ShieldCheck,
  PhoneCall,
  ArrowUpRight,
} from "lucide-react";

import { buildMetadata } from "@/lib/seo";
import { prestations, type PrestationIcon } from "@/data/prestations";

import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { PageHero } from "@/components/public/page-hero";
import { SectionHeading } from "@/components/public/section-heading";
import { ParcoursTimeline } from "@/components/public/parcours-timeline";
import { InclusGrid } from "@/components/public/inclus-grid";
import { CtaBandeau } from "@/components/public/cta-bandeau";
import { StickyMobileCTA } from "@/components/public/sticky-mobile-cta";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "La méthode",
  description:
    "La méthode de Liam pour closer sans objections : en 30 jours on restructure ton offre, on installe un setting qui filtre, on écrit ton process de vente, on traite tes objections en amont et on analyse tes calls réels.",
  path: "/methode",
});

const ICONS: Record<PrestationIcon, typeof Layers> = {
  Layers,
  Filter,
  Route,
  ShieldCheck,
  PhoneCall,
};

export default function MethodePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="La méthode — 30 jours"
          title={
            <>
              5 fronts, une mécanique qui{" "}
              <span className="italic-display gradient-gold">close toute seule</span>.
            </>
          }
          intro="Tu n'as pas un problème de closing, tu as un problème de structure. On la répare de bout en bout — et tu gardes ton ton, ta personnalité, ta façon de parler."
        />

        {/* Les 5 fronts détaillés */}
        <div className="pb-8">
          {prestations.map((p, i) => {
            const Icon = ICONS[p.icon];
            const reverse = i % 2 === 1;
            return (
              <section
                key={p.slug}
                id={p.slug}
                className={cn(
                  "scroll-mt-28 py-16 lg:py-20",
                  reverse ? "bg-bone" : "bg-paper",
                )}
              >
                <div className="container-soft grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  {/* Panneau visuel (numéro + icône) */}
                  <ScrollReveal className={cn(reverse && "lg:order-2")}>
                    <div className="glass-card relative flex aspect-[5/4] flex-col justify-between overflow-hidden p-8">
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold-500/20 blur-3xl"
                      />
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-violet/20 blur-3xl"
                      />
                      <div className="relative flex items-start justify-between">
                        <span className="section-number leading-none">{p.num}</span>
                        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-500/15 text-gold-300 ring-1 ring-gold-500/25">
                          <Icon size={24} aria-hidden />
                        </span>
                      </div>
                      <p className="relative font-display text-lg text-cream-100/80">
                        <span className="text-stone-400">Ce que ça règle :</span>
                        <br />
                        {p.pain}
                      </p>
                    </div>
                  </ScrollReveal>

                  {/* Contenu */}
                  <ScrollReveal delay={0.1} className={cn(reverse && "lg:order-1")}>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                      Front {p.num}
                    </p>
                    <h2 className="fluid-h3 mt-3 font-display text-ivory">{p.title}</h2>
                    <p className="mt-4 leading-relaxed text-stone-500">{p.description}</p>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-sm text-cream-100/80">
                          <Check size={16} aria-hidden className="mt-0.5 shrink-0 text-gold-300" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </ScrollReveal>
                </div>
              </section>
            );
          })}
        </div>

        {/* Déroulé semaine par semaine */}
        <section className="section-noir grain relative overflow-hidden py-24 lg:py-32">
          <div aria-hidden className="fil-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="container-soft relative max-w-4xl">
            <ScrollReveal className="mb-12">
              <SectionHeading
                eyebrow="Le déroulé"
                title="30 jours, semaine par semaine."
                intro="Un rythme clair, des livrables concrets à chaque étape — et un accompagnement qui ne s'arrête pas à la fin du programme."
              />
            </ScrollReveal>
            <ParcoursTimeline />
          </div>
        </section>

        {/* Inclus */}
        <section className="relative bg-paper py-24 lg:py-32">
          <div className="container-soft">
            <ScrollReveal className="mb-14">
              <SectionHeading
                eyebrow="Ce qui est inclus"
                title="Tout est dans le 1:1."
                intro="Pas de modules préenregistrés à regarder seul : on bosse sur ton activité réelle."
              />
            </ScrollReveal>
            <InclusGrid />
            <ScrollReveal delay={0.05}>
              <div className="mt-10 text-center">
                <Link
                  href="/resultats"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-gold-300 transition-colors hover:text-gold-200"
                >
                  Voir les résultats
                  <ArrowUpRight size={15} aria-hidden className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <CtaBandeau />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
