"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { Mark } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const links = [
  { label: "Faydalar", href: "#benefits" },
  { label: "Nasıl Kullanılır", href: "#ritual" },
  { label: "İçerik", href: "#ingredients" },
  { label: "SSS", href: "#faq" },
  { label: "Hilotherm", href: "/hilotherm" },
  { label: "Omnivia", href: "/omnivia" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-9 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={cn(
          "flex w-full max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 md:px-5",
          scrolled ? "glass-strong shadow-soft" : "bg-transparent"
        )}
      >
        <a href="/" className="flex items-center gap-2">
          <Mark className="h-8 w-8" />
          <span className="font-display text-xl font-extrabold tracking-tight">
            <span className="text-gradient-brand">omni</span>
            <span className="text-gradient-sky">zon</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-brand-600"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Button className="px-5 py-2.5 text-sm">
            <ShoppingBag className="size-4" />
            Satın Al
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 cursor-pointer place-items-center rounded-xl text-ink"
            aria-label="Menü"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong absolute inset-x-4 top-[4.5rem] flex flex-col gap-1 rounded-3xl p-3 shadow-soft md:hidden"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-brand-50 dark:hover:bg-brand-500/15 hover:text-brand-600"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#buy"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-xl bg-gradient-to-r from-brand-400 to-brand-600 px-4 py-3 text-center text-sm font-semibold text-white"
          >
            Satın Al
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
