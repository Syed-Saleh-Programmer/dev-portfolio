import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Code2, Image as ImageIcon } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TinaRichText } from "@/components/TinaRichText";
import { getWork, getWorks } from "@/lib/tina";

// Refresh content from Tina Cloud at most every 60 seconds (ISR).
export const revalidate = 60;

export async function generateStaticParams() {
  const works = await getWorks();
  return works.map((work) => ({ slug: work.slug }));
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = await getWork(slug);

  if (!work) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] px-6 py-14 sm:py-20 max-w-4xl mx-auto font-sans selection:bg-indigo-900 selection:text-white transition-colors duration-300">
      {/* Navigation & Theme Bar */}
      <div className="mb-12 flex items-center justify-between">
        <Link
          href="/works"
          className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors px-3 py-1.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)]"
        >
          <ArrowLeft size={14} />
          <span>Back to All Works</span>
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-xs font-mono text-[var(--text-muted)] hidden sm:inline">
            CASE STUDY • {work.year || "2024"}
          </span>
          <ThemeToggle />
        </div>
      </div>

      {/* Case Study Header */}
      <header className="mb-14 space-y-5">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-[var(--bg-subtle)] text-indigo-300 border border-[var(--border-subtle)]">
            {work.role || "Lead Systems Architect"}
          </span>
          {work.year && <span className="text-[var(--text-muted)]">{work.year}</span>}
        </div>

        <h1 className="text-3xl sm:text-5xl font-semibold text-[var(--text-primary)] tracking-tight">
          {work.title}
        </h1>

        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl font-sans">
          {work.summary}
        </p>

        {/* Live Links & Source Actions */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[var(--border-subtle)] text-xs font-mono">
          {work.liveLink && work.liveLink !== "#" && (
            <a
              href={work.liveLink}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-sans font-medium transition-colors shadow-lg shadow-indigo-600/25 flex items-center gap-1.5"
            >
              <span>Live Application Preview</span>
              <ExternalLink size={13} />
            </a>
          )}

          {work.githubLink && work.githubLink !== "#" && (
            <a
              href={work.githubLink}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors flex items-center gap-2"
            >
              <GithubIcon size={14} />
              <span>GitHub Repository</span>
            </a>
          )}
        </div>

        {/* Tech Stack Pills */}
        {work.techStack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2">
            {work.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)] flex items-center gap-1"
              >
                <Code2 size={12} className="text-indigo-400" />
                {tech}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Hero Preview Image */}
      {work.previewImage && (
        <div className="mb-16 rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-2xl p-3 sm:p-4">
          <div className="rounded-2xl overflow-hidden bg-[var(--bg-subtle)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={work.previewImage}
              alt={work.title}
              className="w-full h-auto object-cover max-h-[500px]"
            />
          </div>
        </div>
      )}

      {/* Case Study Content (Tina rich-text) */}
      <div className="mb-20">
        <TinaRichText content={work.body} />
      </div>

      {/* Multiple Image Product Gallery Section */}
      {work.gallery.length > 0 && (
        <section className="mb-24 pt-12 border-t border-[var(--border-subtle)] space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-[var(--text-primary)] tracking-tight flex items-center gap-2">
                <ImageIcon size={20} className="text-indigo-400" />
                <span>Product Gallery &amp; Screenshots</span>
              </h2>
              <p className="text-xs text-[var(--text-muted)] font-mono mt-1">
                Visual artifacts &amp; architecture walkthrough
              </p>
            </div>
            <span className="text-xs font-mono text-[var(--text-muted)]">
              {work.gallery.length} ASSETS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {work.gallery.map((item, idx) => (
              <div
                key={idx}
                className="group rounded-3xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-card-hover)] transition-all duration-300 p-4 sm:p-6 shadow-xl"
              >
                <div className="rounded-2xl overflow-hidden bg-[var(--bg-subtle)] border border-[var(--border-subtle)] mb-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.caption || `Product screenshot ${idx + 1}`}
                    className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-500"
                  />
                </div>
                {item.caption && (
                  <p className="text-sm font-sans text-[var(--text-secondary)] leading-relaxed px-2">
                    {item.caption}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Footer Colophon */}
      <footer className="pt-8 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
        <Link href="/works" className="hover:text-[var(--text-primary)] transition-colors">
          ← Back to Works
        </Link>
        <Link href="/" className="hover:text-[var(--text-primary)] transition-colors">
          Workspace Index
        </Link>
      </footer>
    </main>
  );
}
