import type { Metadata } from "next";
import { Mail, Globe, Clock, Linkedin, BadgeCheck, ListChecks } from "lucide-react";

import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { PageHero } from "@/components/public/page-hero";
import { ContactForm } from "@/components/public/contact-form";
import { StickyMobileCTA } from "@/components/public/sticky-mobile-cta";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

export const metadata: Metadata = buildMetadata({
  title: "Candidater",
  description:
    "Candidate à l'accompagnement closing de Liam. Dis-moi ton activité, ton taux de closing et là où ça bloque. Places limitées pour garder un vrai 1:1.",
  path: "/contact",
});

const coordonnees = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
  },
  {
    icon: Globe,
    label: "Format",
    value: siteConfig.contact.serviceAreaLabel,
  },
  {
    icon: Clock,
    label: "Disponibilité",
    value: siteConfig.contact.availabilityLabel,
  },
];

const etapes = [
  "Tu remplis le formulaire en 2 minutes.",
  "Je lis ta candidature personnellement.",
  "Si on est faits pour bosser ensemble, je te réponds vite avec les prochaines étapes.",
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="Candidater"
          title={
            <>
              Closing sous 40 % ?{" "}
              <span className="italic-display gradient-gold">Candidate.</span>
            </>
          }
          intro="Dis-moi ton activité, ton taux de closing actuel et là où ça bloque. Plus tu es précis, mieux je peux t'aider — et te dire franchement si on est faits pour travailler ensemble."
        />

        <section className="bg-paper pb-24 pt-4 lg:pb-32">
          <div className="container-soft grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Colonne info */}
            <ScrollReveal className="lg:col-span-5">
              {/* Comment ça se passe */}
              <div className="glass-card p-6 sm:p-7">
                <p className="flex items-center gap-2 font-display text-lg text-ivory">
                  <ListChecks size={18} aria-hidden className="text-gold-300" />
                  Comment ça se passe
                </p>
                <ol className="mt-5 space-y-4">
                  {etapes.map((e, i) => (
                    <li key={e} className="flex items-start gap-3 text-sm text-cream-100/80">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold-500/15 text-xs font-semibold text-gold-300 ring-1 ring-gold-500/25">
                        {i + 1}
                      </span>
                      {e}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Coordonnées */}
              <ul className="mt-6 space-y-4">
                {coordonnees.map((c) => {
                  const content = (
                    <>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold-500/15 text-gold-300 ring-1 ring-gold-500/25">
                        <c.icon size={18} aria-hidden />
                      </span>
                      <span>
                        <span className="block text-xs uppercase tracking-[0.16em] text-stone-400">
                          {c.label}
                        </span>
                        <span className="mt-0.5 block text-ink">{c.value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={c.label}>
                      {c.href ? (
                        <a
                          href={c.href}
                          className="flex items-start gap-4 rounded-xl p-2 transition-colors hover:bg-white/[0.04]"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="flex items-start gap-4 p-2">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              {siteConfig.social.linkedin ? (
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 px-2 text-sm font-medium text-gold-300 hover:text-gold-200"
                >
                  <Linkedin size={16} aria-hidden />
                  Profil LinkedIn
                </a>
              ) : null}

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-gold-500/25 bg-gold-500/[0.07] p-5 text-sm">
                <BadgeCheck size={18} aria-hidden className="mt-0.5 shrink-0 text-gold-300" />
                <p className="text-cream-100/85">
                  <span className="font-semibold text-ivory">Places limitées.</span> Je garde un
                  vrai 1:1 illimité, donc je n&apos;accompagne qu&apos;un petit nombre
                  d&apos;indépendants à la fois.
                </p>
              </div>
            </ScrollReveal>

            {/* Formulaire */}
            <ScrollReveal delay={0.1} className="lg:col-span-7">
              <div className="glass-card p-6 sm:p-8 lg:p-10">
                <ContactForm />
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
