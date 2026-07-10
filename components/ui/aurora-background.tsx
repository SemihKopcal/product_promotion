import { cn } from "@/lib/utils";

/**
 * 21st.dev / Aceternity-style Aurora — animated flowing gradient ribbons.
 * Tuned light & airy (brand peach + sky) for the health brand, not neon.
 */
export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
      aria-hidden
    >
      {/* soft dotted texture */}
      <div className="dotted-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(85%_75%_at_50%_0%,#000,transparent)]" />

      {/* aurora layer */}
      <div
        className="absolute inset-0 opacity-70 blur-2xl"
        style={{
          backgroundImage:
            "repeating-linear-gradient(100deg, transparent 0%, rgba(255,168,113,0.28) 12%, rgba(110,192,234,0.26) 24%, transparent 38%)",
          backgroundSize: "220% 220%",
          maskImage:
            "radial-gradient(120% 90% at 50% 0%, #000 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(120% 90% at 50% 0%, #000 30%, transparent 75%)",
          animation: "aurora-pan 22s linear infinite",
        }}
      />
      <div
        className="absolute inset-0 opacity-50 blur-3xl"
        style={{
          backgroundImage:
            "repeating-linear-gradient(80deg, transparent 0%, rgba(27,135,201,0.20) 14%, rgba(242,106,33,0.18) 28%, transparent 42%)",
          backgroundSize: "260% 260%",
          maskImage:
            "radial-gradient(110% 80% at 50% 10%, #000 25%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(110% 80% at 50% 10%, #000 25%, transparent 70%)",
          animation: "aurora-pan 34s linear infinite reverse",
        }}
      />

      {/* gentle floating orbs for depth */}
      <div className="absolute -left-20 top-4 h-80 w-80 rounded-full bg-brand-200/30 blur-3xl animate-blob" />
      <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl animate-blob [animation-delay:6s]" />

      {/* fade into page */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-paper to-transparent" />
    </div>
  );
}
