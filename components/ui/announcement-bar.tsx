import { Sparkles, Truck, Gift, Tag, Clock } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";

const items = [
  {
    icon: Sparkles,
    text: (
      <>
        Lansmana özel · tüm ürünlerde{" "}
        <b className="font-bold text-lime-300">%20 İNDİRİM</b>
      </>
    ),
  },
  { icon: Truck, text: <>500₺ üzeri <b className="font-semibold">ücretsiz kargo</b></> },
  { icon: Gift, text: <>İlk siparişe özel sürpriz hediye</> },
  {
    icon: Tag,
    text: (
      <>
        Kupon kodu{" "}
        <b className="rounded bg-lime-300/20 px-1.5 py-0.5 font-mono text-lime-300">
          OMNI20
        </b>
      </>
    ),
  },
  { icon: Clock, text: <>Kampanya bu haftaya özel — kaçırma</> },
];

/**
 * Fixed top campaign bar — a continuously scrolling ("dönen") strip shared
 * across every Omnigen page. Dark, brand-neutral so it reads on all three
 * product identities and in both light & dark themes.
 */
export function AnnouncementBar() {
  return (
    <div className="fixed inset-x-0 top-0 z-[80] h-9 overflow-hidden border-b border-white/10 bg-[#0a0f14] text-[13px] text-white/90">
      {/* moving sheen */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-y-0 -left-1/3 w-1/3 animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="mask-fade-edges relative flex h-full items-center">
        <Marquee duration="32s" gap="2.5rem" className="py-0">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <span key={i} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                <Icon className="size-3.5 text-lime-300" />
                <span>{it.text}</span>
                <span className="ml-2.5 size-1 rounded-full bg-white/25" />
              </span>
            );
          })}
        </Marquee>
      </div>
    </div>
  );
}
