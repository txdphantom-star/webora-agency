import { motion } from 'motion/react';
import { WHY_CHOOSE_ITEMS } from '../data/agencyData';

export default function WhyChooseSection() {
  return (
    <section id="why-choose" className="relative z-10 border-b border-violet-500/15 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-violet-400">
            Agency Standards
          </p>
          <h2 className="mt-3 font-display text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Why Choose WEBORA?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Every engagement combines clean engineering, responsive design, and measurable
            usability from day one.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="webora-surface-interactive rounded-2xl p-6"
            >
              <span className="font-mono text-xs font-medium tabular-nums text-violet-400">
                {item.number}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
