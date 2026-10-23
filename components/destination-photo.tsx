"use client";

import Image from "next/image";
import { useState } from "react";
import { destinationPhotoFallback } from "@/lib/destination-images";

export function DestinationPhoto({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  const fallback = src === destinationPhotoFallback ? src : destinationPhotoFallback;
  return <Image
    src={failed ? fallback : src}
    alt={alt}
    fill
    sizes="(max-width: 600px) 90vw, (max-width: 850px) 45vw, 25vw"
    loading="lazy"
    className={className}
    onError={() => { if (!failed && src !== fallback) setFailed(true); }}
  />;
}
