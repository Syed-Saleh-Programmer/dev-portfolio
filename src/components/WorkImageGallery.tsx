"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { WorkGalleryItem } from "@/lib/tina";

export function WorkImageGallery({ items, title }: { items: WorkGalleryItem[]; title: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const activeItem = items[activeIndex];
  const show = (offset: number) => setActiveIndex((current) => (current + offset + items.length) % items.length);

  return <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
    <div className="relative flex min-h-56 items-center justify-center bg-[var(--bg-subtle)] sm:min-h-80"
      onTouchStart={(event) => setTouchStart(event.touches[0]?.clientX ?? null)}
      onTouchEnd={(event) => {
        if (touchStart === null) return;
        const endX = event.changedTouches[0]?.clientX;
        if (endX !== undefined) {
          const distance = endX - touchStart;
          if (Math.abs(distance) > 45) show(distance < 0 ? 1 : -1);
        }
        setTouchStart(null);
      }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={activeItem.image} alt={activeItem.caption || `${title} screenshot ${activeIndex + 1}`} className="max-h-[min(62vh,520px)] w-full object-contain" />
      {items.length > 1 && <>
        <button type="button" aria-label="Previous image" onClick={() => show(-1)} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/60 p-2.5 text-white shadow-lg backdrop-blur-sm transition hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><ChevronLeft size={21} /></button>
        <button type="button" aria-label="Next image" onClick={() => show(1)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/60 p-2.5 text-white shadow-lg backdrop-blur-sm transition hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><ChevronRight size={21} /></button>
      </>}
    </div>
    <div className="flex min-h-12 items-center justify-between gap-4 px-3 py-2.5 sm:px-4">
      <p className="min-w-0 flex-1 truncate text-xs text-[var(--text-secondary)]">{activeItem.caption || `${title} screenshot ${activeIndex + 1}`}</p>
      <div className="flex shrink-0 items-center gap-3">
        {items.length > 1 && <div className="flex items-center gap-1" aria-label="Choose image">
          {items.map((item, index) => <button key={`${item.image}-${index}`} type="button" aria-label={`Show image ${index + 1}`} aria-current={index === activeIndex ? "true" : undefined} onClick={() => setActiveIndex(index)} className={`h-1.5 rounded-full transition-all ${index === activeIndex ? "w-5 bg-[var(--text-primary)]" : "w-1.5 bg-[var(--text-muted)]/50 hover:bg-[var(--text-muted)]"}`} />)}
        </div>}
        <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">{activeIndex + 1} / {items.length}</span>
      </div>
    </div>
  </div>;
}
