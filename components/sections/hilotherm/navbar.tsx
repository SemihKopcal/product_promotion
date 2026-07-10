"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, PhoneCall, ArrowLeft } from "lucide-react";
import { Mark } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const links = [
  { label: "Nasıl Çalışır", href: "#how" },
  { label: "Teknik Özellikler", href: "#specs" },
  { label: "Kullanım Alanları", href: "#use-cases" },
  { label: "SSS", href: "#faq" },
];

export function DeviceNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Over the always-dark hero (top) text is light; once scrolled onto the
  // theme-aware glass bar, text follows the theme.
  const linkColor = scrolled
    ? "text-ink-soft hover:text-cyan-500"
    : "text-slate-300 hover:text-white";

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-9 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={cn(
          "flex w-full max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 md:px-5",
          scrolled
            ? "glass-strong shadow-soft"
            : "border border-white/10 bg-white/[0.04] backdrop-blur-md"
        )}
      >
        <a href="/" className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-xl bg-cyan-400/10 ring-1 ring-cyan-400/30">
            <Mark className="h-6 w-6" />
          </span>
          <span className="flex items-baseline gap-2">
            <span
              className={cn(
                "font-display text-xl font-extrabold tracking-tight transition-colors",
                scrolled ? "text-ink" : "text-white"
              )}
            >
              omni<span className="text-cyan-400">gen</span>
            </span>
            <span className="hidden rounded-md bg-cyan-400/15 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-400 ring-1 ring-cyan-400/20 sm:inline">
              Hilotherm
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn("text-sm font-medium transition-colors", linkColor)}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <a
            href="/omnizon"
            className={cn(
              "text-sm font-medium transition-colors",
              scrolled ? "text-ink-muted hover:text-brand-600" : "text-slate-400 hover:text-white"
            )}
          >
            Omnizon
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-sm font-semibold text-cyan-500 shadow-[0_0_20px_-8px_rgba(34,211,238,0.8)] transition-colors hover:bg-cyan-400/20 dark:text-cyan-300"
          >
            <PhoneCall className="size-4" />
            Teklif Al
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "grid size-10 cursor-pointer place-items-center rounded-xl",
              scrolled ? "text-ink" : "text-white"
            )}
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
              className="rounded-xl px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-sky-500/10 hover:text-cyan-500"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/omnizon"
            onClick={() => setOpen(false)}
            className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-ink-muted transition-colors hover:bg-brand-500/10 hover:text-brand-600"
          >
            <ArrowLeft className="size-4" /> Omnizon ürününe dön
          </a>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-3 text-center text-sm font-semibold text-cyan-500"
          >
            Teklif Al
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
