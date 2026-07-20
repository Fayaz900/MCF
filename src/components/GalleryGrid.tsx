"use client";

import Image from "next/image";
import { Images } from "lucide-react";
import { useState } from "react";
import { GalleryModal } from "@/components/GalleryModal";
import { Reveal } from "@/components/Reveal";
import type { GalleryItem } from "@/data/content";

interface GalleryGridProps {
  items: GalleryItem[];
}

export function GalleryGrid({ items }: GalleryGridProps) {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-2">
        {items.map((item, i) => {
          const coverImage = item.images[0];
          const extraCount = item.images.length - 1;

          return (
            <Reveal
              key={item.id}
              delay={(i % 2) * 90}
              className="rounded-2xl border border-mcf-navy/8 bg-white p-4 shadow-sm"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                className="group block w-full cursor-pointer text-left"
                aria-label={`View gallery: ${item.description}`}
              >
                {coverImage && (
                  <figure className="relative overflow-hidden rounded-xl">
                    <div className="relative aspect-4/3">
                      <Image
                        src={coverImage.src}
                        alt={coverImage.alt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 520px"
                      />
                      <div className="absolute inset-0 bg-mcf-navy/0 transition group-hover:bg-mcf-navy/10" />
                    </div>
                    {extraCount > 0 && (
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-mcf-navy shadow-sm">
                        <Images size={14} />
                        +{extraCount}
                      </span>
                    )}
                  </figure>
                )}
                <p className="mt-4 text-sm leading-relaxed text-foreground/75">
                  {item.description}
                </p>
              </button>
            </Reveal>
          );
        })}
      </div>

      <GalleryModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}
