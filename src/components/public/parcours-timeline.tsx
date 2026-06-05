import { methodPhases } from "@/data/parcours";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { cn } from "@/lib/utils";

export function ParcoursTimeline() {
  return (
    <ol className="mt-4">
      {methodPhases.map((phase, i) => {
        const last = i === methodPhases.length - 1;
        return (
          <ScrollReveal as="li" key={`${phase.title}-${phase.period}`} delay={i * 0.04}>
            <div className="grid grid-cols-[auto_1fr] gap-x-5">
              {/* Rail */}
              <div className="flex flex-col items-center">
                <span
                  aria-hidden
                  className={cn(
                    "mt-1.5 h-3 w-3 shrink-0 rounded-full",
                    phase.current
                      ? "bg-gold-500 ring-4 ring-gold-500/25"
                      : "bg-gold-700 ring-4 ring-gold-500/10",
                  )}
                />
                {!last ? (
                  <span
                    aria-hidden
                    className="mt-1 w-px flex-1 bg-gradient-to-b from-gold-500/45 to-gold-500/5"
                  />
                ) : null}
              </div>

              {/* Contenu */}
              <div className={last ? "pb-2" : "pb-12"}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">
                    {phase.period}
                  </span>
                  {phase.tag ? (
                    <span className="inline-flex items-center rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[0.68rem] font-medium text-cream-100/80 ring-1 ring-white/10">
                      {phase.tag}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-2 font-display text-xl text-ivory">{phase.title}</h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-stone-500">
                  {phase.description}
                </p>
              </div>
            </div>
          </ScrollReveal>
        );
      })}
    </ol>
  );
}
