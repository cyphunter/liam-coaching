import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // CTA principal — dégradé électrique + glow
        accent:
          "bg-gradient-to-r from-electric via-gold-500 to-violet text-white shadow-gold-glow hover:shadow-glow-strong hover:brightness-110",
        // pilule claire (secondaire fort sur fond sombre)
        primary: "bg-ivory text-noir-950 hover:bg-white shadow-soft",
        // contour discret
        outline: "bg-transparent text-ink ring-1 ring-white/20 hover:bg-white/[0.06]",
        // contour clair sur fond sombre
        outlineLight:
          "bg-transparent text-ivory ring-1 ring-white/30 hover:bg-white/10",
        ghost: "text-ink hover:bg-white/[0.06]",
        link: "text-gold-700 underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-6 text-sm",
        lg: "h-14 px-8 text-[0.95rem]",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "accent", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
