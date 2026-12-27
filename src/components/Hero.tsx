import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { SITE_CONFIG, buildInquiryWhatsAppUrl } from '../config/site';

interface HeroProps {
  stats: {
    total: number;
    liveCount: number;
    featuredCount: number;
    flagshipCount: number;
  };
}

export const Hero: React.FC<HeroProps> = ({ stats }) => {
  const metricItems = [
    {
      value: `${stats.liveCount}+`,
      label: 'Live Deployments',
      detail: 'Production sites & live demos',
    },
    {
      value: `${stats.total}`,
      label: 'Systems Audited',
      detail: 'Repos, PWAs & web apps',
    },
    {
      value: '6+',
      label: 'Industry Verticals',
      detail: 'Agro, ERP, Health, EdTech & more',
    },
    {
      value: `${stats.flagshipCount}`,
      label: 'Flagship Builds',
      detail: 'Curated client-ready showcases',
    },
  ];

  return (
    <section className="relative overflow-hidden border-b border-white/[0.06]">
      {/* Ambient lighting */}
      <div className="pointer-events-none absolute inset-0 editorial-grid opacity-70" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-emerald-500/[0.08] blur-[120px]" />
      <div className="pointer-events-none absolute top-24 right-[-120px] h-[360px] w-[360px] rounded-full bg-sky-500/[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{SITE_CONFIG.availability}</span>
            <span className="text-emerald-500/40">•</span>
            <span className="text-zinc-300">{SITE_CONFIG.location}</span>
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]">
            Web, Dashboard &amp; PWA{' '}
            <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-sky-300 bg-clip-text text-transparent">
              Solution Builder.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Shipping high-impact corporate &amp; 3D WebGL websites, domain-built
            Indian business ERPs, and offline-first Progressive Web Apps—engineered
            for speed, reliability, and clear business outcomes.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#showcase"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-zinc-200"
            >
              <Sparkles className="h-4 w-4" />
              <span>Explore Flagships</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href={buildInquiryWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 px-5 py-3 text-sm font-semibold text-zinc-100 transition-all hover:border-zinc-700 hover:bg-zinc-800/80"
            >
              <span>Discuss a Build</span>
              <ArrowUpRight className="h-4 w-4 text-emerald-400" />
            </a>
          </div>
        </motion.div>

        {/* Live Data Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:mt-18 lg:grid-cols-4"
        >
          {metricItems.map((item) => (
            <div
              key={item.label}
              className="bg-zinc-950/90 px-5 py-5 backdrop-blur sm:px-6 sm:py-6"
            >
              <div className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-emerald-400/90">
                {item.label}
              </div>
              <div className="mt-1 text-xs text-zinc-500">{item.detail}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
