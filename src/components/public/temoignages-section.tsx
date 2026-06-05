import { Quote, Star, TrendingUp } from "lucide-react";
import { temoignages } from "@/data/temoignages";
import { StaggerReveal, StaggerItem } from "@/components/motion/stagger-reveal";

export function TemoignagesSection() {
  return (
    <StaggerReveal className="grid gap-6 md:grid-cols-3">
      {temoignages.map((t) => (
        <StaggerItem key={t.author} className="h-full">
          <figure className="glass-card flex h-full flex-col p-7">
            <Quote size={28} aria-hidden className="text-gold-500/80" />
            {t.rating ? (
              <div className="mt-4 flex gap-0.5" aria-label={`Note : ${t.rating} sur 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    aria-hidden
                    className={i < (t.rating ?? 0) ? "fill-gold-500 text-gold-500" : "text-stone-400"}
                  />
                ))}
              </div>
            ) : null}
            <blockquote className="mt-4 flex-1 leading-relaxed text-cream-100/85">
              {t.quote}
            </blockquote>
            {t.result ? (
              <p className="mt-5 inline-flex items-center gap-2 self-start rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success ring-1 ring-success/20">
                <TrendingUp size={13} aria-hidden />
                {t.result}
              </p>
            ) : null}
            <figcaption className="mt-5 border-t border-white/10 pt-4">
              <p className="font-display text-lg text-ivory">{t.author}</p>
              <p className="text-sm text-stone-400">{t.context}</p>
            </figcaption>
          </figure>
        </StaggerItem>
      ))}
    </StaggerReveal>
  );
}
