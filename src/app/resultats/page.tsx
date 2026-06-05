import type { Metadata } from "next";

import { buildMetadata } from "@/lib/seo";
import { references } from "@/data/parcours";
import { media } from "@/data/media";

import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { PageHero } from "@/components/public/page-hero";
import { SectionHeading } from "@/components/public/section-heading";
import { StatsEditorial } from "@/components/public/stats-editorial";
import { TemoignagesSection } from "@/components/public/temoignages-section";
import { SavoirFaireGrid } from "@/components/public/savoir-faire-grid";
import { CtaBandeau } from "@/components/public/cta-bandeau";
import { StickyMobileCTA } from "@/components/public/sticky-mobile-cta";
import { SmartImage } from "@/components/ui/smart-image";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

export const metadata: Metadata = buildMetadata({
  title: "Résultats",
  description:
    "Les résultats de l'accompagnement de Liam : des indépendants qui closent davantage, avec moins de calls et sans pousser. Coachs, consultants, freelances et prestataires de service.",
  path: "/resultats",
});

export default function ResultatsPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="Résultats"
          title={
            <>
              Quand la structure est bonne,{" "}
              <span className="italic-display gradient-gold">le closing suit</span>.
            </>
          }
          intro="Plus de 10 indépendants accompagnés, plus de 100 calls analysés. La plupart pensaient mal vendre — ils avaient juste une structure qui fuyait."
        />

        {/* Portrait + récit */}
        <section className="bg-paper pb-8 pt-4 lg:pt-8">
          <div className="container-soft grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <ScrollReveal className="lg:col-span-5">
              <div className="frame-premium relative aspect-[4/5]">
                <SmartImage
                  src={media.portrait}
                  alt="Portrait de Liam, coach en closing et setting"
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-noir-950/70 via-transparent to-transparent"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1} className="lg:col-span-7">
              <p className="fluid-lead text-cream-100/85">
                On a tout repris de zéro, et aujourd&apos;hui leurs prospects se closent eux-mêmes,
                sans qu&apos;ils aient à les pousser.
              </p>
              <p className="mt-5 leading-relaxed text-stone-500">
                Je n&apos;arrive pas avec un script ni une recette miracle. Je pars de ton offre,
                de tes vrais calls, de ta façon de parler. On répare ce qui fait fuir tes
                prospects — une offre floue, un setting inexistant, un process improvisé, des
                objections subies à la fin — et on installe une mécanique qui transforme tes
                conversations en décisions claires.
              </p>
              <p className="mt-5 leading-relaxed text-stone-500">
                1:1 illimité, WhatsApp direct, et un engagement simple : je reste avec toi
                jusqu&apos;à ce que tu aies rentabilisé 2× l&apos;accompagnement. L&apos;objectif
                n&apos;est pas de finir un programme, c&apos;est que ça te rapporte.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Chiffres */}
        <section className="section-noir grain relative overflow-hidden py-20 lg:py-24">
          <div aria-hidden className="fil-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="container-soft relative">
            <ScrollReveal className="mb-12">
              <SectionHeading eyebrow="En chiffres" title="L'accompagnement en bref." light />
            </ScrollReveal>
            <StatsEditorial tone="dark" />
          </div>
        </section>

        {/* Témoignages */}
        <section className="bg-paper py-24 lg:py-32">
          <div className="container-soft">
            <ScrollReveal className="mb-14">
              <SectionHeading
                eyebrow="Ils en parlent"
                title="Des retours d'indépendants accompagnés."
                intro="Exemples illustratifs — à remplacer par de vrais avis avant mise en ligne."
              />
            </ScrollReveal>
            <TemoignagesSection />
          </div>
        </section>

        {/* Profils accompagnés */}
        <section className="bg-bone py-24 lg:py-32">
          <div className="container-soft">
            <ScrollReveal className="mb-10">
              <SectionHeading
                eyebrow="Pour qui"
                title="Les indépendants que j'accompagne."
                intro="Tu as déjà des leads chauds et une vraie expertise, mais tes prospects « réfléchissent » ? On est faits pour bosser ensemble."
              />
            </ScrollReveal>
            <ScrollReveal delay={0.05}>
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {references.map((ref) => (
                  <li
                    key={ref}
                    className="glass-card flex items-center justify-center px-4 py-8 text-center font-display text-lg text-ivory"
                  >
                    {ref}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </section>

        {/* Ce que tu gagnes */}
        <section className="bg-paper py-24 lg:py-32">
          <div className="container-soft">
            <ScrollReveal className="mb-12">
              <SectionHeading
                eyebrow="Ce que tu gagnes"
                title="Ce qui change concrètement."
              />
            </ScrollReveal>
            <SavoirFaireGrid />
          </div>
        </section>

        <CtaBandeau />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
