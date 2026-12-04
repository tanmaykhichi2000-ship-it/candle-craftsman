"use client";

import Image from "next/image";
import { isRemote } from "@/lib/format";
import { unsplashLoader } from "@/lib/photos";

type Props = { src: string; alt: string; sizes: string; className?: string; preload?: boolean; ratio?: string };

/** A cropped photograph in a box. Handles local files, uploads, Unsplash and missing images. */
export default function Picture({ src, alt, sizes, className = "", preload, ratio }: Props) {
  const remote = isRemote(src);
  return (
    <span className={`pic ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          quality={85}
          loader={remote ? unsplashLoader : undefined}
          unoptimized={!remote && (/^https?:/.test(src) || src.endsWith(".svg"))}
        />
      ) : (
        <span className="pic__empty">Photograph to be added</span>
      )}
    </span>
  );
}
