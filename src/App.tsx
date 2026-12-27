import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ShowcaseSection } from './components/ShowcaseSection';
import { CapabilitiesMatrix } from './components/CapabilitiesMatrix';
import { AdminManager } from './components/AdminManager';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { Footer } from './components/Footer';
import { AutoScrollControl } from './components/AutoScrollControl';
import { LiveChatWidget } from './components/LiveChatWidget';
import { usePortfolioState } from './hooks/usePortfolioState';
import type { PortfolioProject, ShowcaseTab } from './types/portfolio';

function getInitialView(): 'public' | 'admin' {
  if (typeof window === 'undefined') return 'public';
  return window.location.hash === '#/admin' ||
    window.location.hash === '#admin' ||
    window.location.pathname === '/admin'
    ? 'admin'
    : 'public';
}

export default function App() {
  const {
    projects,
    curatedScope,
    stats,
    lastSavedAt,
    hasOverrides,
    setVisibility,
    setStatus,
    toggleFlagship,
    toggleNeedsDocs,
    resetDefaults,
    exportUpdatedJson,
  } = usePortfolioState();

  const [view, setView] = useState<'public' | 'admin'>(getInitialView);
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('All Featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  useEffect(() => {
    const syncHash = () => setView(getInitialView());
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const handleToggleView = useCallback((next: 'public' | 'admin') => {
    setView(next);
    window.location.hash = next === 'admin' ? '#admin' : '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleJumpToLabs = useCallback(() => {
    setView('public');
    setActiveTab('R&D Labs');
    setSearchQuery('');
    setTimeout(() => {
      document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar
        view={view}
        onToggleView={handleToggleView}
        totalProjects={stats.total}
        onJumpToLabs={handleJumpToLabs}
      />

      {view === 'public' ? (
        <main>
          <Hero stats={stats} />
          <ShowcaseSection
            projects={projects}
            activeTab={activeTab}
            onChangeTab={setActiveTab}
            searchQuery={searchQuery}
            onChangeSearch={setSearchQuery}
            onSelectProject={setSelectedProject}
          />
          <CapabilitiesMatrix
            coreDelivery={curatedScope.coreDelivery}
            enterpriseExtensions={curatedScope.enterpriseExtensions}
          />
          <Footer
            onOpenAdmin={() => handleToggleView('admin')}
            totalProjects={stats.total}
          />
        </main>
      ) : (
        <main className="min-h-[calc(100vh-4rem)] pb-16">
          <AdminManager
            projects={projects}
            stats={stats}
            lastSavedAt={lastSavedAt}
            hasOverrides={hasOverrides}
            onSetVisibility={setVisibility}
            onSetStatus={setStatus}
            onToggleFlagship={toggleFlagship}
            onToggleNeedsDocs={toggleNeedsDocs}
            onReset={resetDefaults}
            onExport={exportUpdatedJson}
            onPreviewCaseStudy={setSelectedProject}
          />
        </main>
      )}

      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {view === 'public' && (
        <AutoScrollControl disabled={Boolean(selectedProject)} />
      )}

      <LiveChatWidget visible={view === 'public' && !selectedProject} />
    </div>
  );
}
