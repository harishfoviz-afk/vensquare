import React, { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FlaskConical, Search, X } from 'lucide-react';
import type { PortfolioProject, ShowcaseTab } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';

const TABS: ShowcaseTab[] = [
  'All Featured',
  'Corporate & 3D WebGL',
  'Business ERPs & Dashboards',
  'PWAs & Operations',
  'R&D Labs',
];

interface ShowcaseSectionProps {
  projects: PortfolioProject[];
  activeTab: ShowcaseTab;
  onChangeTab: (tab: ShowcaseTab) => void;
  searchQuery: string;
  onChangeSearch: (q: string) => void;
  onSelectProject: (project: PortfolioProject) => void;
}

export const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({
  projects,
  activeTab,
  onChangeTab,
  searchQuery,
  onChangeSearch,
  onSelectProject,
}) => {
  const publicProjects = useMemo(
    () => projects.filter((p) => p.visibility !== 'hidden'),
    [projects]
  );

  const tabCounts = useMemo(() => {
    const featured = publicProjects.filter((p) => p.visibility === 'featured');
    return {
      'All Featured': featured.length,
      'Corporate & 3D WebGL': featured.filter(
        (p) => p.showcaseTab === 'Corporate & 3D WebGL'
      ).length,
      'Business ERPs & Dashboards': featured.filter(
        (p) => p.showcaseTab === 'Business ERPs & Dashboards'
      ).length,
      'PWAs & Operations': featured.filter(
        (p) => p.showcaseTab === 'PWAs & Operations'
      ).length,
      'R&D Labs': publicProjects.filter((p) => p.visibility === 'lab').length,
    };
  }, [publicProjects]);

  const filtered = useMemo(() => {
    let list =
      activeTab === 'R&D Labs'
        ? publicProjects.filter((p) => p.visibility === 'lab')
        : activeTab === 'All Featured'
          ? publicProjects.filter((p) => p.visibility === 'featured')
          : publicProjects.filter(
              (p) => p.visibility === 'featured' && p.showcaseTab === activeTab
            );

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.techStack.some((t) => t.toLowerCase().includes(q))
      );
    }

    return [...list].sort((a, b) => Number(b.isFlagship) - Number(a.isFlagship));
  }, [publicProjects, activeTab, searchQuery]);

  return (
    <section id="showcase" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
            Selected Work
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Curated Portfolio Showcase
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-400 sm:text-base">
            Click any project card to inspect the full Case Study—Challenge,
            Solution, Features, Tech Stack, and Live Demo link.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="Search projects or tech..."
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900/70 py-2.5 pl-9 pr-9 text-sm text-white placeholder-zinc-500 transition-colors focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/15"
          />
          {searchQuery && (
            <button
              onClick={() => onChangeSearch('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-500 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto pb-2">
        {TABS.map((tab) => {
          const isActive = activeTab === tab;
          const isLab = tab === 'R&D Labs';
          return (
            <button
              key={tab}
              onClick={() => onChangeTab(tab)}
              className={`relative shrink-0 rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                isActive ? 'text-zinc-950' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeShowcaseTab"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.42 }}
                  className={`absolute inset-0 rounded-xl ${
                    isLab ? 'bg-amber-300' : 'bg-white'
                  }`}
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {isLab && <FlaskConical className="h-3.5 w-3.5" />}
                {tab}
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? 'bg-zinc-950/15 text-zinc-950'
                      : 'bg-zinc-800/80 text-zinc-400'
                  }`}
                >
                  {tabCounts[tab]}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* R&D Lab context notice */}
      {activeTab === 'R&D Labs' && (
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] px-4 py-3 text-sm text-amber-200/90">
          <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <p>
            <strong className="font-semibold text-amber-200">R&amp;D / Labs:</strong>{' '}
            Working product prototypes, computer-vision tools, multi-role dashboards,
            and custom builds currently in polish or awaiting final production assets.
          </p>
        </div>
      )}

      {/* Grid */}
      {filtered.length > 0 ? (
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/30 p-12 text-center">
          <p className="text-sm font-medium text-zinc-300">
            No projects match &ldquo;{searchQuery}&rdquo; in {activeTab}.
          </p>
          <button
            onClick={() => {
              onChangeSearch('');
              onChangeTab('All Featured');
            }}
            className="mt-4 rounded-lg border border-zinc-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
};
