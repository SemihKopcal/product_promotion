"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Slim gradient scroll-progress bar pinned to the top of the viewport.
 * Pass `className` to override the gradient per product.
 */
export function ScrollProgress({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className={cn(
        "fixed inset-x-0 top-9 z-[60] h-1 origin-left bg-gradient-to-r from-brand-400 via-brand-500 to-sky-500",
        className
      )}
    />
  );
}
