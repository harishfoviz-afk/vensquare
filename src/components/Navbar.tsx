import React from 'react';
import { ArrowUpRight, Layers, MessageCircle, SlidersHorizontal, ArrowLeft } from 'lucide-react';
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
            <div className="flex items-center gap-2">
              <a
                href={buildInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-300"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                <span>WhatsApp</span>
                <span className="hidden sm:inline">Inquiry</span>
              </a>
              <a
                href={buildInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition-all hover:bg-zinc-200"
              >
                <span className="hidden sm:inline">Start a Project</span>
                <span className="sm:hidden">Start</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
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
