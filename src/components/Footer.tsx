import React from 'react';
import { ArrowUpRight, Mail, MessageCircle, SlidersHorizontal } from 'lucide-react';
import { SITE_CONFIG, buildInquiryWhatsAppUrl } from '../config/site';

interface FooterProps {
  onOpenAdmin: () => void;
  totalProjects: number;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin, totalProjects }) => {
  return (
    <footer className="border-t border-white/[0.07] bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Bottom CTA band */}
        <div className="flex flex-col gap-6 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-zinc-900 via-zinc-950 to-emerald-950/30 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Have a website, ERP, or PWA in mind?
            </h2>
            <p className="mt-2 text-sm text-zinc-400 sm:text-base">
              Share your workflow or reference project and get a practical scope
              breakdown, timeline, and delivery plan.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildInquiryWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-300"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Inquiry</span>
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/70 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-zinc-500"
            >
              <Mail className="h-4 w-4" />
              <span>Email</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
            </a>
          </div>
        </div>

        {/* Legal / Meta row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} ·{' '}
            {SITE_CONFIG.brandSubtitle} · {SITE_CONFIG.location}
          </div>
          <div className="flex items-center gap-4">
            <a href="#showcase" className="hover:text-zinc-300">
              Showcase
            </a>
            <a href="#capabilities" className="hover:text-zinc-300">
              Capabilities
            </a>
            <button
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-amber-300"
            >
              <SlidersHorizontal className="h-3 w-3" />
              <span>Portfolio Manager ({totalProjects})</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
