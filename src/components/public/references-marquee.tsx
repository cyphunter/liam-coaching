import { Marquee } from "@/components/motion/marquee";
import { references } from "@/data/parcours";

/**
 * Bandeau de confiance, juste après le hero : profils d'indépendants
 * accompagnés (défilement infini).
 */
export function ReferencesMarquee() {
  return (
    <section
      aria-label="Profils d'indépendants accompagnés"
      className="border-y border-white/5 bg-noir-950 py-1.5 text-cream-100"
    >
      <Marquee
        items={references}
        separator="✦"
        itemClassName="text-lg md:text-xl uppercase tracking-[0.22em] text-cream-100/75"
        separatorClassName="text-gold-500"
      />
    </section>
  );
}
