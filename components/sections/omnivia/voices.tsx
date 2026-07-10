"use client";

import { ScrollVelocityRow } from "@/components/ui/scroll-velocity";
import { WordReveal } from "@/components/ui/word-reveal";

interface Quote {
  quote: string;
  name: string;
  role: string;
}

const rowA: Quote[] = [
  { quote: "İkinci haftada öğleden sonra çöküşüm kayboldu.", name: "Deniz A.", role: "42, girişimci" },
  { quote: "Sabah kalkışım yıllardır bu kadar net olmamıştı.", name: "Ece K.", role: "38, doktor" },
  { quote: "Ritüel hâline geldi; artık kahvemle bir bütün.", name: "Baran T.", role: "51, mimar" },
];
const rowB: Quote[] = [
  { quote: "Enerjim gün boyu tek çizgide, iniş çıkış yok.", name: "Selin M.", role: "45, avukat" },
  { quote: "Cildim ve uykum aynı anda düzeldi.", name: "Kaan Y.", role: "36, sporcu" },
  { quote: "Temiz içerik listesi beni ikna eden şey oldu.", name: "Nil A.", role: "40, diyetisyen" },
];

function QuoteCard({ q }: { q: Quote }) {
  return (
    <div className="mr-5 inline-flex w-[22rem] shrink-0 flex-col justify-between whitespace-normal rounded-3xl border border-ov-ink/10 bg-ov-surface/80 p-6 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1.5 hover:ov-glow-lime">
      <p className="font-ov-display text-xl leading-snug text-ov-ink">
        “{q.quote}”
      </p>
      <div className="mt-5 flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-full bg-ov-lime font-ov-display text-sm font-bold text-[#0a110c]">
          {q.name.charAt(0)}
        </span>
        <div>
          <div className="text-sm font-semibold text-ov-ink">{q.name}</div>
          <div className="font-ov-mono text-[11px] uppercase tracking-wider text-ov-muted">
            {q.role}
          </div>
        </div>
      </div>
    </div>
  );
}

export function OmniviaVoices() {
  return (
    <section id="voices" className="relative overflow-hidden py-24 md:py-28">
      <div className="mb-12 px-6 text-center">
        <span className="font-ov-mono text-xs uppercase tracking-[0.24em] text-ov-jade">
          İnsanlar ne hissediyor
        </span>
        <h2 className="mt-3 font-ov-display text-[clamp(2rem,6vw,4rem)] font-semibold leading-[0.9] text-ov-ink">
          <WordReveal text="Ritüelin sesi." />
        </h2>
      </div>

      <div className="flex flex-col gap-5">
        <ScrollVelocityRow baseVelocity={3}>
          <span className="inline-flex">
            {rowA.concat(rowA).map((q, i) => (
              <QuoteCard key={`a-${i}`} q={q} />
            ))}
          </span>
        </ScrollVelocityRow>
        <ScrollVelocityRow baseVelocity={-3}>
          <span className="inline-flex">
            {rowB.concat(rowB).map((q, i) => (
              <QuoteCard key={`b-${i}`} q={q} />
            ))}
          </span>
        </ScrollVelocityRow>
      </div>
    </section>
  );
}
