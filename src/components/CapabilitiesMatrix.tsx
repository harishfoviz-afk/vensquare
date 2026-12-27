import React from 'react';
import { motion } from 'framer-motion';
import { Check, Handshake, ShieldCheck } from 'lucide-react';
import type { CoreDeliveryItem, EnterpriseExtensionItem } from '../types/portfolio';

interface CapabilitiesMatrixProps {
  coreDelivery: CoreDeliveryItem[];
  enterpriseExtensions: EnterpriseExtensionItem[];
}

export const CapabilitiesMatrix: React.FC<CapabilitiesMatrixProps> = ({
  coreDelivery,
  enterpriseExtensions,
}) => {
  return (
    <section
      id="capabilities"
      className="border-t border-white/[0.06] bg-zinc-950/60"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
            Service Scope Matrix
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Capabilities &amp; Delivery Boundaries
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Clear visibility into what we ship fast in-house versus specialized
            enterprise extensions scoped cleanly with trusted partner engineers.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Column 1: Core Delivery (In-House) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl border border-emerald-500/20 bg-gradient-to-b from-emerald-500/[0.05] to-zinc-900/40 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-300">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Core Delivery (In-House)
                  </h3>
                  <p className="text-xs text-emerald-300/90">
                    Proven &amp; ready to deliver consistently
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-emerald-300">
                5 Strengths
              </span>
            </div>

            <div className="mt-6 space-y-5">
              {coreDelivery.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/[0.06] bg-zinc-950/60 p-4 sm:p-5"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                      <Check className="h-3 w-3" />
                    </span>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-white sm:text-base">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                        {item.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.proof.map((p) => (
                          <span
                            key={p}
                            className="rounded-md border border-emerald-500/15 bg-emerald-500/[0.07] px-2 py-0.5 font-mono text-[10px] text-emerald-200"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Enterprise Extensions (Partner-Scoped) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-3xl border border-white/[0.09] bg-gradient-to-b from-zinc-900/70 to-zinc-950/60 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-300">
                  <Handshake className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Enterprise Extensions (Partner-Scoped)
                  </h3>
                  <p className="text-xs text-sky-300/90">
                    Seamless handoffs &amp; specialist collaboration
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-sky-300">
                Advisory
              </span>
            </div>

            <div className="mt-6 space-y-5">
              {enterpriseExtensions.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/[0.06] bg-zinc-950/60 p-4 sm:p-5"
                >
                  <h4 className="text-sm font-semibold text-white sm:text-base">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                  <p className="mt-3 rounded-lg border border-sky-500/15 bg-sky-500/[0.05] px-3 py-2 text-xs leading-relaxed text-sky-200/90">
                    {item.partnerScope}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
