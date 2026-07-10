"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { cn } from "@/lib/utils";

/** Wrap a value into the [min, max) range (for seamless marquee looping). */
function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

interface ScrollVelocityRowProps {
  children: React.ReactNode;
  /** Base drift speed (%/s-ish). Negative scrolls the other way. */
  baseVelocity?: number;
  className?: string;
  itemClassName?: string;
}

/**
 * The page's signature gesture: a marquee whose speed AND skew are driven by
 * scroll velocity — it accelerates and skews as you scroll, flips direction
 * on scroll reversal, and snaps upright at rest. (Framer Motion useVelocity.)
 */
export function ScrollVelocityRow({
  children,
  baseVelocity = 5,
  className,
  itemClassName,
}: ScrollVelocityRowProps) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  // 4 copies of the track; wrap over 25% keeps the loop seamless.
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const skewX = useTransform(smoothVelocity, [-2000, 0, 2000], [8, 0, -8], {
    clamp: true,
  });

  const directionFactor = useRef(1);
  useAnimationFrame((_t, delta) => {
    if (reduce) return;
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    if (velocityFactor.get() < 0) directionFactor.current = -1;
    else if (velocityFactor.get() > 0) directionFactor.current = 1;
    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className={cn("relative w-full overflow-hidden", className)}>
      <motion.div
        style={{ x: reduce ? 0 : x, skewX: reduce ? 0 : skewX, willChange: "transform" }}
        className="flex flex-nowrap whitespace-nowrap"
      >
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            aria-hidden={i !== 0}
            className={cn("block shrink-0 pr-10", itemClassName)}
          >
            {children}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
