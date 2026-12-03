"use client";

import Image from "next/image";
import { useState } from "react";

type GalleryImage = { src: string; label: string };

export function ModelGallery({ images, name }: { images: GalleryImage[]; name: string }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-line bg-mist">
        <Image
          key={images[active]?.src}
          src={images[active]?.src ?? images[0].src}
          alt={`${name} — ${images[active]?.label ?? ""}`}
          fill
          priority
          sizes="(max-width: 1024px) 92vw, 560px"
          className="object-cover"
        />
        <span className="absolute top-3 left-3 bg-paper/90 px-2 py-1 text-[9px] tracking-[0.16em] uppercase backdrop-blur">
          {images[active]?.label}
        </span>
      </div>
      <div className="mt-2 grid grid-cols-4 gap-2">
        {images.map((image, index) => (
          <button
            key={image.src + index}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show ${image.label}`}
            aria-pressed={active === index}
            className={`relative aspect-square overflow-hidden border bg-mist transition-colors ${
              active === index ? "border-ink" : "border-line hover:border-ink/40"
            }`}
          >
            <Image
              src={image.src}
              alt={image.label}
              fill
              sizes="140px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
