import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FolderPlus,
  Github,
  Plus,
  QrCode,
  RotateCcw,
  ShoppingCart,
  Stethoscope,
  Trash2,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { INITIAL_PROJECTS } from '../data/agencyData';
import { ProjectCategory, ProjectItem } from '../types/agency';
import ResilientImage from './ResilientImage';

const STORAGE_KEY = 'webora_projects_v1';
const CATEGORIES: ProjectCategory[] = ['All', 'Food Tech', 'Healthcare', 'Web Apps', 'Custom'];

export default function ProjectsSection() {
  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ProjectItem[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage read failure
    }
    return INITIAL_PROJECTS;
  });

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [demoProject, setDemoProject] = useState<ProjectItem | null>(null);

  // Interactive demo state for Smite Bite
  const [smiteTab, setSmiteTab] = useState<'menu' | 'admin'>('menu');
  const [smiteCart, setSmiteCart] = useState<Record<string, number>>({
    'Truffle Paneer Bowl': 1,
  });

  // Interactive demo state for Hospital Management
  const [hospitalDept, setHospitalDept] = useState<string>('Cardiology');
  const [bookedSlot, setBookedSlot] = useState<string | null>(null);

  // Add project form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Exclude<ProjectCategory, 'All'>>('Web Apps');
  const [description, setDescription] = useState('');
  const [techInput, setTechInput] = useState('React.js, Tailwind CSS, Node.js');
  const [outcomeMetric, setOutcomeMetric] = useState('Custom Client Delivery');
  const [screenshot, setScreenshot] = useState('');
  const [liveDemoUrl, setLiveDemoUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage write failure
    }
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  const handleAddProject = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setFormError('Please provide both a project title and description.');
      return;
    }

    const parsedTech = techInput
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    const newProject: ProjectItem = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      category,
      description: description.trim(),
      technologies: parsedTech.length > 0 ? parsedTech : ['React.js', 'Tailwind CSS'],
      screenshot: screenshot.trim(),
      liveDemoUrl: liveDemoUrl.trim() || undefined,
      githubUrl: githubUrl.trim() || 'https://github.com/utkarshshukla-webora',
      demoType: 'external',
      outcomeMetric: outcomeMetric.trim() || 'Custom Client Build',
      isCustom: true,
    };

    setProjects((prev) => [newProject, ...prev]);
    setTitle('');
    setDescription('');
    setScreenshot('');
    setLiveDemoUrl('');
    setGithubUrl('');
    setFormError('');
    setActiveCategory('All');
    setShowAddModal(false);
  };

  const handleDeleteCustomProject = (id: string) => {
    setProjects((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetDefaults = () => {
    setProjects(INITIAL_PROJECTS);
    setActiveCategory('All');
  };

  const smiteMenu = [
    { name: 'Truffle Paneer Bowl', price: 249 },
    { name: 'Smoked Peri-Peri Wrap', price: 189 },
    { name: 'Cold Brew Tonic', price: 139 },
  ];

  const smiteTotal = smiteMenu.reduce(
    (sum, item) => sum + (smiteCart[item.name] || 0) * item.price,
    0
  );

  return (
    <section id="projects" className="relative z-10 border-b border-violet-500/15 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-violet-400">
              Selected Work
            </p>
            <h2 className="mt-3 font-display text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Our Projects
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
              Production systems engineered with modern web technologies. Add new portfolio builds
              anytime using the dynamic project manager.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="webora-btn-primary inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add New Project
            </button>

            {projects.some((p) => p.isCustom) && (
              <button
                type="button"
                onClick={handleResetDefaults}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-violet-500/30 bg-[#120b24]/70 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-violet-400/60 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Defaults
              </button>
            )}
          </div>
        </div>

        {/* Interactive Category Filter Controls */}
        <div className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-violet-500/20 bg-[#0d0818]/90 p-1.5 w-fit">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-violet-500/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="webora-surface mt-8 rounded-2xl p-10 text-center">
            <p className="font-display text-lg font-semibold text-white">
              No projects in "{activeCategory}" yet
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Add a new project to this category or switch back to All projects.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="rounded-lg border border-violet-500/30 px-4 py-2 text-xs font-medium text-violet-200 hover:bg-violet-500/15 cursor-pointer"
              >
                Show All Projects
              </button>
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="webora-btn-primary rounded-lg px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Add Project
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.38,
                  delay: Math.min(index * 0.06, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="webora-surface-interactive flex flex-col overflow-hidden rounded-2xl"
              >
                {/* Screenshot Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-violet-500/20 bg-[#0b0714]">
                  <ResilientImage
                    src={project.screenshot}
                    alt={`${project.title} screenshot`}
                    fallbackTitle={project.title}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090612]/80 via-transparent to-transparent"
                  />
                  {project.isCustom && (
                    <button
                      type="button"
                      onClick={() => handleDeleteCustomProject(project.id)}
                      aria-label={`Remove ${project.title}`}
                      className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-400/40 bg-[#0d0818]/85 text-red-300 hover:bg-red-500/20 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    {/* Zero-Pill Metadata */}
                    <p className="text-xs font-medium text-violet-300">
                      {project.category}{' '}
                      <span aria-hidden="true" className="mx-1.5 text-violet-500/60">
                        ·
                      </span>{' '}
                      <span className="text-slate-400">{project.outcomeMetric}</span>
                    </p>

                    <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>

                    {/* Technologies as clean typographic line */}
                    <div className="mt-5 border-t border-violet-500/15 pt-4">
                      <p className="text-xs font-medium text-slate-400">Technologies Used</p>
                      <p className="mt-1 font-mono text-xs text-violet-200/95">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="webora-btn-primary inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0"
                      >
                        Live Demo
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setBookedSlot(null);
                          setDemoProject(project);
                        }}
                        className="webora-btn-primary inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Live Demo
                        <ExternalLink className="h-3.5 w-3.5" />
                      </button>
                    )}

                    <a
                      href={project.githubUrl || 'https://github.com/utkarshshukla-webora'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-violet-500/35 bg-[#120b24]/70 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-violet-400/70 hover:bg-violet-500/15 whitespace-nowrap shrink-0"
                    >
                      <Github className="h-3.5 w-3.5 text-violet-300" />
                      GitHub
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Add Project Modal */}
      {showAddModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <div className="webora-surface relative w-full max-w-lg rounded-2xl p-6 sm:p-7 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-4 border-b border-violet-500/20 pb-4">
              <div className="flex items-center gap-2.5">
                <FolderPlus className="h-5 w-5 text-violet-300" />
                <h3 id="add-project-title" className="font-display text-lg font-bold text-white">
                  Add New Project
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label="Close modal"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-violet-500/15 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddProject} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300">Project Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Coaching Portal Platform"
                  className="mt-1.5 w-full rounded-lg border border-violet-500/30 bg-[#090612] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300">Category</label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as Exclude<ProjectCategory, 'All'>)
                    }
                    className="mt-1.5 w-full rounded-lg border border-violet-500/30 bg-[#090612] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                  >
                    <option value="Web Apps">Web Apps</option>
                    <option value="Food Tech">Food Tech</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Custom">Custom</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Key Highlight
                  </label>
                  <input
                    type="text"
                    value={outcomeMetric}
                    onChange={(e) => setOutcomeMetric(e.target.value)}
                    placeholder="e.g., Responsive Admin Suite"
                    className="mt-1.5 w-full rounded-lg border border-violet-500/30 bg-[#090612] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">Description *</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the project features and problem solved..."
                  className="mt-1.5 w-full rounded-lg border border-violet-500/30 bg-[#090612] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Technologies (comma separated)
                </label>
                <input
                  type="text"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-violet-500/30 bg-[#090612] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Live Demo URL (optional)
                  </label>
                  <input
                    type="url"
                    value={liveDemoUrl}
                    onChange={(e) => setLiveDemoUrl(e.target.value)}
                    placeholder="https://..."
                    className="mt-1.5 w-full rounded-lg border border-violet-500/30 bg-[#090612] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    GitHub URL (optional)
                  </label>
                  <input
                    type="url"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/..."
                    className="mt-1.5 w-full rounded-lg border border-violet-500/30 bg-[#090612] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Screenshot Image URL (optional)
                </label>
                <input
                  type="text"
                  value={screenshot}
                  onChange={(e) => setScreenshot(e.target.value)}
                  placeholder="Leave blank for WEBORA preview card"
                  className="mt-1.5 w-full rounded-lg border border-violet-500/30 bg-[#090612] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {formError}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-lg border border-violet-500/30 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-violet-500/10 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="webora-btn-primary rounded-lg px-5 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Interactive Live Demo Preview Modal */}
      {demoProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
        >
          <div className="webora-surface w-full max-w-2xl rounded-2xl p-6 sm:p-7 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 border-b border-violet-500/20 pb-4">
              <div>
                <p className="text-xs font-medium text-violet-300">
                  Interactive Project Preview · {demoProject.category}
                </p>
                <h3 id="demo-modal-title" className="mt-1 font-display text-xl font-bold text-white">
                  {demoProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDemoProject(null)}
                aria-label="Close live preview"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-violet-500/15 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {demoProject.demoType === 'smite-bite' ? (
              <div className="mt-5 space-y-5">
                <div className="flex items-center justify-between gap-4 rounded-xl border border-violet-500/20 bg-[#0b0714] p-3">
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <QrCode className="h-4 w-4 text-violet-300" />
                    <span>Table 07 · Smite Bite QR Menu</span>
                  </div>
                  <div className="flex gap-1 rounded-lg bg-[#140d26] p-1">
                    <button
                      type="button"
                      onClick={() => setSmiteTab('menu')}
                      className={`rounded-md px-3 py-1 text-xs font-medium cursor-pointer ${
                        smiteTab === 'menu' ? 'bg-violet-600 text-white' : 'text-slate-300'
                      }`}
                    >
                      Customer Menu
                    </button>
                    <button
                      type="button"
                      onClick={() => setSmiteTab('admin')}
                      className={`rounded-md px-3 py-1 text-xs font-medium cursor-pointer ${
                        smiteTab === 'admin' ? 'bg-violet-600 text-white' : 'text-slate-300'
                      }`}
                    >
                      Admin Queue
                    </button>
                  </div>
                </div>

                {smiteTab === 'menu' ? (
                  <div className="space-y-3">
                    {smiteMenu.map((item) => {
                      const qty = smiteCart[item.name] || 0;
                      return (
                        <div
                          key={item.name}
                          className="flex items-center justify-between rounded-xl border border-violet-500/20 bg-[#0d0818] px-4 py-3"
                        >
                          <div>
                            <p className="text-sm font-semibold text-white">{item.name}</p>
                            <p className="font-mono text-xs tabular-nums text-violet-300">
                              ₹{item.price}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setSmiteCart((prev) => ({
                                  ...prev,
                                  [item.name]: Math.max(0, (prev[item.name] || 0) - 1),
                                }))
                              }
                              className="h-8 w-8 rounded-lg border border-violet-500/30 text-sm text-white hover:bg-violet-500/20 cursor-pointer"
                            >
                              -
                            </button>
                            <span className="w-6 text-center font-mono text-xs tabular-nums text-white">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setSmiteCart((prev) => ({
                                  ...prev,
                                  [item.name]: (prev[item.name] || 0) + 1,
                                }))
                              }
                              className="h-8 w-8 rounded-lg bg-violet-600 text-sm text-white hover:bg-violet-500 cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      );
                    })}
                    <div className="flex items-center justify-between rounded-xl border border-violet-500/30 bg-violet-950/30 px-4 py-3 text-sm">
                      <span className="inline-flex items-center gap-2 text-slate-200">
                        <ShoppingCart className="h-4 w-4 text-violet-300" />
                        Live Table Cart Total
                      </span>
                      <span className="font-mono font-semibold tabular-nums text-white">
                        ₹{smiteTotal}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between rounded-xl border border-violet-500/20 bg-[#0d0818] p-4">
                      <div>
                        <p className="font-semibold text-white">Table 07 · Order #SB-104</p>
                        <p className="text-xs text-slate-400">
                          {Object.entries(smiteCart)
                            .filter(([, q]) => q > 0)
                            .map(([name, q]) => `${q}x ${name}`)
                            .join(', ') || 'No items in cart'}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-medium text-violet-300">
                        Preparing
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-violet-500/20 bg-[#0d0818] p-4">
                      <div>
                        <p className="font-semibold text-white">Table 03 · Order #SB-103</p>
                        <p className="text-xs text-slate-400">2x Smoked Peri-Peri Wrap</p>
                      </div>
                      <span className="font-mono text-xs font-medium text-emerald-300">
                        Served
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ) : demoProject.demoType === 'hospital' ? (
              <div className="mt-5 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  {['Cardiology', 'Orthopedics', 'Pediatrics'].map((dept) => (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => {
                        setHospitalDept(dept);
                        setBookedSlot(null);
                      }}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                        hospitalDept === dept
                          ? 'bg-violet-600 text-white'
                          : 'border border-violet-500/25 text-slate-300 hover:text-white'
                      }`}
                    >
                      {dept}
                    </button>
                  ))}
                </div>

                <div className="rounded-xl border border-violet-500/20 bg-[#0d0818] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Stethoscope className="h-4 w-4 text-violet-300" />
                    <span>{hospitalDept} Department — Available Slots</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['10:30 AM', '12:00 PM', '04:15 PM'].map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setBookedSlot(slot)}
                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs cursor-pointer ${
                          bookedSlot === slot
                            ? 'border-violet-400 bg-violet-600 text-white'
                            : 'border-violet-500/30 bg-[#120b24] text-slate-200 hover:border-violet-400'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  {bookedSlot && (
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      Demo slot selected: {hospitalDept} at {bookedSlot}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <p className="text-sm leading-relaxed text-slate-300">{demoProject.description}</p>
                <p className="font-mono text-xs text-violet-300">
                  Stack: {demoProject.technologies.join(' · ')}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
