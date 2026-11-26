import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_INFO, FOUNDER_INFO } from '../data/agencyData';

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 border-b border-violet-500/15 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left editorial column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-violet-400">
              About the Agency
            </p>
            <h2 className="mt-3 font-display text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              About WEBORA
            </h2>
            <p className="mt-4 text-sm font-medium text-violet-200/90">
              {BRAND_INFO.tagline} · {BRAND_INFO.slogan}
            </p>
          </motion.div>

          {/* Right narrative + structured focus points */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="webora-surface rounded-2xl p-6 sm:p-8">
              <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                WEBORA is a creative digital agency focused on designing and developing modern
                websites and digital experiences.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Our mission is to transform ideas into powerful digital solutions through
                creativity, innovation and technology. Founded by{' '}
                <span className="font-semibold text-violet-300">{FOUNDER_INFO.name}</span>, WEBORA
                partners with local businesses, educators, restaurants, and emerging brands to ship
                responsive web platforms built with clean code and thoughtful design.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-violet-500/20 pt-6 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-sm font-medium tabular-nums text-violet-300">
                    01 · Strategy
                  </p>
                  <p className="mt-1.5 text-sm text-slate-300">
                    Goal-driven web architecture tailored to each client’s audience.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-sm font-medium tabular-nums text-violet-300">
                    02 · Design
                  </p>
                  <p className="mt-1.5 text-sm text-slate-300">
                    Intentional typography, clear visual hierarchy, and mobile responsiveness.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-sm font-medium tabular-nums text-violet-300">
                    03 · Engineering
                  </p>
                  <p className="mt-1.5 text-sm text-slate-300">
                    Modern React, Tailwind CSS, and Node.js builds ready for production.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-violet-500/15 pt-5 text-sm">
                <span className="text-slate-400">
                  Founded by {FOUNDER_INFO.name} · {FOUNDER_INFO.education}
                </span>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1 font-semibold text-violet-300 hover:text-violet-200 whitespace-nowrap shrink-0"
                >
                  View Projects
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
