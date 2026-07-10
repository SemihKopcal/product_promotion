"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Droplet, Snowflake, Sparkles, Clock, Leaf } from "lucide-react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { DeviceIllustration } from "@/components/ui/device-illustration";
import { Mark } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { AnnouncementBar } from "@/components/ui/announcement-bar";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

interface Product {
  key: string;
  name: string;
  tagline: string;
  desc: string;
  href?: string;
  tint: "brand" | "sky" | "viva" | "muted";
  badge: string;
  icon: React.ReactNode;
}

const products: Product[] = [
  {
    key: "omnizon",
    name: "Omnizon",
    tagline: "Cilt bakım kremi",
    desc: "Cildi normalize eden ve yenileyen nemlendirici bakım kremi. Günlük topikal kullanım için.",
    href: "/omnizon",
    tint: "brand",
    badge: "Kozmetik",
    icon: <Droplet className="size-5" />,
  },
  {
    key: "hilotherm",
    name: "Hilotherm",
    tagline: "Soğutma terapi cihazı",
    desc: "Ameliyat sonrası ödem ve ağrı için 10–30 °C dereceye duyarlı kontrollü soğutma sistemi.",
    href: "/hilotherm",
    tint: "sky",
    badge: "Medikal Cihaz",
    icon: <Snowflake className="size-5" />,
  },
  {
    key: "omnivia",
    name: "Omnivia",
    tagline: "Günlük vitalite takviyesi",
    desc: "NAD+ öncülleri, adaptojenler ve polifenollerle günde tek doz longevity ritüeli. Yaşı bir değişken gibi düzenle.",
    href: "/omnivia",
    tint: "viva",
    badge: "Takviye",
    icon: <Leaf className="size-5" />,
  },
];

export function ProductHub() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden pt-9">
      <AnnouncementBar />
      {/* animated backdrop */}
      <AuroraBackground
        variant="custom"
        colors={["hsla(24, 92%, 58%, 0.24)", "hsla(200, 82%, 60%, 0.22)", "transparent"]}
        speed={0.5}
        blobCount={5}
        className="absolute inset-0 -z-0"
      />
      <div className="dotted-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(80%_70%_at_50%_0%,#000,transparent)]" />

      {/* top bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <Mark className="h-8 w-8" />
          <span className="font-display text-xl font-extrabold tracking-tight">
            <span className="text-gradient-brand">omni</span>
            <span className="text-gradient-sky">gen</span>
          </span>
        </div>
        <ThemeToggle />
      </header>

      {/* hero copy */}
      <section className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-10 text-center md:pt-16">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-600 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300"
        >
          <Sparkles className="size-3.5" />
          Omnigen Ürün Ailesi
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.05 }}
          className="mx-auto mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink md:text-6xl"
        >
          Bir çatı, <span className="text-gradient-brand">birçok</span>{" "}
          <span className="text-gradient-sky">çözüm</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.15 }}
          className="mx-auto mt-4 max-w-xl text-base text-ink-soft md:text-lg"
        >
          İncelemek istediğin ürünü seç — her biri kendi sayfasında.
        </motion.p>
      </section>

      {/* product cards */}
      <section className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-6 px-6 py-14 md:grid-cols-3 md:py-20">
        {products.map((p, i) => (
          <ProductCard key={p.key} product={p} index={i} />
        ))}
      </section>

      <footer className="relative z-10 border-t border-ink/5 py-6 text-center text-xs text-ink-muted">
        © 2026 Omnigen. Sağlık ve bakım için yenilikçi çözümler.
      </footer>
    </main>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const disabled = !product.href;
  const accent =
    product.tint === "brand"
      ? "from-brand-400/20 to-brand-600/10 text-brand-600 dark:text-brand-300"
      : product.tint === "sky"
        ? "from-sky-400/20 to-sky-600/10 text-sky-600 dark:text-sky-300"
        : product.tint === "viva"
          ? "from-lime-400/25 to-emerald-500/10 text-lime-600 dark:text-lime-300"
          : "from-ink/10 to-ink/5 text-ink-muted";

  const inner = (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease, delay: 0.2 + index * 0.1 }}
      whileHover={disabled ? undefined : { y: -6 }}
      className={cn(
        "group relative flex h-full min-h-[26rem] flex-col overflow-hidden rounded-[2rem] border border-ink/[0.07] bg-card p-7 shadow-soft transition-shadow duration-300",
        disabled ? "opacity-70" : "hover:shadow-soft-lg"
      )}
    >
      {/* accent glow */}
      <div
        className={cn(
          "pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br blur-3xl transition-opacity duration-300",
          accent,
          disabled ? "opacity-40" : "opacity-60 group-hover:opacity-100"
        )}
      />

      <div className="relative flex items-center justify-between">
        <span
          className={cn(
            "inline-grid size-11 place-items-center rounded-xl bg-gradient-to-br",
            accent
          )}
        >
          {product.icon}
        </span>
        <span className="rounded-full border border-ink/10 bg-paper/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-muted backdrop-blur">
          {product.badge}
        </span>
      </div>

      {/* visual */}
      <div className="relative my-6 flex flex-1 items-center justify-center">
        {product.key === "omnizon" ? (
          <Image
            src="/assets/urun.jpeg"
            alt="Omnizon nemlendirici krem"
            width={320}
            height={320}
            className="h-40 w-auto object-contain [mix-blend-mode:multiply] dark:[mix-blend-mode:normal]"
          />
        ) : product.key === "hilotherm" ? (
          <DeviceIllustration className="h-48 w-auto" />
        ) : product.key === "omnivia" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=600&q=80&auto=format&fit=crop"
            alt="Omnivia takviye şişesi"
            className="h-44 w-40 rounded-2xl object-cover ring-1 ring-ink/10"
          />
        ) : (
          <div className="grid size-28 place-items-center rounded-full border border-dashed border-ink/15 text-ink-muted">
            <Clock className="size-10" />
          </div>
        )}
      </div>

      <div className="relative">
        <span className="text-xs font-medium uppercase tracking-wider text-ink-muted">
          {product.tagline}
        </span>
        <h2 className="mt-1 font-display text-2xl font-extrabold text-ink">
          {product.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{product.desc}</p>

        <div
          className={cn(
            "mt-5 inline-flex items-center gap-2 text-sm font-semibold",
            disabled
              ? "text-ink-muted"
              : product.tint === "brand"
                ? "text-brand-600 dark:text-brand-300"
                : product.tint === "viva"
                  ? "text-lime-600 dark:text-lime-300"
                  : "text-sky-600 dark:text-sky-300"
          )}
        >
          {disabled ? "Çok yakında" : "İncele"}
          {!disabled && (
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          )}
        </div>
      </div>
    </motion.div>
  );

  if (disabled) {
    return <div aria-disabled className="cursor-not-allowed">{inner}</div>;
  }

  return (
    <Link
      href={product.href!}
      className="rounded-[2rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2"
    >
      {inner}
    </Link>
  );
}
