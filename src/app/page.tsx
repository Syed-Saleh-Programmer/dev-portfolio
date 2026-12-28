import Image from "next/image";
import { ArrowUpRight, Camera, CodeXml, ContactRound, Mail } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ParticleBackground } from "@/components/ParticleBackground";
import { InteractiveBentoCard } from "@/components/InteractiveBentoCard";
import { HomeProjectPreview } from "@/components/HomeProjectPreview";
import { getProfile, getWorks, type ProfileRecord } from "@/lib/tina";

// Refresh content from Tina Cloud at most every 60 seconds (ISR).
export const revalidate = 60;

const FALLBACK_PROFILE: ProfileRecord = {
  name: "Syed Muhammad Saleh",
  title: "Software Engineer & Product Architect",
  shortBio: "Full-stack engineer crafting high-performance distributed architectures and tactile human interfaces.",
  resumeLink: null,
  aboutParagraphs: [],
  certifications: [],
  aiBuddyPrompt: null,
  homeAboutHighlights: [],
  homeWorksDescription: null,
  homeWorksFeatured: [],
  homeHobbiesDescription: null,
  homeHobbiesFooter: null,
  homeAiDescription: null,
  homeAiFooter: null,
  githubUrl: null,
  linkedinUrl: null,
  emailAddress: null,
};

export default async function Home() {
  const profile = (await getProfile()) ?? FALLBACK_PROFILE;
  const works = await getWorks();
  const firstName = profile.name.trim().split(/\s+/).pop() || "Saleh";

  return (
    <main className="min-h-screen lg:h-screen lg:max-h-screen w-full bg-[var(--bg-primary)] text-[var(--text-primary)] p-4 sm:p-6 lg:p-7 flex flex-col justify-between overflow-x-hidden selection:bg-neutral-800 selection:text-white transition-colors duration-300 relative">
      {/* Interactive Particle Constellation & Depth Canvas in Background */}
      <ParticleBackground />

      <header className="relative z-20 flex justify-end">
        <nav aria-label="Social links" className="flex items-center gap-1 rounded-full border border-[var(--border-glass-hover)] bg-[var(--bg-card-glass)] p-1.5 shadow-lg shadow-black/10 backdrop-blur-xl">
          {profile.githubUrl && <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"><CodeXml size={15} aria-hidden="true" /></a>}
          {profile.linkedinUrl && <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"><ContactRound size={15} aria-hidden="true" /></a>}
          {profile.emailAddress && <a href={`mailto:${profile.emailAddress}`} aria-label="Email" className="rounded-full px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"><Mail size={15} aria-hidden="true" /></a>}
          <div className="ml-1 border-l border-[var(--border-subtle)] pl-1"><ThemeToggle /></div>
        </nav>
      </header>

      {/* Bento Grid — Clean 2x2 layout on desktop, vertical flow on mobile */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2 gap-4 lg:gap-5 my-auto py-2 pt-3 sm:pt-5 lg:pt-6 z-10">
        
        {/* CARD 1: ABOUT (Clean, Spacious, Subtle 3D Pop-Out) */}
        <InteractiveBentoCard
          href="/about"
          allowOverflow={true}
          className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 lg:p-9 rounded-3xl glass-bento-card relative min-h-[320px] sm:min-h-[360px] lg:min-h-0"
        >
          {/* Subtle Ambient Depth */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-neutral-500/5 rounded-full blur-3xl pointer-events-none" />

          {/* Card Top Meta */}
          <div className="flex items-center justify-between relative z-20">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-[var(--text-muted)] tracking-wider uppercase">01 /</span>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-[var(--bg-subtle)]/75 backdrop-blur-sm text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                About
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-[var(--bg-subtle)]/75 backdrop-blur-sm border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] group-hover:border-neutral-400/50 group-hover:scale-105 transition-all">
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Card Middle Typography (Clean, uncrowded, left-aligned) */}
          <div className="my-auto relative z-20 space-y-2.5 max-w-sm sm:max-w-md lg:max-w-[55%]">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[var(--text-primary)]">
              About <span className="font-serif italic font-normal text-[var(--text-primary)]">{firstName}</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-sans">
              {profile.shortBio ||
                "Software engineer & product architect building distributed cloud systems and fluid interfaces."}
            </p>
          </div>

          {/* Card Bottom Highlights (Clean single-line tags) */}
          <div className="flex items-center gap-3 pt-3 border-t border-[var(--border-subtle)]/80 relative z-20 text-xs font-mono text-[var(--text-muted)]">
            {(profile.homeAboutHighlights ?? []).map((highlight, index) => <span key={highlight}>{index > 0 && "• "}{highlight}</span>)}
          </div>

          {/* 3D Pop-Out Portrait of Syed Muhammad Saleh — Subtle, Tasteful Height */}
          <div className="absolute right-1 sm:right-3 lg:right-6 bottom-0 h-[106%] sm:h-[108%] lg:h-[110%] w-40 sm:w-48 md:w-56 lg:w-64 pointer-events-none select-none z-10 flex items-end justify-center">
            <div className="relative w-full h-full">
              <Image
                src="/me-trimmed.png"
                alt="Syed Muhammad Saleh"
                fill
                priority
                sizes="(max-width: 768px) 190px, (max-width: 1200px) 240px, 280px"
                className="object-contain object-bottom drop-shadow-[-6px_14px_22px_rgba(0,0,0,0.3)] dark:drop-shadow-[-8px_16px_30px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-[1.03] origin-bottom"
                style={{
                  maskImage: "linear-gradient(to top, transparent 0%, black 6%, black 100%)",
                  WebkitMaskImage: "linear-gradient(to top, transparent 0%, black 6%, black 100%)",
                }}
              />
            </div>
          </div>
        </InteractiveBentoCard>

        {/* CARD 2: WORKS */}
        <InteractiveBentoCard
          href="/works"
          className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 lg:p-9 rounded-3xl glass-bento-card relative min-h-[320px] sm:min-h-[360px] lg:min-h-0"
        >
          {/* Card Top Meta */}
          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-[var(--text-muted)] tracking-wider uppercase">02 /</span>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-[var(--bg-subtle)]/75 backdrop-blur-sm text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                Works
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-[var(--bg-subtle)]/75 backdrop-blur-sm border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] group-hover:border-neutral-400/50 group-hover:scale-105 transition-all">
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          <HomeProjectPreview projects={works.map(({ title, summary, slug }) => ({ title, summary, slug }))} />
        </InteractiveBentoCard>

        {/* CARD 3: FUN AND HOBBIES */}
        <InteractiveBentoCard
          href="/fun"
          className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 lg:p-9 rounded-3xl glass-bento-card relative min-h-[320px] sm:min-h-[360px] lg:min-h-0"
        >
          {/* Card Top Meta */}
          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-[var(--text-muted)] tracking-wider uppercase">03 /</span>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-[var(--bg-subtle)]/75 backdrop-blur-sm text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                Hobbies
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-[var(--bg-subtle)]/75 backdrop-blur-sm border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] group-hover:border-neutral-400/50 group-hover:scale-105 transition-all">
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Card Middle Typography */}
          <div className="my-auto z-10 space-y-2.5">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-[var(--text-primary)]">
              Fun &amp; <span className="font-serif italic text-[var(--text-primary)]">Hobbies</span>
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-sans">
              {profile.homeHobbiesDescription || "A few things I enjoy outside of work."}
            </p>
          </div>

          {/* Clean Bottom Meta */}
          <div className="flex items-center gap-2 pt-3 border-t border-[var(--border-subtle)]/80 z-10 text-xs font-mono text-[var(--text-muted)]">
            <Camera size={13} />
            <span>{profile.homeHobbiesFooter || "Personal interests and projects"}</span>
          </div>
        </InteractiveBentoCard>

        {/* CARD 4: ASK AI (Clean, Minimal, Zero AI Slop) */}
        <InteractiveBentoCard
          href="/ai"
          className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 lg:p-9 rounded-3xl glass-bento-card relative min-h-[320px] sm:min-h-[360px] lg:min-h-0"
        >
          {/* Card Top Meta */}
          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-[var(--text-muted)] tracking-wider uppercase">04 /</span>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-[var(--bg-subtle)]/75 backdrop-blur-sm text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                AI Assistant
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-[var(--bg-subtle)]/75 backdrop-blur-sm border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] group-hover:border-neutral-400/50 group-hover:scale-105 transition-all">
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Card Middle Typography */}
          <div className="my-auto z-10 space-y-2.5 max-w-md">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[var(--text-primary)]">
              Ask <span className="font-serif italic font-normal text-[var(--text-primary)]">AI</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-sans">
              {profile.homeAiDescription || "Ask about my experience, projects, and technical work."}
            </p>
          </div>

          {/* Clean Bottom Meta */}
          <div className="flex items-center gap-2 pt-3 border-t border-[var(--border-subtle)]/80 z-10 text-xs font-mono text-[var(--text-muted)]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>{profile.homeAiFooter || "Portfolio assistant"}</span>
          </div>
        </InteractiveBentoCard>

      </div>

      {/* Minimal Bottom Bar with Theme Toggle */}
      <footer className="w-full pt-3 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)] font-mono z-10">
        <div className="flex items-center gap-3">
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </div>
      </footer>
    </main>
  );
}
