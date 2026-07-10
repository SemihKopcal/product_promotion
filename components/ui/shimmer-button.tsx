"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ShimmerButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
}

/**
 * Magic UI-style shimmer button with a rotating conic glow border.
 * Ice/cyan themed for the Hilotherm high-tech identity.
 */
export const ShimmerButton = React.forwardRef<
  HTMLButtonElement,
  ShimmerButtonProps
>(({ className, children, ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={cn(
        "group relative z-0 inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full border border-cyan-400/30 bg-[#0a1626] px-8 py-3.5 text-sm font-semibold tracking-wide text-white transition-transform duration-200 active:translate-y-px",
        "shadow-[0_0_25px_-6px_rgba(34,211,238,0.6)] hover:shadow-[0_0_45px_-6px_rgba(34,211,238,0.9)]",
        className
      )}
      {...props}
    >
      {/* rotating conic glow */}
      <span className="absolute inset-0 -z-10 overflow-hidden rounded-full">
        <span className="absolute inset-[-200%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0%,#22d3ee_10%,transparent_25%)]" />
      </span>
      {/* inner fill mask */}
      <span className="absolute inset-[1.5px] -z-10 rounded-full bg-[#0a1626]" />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  );
});

ShimmerButton.displayName = "ShimmerButton";
