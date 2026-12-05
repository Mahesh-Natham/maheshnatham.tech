"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface CoverImageProps {
  /** Image path under /public. When undefined only the `tone` swatch renders. */
  src?: string;
  alt: string;
  /** Fallback colour shown when there is no image or it fails to load. */
  tone: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/**
 * Cover image with a solid fallback. Placeholder projects ship without real
 * images, so instead of a broken-image icon we render the project's `tone`
 * colour with a subtle hatch. Once you add a real file and set `src`, the
 * image appears and the swatch becomes its loading background.
 */
export function CoverImage({ src, alt, tone, sizes, priority, className }: CoverImageProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)} style={{ backgroundColor: tone }}>
      {showImage ? (
        <Image
          src={src as string}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
        />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "repeating-linear-gradient(135deg, transparent 0 14px, rgba(255,255,255,0.18) 14px 15px)",
          }}
        />
      )}
    </div>
  );
}
