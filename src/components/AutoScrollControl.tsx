import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, Pause, Play } from 'lucide-react';

interface AutoScrollControlProps {
  disabled?: boolean;
}

const SPEED_OPTIONS = [
  { id: 'slow', label: 'Slow', pxPerSec: 60 },
  { id: 'normal', label: '1×', pxPerSec: 110 },
  { id: 'fast', label: '2×', pxPerSec: 195 },
] as const;

type SpeedId = (typeof SPEED_OPTIONS)[number]['id'];

export function AutoScrollControl({ disabled = false }: AutoScrollControlProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedId, setSpeedId] = useState<SpeedId>('normal');
  const [showTop, setShowTop] = useState(false);

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const scrollPosRef = useRef<number>(0);
  const speedRef = useRef<number>(SPEED_OPTIONS[1].pxPerSec);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const showTopRef = useRef<boolean>(false);

  useEffect(() => {
    const match = SPEED_OPTIONS.find((s) => s.id === speedId);
    speedRef.current = match?.pxPerSec ?? SPEED_OPTIONS[1].pxPerSec;
  }, [speedId]);

  useEffect(() => {
    if (disabled && isPlaying) {
      setIsPlaying(false);
    }
  }, [disabled, isPlaying]);

  // Direct-DOM scroll progress bar for smooth 60fps updates
  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${pct.toFixed(2)}%`;
      }
      const nextShowTop = scrollTop > 360;
      if (nextShowTop !== showTopRef.current) {
        showTopRef.current = nextShowTop;
        setShowTop(nextShowTop);
      }
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  // Smooth requestAnimationFrame auto-scroll loop (temporarily overrides CSS scroll-smooth)
  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimeRef.current = null;
      return;
    }

    const root = document.documentElement;
    const prevScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';

    scrollPosRef.current = window.scrollY;
    lastTimeRef.current = null;

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      const deltaSec = Math.min(0.05, Math.max(0, (now - lastTimeRef.current) / 1000));
      lastTimeRef.current = now;

      const maxScroll = Math.max(0, root.scrollHeight - window.innerHeight);
      if (scrollPosRef.current >= maxScroll - 1) {
        setIsPlaying(false);
        return;
      }

      const nextPos = Math.min(
        maxScroll,
        scrollPosRef.current + speedRef.current * deltaSec
      );
      scrollPosRef.current = nextPos;
      window.scrollTo({ top: nextPos, behavior: 'instant' as ScrollBehavior });

      if (progressBarRef.current && maxScroll > 0) {
        progressBarRef.current.style.width = `${((nextPos / maxScroll) * 100).toFixed(2)}%`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    const pause = () => setIsPlaying(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(
          e.key
        )
      ) {
        pause();
      }
    };
    const onVisibility = () => {
      if (document.hidden) pause();
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-autoscroll-control="true"]')) return;
      if (target.closest('a, button, input, textarea, select')) {
        pause();
      }
    };

    window.addEventListener('wheel', pause, { passive: true });
    window.addEventListener('touchmove', pause, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      root.style.scrollBehavior = prevScrollBehavior;
      window.removeEventListener('wheel', pause);
      window.removeEventListener('touchmove', pause);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [isPlaying]);

  const handleTogglePlay = useCallback(() => {
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    if (!isPlaying && window.scrollY >= maxScroll - 4) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      scrollPosRef.current = 0;
    }
    setIsPlaying((prev) => !prev);
  }, [isPlaying]);

  const handleCycleSpeed = useCallback(() => {
    setSpeedId((prev) => {
      const idx = SPEED_OPTIONS.findIndex((s) => s.id === prev);
      return SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length].id;
    });
  }, []);

  const handleBackToTop = useCallback(() => {
    setIsPlaying(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeSpeedLabel =
    SPEED_OPTIONS.find((s) => s.id === speedId)?.label ?? '1×';

  // Positioned bottom-left so Tawk.to live chat bubble owns bottom-right cleanly
  return (
    <div
      data-autoscroll-control="true"
      className="fixed bottom-5 left-4 z-40 flex items-center gap-2 sm:left-6"
      role="region"
      aria-label="Auto-scroll controls"
    >
      <div className="relative flex items-center overflow-hidden rounded-full border border-white/12 bg-zinc-950/90 p-1 text-zinc-100 shadow-2xl backdrop-blur-xl">
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] bg-emerald-400"
          style={{ width: '0%' }}
        />

        <button
          type="button"
          onClick={handleTogglePlay}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? 'Pause auto scroll' : 'Start auto scroll'}
          className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
            isPlaying
              ? 'bg-emerald-400 text-zinc-950 hover:bg-emerald-300'
              : 'text-zinc-100 hover:bg-white/10'
          }`}
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 shrink-0" />
          ) : (
            <Play className="h-3.5 w-3.5 shrink-0" />
          )}
          <span>{isPlaying ? 'Pause Tour' : 'Auto Scroll'}</span>
        </button>

        <button
          type="button"
          onClick={handleCycleSpeed}
          aria-label={`Change auto scroll speed (currently ${activeSpeedLabel})`}
          title="Cycle speed: Slow / 1× / 2×"
          className="ml-0.5 cursor-pointer rounded-full border-l border-zinc-800 px-2.5 py-1.5 font-mono text-[11px] font-semibold tabular-nums text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          {activeSpeedLabel}
        </button>
      </div>

      {showTop && (
        <button
          type="button"
          onClick={handleBackToTop}
          aria-label="Back to top"
          title="Back to top"
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-zinc-950/90 text-zinc-200 shadow-xl backdrop-blur-xl transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
