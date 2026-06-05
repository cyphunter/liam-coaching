import * as React from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  invalid?: boolean;
};

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, invalid, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn(
          "flex min-h-[140px] w-full rounded-md bg-white/[0.04] px-4 py-3 text-sm text-ink shadow-sm ring-1 ring-white/12 transition-all duration-300 placeholder:text-stone-400 hover:ring-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:shadow-[0_0_0_5px_rgb(99_102_241_/_0.16)] disabled:cursor-not-allowed disabled:opacity-50",
          invalid &&
            "ring-error focus-visible:ring-error focus-visible:shadow-[0_0_0_5px_rgb(251_113_133_/_0.16)]",
          className,
        )}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";
