"use client";

import { useEffect } from "react";
import { motion, stagger, useAnimate } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextGenerateEffectProps {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
  delay?: number;
  as?: "h1" | "h2" | "p" | "span";
}

/**
 * Aceternity-style "Text Generate Effect" — words blur-fade into place.
 */
export function TextGenerateEffect({
  words,
  className,
  filter = true,
  duration = 0.55,
  delay = 0,
  as = "span",
}: TextGenerateEffectProps) {
  const [scope, animate] = useAnimate();
  const wordsArray = words.split(" ");

  useEffect(() => {
    animate(
      "span",
      {
        opacity: 1,
        filter: filter ? "blur(0px)" : "none",
        transform: "translateY(0px)",
      },
      {
        duration,
        delay: stagger(0.09, { startDelay: delay }),
        ease: [0.22, 1, 0.36, 1],
      }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope.current]);

  const MotionTag = motion[as];

  return (
    <MotionTag ref={scope as never} className={cn(className)}>
      {wordsArray.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          className="inline-block opacity-0"
          style={{
            filter: filter ? "blur(10px)" : "none",
            transform: "translateY(14px)",
            willChange: "transform, opacity, filter",
          }}
        >
          {word}
          {idx < wordsArray.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </MotionTag>
  );
}
