import Link from "next/link";
import { ArrowUpRight, Users, MessagesSquare, ShieldCheck } from "lucide-react";
import { SmartImage } from "@/components/ui/smart-image";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { siteConfig } from "@/lib/site-config";
import { media } from "@/data/media";

const chips = [
  { icon: Users, label: "+10 indépendants accompagnés" },
  { icon: MessagesSquare, label: "+100 calls analysés" },
  { icon: ShieldCheck, label: "Garantie 2× rentabilisé" },
];

export function AboutSection() {
  return (
    <section className="section-noir grain relative overflow-hidden py-24 lg:py-32">
      <div aria-hidden className="fil-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-soft relative grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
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
            <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-noir-950/70 px-4 py-1.5 text-xs font-medium text-ivory ring-1 ring-white/15 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" aria-hidden />
              {siteConfig.name} · {siteConfig.role}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="lg:col-span-7">
          <p className="eyebrow eyebrow--light">Qui je suis</p>
          <h2 className="fluid-h2 mt-4 text-ivory">
            Tu gardes ton ton.{" "}
            <span className="italic-display gradient-gold">J&apos;installe la mécanique</span>{" "}
            en dessous.
          </h2>
          <p className="fluid-lead mt-6 text-cream-100/85">
            J&apos;ai accompagné plus de 10 indépendants qui pensaient tous avoir un problème de
            vente. Ils avaient un problème de structure. On a tout repris de zéro — et aujourd&apos;hui
            leurs prospects se closent eux-mêmes, sans qu&apos;ils aient à les pousser.
          </p>
          <p className="mt-5 leading-relaxed text-cream-100/70">
            Je ne te donne pas un script à réciter ni une méthode magique. On part de ton offre,
            de tes vrais calls, de ta façon de parler. On répare ce qui fuit — offre, setting,
            process, objections — et on installe une mécanique qui transforme tes conversations
            en décisions claires. Je reste avec toi jusqu&apos;à ce que tu aies rentabilisé 2× l&apos;accompagnement.
          </p>

          <ul className="mt-8 flex flex-wrap gap-3">
            {chips.map((c) => (
              <li
                key={c.label}
                className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-sm text-cream-100/85 ring-1 ring-white/12"
              >
                <c.icon size={14} aria-hidden className="text-gold-400" />
                {c.label}
              </li>
            ))}
          </ul>

          <Link
            href="/resultats"
            className="group mt-9 inline-flex items-center gap-2 text-sm font-medium text-gold-300 transition-colors hover:text-gold-200"
          >
            Voir les résultats
            <ArrowUpRight
              size={15}
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
