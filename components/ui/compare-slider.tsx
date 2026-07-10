"use client";

import { useCallback, useRef, useState } from "react";
import { GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

interface CompareSliderProps {
  before: React.ReactNode;
  after: React.ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

/**
 * 21st.dev-style draggable comparison slider. Drag (mouse/touch) or use the
 * arrow keys to reveal the "after" state over the "before" state.
 */
export function CompareSlider({
  before,
  after,
  beforeLabel = "Önce",
  afterLabel = "Sonra",
  className,
}: CompareSliderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  }, []);

  const onDown = () => (dragging.current = true);
  const onUp = () => (dragging.current = false);
  const onMove = (e: React.MouseEvent) => {
    if (dragging.current) setFromClientX(e.clientX);
  };
  const onTouch = (e: React.TouchEvent) => {
    if (e.touches[0]) setFromClientX(e.touches[0].clientX);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseUp={onUp}
      onMouseLeave={onUp}
      onTouchMove={onTouch}
      className={cn(
        "relative aspect-[4/3] w-full select-none overflow-hidden rounded-[2rem] border border-ink/[0.07] shadow-soft-lg",
        className
      )}
    >
      {/* after (base, full) */}
      <div className="absolute inset-0">{after}</div>
      <span className="absolute right-4 top-4 rounded-full bg-card/85 px-3 py-1 text-xs font-semibold text-sky-600 dark:text-sky-300 shadow-ring backdrop-blur">
        {afterLabel}
      </span>

      {/* before (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        {before}
        <span className="absolute left-4 top-4 rounded-full bg-card/85 px-3 py-1 text-xs font-semibold text-ink-soft shadow-ring backdrop-blur">
          {beforeLabel}
        </span>
      </div>

      {/* handle */}
      <div
        className="absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-card shadow-[0_0_0_1px_rgba(27,42,58,0.1)]"
        style={{ left: `${pos}%` }}
      >
        <button
          onMouseDown={onDown}
          onTouchStart={onDown}
          onTouchEnd={onUp}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
            if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
          }}
          aria-label="Karşılaştırma çubuğunu kaydır"
          className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full border border-ink/10 bg-card text-ink shadow-soft transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
        >
          <GripVertical className="size-5" />
        </button>
      </div>
    </div>
  );
}
