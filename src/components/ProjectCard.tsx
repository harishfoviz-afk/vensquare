import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Calculator,
  Camera,
  Cpu,
  ExternalLink,
  Flame,
  Fuel,
  Globe,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
} from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';

interface ProjectCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
  index: number;
}

const FALLBACK_THEMES: Record<
  string,
  { gradient: string; accent: string; code: string; Icon: React.FC<{ className?: string }> }
> = {
  'brt-agro': {
    gradient: 'from-red-950/90 via-zinc-950 to-orange-950/70',
    accent: 'text-red-400 border-red-500/30 bg-red-500/10',
    code: 'EXPORT • S17 TEJA • FCL',
    Icon: Flame,
  },
  'brt-prime': {
    gradient: 'from-amber-950/80 via-zinc-950 to-zinc-900',
    accent: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
    code: 'F2–F9 • GST • DOUBLE-ENTRY',
    Icon: Calculator,
  },
  'teja-petrol-pump': {
    gradient: 'from-sky-950/85 via-zinc-950 to-zinc-900',
    accent: 'text-sky-300 border-sky-500/30 bg-sky-500/10',
    code: 'UST DIP • DSR • PESO',
    Icon: Fuel,
  },
  'sanjeevani-hospital': {
    gradient: 'from-rose-950/80 via-zinc-950 to-indigo-950/70',
    accent: 'text-rose-300 border-rose-500/30 bg-rose-500/10',
    code: 'HIS • LIS • 6 ROLE PORTALS',
    Icon: Stethoscope,
  },
  'agrosync-spicelink': {
    gradient: 'from-emerald-950/85 via-zinc-950 to-zinc-900',
    accent: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
    code: 'OCR • MANDI • MULTI-TENANT',
    Icon: ScanLine,
  },
  'gatekeeper-ai': {
    gradient: 'from-emerald-950/80 via-zinc-950 to-teal-950/60',
    accent: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
    code: 'TTS • KIOSK • REALTIME',
    Icon: ShieldCheck,
  },
  foviz: {
    gradient: 'from-indigo-950/85 via-zinc-950 to-zinc-900',
    accent: 'text-indigo-300 border-indigo-500/30 bg-indigo-500/10',
    code: 'SEO • SUPABASE • DIAGNOSTIC',
    Icon: Globe,
  },
  'chess-stride': {
    gradient: 'from-violet-950/80 via-zinc-950 to-zinc-900',
    accent: 'text-violet-300 border-violet-500/30 bg-violet-500/10',
    code: 'COACH • PARENT • /30 RUBRIC',
    Icon: Activity,
  },
  ornkart: {
    gradient: 'from-amber-950/75 via-zinc-950 to-rose-950/60',
    accent: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
    code: 'WEBAR • MEDIAPIPE • GEMINI',
    Icon: Camera,
  },
  blousematch: {
    gradient: 'from-fuchsia-950/75 via-zinc-950 to-zinc-900',
    accent: 'text-fuchsia-300 border-fuchsia-500/30 bg-fuchsia-500/10',
    code: 'CIEDE2000 • LAB • FASTAPI',
    Icon: Sparkles,
  },
  'navya-dummy-template': {
    gradient: 'from-amber-950/70 via-zinc-950 to-emerald-950/60',
    accent: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
    code: 'EN/TE • CORRIDOR • LEDGER',
    Icon: Globe,
  },
};

function getStatusClasses(status: PortfolioProject['status']) {
  if (status === 'Live') {
    return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300';
  }
  if (status === 'WIP') {
    return 'border-amber-500/30 bg-amber-500/10 text-amber-300';
  }
  return 'border-zinc-700 bg-zinc-800/80 text-zinc-300';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  index,
}) => {
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  const fallback = FALLBACK_THEMES[project.id] ?? {
    gradient: 'from-zinc-900 via-zinc-950 to-zinc-900',
    accent: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
    code: project.category.toUpperCase().slice(0, 26),
    Icon: Cpu,
  };
  const FallbackIcon = fallback.Icon;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.32, delay: Math.min(index * 0.035, 0.25) }}
      onMouseMove={handleMouseMove}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="spotlight-card group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/45 transition-all duration-300 hover:-translate-y-1 hover:bg-zinc-900/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
    >
      {/* Visual Preview */}
      <div className="relative h-48 w-full overflow-hidden border-b border-white/[0.06] bg-zinc-950">
        {project.previewImage ? (
          <div
            className={`relative flex h-full w-full items-center justify-center ${
              project.imageFit === 'contain' ? 'bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-6' : ''
            }`}
          >
            <img
              src={project.previewImage}
              alt={`${project.name} preview`}
              loading="lazy"
              className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                project.imageFit === 'contain' ? 'object-contain' : 'object-cover'
              }`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-transparent to-zinc-950/20" />
          </div>
        ) : (
          <div
            className={`relative flex h-full w-full flex-col justify-end bg-gradient-to-br px-5 pb-5 pt-14 ${fallback.gradient}`}
          >
            <div className="editorial-grid pointer-events-none absolute inset-0 opacity-50" />
            <div className="relative z-10 flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-mono text-[10px] tracking-[0.16em] text-zinc-400">
                  {fallback.code}
                </p>
                <p className="mt-1 truncate font-display text-xl font-bold tracking-tight text-white/95">
                  {project.name.split(' — ')[0]}
                </p>
                {project.liveUrl && (
                  <p className="mt-0.5 truncate font-mono text-[11px] text-zinc-500">
                    {project.liveUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                  </p>
                )}
              </div>
              <span
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border backdrop-blur-sm ${fallback.accent}`}
              >
                <FallbackIcon className="h-5 w-5" />
              </span>
            </div>
          </div>
        )}

        {/* Top badges */}
        <div className="pointer-events-none absolute left-3 top-3 z-20 flex max-w-[calc(100%-4rem)] flex-wrap items-center gap-1.5">
          {project.isFlagship && (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-zinc-950/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-md">
              <Star className="h-2.5 w-2.5 fill-emerald-300" />
              Flagship
            </span>
          )}
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md ${getStatusClasses(project.status)}`}
          >
            {project.status === 'Live' && (
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            )}
            {project.status}
          </span>
        </div>

        {/* Live URL quick button */}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            title="Open Live Site"
            className="absolute right-3 top-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-zinc-950/85 text-zinc-200 backdrop-blur-md transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>

      {/* Body */}
      <div className="relative z-10 flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <span className="text-[11px] font-medium text-zinc-400">
            {project.category}
          </span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-400" />
        </div>

        <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-emerald-200">
          {project.name.split(' — ')[0]}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
          {project.tagline}
        </p>

        {/* Bottom tech tags */}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {project.techStack.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/[0.07] bg-zinc-950/80 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
            >
              {tag}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-zinc-500">
              +{project.techStack.length - 3}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
};
