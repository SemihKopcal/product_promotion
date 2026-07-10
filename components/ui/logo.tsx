import { cn } from "@/lib/utils";

/**
 * Omnizon brand mark — a stylized "o" cell/molecule (circle + two arcs),
 * echoing the packaging logo. Uses the brand orange→blue identity.
 */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("h-8 w-8", className)} aria-hidden>
      <defs>
        <linearGradient id="mark-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FB8A45" />
          <stop offset="55%" stopColor="#F26A21" />
          <stop offset="100%" stopColor="#E1500C" />
        </linearGradient>
      </defs>
      <circle
        cx="24"
        cy="24"
        r="15"
        fill="none"
        stroke="url(#mark-grad)"
        strokeWidth="4"
      />
      {/* crossing arcs — the "regeneration" motif */}
      <path
        d="M12 30 Q24 14 36 24"
        fill="none"
        stroke="#1B87C9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M12 24 Q24 34 36 18"
        fill="none"
        stroke="#1B87C9"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

/**
 * Full wordmark: "omni" (orange) + "zon" (blue), lowercase like the package.
 */
export function Wordmark({
  className,
  showBy = false,
}: {
  className?: string;
  showBy?: boolean;
}) {
  return (
    <span className={cn("flex items-baseline gap-2", className)}>
      <span className="font-display text-2xl font-extrabold leading-none tracking-tight">
        <span className="text-gradient-brand">omni</span>
        <span className="text-gradient-sky">zon</span>
      </span>
      {showBy && (
        <span className="text-sm font-medium text-sky-600 dark:text-sky-300">by omnigen</span>
      )}
    </span>
  );
}
