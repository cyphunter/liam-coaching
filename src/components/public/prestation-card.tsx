import Link from "next/link";
import { ArrowUpRight, Layers, Filter, Route, ShieldCheck, PhoneCall } from "lucide-react";
import type { Prestation, PrestationIcon } from "@/data/prestations";

const ICONS: Record<PrestationIcon, typeof Layers> = {
  Layers,
  Filter,
  Route,
  ShieldCheck,
  PhoneCall,
};

export function PrestationCard({ prestation }: { prestation: Prestation }) {
  const Icon = ICONS[prestation.icon];

  return (
    <Link
      href={`/methode#${prestation.slug}`}
      className="glass-card group relative flex h-full flex-col overflow-hidden p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
    >
      {/* halo au survol */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold-500/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="flex items-start justify-between gap-4">
        <span
          className="editorial-num"
          style={{ fontSize: "clamp(2.25rem, 4vw, 3rem)" }}
          aria-hidden
        >
          {prestation.num}
        </span>
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold-500/15 text-gold-700 ring-1 ring-gold-500/25 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-white">
          <Icon size={20} aria-hidden />
        </span>
      </div>

      <h3 className="mt-5 font-display text-xl leading-snug text-ivory">{prestation.title}</h3>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-cream-100/70">
        {prestation.summary}
      </p>

      <p className="mt-5 border-t border-white/10 pt-4 text-xs italic text-stone-400">
        {prestation.pain}
      </p>

      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-gold-300">
        Voir ce front
        <ArrowUpRight
          size={15}
          aria-hidden
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </Link>
  );
}
