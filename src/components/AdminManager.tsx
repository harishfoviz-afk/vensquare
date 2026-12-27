import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FlaskConical,
  RotateCcw,
  Save,
  Search,
  Star,
} from 'lucide-react';
import type {
  PortfolioProject,
  ProjectStatus,
  ProjectVisibility,
} from '../types/portfolio';

interface AdminManagerProps {
  projects: PortfolioProject[];
  stats: {
    total: number;
    liveCount: number;
    featuredCount: number;
    labCount: number;
    hiddenCount: number;
    flagshipCount: number;
    needsDocsCount: number;
  };
  lastSavedAt: string | null;
  hasOverrides: boolean;
  onSetVisibility: (id: string, visibility: ProjectVisibility) => void;
  onSetStatus: (id: string, status: ProjectStatus) => void;
  onToggleFlagship: (id: string, current: boolean) => void;
  onToggleNeedsDocs: (id: string, current: boolean) => void;
  onReset: () => void;
  onExport: () => void;
  onPreviewCaseStudy: (project: PortfolioProject) => void;
}

type VisFilter = 'all' | ProjectVisibility | 'needs-docs';

export const AdminManager: React.FC<AdminManagerProps> = ({
  projects,
  stats,
  lastSavedAt,
  hasOverrides,
  onSetVisibility,
  onSetStatus,
  onToggleFlagship,
  onToggleNeedsDocs,
  onReset,
  onExport,
  onPreviewCaseStudy,
}) => {
  const [query, setQuery] = useState('');
  const [visFilter, setVisFilter] = useState<VisFilter>('all');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (visFilter === 'needs-docs' && !p.needsScreenshotOrDocs) return false;
      if (
        visFilter !== 'all' &&
        visFilter !== 'needs-docs' &&
        p.visibility !== visFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.folderName ?? '').toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, query, visFilter]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
            Internal Curation Console
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white">
            Portfolio Manager ({stats.total})
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Toggle project visibility, statuses, and screenshot flags. All edits
            persist automatically in browser <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-300">localStorage</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {lastSavedAt && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-300">
              <Save className="h-3.5 w-3.5" />
              Saved {lastSavedAt}
            </span>
          )}
          <button
            onClick={onReset}
            disabled={!hasOverrides}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Defaults
          </button>
          <button
            onClick={onExport}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-300"
          >
            <Download className="h-3.5 w-3.5" />
            Export Updated JSON
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <div className="rounded-xl border border-white/[0.07] bg-zinc-900/50 p-4">
          <div className="font-display text-2xl font-bold text-white">{stats.featuredCount}</div>
          <div className="mt-0.5 text-xs text-emerald-400">Featured Public</div>
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-zinc-900/50 p-4">
          <div className="font-display text-2xl font-bold text-white">{stats.labCount}</div>
          <div className="mt-0.5 text-xs text-amber-300">R&amp;D Labs</div>
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-zinc-900/50 p-4">
          <div className="font-display text-2xl font-bold text-zinc-300">{stats.hiddenCount}</div>
          <div className="mt-0.5 text-xs text-zinc-500">Hidden Internal</div>
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-zinc-900/50 p-4">
          <div className="font-display text-2xl font-bold text-emerald-300">{stats.liveCount}</div>
          <div className="mt-0.5 text-xs text-zinc-400">Status: Live</div>
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-zinc-900/50 p-4">
          <div className="font-display text-2xl font-bold text-rose-300">{stats.needsDocsCount}</div>
          <div className="mt-0.5 text-xs text-zinc-400">Needs Screenshots / Docs</div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ['all', `All (${stats.total})`],
              ['featured', `Featured (${stats.featuredCount})`],
              ['lab', `Labs (${stats.labCount})`],
              ['hidden', `Hidden (${stats.hiddenCount})`],
              ['needs-docs', `Needs Assets (${stats.needsDocsCount})`],
            ] as Array<[VisFilter, string]>
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setVisFilter(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                visFilter === key
                  ? 'bg-white text-zinc-950'
                  : 'border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name, folder, stack..."
            className="w-full rounded-lg border border-zinc-800 bg-zinc-900/70 py-2 pl-9 pr-3 text-xs text-white placeholder-zinc-500 focus:border-emerald-500/50 focus:outline-none"
          />
        </div>
      </div>

      {/* Data Table */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/40">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.07] bg-zinc-950/70 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                <th className="px-4 py-3">Project</th>
                <th className="px-4 py-3">Source</th>
                <th className="px-4 py-3">Visibility</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-center">Flagship</th>
                <th className="px-4 py-3 text-center">Assets / Docs</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {rows.map((p) => (
                <tr
                  key={p.id}
                  className="transition-colors hover:bg-white/[0.025]"
                >
                  {/* Name & Category */}
                  <td className="px-4 py-3">
                    <div className="font-semibold text-white">
                      {p.name.split(' — ')[0]}
                    </div>
                    <div className="text-xs text-zinc-500">{p.category}</div>
                  </td>

                  {/* Source */}
                  <td className="px-4 py-3 font-mono text-[11px] text-zinc-400">
                    <div>{p.folderName ?? 'Live URL Only'}</div>
                    {p.isArchiveOrTemplate && (
                      <span className="mt-0.5 inline-block rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-400">
                        Archive/Template
                      </span>
                    )}
                  </td>

                  {/* Visibility Segmented Toggle */}
                  <td className="px-4 py-3">
                    <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-950 p-0.5">
                      {(
                        [
                          ['featured', Eye, 'Featured'],
                          ['lab', FlaskConical, 'Lab'],
                          ['hidden', EyeOff, 'Hidden'],
                        ] as const
                      ).map(([val, Icon, label]) => {
                        const active = p.visibility === val;
                        return (
                          <button
                            key={val}
                            onClick={() => onSetVisibility(p.id, val)}
                            title={`Set visibility to ${label}`}
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                              active
                                ? val === 'featured'
                                  ? 'bg-emerald-500/20 text-emerald-300'
                                  : val === 'lab'
                                    ? 'bg-amber-500/20 text-amber-300'
                                    : 'bg-zinc-700 text-zinc-100'
                                : 'text-zinc-500 hover:text-zinc-200'
                            }`}
                          >
                            <Icon className="h-3 w-3" />
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </td>

                  {/* Status Select */}
                  <td className="px-4 py-3">
                    <select
                      value={p.status}
                      onChange={(e) =>
                        onSetStatus(p.id, e.target.value as ProjectStatus)
                      }
                      aria-label={`Status for ${p.name}`}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold focus:outline-none ${
                        p.status === 'Live'
                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                          : p.status === 'WIP'
                            ? 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                            : 'border-zinc-700 bg-zinc-800 text-zinc-300'
                      }`}
                    >
                      <option value="Live" className="bg-zinc-900 text-emerald-300">
                        Live
                      </option>
                      <option value="WIP" className="bg-zinc-900 text-amber-300">
                        WIP
                      </option>
                      <option value="Prototype" className="bg-zinc-900 text-zinc-300">
                        Prototype
                      </option>
                    </select>
                  </td>

                  {/* Flagship Toggle */}
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => onToggleFlagship(p.id, p.isFlagship)}
                      title="Toggle Flagship badge (promotes to Featured)"
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                        p.isFlagship
                          ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                          : 'border-zinc-800 bg-zinc-950 text-zinc-600 hover:text-zinc-300'
                      }`}
                    >
                      <Star
                        className={`h-3.5 w-3.5 ${p.isFlagship ? 'fill-emerald-300' : ''}`}
                      />
                    </button>
                  </td>

                  {/* Needs Screenshot / Docs Flag */}
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() =>
                        onToggleNeedsDocs(p.id, p.needsScreenshotOrDocs)
                      }
                      title="Toggle missing screenshot/docs flag"
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                        p.needsScreenshotOrDocs
                          ? 'border-rose-500/35 bg-rose-500/10 text-rose-300'
                          : 'border-zinc-800 bg-zinc-950 text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      <AlertTriangle className="h-3 w-3" />
                      <span>{p.needsScreenshotOrDocs ? 'Missing' : 'OK'}</span>
                    </button>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => onPreviewCaseStudy(p)}
                        className="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-[11px] font-medium text-zinc-300 hover:border-zinc-600 hover:text-white"
                      >
                        Inspect
                      </button>
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Open live site"
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-emerald-500/40 hover:text-emerald-300"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && (
          <div className="p-10 text-center text-sm text-zinc-500">
            No entries match your current filter.
          </div>
        )}
      </div>
    </section>
  );
};
