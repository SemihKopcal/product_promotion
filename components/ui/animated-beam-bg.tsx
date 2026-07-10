import { cn } from "@/lib/utils";

/**
 * Dark high-tech backdrop for the Hilotherm hero: deep navy, tech grid,
 * animated ice-cyan beams and glow orbs. Self-contained dark aesthetic
 * (renders the same in light/dark theme — it IS the neon identity).
 */
export function AnimatedBeamBackground({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      {/* deep navy base */}
      <div className="absolute inset-0 bg-[#050b16]" />
      <div className="absolute inset-0 bg-[radial-gradient(60rem_40rem_at_50%_-10%,rgba(34,211,238,0.18),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(40rem_30rem_at_85%_20%,rgba(245,197,24,0.10),transparent_55%)]" />

      {/* tech grid */}
      <div
        className="absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(70%_60%_at_50%_0%,#000,transparent)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(112,239,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(112,239,255,0.10) 1px, transparent 1px)",
          backgroundSize: "54px 54px",
        }}
      />

      {/* glow orbs */}
      <div className="absolute left-[6%] top-[12%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.25),transparent_62%)] blur-3xl animate-float" />
      <div className="absolute right-[8%] bottom-[10%] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(27,135,201,0.22),transparent_62%)] blur-3xl animate-float-slow" />

      {/* vertical light beams */}
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_18%,#000_72%,transparent)]">
        <svg className="h-full w-full opacity-60" preserveAspectRatio="none" viewBox="0 0 1200 800">
          <defs>
            <linearGradient id="hbeam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
              <stop offset="50%" stopColor="#70efff" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[200, 470, 730, 1000].map((x, i) => (
            <line
              key={x}
              x1={x}
              y1="-100"
              x2={x}
              y2="900"
              stroke="url(#hbeam)"
              strokeWidth="1.5"
              className="animate-pulse"
              style={{ animationDuration: `${5 + i}s`, animationDelay: `${i * 0.6}s` }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
