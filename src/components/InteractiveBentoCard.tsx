"use client";

import React, { useRef, useState, useCallback } from "react";
import Link from "next/link";

interface InteractiveBentoCardProps {
  href: string;
  className?: string;
  children: React.ReactNode;
  allowOverflow?: boolean;
}

export function InteractiveBentoCard({
  href,
  className = "",
  children,
  allowOverflow = false,
}: InteractiveBentoCardProps) {
  const cardRef = useRef<HTMLAnchorElement | null>(null);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 });

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLAnchorElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setSpotlight({ x, y, opacity: 1 });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  }, []);

  return (
    <Link
      ref={cardRef}
      href={href}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative group ${allowOverflow ? "overflow-visible" : "overflow-hidden"} ${className}`}
    >
      {/* Subtle Radial Cursor Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 rounded-3xl"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(450px circle at ${spotlight.x}px ${spotlight.y}px, var(--card-spotlight, rgba(255, 255, 255, 0.05)), transparent 80%)`,
        }}
      />
      {/* Subtle Specular Top Glass Highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 dark:via-white/12 to-transparent rounded-t-3xl z-10" />
      {children}
    </Link>
  );
}
