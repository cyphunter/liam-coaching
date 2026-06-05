import {
  Target,
  Filter,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
  Infinity as InfinityIcon,
} from "lucide-react";
import { savoirFaire, type SavoirFaire } from "@/data/savoir-faire";
import { StaggerReveal, StaggerItem } from "@/components/motion/stagger-reveal";

const ICONS: Record<SavoirFaire["icon"], typeof Target> = {
  Target,
  Filter,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
  Infinity: InfinityIcon,
};

export function SavoirFaireGrid() {
  return (
    <StaggerReveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {savoirFaire.map((sf) => {
        const Icon = ICONS[sf.icon];
        return (
          <StaggerItem key={sf.title} className="h-full">
            <div className="glass-card group h-full p-7">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gold-500/15 text-gold-700 ring-1 ring-gold-500/25 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-white">
                <Icon size={20} aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-xl text-ivory">{sf.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream-100/70">{sf.description}</p>
            </div>
          </StaggerItem>
        );
      })}
    </StaggerReveal>
  );
}
