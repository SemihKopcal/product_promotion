"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Leaf } from "lucide-react";
import { Magnetic } from "@/components/ui/magnetic";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const links = [
  { label: "Ritüel", href: "#ritual" },
  { label: "Bilim", href: "#science" },
  { label: "Kanıt", href: "#numbers" },
  { label: "Planlar", href: "#plans" },
];

export function OmniviaNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-9 z-50 px-4 pt-4"
    >
      <nav
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 md:px-6",
          scrolled
            ? "border border-ov-ink/10 bg-ov-surface/80 backdrop-blur-xl"
            : "border border-transparent"
        )}
      >
        <a href="/" className="group flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-xl bg-ov-jade/15 text-ov-jade ring-1 ring-ov-jade/25">
            <Leaf className="size-5" />
          </span>
          <span className="font-ov-display text-2xl font-semibold italic tracking-tight text-ov-ink">
            Omnivia
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Magnetic key={l.href} strength={0.5}>
              <a
                href={l.href}
                className="font-ov-mono text-xs uppercase tracking-[0.18em] text-ov-muted transition-colors hover:text-ov-ink"
              >
                {l.label}
              </a>
            </Magnetic>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <a
            href="/"
            className="font-ov-mono text-xs uppercase tracking-[0.14em] text-ov-muted transition-colors hover:text-ov-ink"
          >
            ← Ürünler
          </a>
          <Magnetic strength={0.4}>
            <a
              href="#plans"
              className="rounded-full bg-ov-ink px-5 py-2.5 text-sm font-semibold text-ov-bg transition-transform hover:scale-[1.03]"
            >
              Ritüele Başla
            </a>
          </Magnetic>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
            aria-controls="ov-mobile-menu"
            className="grid size-10 cursor-pointer place-items-center rounded-xl text-ov-ink"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          id="ov-mobile-menu"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 flex max-w-7xl flex-col gap-1 rounded-3xl border border-ov-ink/10 bg-ov-surface/95 p-3 backdrop-blur-xl md:hidden"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 font-ov-mono text-xs uppercase tracking-[0.18em] text-ov-ink transition-colors hover:bg-ov-lime/15"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/"
            onClick={() => setOpen(false)}
            className="rounded-xl px-4 py-3 font-ov-mono text-xs uppercase tracking-[0.14em] text-ov-muted"
          >
            ← Ürünler
          </a>
          <a
            href="#plans"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-xl bg-ov-ink px-4 py-3 text-center text-sm font-semibold text-ov-bg"
          >
            Ritüele Başla
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
