"use client";

import { motion } from "framer-motion";
import { PhoneCall, Mail, MapPin, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Mark } from "@/components/ui/logo";

const perks = [
  "Ücretsiz klinik içi demo",
  "Kurulum ve kullanım eğitimi",
  "Satın alma / kiralama seçenekleri",
  "Yerinde teknik servis desteği",
];

export function DeviceCtaFooter() {
  return (
    <footer className="relative overflow-hidden">
      {/* Contact / CTA */}
      <div id="contact" className="mx-auto max-w-6xl px-6 pb-20 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2.5rem] border border-ink/[0.07] bg-gradient-to-br from-sky-50 via-card to-steel-50 shadow-soft-lg dark:from-sky-500/10 dark:via-card dark:to-steel-500/10"
        >
          <div className="dotted-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_70%_at_50%_30%,#000,transparent)]" />
          <div className="relative grid grid-cols-1 gap-10 p-8 md:grid-cols-2 md:p-12">
            {/* left copy + perks */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 dark:border-sky-500/30 bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sky-600 dark:text-sky-300">
                Kliniğiniz için
              </span>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.08] text-ink md:text-4xl">
                Hilotherm&apos;i{" "}
                <span className="text-gradient-sky">yerinde deneyin</span>
              </h2>
              <p className="mt-4 max-w-md text-ink-soft">
                Ekibimiz kliniğinize gelsin, cihazı sizin hasta profilinizle
                gösterelim. Teklifinizi 24 saat içinde iletelim.
              </p>

              <ul className="mt-6 space-y-3">
                {perks.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-ink-soft">
                    <CheckCircle2 className="size-5 shrink-0 text-sky-500" />
                    {p}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-2 text-sm text-ink-soft">
                <a href="tel:+900000000000" className="inline-flex items-center gap-2 hover:text-sky-600">
                  <PhoneCall className="size-4 text-sky-500" /> +90 000 000 00 00
                </a>
                <a href="mailto:info@omnigen.example" className="inline-flex items-center gap-2 hover:text-sky-600">
                  <Mail className="size-4 text-sky-500" /> info@omnigen.example
                </a>
              </div>
            </div>

            {/* right form (styled, demo) */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="rounded-3xl border border-ink/[0.07] bg-card p-6 shadow-soft"
            >
              <div className="grid gap-4">
                <Field label="Ad Soyad" placeholder="Dr. Ad Soyad" />
                <Field label="Klinik / Kurum" placeholder="Klinik adı" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Telefon" placeholder="05xx xxx xx xx" type="tel" />
                  <Field label="E-posta" placeholder="ornek@klinik.com" type="email" />
                </div>
                <label className="text-sm">
                  <span className="mb-1.5 block font-medium text-ink">Mesaj</span>
                  <textarea
                    rows={3}
                    placeholder="İlgilendiğiniz branş / kullanım alanı"
                    className="w-full resize-none rounded-xl border border-ink/10 bg-cloud px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-muted focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                  />
                </label>
                <Button type="submit" className="mt-1 w-full py-4">
                  <PhoneCall className="size-4" />
                  Teklif / Demo Talebi Gönder
                </Button>
                <p className="text-center text-xs text-ink-muted">
                  Formu göndererek KVKK aydınlatma metnini kabul etmiş olursunuz.
                </p>
              </div>
            </form>
          </div>
        </motion.div>
      </div>

      {/* footer bar */}
      <div className="border-t border-ink/5 bg-cloud/50">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <div className="max-w-xs">
              <div className="flex items-center gap-2">
                <Mark className="h-8 w-8" />
                <span className="font-display text-xl font-extrabold tracking-tight">
                  <span className="text-gradient-brand">omni</span>
                  <span className="text-gradient-sky">gen</span>
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Sağlık profesyonelleri için yenilikçi bakım ve terapi çözümleri.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              <FooterCol
                title="Ürünler"
                items={[
                  { label: "Hilotherm Cihazı", href: "#" },
                  { label: "Omnizon Krem", href: "/omnizon" },
                  { label: "Omnivia Takviye", href: "/omnivia" },
                ]}
              />
              <FooterCol
                title="Cihaz"
                items={[
                  { label: "Nasıl Çalışır", href: "#how" },
                  { label: "Teknik Özellikler", href: "#specs" },
                  { label: "Kullanım Alanları", href: "#use-cases" },
                ]}
              />
              <FooterCol
                title="Kurumsal"
                items={[
                  { label: "İletişim", href: "#contact" },
                  { label: "KVKK", href: "#" },
                  { label: "Gizlilik", href: "#" },
                ]}
              />
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-ink/5 pt-6 text-xs text-ink-muted md:flex-row">
            <p>© 2026 Omnigen. Tüm hakları saklıdır.</p>
            <p className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" /> Türkiye
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="text-sm">
      <span className="mb-1.5 block font-medium text-ink">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-ink/10 bg-cloud px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-muted focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
      />
    </label>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="font-display text-sm font-bold text-ink">{title}</h4>
      <ul className="mt-3 space-y-2">
        {items.map((it) => (
          <li key={it.label}>
            <a
              href={it.href}
              className="text-sm text-ink-soft transition-colors hover:text-sky-600"
            >
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
