import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { BRAND_INFO, SERVICES } from '../data/agencyData';
import { ContactSubmission } from '../types/agency';

interface ContactSectionProps {
  selectedProjectType: string;
}

const INQUIRIES_STORAGE_KEY = 'webora_inquiries_v1';

export default function ContactSection({ selectedProjectType }: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(
    selectedProjectType || SERVICES[0].title
  );
  const [projectDetails, setProjectDetails] = useState('');
  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    projectDetails?: string;
  }>({});
  const [submittedInquiry, setSubmittedInquiry] = useState<ContactSubmission | null>(null);
  const [recentCount, setRecentCount] = useState(0);

  useEffect(() => {
    if (selectedProjectType) {
      setProjectType(selectedProjectType);
    }
  }, [selectedProjectType]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(INQUIRIES_STORAGE_KEY);
      if (saved) {
        const list = JSON.parse(saved) as ContactSubmission[];
        if (Array.isArray(list)) setRecentCount(list.length);
      }
    } catch {
      // Ignore read errors
    }
  }, []);

  const validate = () => {
    const nextErrors: {
      fullName?: string;
      email?: string;
      projectDetails?: string;
    } = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (projectDetails.trim().length < 15) {
      nextErrors.projectDetails =
        'Please share at least 15 characters describing your project goals.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const submission: ContactSubmission = {
      id: `inq-${Date.now()}`,
      fullName: fullName.trim(),
      email: email.trim(),
      projectType,
      projectDetails: projectDetails.trim(),
      submittedAt: new Date().toLocaleString(),
    };

    try {
      const existingRaw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as ContactSubmission[]) : [];
      const updated = [submission, ...existing];
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(updated));
      setRecentCount(updated.length);
    } catch {
      // Ignore storage write errors
    }

    setSubmittedInquiry(submission);
    setFullName('');
    setEmail('');
    setProjectDetails('');
    setErrors({});
  };

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Details & Social Links */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-violet-400">
                Start a Conversation
              </p>
              <h2 className="mt-3 font-display text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Have a Project in Mind?
              </h2>
              <p className="mt-3 font-display text-lg font-medium text-violet-200">
                Let’s Build Something Amazing Together!
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Share your goals, timeline, or idea. Whether you need a business website,
                restaurant QR system, e-commerce store, or IT project, WEBORA will reply with a
                clear plan.
              </p>

              <div className="mt-8 space-y-4 border-t border-violet-500/20 pt-6 text-sm">
                <div>
                  <p className="text-xs font-medium text-slate-400">Gmail / Direct Inquiry</p>
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="mt-1 inline-block font-medium text-violet-200 hover:text-white"
                  >
                    {BRAND_INFO.email}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Availability</p>
                  <p className="mt-1 text-slate-300">{BRAND_INFO.location}</p>
                </div>
              </div>
            </div>

            {/* Social Media Integration */}
            <div className="mt-10 border-t border-violet-500/20 pt-6">
              <p className="text-xs font-semibold tracking-wide text-slate-400">
                Connect with WEBORA
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={BRAND_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-violet-500/30 bg-[#120b24]/70 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-violet-400/60 hover:text-white"
                >
                  <Instagram className="h-4 w-4 text-violet-300" />
                  Instagram
                </a>
                <a
                  href={BRAND_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-violet-500/30 bg-[#120b24]/70 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-violet-400/60 hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-violet-300" />
                  LinkedIn
                </a>
                <a
                  href={BRAND_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-violet-500/30 bg-[#120b24]/70 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-violet-400/60 hover:text-white"
                >
                  <Github className="h-4 w-4 text-violet-300" />
                  GitHub
                </a>
                <a
                  href={`mailto:${BRAND_INFO.founderEmail}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-violet-500/30 bg-[#120b24]/70 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-violet-400/60 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-violet-300" />
                  Email
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="webora-surface rounded-2xl p-6 sm:p-8">
              {submittedInquiry ? (
                <div role="status" className="space-y-5 py-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Inquiry Received
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      Thank you, <span className="font-semibold text-white">{submittedInquiry.fullName}</span>.
                      Your request for <span className="text-violet-300">{submittedInquiry.projectType}</span> has
                      been recorded ({submittedInquiry.submittedAt}).
                    </p>
                  </div>

                  <div className="rounded-xl border border-violet-500/20 bg-[#0a0714] p-4 text-xs text-slate-300 space-y-1.5">
                    <p>
                      <span className="text-slate-400">Reply Email:</span> {submittedInquiry.email}
                    </p>
                    <p>
                      <span className="text-slate-400">Summary:</span>{' '}
                      {submittedInquiry.projectDetails}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmittedInquiry(null)}
                      className="webora-btn-primary rounded-lg px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      Send Another Message
                    </button>
                    <a
                      href={`mailto:${BRAND_INFO.founderEmail}?subject=${encodeURIComponent(
                        `WEBORA Inquiry: ${submittedInquiry.projectType}`
                      )}&body=${encodeURIComponent(
                        `Name: ${submittedInquiry.fullName}\nEmail: ${submittedInquiry.email}\n\n${submittedInquiry.projectDetails}`
                      )}`}
                      className="rounded-lg border border-violet-500/35 px-4 py-2.5 text-xs font-semibold text-violet-200 hover:bg-violet-500/15"
                    >
                      Open in Email Client
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-slate-200">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-lg border border-violet-500/30 bg-[#090612] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-slate-200">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-lg border border-violet-500/30 bg-[#090612] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-type" className="block text-xs font-medium text-slate-200">
                      Project Type
                    </label>
                    <select
                      id="contact-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-violet-500/30 bg-[#090612] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-xs font-medium text-slate-200"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      value={projectDetails}
                      onChange={(e) => setProjectDetails(e.target.value)}
                      placeholder="Tell us about your website goals, key features, and expected timeline..."
                      className="mt-1.5 w-full rounded-lg border border-violet-500/30 bg-[#090612] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                    />
                    {errors.projectDetails && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.projectDetails}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="webora-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Send Message
                      <Send className="h-4 w-4" />
                    </button>

                    {recentCount > 0 && (
                      <span className="font-mono text-xs tabular-nums text-slate-400">
                        {recentCount} saved {recentCount === 1 ? 'inquiry' : 'inquiries'} on this device
                      </span>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
