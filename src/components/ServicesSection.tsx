import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Building2,
  Cpu,
  Globe,
  GraduationCap,
  ShoppingBag,
  UserCheck,
  UtensilsCrossed,
} from 'lucide-react';
import { SERVICES } from '../data/agencyData';
import { ServiceIconKey } from '../types/agency';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function ServiceIcon({ icon }: { icon: ServiceIconKey }) {
  const iconClass = 'h-5 w-5 text-violet-300';
  switch (icon) {
    case 'globe':
      return <Globe className={iconClass} />;
    case 'building':
      return <Building2 className={iconClass} />;
    case 'graduation':
      return <GraduationCap className={iconClass} />;
    case 'utensils':
      return <UtensilsCrossed className={iconClass} />;
    case 'shopping':
      return <ShoppingBag className={iconClass} />;
    case 'user':
      return <UserCheck className={iconClass} />;
    case 'cpu':
      return <Cpu className={iconClass} />;
  }
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="relative z-10 border-b border-violet-500/15 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-violet-400">
              Capabilities & Solutions
            </p>
            <h2 className="mt-3 font-display text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Our Services
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            Select any service below to pre-fill your project inquiry and discuss scope, timeline,
            and custom requirements.
          </p>
        </div>

        {/* Asymmetric Bento Grid for 7 Services */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service.title)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: Math.min(index * 0.04, 0.24),
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`webora-surface-interactive group flex flex-col justify-between rounded-2xl p-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                service.featured ? 'lg:col-span-2' : 'lg:col-span-1'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 transition-colors duration-150 group-hover:border-violet-400/60 group-hover:bg-violet-500/20">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <span className="font-mono text-xs font-medium tabular-nums text-violet-400/90">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-white group-hover:text-violet-200 transition-colors">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-violet-500/15 pt-4 text-xs">
                <span className="text-slate-400">{service.deliverables}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-violet-300 group-hover:text-violet-200 whitespace-nowrap shrink-0">
                  Inquire
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
