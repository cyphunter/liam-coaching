import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

export function CtaBandeau() {
  return (
    <section className="section-noir grain relative overflow-hidden py-24 lg:py-32">
      <div aria-hidden className="aurora opacity-60" />
      <div aria-hidden className="fil-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-narrow relative text-center">
        <ScrollReveal>
          <p className="eyebrow eyebrow--center eyebrow--light">Places limitées</p>
          <h2 className="fluid-h2 mt-5 text-ivory">
            Closing sous 40 % ?{" "}
            <span className="italic-display gradient-gold">Candidate.</span>
          </h2>
          <p className="fluid-lead mx-auto mt-6 max-w-xl text-cream-100/80">
            Dis-moi où tu en es : ton activité, ton taux de closing, là où ça bloque. Si on est
            faits pour travailler ensemble, on installe ta mécanique en 30 jours — et je reste
            jusqu&apos;à ce que tu aies rentabilisé 2× l&apos;accompagnement.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="pulse-ring group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric via-gold-500 to-violet px-7 py-3.5 text-sm font-semibold text-white shadow-gold-glow transition-all duration-300 hover:shadow-glow-strong hover:brightness-110"
            >
              Candidater maintenant
              <ArrowUpRight
                size={16}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <Link
              href="/methode"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-ivory ring-1 ring-white/25 transition-colors duration-300 hover:bg-white/10"
            >
              <MessageSquare size={16} aria-hidden className="text-gold-400" />
              Découvrir la méthode
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
