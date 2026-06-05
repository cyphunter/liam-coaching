import { Search, Hammer, Dumbbell, LineChart } from "lucide-react";
import { processSteps, type ProcessStep } from "@/data/process";
import { StaggerReveal, StaggerItem } from "@/components/motion/stagger-reveal";
import { cn } from "@/lib/utils";

const ICONS: Record<ProcessStep["icon"], typeof Search> = {
  Search,
  Hammer,
  Dumbbell,
  LineChart,
};

export function ProcessSteps({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";

  return (
    <StaggerReveal className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((step) => {
        const Icon = ICONS[step.icon];
        return (
          <StaggerItem key={step.num} className="relative">
            <span
              className={cn("editorial-num", !dark && "editorial-num--ink")}
              style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)" }}
            >
              {step.num}
            </span>
            <span
              className={cn(
                "mt-4 inline-flex h-11 w-11 items-center justify-center rounded-full ring-1",
                dark
                  ? "bg-ivory/5 text-gold-300 ring-ivory/15"
                  : "bg-noir-900/[0.04] text-gold-700 ring-noir-900/10",
              )}
            >
              <Icon size={18} aria-hidden />
            </span>
            <h3 className={cn("mt-4 font-display text-xl", dark ? "text-ivory" : "text-ink")}>
              {step.title}
            </h3>
            <p
              className={cn(
                "mt-2 text-sm leading-relaxed",
                dark ? "text-cream-100/70" : "text-stone-500",
              )}
            >
              {step.description}
            </p>
          </StaggerItem>
        );
      })}
    </StaggerReveal>
  );
}
