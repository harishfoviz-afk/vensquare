import React from 'react';
import { ArrowUpRight, Layers, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import { SITE_CONFIG, buildInquiryWhatsAppUrl } from '../config/site';

interface NavbarProps {
  view: 'public' | 'admin';
  onToggleView: (next: 'public' | 'admin') => void;
  totalProjects: number;
  onJumpToLabs: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  view,
  onToggleView,
  totalProjects,
  onJumpToLabs,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-zinc-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          onClick={() => onToggleView('public')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:bg-emerald-500/20">
            <Layers className="h-4 w-4" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-white">
              {SITE_CONFIG.brandName}
            </span>
            <span className="text-[11px] font-medium text-zinc-400">
              {SITE_CONFIG.brandSubtitle}
            </span>
          </span>
        </button>

        {/* Center Nav (public mode) */}
        {view === 'public' ? (
          <nav className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
            <a href="#showcase" className="transition-colors hover:text-white">
              Showcase
            </a>
            <button
              onClick={onJumpToLabs}
              className="transition-colors hover:text-white"
            >
              R&amp;D Labs
            </button>
            <a href="#capabilities" className="transition-colors hover:text-white">
              Capabilities
            </a>
          </nav>
        ) : (
          <div className="hidden items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300 md:flex">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Internal Portfolio Manager · {totalProjects} Audited Entries
          </div>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {view === 'public' ? (
            <>
              <button
                onClick={() => onToggleView('admin')}
                title="Open Internal Portfolio Manager"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-all hover:border-zinc-700 hover:text-white"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Manager</span>
                <span className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                  {totalProjects}
                </span>
              </button>
              <a
                href={buildInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition-all hover:bg-zinc-200"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </>
          ) : (
            <button
              onClick={() => onToggleView('public')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition-all hover:bg-zinc-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Public Showcase</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
