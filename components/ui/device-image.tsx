"use client";

import { useState } from "react";
import Image from "next/image";
import { DeviceIllustration } from "@/components/ui/device-illustration";
import { cn } from "@/lib/utils";

/**
 * Renders the real Hilotherm photo from /assets/hilotherm.jpg when present,
 * and automatically falls back to a clean SVG illustration if the file is
 * missing — so the layout never looks broken before the asset is added.
 */
export function DeviceImage({
  className,
  imgClassName,
  priority = false,
}: {
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn("relative", className)}>
      {failed ? (
        <DeviceIllustration className="mx-auto h-full w-auto" />
      ) : (
        <Image
          src="/assets/hilotherm.jpg"
          alt="Hilotherm soğutma terapi cihazı"
          width={640}
          height={900}
          priority={priority}
          onError={() => setFailed(true)}
          className={cn("mx-auto h-auto w-full object-contain", imgClassName)}
        />
      )}
    </div>
  );
}
