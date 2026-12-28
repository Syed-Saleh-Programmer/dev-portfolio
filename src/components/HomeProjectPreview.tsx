"use client";

import { useEffect, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";

type ProjectPreview = { title: string; summary: string; slug: string };

function trimWords(text: string, limit = 18) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  return words.length > limit ? `${words.slice(0, limit).join(" ")}…` : text;
}

export function HomeProjectPreview({ projects }: { projects: ProjectPreview[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [direction, setDirection] = useState(1);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  useEffect(() => {
    if (paused || projects.length < 2) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((current) => (current + 1) % projects.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, projects.length]);
  if (projects.length === 0) return <div className="my-auto z-10 space-y-2.5"><h2 className="text-3xl sm:text-4xl font-normal tracking-tight">Selected <span className="font-serif italic">Works</span></h2><p className="text-sm text-[var(--text-secondary)]">Explore selected projects and case studies.</p></div>;
  const project = projects[index];
  const tints = ["#76baff", "#c19aff", "#79d8c6", "#ffb17c", "#f28ead"];
  const tint = tints[index % tints.length];
  const move = (event: MouseEvent<HTMLButtonElement>, direction = 1) => {
    event.preventDefault();
    event.stopPropagation();
    setDirection(direction);
    setIndex((current) => (current + direction + projects.length) % projects.length);
  };

  return <div className="my-auto z-10 space-y-2.5" onPointerEnter={() => { setHovered(true); setPaused(true); }} onPointerLeave={() => { setHovered(false); setPaused(false); }} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(hovered); }} onTouchStart={(event) => setTouchStart(event.touches[0]?.clientX ?? null)} onTouchEnd={(event) => {
    if (touchStart === null) return;
    const end = event.changedTouches[0]?.clientX;
    if (end !== undefined && Math.abs(end - touchStart) > 45) {
      const swipeDirection = end < touchStart ? 1 : -1;
      setDirection(swipeDirection);
      setIndex((current) => (current + swipeDirection + projects.length) % projects.length);
    }
    setTouchStart(null);
  }}>
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs font-mono text-[var(--text-muted)]">{hovered ? "PROJECT PREVIEW" : `PROJECT ${String(index + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`}</span>
      <Link href="/works" onClick={(event) => event.stopPropagation()} className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]">View all <ArrowUpRight size={13} /></Link>
    </div>
    <>
    {projects.length > 1 && <div className="flex justify-end gap-1"><button type="button" onClick={(event) => move(event, -1)} aria-label="Previous project" className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"><ChevronRight size={14} className="rotate-180" /></button><button type="button" onClick={(event) => move(event)} aria-label="Next project" className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"><ChevronRight size={14} /></button></div>}
    <div className="relative h-[142px] overflow-hidden [perspective:900px] sm:h-[148px]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={index} initial={{ opacity: 0, x: direction * 70, rotateY: direction * 62, scale: 0.94 }} animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }} exit={{ opacity: 0, x: direction * -55, rotateY: direction * -48, scale: 0.95 }} transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }} style={{ transformPerspective: 900, transformOrigin: direction > 0 ? "left center" : "right center", "--project-tint": tint } as CSSProperties} className="absolute inset-0 space-y-2 rounded-2xl border border-[color-mix(in_srgb,var(--project-tint)_28%,transparent)] bg-[color-mix(in_srgb,var(--project-tint)_7%,var(--bg-card-glass))] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.13),0_12px_30px_-20px_var(--project-tint)] [backface-visibility:hidden]">
          <h2 className="line-clamp-1 text-3xl sm:text-4xl font-normal tracking-tight text-[var(--text-primary)]">{project.title}</h2>
          <p className="line-clamp-3 text-sm text-[var(--text-secondary)] leading-relaxed font-sans">{trimWords(project.summary)}</p>
        </motion.div>
      </AnimatePresence>
    </div>
    <Link href={`/works/${project.slug}`} onClick={(event) => event.stopPropagation()} className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 hover:text-[var(--text-primary)]">View project <ArrowUpRight size={13} /></Link>
    <div className="flex gap-1.5 pt-1" aria-label="Choose a project">
      {projects.map((item, dotIndex) => <button key={`${item.title}-${dotIndex}`} type="button" aria-label={`Show ${item.title}`} aria-current={dotIndex === index ? "true" : undefined} onClick={(event) => { event.preventDefault(); event.stopPropagation(); setIndex(dotIndex); }} className={`h-1.5 rounded-full transition-all ${dotIndex === index ? "w-5 bg-[var(--text-primary)]" : "w-1.5 bg-[var(--text-muted)]/50 hover:bg-[var(--text-muted)]"}`} />)}
    </div>
    </>
  </div>;
}
