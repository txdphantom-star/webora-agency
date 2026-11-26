import { BRAND_INFO, FOUNDER_INFO, SERVICES } from '../data/agencyData';
import WeboraLogo from './WeboraLogo';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-violet-500/20 bg-[#050409] py-14 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="WEBORA Home">
              <WeboraLogo size="sm" />
            </a>
            <p className="mt-4 text-sm font-medium text-violet-200">{BRAND_INFO.tagline}</p>
            <p className="mt-1 text-xs text-slate-400">{BRAND_INFO.slogan}</p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-slate-400">
              Founded by {FOUNDER_INFO.name} ({FOUNDER_INFO.education}) to help businesses and
              creators launch modern digital experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wide text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#home" className="hover:text-violet-300 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-violet-300 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-violet-300 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-violet-300 transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-violet-300 transition-colors">
                  Process
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-violet-300 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-white">Our Services</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="hover:text-violet-300 transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-white">Contact & Social</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              <li>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="hover:text-violet-300 transition-colors"
                >
                  {BRAND_INFO.email}
                </a>
              </li>
              <li>{BRAND_INFO.location}</li>
              <li className="pt-2 flex flex-wrap gap-4 text-slate-300">
                <a
                  href={BRAND_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-violet-300"
                >
                  Instagram
                </a>
                <a
                  href={BRAND_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-violet-300"
                >
                  LinkedIn
                </a>
                <a
                  href={BRAND_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-violet-300"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-violet-500/15 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} WEBORA. All rights reserved.</p>
          <p>Crafted by {FOUNDER_INFO.name} · {BRAND_INFO.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
