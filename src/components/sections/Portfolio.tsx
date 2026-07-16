'use client';

import { useEffect, useState } from 'react';
import SlideIn from '@/components/ui/SlideIn';

interface Project {
  id: string;
  title: string;
  summary: string;
  category: string;
  clientName: string;
  thumbnailUrl: string | null;
  outcome: string | null;
}

function SkeletonCard() {
  return (
    <div className="mb-6 break-inside-avoid">
      <div className="aspect-[16/10] bg-[var(--background-alt)] animate-pulse" />
      <div className="pt-4 space-y-2">
        <div className="h-5 bg-[var(--background-alt)] animate-pulse w-3/4" />
        <div className="h-4 bg-[var(--background-alt)] animate-pulse w-full" />
      </div>
    </div>
  );
}

const categoryLabels: Record<string, string> = {
  WEB: 'Web',
  EDIT: 'Creative',
  IOT: 'Hardware',
  SOCIAL: 'Strategy',
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const direction = index % 2 === 0 ? 'left' : 'right';

  return (
    <SlideIn
      direction={direction as 'left' | 'right'}
      delay={(index % 4) * 100}
      className="mb-6 break-inside-avoid"
    >
      <a
        href="#work"
        className="group block"
      >
        {/* Image area */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[var(--background-alt)] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] group-hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
          {project.thumbnailUrl ? (
            <img
              src={project.thumbnailUrl}
              alt={project.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div
              className="w-full h-full"
              style={{
                background: `linear-gradient(135deg, var(--accent-secondary) 0%, var(--accent) 100%)`,
                opacity: 0.15,
              }}
            />
          )}
          {/* Category tag */}
          <span className="absolute top-3 left-3 px-3 py-1 text-xs font-[family-name:var(--font-jakarta)] font-semibold text-white bg-[var(--accent-secondary)] tracking-wide uppercase">
            {categoryLabels[project.category] || project.category}
          </span>
        </div>

        {/* Info */}
        <div className="pt-4">
          <h3 className="text-lg font-[family-name:var(--font-sora)] font-bold text-[var(--foreground)] tracking-tight mb-1 group-hover:text-[var(--accent)] transition-colors duration-200">
            {project.title}
          </h3>
          <p className="text-sm text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] leading-relaxed">
            {project.summary}
          </p>
        </div>
      </a>
    </SlideIn>
  );
}

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProjects() {
      try {
        const res = await fetch('/api/projects', { signal: controller.signal });
        if (!res.ok) throw new Error(`Failed to load projects (${res.status})`);
        const data = await res.json();
        setProjects(Array.isArray(data) ? data : data.projects ?? []);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Failed to load projects');
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
    return () => controller.abort();
  }, []);

  return (
    <section id="work" className="py-24 sm:py-32 bg-[var(--background)]">
      <div className="section-container">
        {/* Section heading */}
        <SlideIn direction="left" className="mb-16 sm:mb-20">
          <div className="w-10 h-[3px] bg-[var(--accent)] mb-4" />
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight">
            Selected Work
          </h2>
        </SlideIn>

        {/* Loading state */}
        {loading && (
          <div className="columns-1 md:columns-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="text-center py-16">
            <p className="text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] text-base mb-4">
              {error}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="btn-secondary text-sm"
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && projects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-[var(--foreground-body)] font-[family-name:var(--font-jakarta)] text-lg">
              Portfolio coming soon
            </p>
          </div>
        )}

        {/* Projects grid */}
        {!loading && !error && projects.length > 0 && (
          <div className="columns-1 md:columns-2 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
