"use client";
import Image from "next/image";
import { useState } from "react";
import { BLUR, cn } from "@/lib/utils";

/** next/image with a shared blur placeholder. Parent must be `relative`. */
export function Img({ src, alt, sizes = "(max-width: 768px) 40vw, 240px", className, priority }: { src: string; alt: string; sizes?: string; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div aria-hidden className={cn("absolute inset-0 bg-gradient-to-br from-tile to-line", className)} />;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      blurDataURL={BLUR}
      onError={() => setFailed(true)}
      className={cn("object-cover", className)}
    />
  );
}
