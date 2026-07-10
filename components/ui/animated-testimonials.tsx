"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

/**
 * 21st.dev-style animated testimonials — one quote at a time with a stacked
 * rotating avatar deck, auto-advancing with manual controls.
 */
export function AnimatedTestimonials({
  items,
  autoplay = true,
}: {
  items: Testimonial[];
  autoplay?: boolean;
}) {
  const [active, setActive] = useState(0);

  const next = useCallback(
    () => setActive((p) => (p + 1) % items.length),
    [items.length]
  );
  const prev = () => setActive((p) => (p - 1 + items.length) % items.length);

  useEffect(() => {
    if (!autoplay) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [autoplay, next]);

  // deterministic pseudo-rotation per card (no Math.random for SSR safety)
  const rotate = (i: number) => (i % 2 === 0 ? -6 : 7) + (i % 3) * 2;

  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-2">
      {/* avatar deck */}
      <div className="relative mx-auto h-72 w-72">
        <AnimatePresence>
          {items.map((t, i) => {
            const isActive = i === active;
            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, scale: 0.9, rotate: rotate(i) }}
                animate={{
                  opacity: isActive ? 1 : 0.4,
                  scale: isActive ? 1 : 0.92,
                  rotate: isActive ? 0 : rotate(i),
                  zIndex: isActive ? 30 : items.length - i,
                  y: isActive ? 0 : 8,
                }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 origin-bottom"
              >
                <div className="flex h-full w-full flex-col items-center justify-center rounded-[2rem] border border-ink/[0.07] bg-gradient-to-br from-brand-50 via-card to-sky-50 dark:from-brand-500/10 dark:via-card dark:to-sky-500/10 shadow-soft-lg">
                  <span className="grid size-24 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 font-display text-4xl font-extrabold text-white shadow-warm">
                    {t.name.charAt(0)}
                  </span>
                  <div className="mt-4 font-display text-lg font-bold text-ink">
                    {t.name}
                  </div>
                  <div className="text-sm text-ink-muted">{t.role}</div>
                  <div className="mt-3 flex gap-0.5 text-brand-500">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="size-4 fill-brand-500" />
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* quote + controls */}
      <div className="flex flex-col">
        <Quote className="size-10 text-brand-200" />
        <AnimatePresence mode="wait">
          <motion.p
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
            className="mt-4 text-xl font-medium leading-relaxed text-ink md:text-2xl"
          >
            {items[active].quote}
          </motion.p>
        </AnimatePresence>

        <div className="mt-8 flex items-center gap-3">
          <button
            onClick={prev}
            aria-label="Önceki"
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-ink/10 bg-card text-ink shadow-ring transition-colors hover:border-brand-300 hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
          >
            <ArrowLeft className="size-4" />
          </button>
          <button
            onClick={next}
            aria-label="Sonraki"
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-ink/10 bg-card text-ink shadow-ring transition-colors hover:border-brand-300 hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
          >
            <ArrowRight className="size-4" />
          </button>

          <div className="ml-2 flex gap-1.5">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`${i + 1}. yoruma git`}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === active ? "w-6 bg-brand-500" : "w-1.5 bg-ink/15"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
