import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";

/**
 * Barre d'action fixe en bas d'écran, mobile uniquement.
 * Fond solide (pas de backdrop-blur — évite les artefacts au scroll).
 */
export function StickyMobileCTA() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-white/10 bg-bone px-3 pt-3 shadow-[0_-8px_24px_-12px_rgb(0_0_0_/_0.6)] md:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <Link
        href="/methode"
        className="flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-sm font-medium text-ink ring-1 ring-white/20 transition-colors hover:bg-white/[0.06]"
      >
        <Compass size={16} aria-hidden className="text-gold-400" />
        La méthode
      </Link>
      <Link
        href="/contact"
        className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-electric via-gold-500 to-violet py-3 text-sm font-semibold text-white shadow-gold-glow transition hover:brightness-110"
      >
        Candidater
        <ArrowUpRight size={16} aria-hidden />
      </Link>
    </div>
  );
}
