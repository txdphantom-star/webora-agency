import { ArrowRight, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_INFO } from '../data/agencyData';
import ResilientImage from './ResilientImage';
import WeboraLogo from './WeboraLogo';

interface HeroProps {
  onExploreServices: () => void;
  onStartProject: () => void;
}

export default function Hero({ onExploreServices, onStartProject }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-violet-500/15 pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      {/* Futuristic Violet Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-violet-700/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-24 h-[380px] w-[460px] rounded-full bg-fuchsia-600/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Brand Statement & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="mb-6 flex items-center gap-4">
              <WeboraLogo size="lg" animated />
            </div>

            <p className="mb-3 text-xs font-semibold tracking-[0.22em] text-violet-300">
              {BRAND_INFO.heroHeadlinePrefix}
            </p>

            <h1 className="font-display text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              <span className="bg-gradient-to-r from-white via-violet-100 to-violet-400 bg-clip-text text-transparent">
                {BRAND_INFO.heroHeadlineBrand}
              </span>
            </h1>

            <p className="mt-4 font-display text-balance text-xl font-semibold text-violet-100 sm:text-2xl">
              {BRAND_INFO.heroSubheading}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              {BRAND_INFO.heroDescription}
            </p>

            {/* Unboxed editorial metadata line */}
            <p className="mt-5 text-sm font-medium text-violet-300/90">
              {BRAND_INFO.tagline} <span aria-hidden="true" className="mx-2 text-violet-500/60">·</span>{' '}
              {BRAND_INFO.slogan}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartProject}
                className="webora-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 cursor-pointer"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-violet-500/35 bg-[#120b24]/70 px-6 py-3 text-sm font-semibold text-violet-100 transition-colors duration-150 hover:border-violet-400/70 hover:bg-violet-500/15 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 cursor-pointer"
              >
                <Compass className="h-4 w-4 text-violet-300" />
                Explore Our Services
              </button>
            </div>
          </motion.div>

          {/* Right Column: Dominant 16:9 Architectural Focal Carrier */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="webora-surface relative flex w-full flex-col overflow-hidden rounded-2xl p-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl lg:aspect-auto lg:h-full lg:min-h-[380px]">
                <ResilientImage
                  src={BRAND_INFO.heroImage}
                  alt="WEBORA futuristic dark obsidian and neon violet studio architecture"
                  fallbackTitle="WEBORA Digital Studio"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#06050a]/90 via-[#06050a]/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-xs font-medium tracking-wide text-violet-300">
                    Digital Architecture · Full-Stack Delivery
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-white sm:text-lg">
                    Custom Websites & Web Applications Engineered for Growth
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
