"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface WordRevealProps {
  text: string;
  className?: string;
  wordClassName?: string;
  once?: boolean;
  delay?: number;
  stagger?: number;
}

/**
 * Kinetic editorial reveal: each word rises out of a clipping mask on a
 * staggered spring when scrolled into view. Built for oversized headlines.
 *
 * The inter-word space is rendered as a REAL text node between the clip
 * wrappers (not inside them) so words keep their spacing AND can soft-wrap.
 * Honors prefers-reduced-motion (renders statically).
 */
export function WordReveal({
  text,
  className,
  wordClassName,
  once = true,
  delay = 0,
  stagger = 0.07,
}: WordRevealProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <span className={cn("inline", className)}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="inline-block overflow-hidden pb-[0.14em] align-bottom">
            <motion.span
              className={cn("inline-block", wordClassName)}
              initial={reduce ? false : { y: "115%" }}
              whileInView={reduce ? undefined : { y: 0 }}
              viewport={{ once, margin: "-10%" }}
              transition={{
                duration: 0.8,
                delay: delay + i * stagger,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </span>
  );
}
