import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Star,
  X,
} from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import { buildInquiryWhatsAppUrl } from '../config/site';

interface CaseStudyDrawerProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export const CaseStudyDrawer: React.FC<CaseStudyDrawerProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-white/10 bg-zinc-950 shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <div className="flex flex-wrap items-center gap-2">
                {project.isFlagship && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                    <Star className="h-2.5 w-2.5 fill-emerald-300" />
                    Flagship
                  </span>
                )}
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                    project.status === 'Live'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                      : project.status === 'WIP'
                        ? 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                        : 'border-zinc-700 bg-zinc-800 text-zinc-300'
                  }`}
                >
                  {project.status}
                </span>
                <span className="rounded-full border border-white/10 bg-zinc-900 px-2.5 py-0.5 text-[10px] font-medium text-zinc-400">
                  {project.complexity} Complexity
                </span>
              </div>
              <button
                onClick={onClose}
                aria-label="Close case study"
                className="rounded-lg border border-zinc-800 p-2 text-zinc-400 transition-colors hover:border-zinc-700 hover:bg-zinc-900 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
              {project.previewImage && (
                <div
                  className={`mb-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/70 ${
                    project.imageFit === 'contain' ? 'flex h-56 items-center justify-center p-6' : 'h-60'
                  }`}
                >
                  <img
                    src={project.previewImage}
                    alt={`${project.name} screenshot`}
                    className={`h-full w-full ${
                      project.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </div>
              )}

              <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                {project.category}
              </p>
              <h2
                id="case-study-title"
                className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                {project.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {project.businessValue}
              </p>

              {/* Case Study Narrative */}
              <div className="mt-8 space-y-4">
                <div className="rounded-2xl border border-white/[0.07] bg-zinc-900/50 p-5">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                    01 · Challenge
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                    {project.caseStudy.challenge}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-zinc-900/50 p-5">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
                    02 · Solution
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                    {project.caseStudy.solution}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.05] p-5">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
                    03 · Outcome
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-100">
                    {project.caseStudy.outcome}
                  </p>
                </div>
              </div>

              {/* Key Features Delivered */}
              <div className="mt-8">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                  Key Features Delivered
                </h3>
                <ul className="mt-4 space-y-3">
                  {project.keyFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-8">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                  Tech Stack &amp; Integrations
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.08] bg-zinc-900 px-3 py-1 font-mono text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Footer CTAs */}
            <div className="flex flex-col gap-2.5 border-t border-white/[0.08] bg-zinc-950/95 px-6 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-zinc-500 hover:bg-zinc-800"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open Live Site</span>
                </a>
              ) : (
                <span className="text-xs text-zinc-500">
                  Private repo / demo available on request
                </span>
              )}

              <a
                href={buildInquiryWhatsAppUrl(project.name.split(' — ')[0])}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-300"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Build Something Similar</span>
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
