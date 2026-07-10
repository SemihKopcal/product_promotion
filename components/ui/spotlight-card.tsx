"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Tailwind gradient tint pair for the cursor glow, e.g. "brand" | "sky". */
  tint?: "brand" | "sky";
  children: React.ReactNode;
}

const glow = {
  brand: "rgba(242,106,33,0.14)",
  sky: "rgba(27,135,201,0.14)",
};

/**
 * Light spotlight card — a soft tinted glow follows the cursor across a
 * clean white surface. Elegant, not neon.
 */
export function SpotlightCard({
  children,
  className,
  tint = "brand",
  ...props
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-ink/[0.07] bg-white shadow-soft transition-shadow duration-300 hover:shadow-soft-lg",
        className
      )}
      {...props}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(340px circle at ${pos.x}px ${pos.y}px, ${glow[tint]}, transparent 42%)`,
        }}
      />
      <div className="relative z-10 h-full p-6">{children}</div>
    </div>
  );
}
