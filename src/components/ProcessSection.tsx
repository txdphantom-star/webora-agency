import { useState } from 'react';
import { motion } from 'motion/react';
import { WORK_PROCESS } from '../data/agencyData';

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="process" className="relative z-10 border-b border-violet-500/15 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-violet-400">
              How We Deliver
            </p>
            <h2 className="mt-3 font-display text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Our Work Process
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            A structured five-stage workflow from initial discovery to production deployment and
            post-launch support.
          </p>
        </div>

        {/* Animated 5-Step Timeline */}
        <div className="mt-12 relative">
          {/* Desktop Connecting Rail */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-0 right-0 top-7 h-px bg-violet-500/20"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
            {WORK_PROCESS.map((item, index) => {
              const isActive = activeIndex === index;
              return (
                <motion.button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`relative flex flex-col justify-between rounded-2xl p-5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                    isActive
                      ? 'border border-violet-400/70 bg-gradient-to-b from-violet-950/60 to-[#0c0816] shadow-[0_0_28px_-8px_rgba(139,92,246,0.45)]'
                      : 'webora-surface hover:border-violet-400/45'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-mono text-xs font-semibold tabular-nums transition-colors ${
                          isActive
                            ? 'bg-violet-600 text-white'
                            : 'border border-violet-500/30 bg-[#120b24] text-violet-300'
                        }`}
                      >
                        {item.step}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold text-white">
                      {item.step} — {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.summary}</p>
                  </div>

                  <p className="mt-5 border-t border-violet-500/15 pt-3 text-xs font-medium text-violet-300">
                    {item.deliverable}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
