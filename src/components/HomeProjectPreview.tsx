"use client";

import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";

type ProjectPreview = { title: string; summary: string; slug: string };

function trimWords(text: string, limit = 18) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  return words.length > limit ? `${words.slice(0, limit).join(" ")}…` : text;
}

export function HomeProjectPreview({ projects, description }: { projects: ProjectPreview[]; description: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  useEffect(() => {
    if (paused || projects.length < 2) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % projects.length), 5000);
    return () => window.clearInterval(timer);
  }, [paused, projects.length]);
  if (projects.length === 0) return <div className="my-auto z-10 space-y-2.5"><h2 className="text-3xl sm:text-4xl font-normal tracking-tight">Selected <span className="font-serif italic">Works</span></h2><p className="text-sm text-[var(--text-secondary)]">Explore selected projects and case studies.</p></div>;
  const project = projects[index];
  const move = (event: MouseEvent<HTMLButtonElement>, direction = 1) => {
    event.preventDefault();
    event.stopPropagation();
    setIndex((current) => (current + direction + projects.length) % projects.length);
  };

  return <div className="my-auto z-10 space-y-2.5" onPointerEnter={() => { setHovered(true); setPaused(true); }} onPointerLeave={() => { setHovered(false); setPaused(false); }} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(hovered); }} onTouchStart={(event) => setTouchStart(event.touches[0]?.clientX ?? null)} onTouchEnd={(event) => {
    if (touchStart === null) return;
    const end = event.changedTouches[0]?.clientX;
    if (end !== undefined && Math.abs(end - touchStart) > 45) setIndex((current) => (current + (end < touchStart ? 1 : -1) + projects.length) % projects.length);
    setTouchStart(null);
  }}>
    {hovered ? <>
      <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[var(--text-primary)]">Selected <span className="font-serif italic">Works</span></h2>
      <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-sans">{description}</p>
      <Link href="/works" onClick={(event) => event.stopPropagation()} className="inline-flex items-center gap-1.5 pt-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]">View all projects <ArrowUpRight size={13} /></Link>
    </> : <>
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs font-mono text-[var(--text-muted)]">PROJECT {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
      {projects.length > 1 && <div className="flex gap-1"><button type="button" onClick={(event) => move(event, -1)} aria-label="Previous project" className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"><ChevronRight size={14} className="rotate-180" /></button><button type="button" onClick={(event) => move(event)} aria-label="Next project" className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"><ChevronRight size={14} /></button></div>}
    </div>
    <div className="relative min-h-[112px] overflow-hidden">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={index} initial={{ opacity: 0, x: 34 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -26 }} transition={{ duration: 0.28, ease: "easeOut" }} className="space-y-2.5">
          <h2 className="line-clamp-2 text-3xl sm:text-4xl font-normal tracking-tight text-[var(--text-primary)]">{project.title}</h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-sans">{trimWords(project.summary)}</p>
        </motion.div>
      </AnimatePresence>
    </div>
    <Link href={`/works/${project.slug}`} onClick={(event) => event.stopPropagation()} className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 hover:text-[var(--text-primary)]">View project <ArrowUpRight size={13} /></Link>
    <div className="flex gap-1.5 pt-1" aria-label="Choose a project">
      {projects.map((item, dotIndex) => <button key={`${item.title}-${dotIndex}`} type="button" aria-label={`Show ${item.title}`} aria-current={dotIndex === index ? "true" : undefined} onClick={(event) => { event.preventDefault(); event.stopPropagation(); setIndex(dotIndex); }} className={`h-1.5 rounded-full transition-all ${dotIndex === index ? "w-5 bg-[var(--text-primary)]" : "w-1.5 bg-[var(--text-muted)]/50 hover:bg-[var(--text-muted)]"}`} />)}
    </div>
    </>}
  </div>;
}
