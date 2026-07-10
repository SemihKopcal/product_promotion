"use client";

import { ScrollVelocityRow } from "@/components/ui/scroll-velocity";

const CLAIMS = [
  "NAD+ ÖNCÜLLERİ",
  "MİTOKONDRİ",
  "TELOMERLER",
  "POLİFENOLLER",
  "ADAPTOJENLER",
  "HÜCRESEL ENERJİ",
];

export function OmniviaTicker() {
  return (
    <section className="relative border-y border-ov-ink/10 bg-ov-inkblock py-6 md:py-8">
      <ScrollVelocityRow baseVelocity={6}>
        <span className="inline-flex items-center">
          {CLAIMS.map((c) => (
            <span key={c} className="inline-flex items-center">
              <span className="font-ov-grotesk text-4xl uppercase tracking-tight text-[#F1EDE0] md:text-6xl">
                {c}
              </span>
              <span className="mx-6 inline-block size-3 rounded-full bg-ov-lime md:mx-9" />
            </span>
          ))}
        </span>
      </ScrollVelocityRow>
    </section>
  );
}
