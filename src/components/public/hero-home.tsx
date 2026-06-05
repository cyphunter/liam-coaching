"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { SmartImage } from "@/components/ui/smart-image";
import { media } from "@/data/media";
import { references } from "@/data/parcours";

const EASE = [0.16, 1, 0.3, 1] as const;

const proof = ["+100 calls analysés", "Coaching 1:1", "Shadowing live"];

export function HeroHome() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
  };

  return (
    <section className="hero-cinema grain relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Fonds */}
      <div aria-hidden className="mesh-bg" />
      <div aria-hidden className="aurora opacity-70" />
      <div
        aria-hidden
        className="dot-pattern pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-paper/40 via-transparent to-paper"
      />

      {/* Contenu */}
      <div className="container-soft relative z-10 grid items-center gap-12 pb-24 pt-32 lg:grid-cols-12 lg:gap-10 lg:pb-28">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="lg:col-span-7"
        >
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-cream-100 ring-1 ring-white/15 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-500" />
            </span>
            Closing sous 40 % ? Tu es au bon endroit.
          </motion.span>

          <motion.h1 variants={item} className="fluid-display mt-6 text-ivory">
            Je t&apos;installe mes process pour closer{" "}
            <span className="italic-display gradient-gold">sans objections</span>.
          </motion.h1>

          <motion.p variants={item} className="fluid-lead mt-6 max-w-xl text-cream-100/80">
            Tes leads sont chauds, ton expertise est solide. Mais à chaque call, le même refrain :
            «&nbsp;c&apos;est super intéressant, je vais réfléchir.&nbsp;» Le problème, ce n&apos;est pas ton
            closing — c&apos;est tout ce qui se passe <span className="text-ivory">avant</span>.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="pulse-ring group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric via-gold-500 to-violet px-7 py-3.5 text-sm font-semibold text-white shadow-gold-glow transition-all duration-300 hover:shadow-glow-strong hover:brightness-110"
            >
              Candidater
              <ArrowUpRight
                size={17}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <Link
              href="/methode"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-ivory ring-1 ring-white/25 backdrop-blur-sm transition-colors duration-300 hover:bg-white/10"
            >
              Voir la méthode
            </Link>
          </motion.div>

          {/* Bandeau preuve (repris de la bannière) */}
          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-cream-100/65"
          >
            {proof.map((p, i) => (
              <span key={p} className="inline-flex items-center gap-3">
                {i > 0 ? <span className="text-gold-500/60" aria-hidden>•</span> : null}
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles size={12} aria-hidden className="text-gold-400" />
                  {p}
                </span>
              </span>
            ))}
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.7rem] uppercase tracking-[0.18em] text-cream-100/60"
          >
            <span>Pour les —</span>
            {references.slice(0, 4).map((ref, i) => (
              <span key={ref} className="flex items-center gap-x-4">
                {i > 0 ? <span className="text-gold-500/50">✦</span> : null}
                <span className="text-cream-100/70">{ref}</span>
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Portrait (lg+) */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          className="relative hidden lg:col-span-5 lg:block"
        >
          <div className="relative mx-auto max-w-sm">
            {/* glow */}
            <div
              aria-hidden
              className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-electric/40 via-gold-500/30 to-violet/40 blur-3xl"
            />
            <div className="group gradient-ring frame-premium relative aspect-[4/5]">
              <SmartImage
                src={media.portrait}
                alt="Portrait de Liam, coach en closing et setting"
                fill
                priority
                sizes="(min-width: 1024px) 30vw, 0px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-noir-950/60 via-transparent to-transparent"
              />
              <span aria-hidden className="card-shine" />
            </div>

            {/* Badges flottants */}
            <div className="glass-dark float-soft absolute -left-6 top-10 rounded-2xl px-4 py-3 text-left shadow-cinema">
              <p className="font-display text-2xl text-ivory">+10</p>
              <p className="text-[0.7rem] text-cream-100/70">indépendants accompagnés</p>
            </div>
            <div
              className="glass-dark float-soft absolute -right-5 bottom-12 rounded-2xl px-4 py-3 text-left shadow-cinema"
              style={{ animationDelay: "1.2s" }}
            >
              <p className="font-display text-2xl text-gold-300">×2</p>
              <p className="text-[0.7rem] text-cream-100/70">rentabilité garantie</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Indicateur de scroll */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex">
        <span className="scroll-cue" aria-hidden />
        <span className="text-[0.62rem] uppercase tracking-[0.25em] text-cream-100/50">
          Défiler
        </span>
      </div>
    </section>
  );
}
