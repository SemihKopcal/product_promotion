"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { AuroraBackground } from "@/components/ui/aurora-background";

/**
 * Omnivia's lime × plasma aurora mesh — authored twice: a soft luminous wash
 * on bone paper (light), full phosphorescent glow on forest-night (dark).
 */
export function OmniviaAurora({
  className,
  speed = 0.4,
  blobCount = 5,
}: {
  className?: string;
  speed?: number;
  blobCount?: number;
}) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";

  const colors: [string, string, string] = dark
    ? ["hsla(84, 100%, 60%, 0.50)", "hsla(330, 92%, 62%, 0.40)", "transparent"]
    : ["hsla(84, 72%, 52%, 0.26)", "hsla(330, 70%, 55%, 0.20)", "transparent"];

  return (
    <AuroraBackground
      variant="custom"
      colors={colors}
      speed={speed}
      blobCount={blobCount}
      className={className}
    />
  );
}
