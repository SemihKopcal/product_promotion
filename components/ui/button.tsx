"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  children: React.ReactNode;
}

/**
 * Brand button. Primary = warm gradient with a subtle sheen sweep on hover.
 * Transitions kept in the 150–300ms range (Trust & Authority guidance).
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", className, children, ...props }, ref) => {
    const base =
      "group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

    const variants = {
      primary:
        "bg-gradient-to-r from-brand-400 to-brand-600 text-white shadow-warm hover:shadow-[0_22px_60px_-16px_rgba(242,106,33,0.55)] hover:-translate-y-0.5 focus-visible:ring-brand-400",
      secondary:
        "bg-white text-ink shadow-soft ring-1 ring-ink/10 hover:ring-sky-300 hover:text-sky-700 hover:-translate-y-0.5 focus-visible:ring-sky-400",
      ghost:
        "text-ink-soft hover:text-brand-600 focus-visible:ring-brand-300",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], className)}
        {...props}
      >
        {variant === "primary" && (
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
        )}
        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
      </button>
    );
  }
);

Button.displayName = "Button";
