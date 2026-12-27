import { useCallback, useEffect, useMemo, useState } from 'react';
import rawData from '../data/portfolioData.json';
import type {
  PortfolioDataset,
  PortfolioProject,
  ProjectOverride,
  ProjectStatus,
  ProjectVisibility,
} from '../types/portfolio';

const STORAGE_KEY = 'ven2_portfolio_manager_overrides_v3';

const BASE_DATA = rawData as unknown as PortfolioDataset;

function loadOverrides(): Record<string, ProjectOverride> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function usePortfolioState() {
  const [overrides, setOverrides] = useState<Record<string, ProjectOverride>>(() =>
    loadOverrides()
  );
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // Ignore storage quota issues
    }
  }, [overrides]);

  const projects: PortfolioProject[] = useMemo(() => {
    return BASE_DATA.projects.map((p) => {
      const ov = overrides[p.id];
      if (!ov) return p;
      const nextVis = ov.visibility ?? p.visibility;
      return {
        ...p,
        visibility: nextVis,
        featured: nextVis === 'featured',
        status: ov.status ?? p.status,
        isFlagship: nextVis === 'featured' ? (ov.isFlagship ?? p.isFlagship) : false,
        needsScreenshotOrDocs: ov.needsScreenshotOrDocs ?? p.needsScreenshotOrDocs,
        showcaseTab:
          nextVis === 'lab'
            ? 'R&D Labs'
            : p.showcaseTab === 'Hidden' || p.showcaseTab === 'R&D Labs'
              ? inferTabFromCategory(p.category)
              : p.showcaseTab,
      };
    });
  }, [overrides]);

  const updateProject = useCallback((id: string, patch: ProjectOverride) => {
    setOverrides((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        ...patch,
      },
    }));
    setLastSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  }, []);

  const setVisibility = useCallback(
    (id: string, visibility: ProjectVisibility) => {
      updateProject(id, {
        visibility,
        isFlagship: visibility === 'featured' ? undefined : false,
      });
    },
    [updateProject]
  );

  const setStatus = useCallback(
    (id: string, status: ProjectStatus) => {
      updateProject(id, { status });
    },
    [updateProject]
  );

  const toggleFlagship = useCallback(
    (id: string, current: boolean) => {
      updateProject(id, {
        visibility: 'featured',
        isFlagship: !current,
      });
    },
    [updateProject]
  );

  const toggleNeedsDocs = useCallback(
    (id: string, current: boolean) => {
      updateProject(id, { needsScreenshotOrDocs: !current });
    },
    [updateProject]
  );

  const resetDefaults = useCallback(() => {
    setOverrides({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setLastSavedAt('Reset to defaults');
  }, []);

  const exportUpdatedJson = useCallback(() => {
    const countsByStatus: Record<string, number> = {};
    const countsByVis: Record<string, number> = {};
    for (const p of projects) {
      countsByStatus[p.status] = (countsByStatus[p.status] || 0) + 1;
      countsByVis[p.visibility] = (countsByVis[p.visibility] || 0) + 1;
    }

    const payload = {
      ...BASE_DATA,
      updatedAt: new Date().toISOString(),
      summaryStats: {
        ...BASE_DATA.summaryStats,
        totalEntries: projects.length,
        featuredFlagshipCount: projects.filter((p) => p.isFlagship).length,
        publicFeaturedCount: countsByVis.featured || 0,
        labsCount: countsByVis.lab || 0,
        hiddenCount: countsByVis.hidden || 0,
        byStatus: countsByStatus,
      },
      projects,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolioData-updated-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [projects]);

  const stats = useMemo(() => {
    const liveCount = projects.filter((p) => p.status === 'Live').length;
    const featuredCount = projects.filter((p) => p.visibility === 'featured').length;
    const labCount = projects.filter((p) => p.visibility === 'lab').length;
    const hiddenCount = projects.filter((p) => p.visibility === 'hidden').length;
    const flagshipCount = projects.filter((p) => p.isFlagship).length;
    const needsDocsCount = projects.filter((p) => p.needsScreenshotOrDocs).length;
    const liveUrlCount = projects.filter((p) => Boolean(p.liveUrl)).length;
    return {
      total: projects.length,
      liveCount,
      featuredCount,
      labCount,
      hiddenCount,
      flagshipCount,
      needsDocsCount,
      liveUrlCount,
    };
  }, [projects]);

  return {
    projects,
    curatedScope: BASE_DATA.curatedScope,
    stats,
    lastSavedAt,
    hasOverrides: Object.keys(overrides).length > 0,
    setVisibility,
    setStatus,
    toggleFlagship,
    toggleNeedsDocs,
    resetDefaults,
    exportUpdatedJson,
  };
}

function inferTabFromCategory(category: string): string {
  const c = category.toLowerCase();
  if (c.includes('erp') || c.includes('accounting') || c.includes('dashboard') || c.includes('hospital') || c.includes('ledger')) {
    return 'Business ERPs & Dashboards';
  }
  if (c.includes('pwa') || c.includes('visitor') || c.includes('assessment')) {
    return 'PWAs & Operations';
  }
  return 'Corporate & 3D WebGL';
}
