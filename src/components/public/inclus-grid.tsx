import { Infinity as InfinityIcon, MessageCircle, PhoneCall, ShieldCheck } from "lucide-react";
import { inclus, type Inclus } from "@/data/inclus";
import { StaggerReveal, StaggerItem } from "@/components/motion/stagger-reveal";
import { cn } from "@/lib/utils";

const ICONS: Record<Inclus["icon"], typeof MessageCircle> = {
  Infinity: InfinityIcon,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
};

export function InclusGrid() {
  return (
    <StaggerReveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {inclus.map((item) => {
        const Icon = ICONS[item.icon];
        return (
          <StaggerItem key={item.title} className="h-full">
            <div
              className={cn(
                "glass-card group relative h-full overflow-hidden p-6",
                item.highlight && "gradient-ring",
              )}
            >
              {item.highlight ? (
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-gold-500/15 via-transparent to-violet/15"
                />
              ) : null}
              <span
                className={cn(
                  "relative grid h-12 w-12 place-items-center rounded-2xl ring-1 transition-colors duration-300",
                  item.highlight
                    ? "bg-gold-500 text-white ring-gold-500/40"
                    : "bg-gold-500/15 text-gold-700 ring-gold-500/25 group-hover:bg-gold-500 group-hover:text-white",
                )}
              >
                <Icon size={20} aria-hidden />
              </span>
              <h3 className="relative mt-5 font-display text-lg text-ivory">{item.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-cream-100/70">
                {item.description}
              </p>
            </div>
          </StaggerItem>
        );
      })}
    </StaggerReveal>
  );
}
