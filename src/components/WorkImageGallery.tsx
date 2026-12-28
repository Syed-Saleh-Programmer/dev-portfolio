"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { WorkGalleryItem } from "@/lib/tina";

export function WorkImageGallery({ items, title }: { items: WorkGalleryItem[]; title: string }) {
  const stripRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ startX: 0, scrollLeft: 0, moved: false });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex === null ? null : items[activeIndex];
  const step = (offset: number) => setActiveIndex((index) => index === null ? 0 : (index + offset + items.length) % items.length);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  const scroll = (direction: -1 | 1) => stripRef.current?.scrollBy({ left: direction * (stripRef.current.clientWidth * 0.72), behavior: "smooth" });

  return <>
    <div className="relative">
      <div ref={stripRef} className="flex h-[250px] cursor-grab snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain rounded-2xl scroll-smooth px-1 pb-2 active:cursor-grabbing sm:h-[300px] [scrollbar-width:thin]"
        onPointerDown={(event) => {
          if (event.pointerType === "mouse") {
            drag.current = { startX: event.clientX, scrollLeft: stripRef.current?.scrollLeft ?? 0, moved: false };
          }
        }}
        onPointerMove={(event) => {
          if (event.buttons !== 1 || event.pointerType !== "mouse" || !stripRef.current) return;
          const delta = event.clientX - drag.current.startX;
          if (Math.abs(delta) > 5) drag.current.moved = true;
          if (drag.current.moved) stripRef.current.scrollLeft = drag.current.scrollLeft - delta;
        }}
        onPointerUp={() => { window.setTimeout(() => { drag.current.moved = false; }, 0); }}>
        {items.map((item, index) => <button key={`${item.image}-${index}`} type="button" onClick={() => {
          if (drag.current.moved) return;
          setActiveIndex(index);
        }} aria-label={`Open ${item.caption || `${title} image ${index + 1}`} in full view`} className="group h-full w-[78vw] max-w-[440px] shrink-0 snap-start overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2 text-left transition-colors hover:border-[var(--border-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:w-[390px]">
          <div className="h-[calc(100%-30px)] overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt={item.caption || `${title} screenshot ${index + 1}`} draggable={false} className="h-full w-full select-none object-cover" />
          </div>
          <div className="flex h-[30px] items-end justify-between gap-3 px-1 pt-1">
            <span className="truncate text-xs text-[var(--text-secondary)]">{item.caption || `${title} screenshot ${index + 1}`}</span>
            <span className="shrink-0 font-mono text-[10px] text-[var(--text-muted)]">{String(index + 1).padStart(2, "0")}</span>
          </div>
        </button>)}
      </div>
      {items.length > 1 && <>
        <button type="button" aria-label="Scroll gallery left" onClick={() => scroll(-1)} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/65 p-2.5 text-white shadow-lg backdrop-blur-sm transition hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><ChevronLeft size={20} /></button>
        <button type="button" aria-label="Scroll gallery right" onClick={() => scroll(1)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/65 p-2.5 text-white shadow-lg backdrop-blur-sm transition hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"><ChevronRight size={20} /></button>
      </>}
    </div>
    {active && activeIndex !== null && <div role="dialog" aria-modal="true" aria-label={`${title} image viewer`} onClick={() => setActiveIndex(null)} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8">
      <button type="button" aria-label="Close image viewer" onClick={() => setActiveIndex(null)} className="absolute right-4 top-4 rounded-full border border-white/15 bg-white/10 p-2.5 text-white hover:bg-white/20"><X size={20} /></button>
      {items.length > 1 && <button type="button" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); step(-1); }} className="absolute left-3 z-10 rounded-full border border-white/15 bg-white/10 p-2.5 text-white hover:bg-white/20 sm:left-6"><ChevronLeft size={24} /></button>}
      <figure onClick={(event) => event.stopPropagation()} className="flex max-h-full max-w-6xl flex-col items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={active.image} alt={active.caption || `${title} image ${activeIndex + 1}`} className="max-h-[80vh] max-w-full rounded-xl object-contain" />
        <figcaption className="text-center text-sm text-white/80">{active.caption || `${title} image ${activeIndex + 1}`} <span className="ml-2 text-white/50">{activeIndex + 1} / {items.length}</span></figcaption>
      </figure>
      {items.length > 1 && <button type="button" aria-label="Next image" onClick={(event) => { event.stopPropagation(); step(1); }} className="absolute right-3 z-10 rounded-full border border-white/15 bg-white/10 p-2.5 text-white hover:bg-white/20 sm:right-6"><ChevronRight size={24} /></button>}
    </div>}
  </>;
}
