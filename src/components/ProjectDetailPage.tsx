import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Layers,
  Maximize2,
  X,
} from 'lucide-react';
import {
  ArchitecturalProject,
  PORTFOLIO_PROJECTS,
  ProjectFloorPlan,
} from '../data/companyData';
import { ProjectImage } from './ProjectImage';
import {
  APPLE_EASE,
  GlowGlassCard,
  Reveal,
  SPRING_SNAPPY,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';

interface ProjectDetailPageProps {
  project: ArchitecturalProject;
  initialFocusSection?: 'overview' | 'floor-plans';
  onBackToHome: () => void;
  onSelectProject: (projectId: string) => void;
  onInquireProject: (projectTitle: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  project,
  initialFocusSection = 'overview',
  onBackToHome,
  onSelectProject,
  onInquireProject,
}) => {
  const [activePlanIdx, setActivePlanIdx] = useState(0);
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [mediaFilter, setMediaFilter] = useState<string>('All');
  const [lightboxPlan, setLightboxPlan] = useState<ProjectFloorPlan | null>(
    null
  );

  useEffect(() => {
    setActivePlanIdx(0);
    setActiveMediaIdx(0);
    setMediaFilter('All');
    setLightboxPlan(null);

    if (initialFocusSection === 'floor-plans') {
      window.setTimeout(() => {
        document
          .getElementById('project-floor-plans')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [project.id, initialFocusSection]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxPlan) {
        setLightboxPlan(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [lightboxPlan]);

  const currentIdx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    PORTFOLIO_PROJECTS[
      (currentIdx - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length
    ];
  const nextProject =
    PORTFOLIO_PROJECTS[(currentIdx + 1) % PORTFOLIO_PROJECTS.length];

  const activePlan = project.floorPlans[activePlanIdx] ?? null;

  const mediaKinds = [
    'All',
    ...Array.from(new Set(project.gallery.map((g) => g.kind))),
  ];
  const filteredMedia =
    mediaFilter === 'All'
      ? project.gallery
      : project.gallery.filter((g) => g.kind === mediaFilter);
  const safeMediaIdx = Math.min(
    activeMediaIdx,
    Math.max(0, filteredMedia.length - 1)
  );
  const currentMedia = filteredMedia[safeMediaIdx] ?? project.gallery[0];

  const scrollToProjectAnchor = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="text-white min-h-screen">
      {/* Sticky Project Page Sub-Navigation */}
      <div className="sticky top-16 z-30 apple-glass-nav">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-14 flex items-center justify-between gap-4">
          <motion.button
            type="button"
            whileHover={{ x: -2 }}
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-200 hover:text-[#FF6B47] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft size={16} />
            Back to All Projects
          </motion.button>

          <nav
            aria-label="Project page sections"
            className="hidden md:flex items-center gap-6 text-xs font-semibold text-zinc-300"
          >
            <button
              type="button"
              onClick={() => scrollToProjectAnchor('project-overview')}
              className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => scrollToProjectAnchor('project-floor-plans')}
              className="inline-flex items-center gap-1.5 text-[#FF6B47] hover:text-[#FF8566] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Layers size={13} />
              Floor Plans ({project.floorPlans.length})
            </button>
            <button
              type="button"
              onClick={() => scrollToProjectAnchor('project-gallery')}
              className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Gallery ({project.gallery.length})
            </button>
            {project.documents.length > 0 && (
              <button
                type="button"
                onClick={() => scrollToProjectAnchor('project-documents')}
                className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Brochures &amp; PDFs ({project.documents.length})
              </button>
            )}
          </nav>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onInquireProject(project.title)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#D94A27] hover:bg-[#B83819] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Inquire About Building
            <ArrowRight size={13} />
          </motion.button>
        </div>
      </div>

      {/* 1. FULL-BLEED DRAMATIC DARK BUILDING HERO (floats seamlessly over unified backdrop) */}
      <section className="relative overflow-hidden">
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-10 pt-14 pb-12 lg:pt-20 lg:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.62, ease: APPLE_EASE }}
          >
            <GlowGlassCard
              lift={false}
              className="apple-glass-strong arch-frame rounded-3xl p-7 sm:p-10 max-w-3xl space-y-4"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-300">
                <span className="text-[#FF6B47] font-semibold">
                  {project.code}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.status}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
                {project.title}
              </h1>

              <p className="text-base sm:text-lg text-zinc-200 leading-relaxed">
                {project.subtitle} — {project.location}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-3.5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_SNAPPY}
                  onClick={() => scrollToProjectAnchor('project-floor-plans')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#D94A27] hover:bg-[#B83819] rounded-full transition-colors cursor-pointer shadow-[0_10px_26px_-8px_rgba(217,74,39,0.8)]"
                >
                  <Layers size={16} />
                  Explore Integrated Floor Plans ({project.floorPlans.length})
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onInquireProject(project.title)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-colors cursor-pointer"
                >
                  Request Floor Availability &amp; Quote
                </motion.button>
              </div>
            </GlowGlassCard>
          </motion.div>

          {/* At-a-Glance Building Specification Bar */}
          <StaggerContainer
            stagger={0.07}
            className="mt-8 apple-glass-strong rounded-3xl p-6 grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {project.performanceMetrics.map((metric) => (
              <StaggerItem key={metric.label}>
                <p className="text-xs font-mono text-zinc-400">{metric.label}</p>
                <p className="mt-1 font-display text-lg font-bold text-white">
                  {metric.value}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 2. ARCHITECTURAL OVERVIEW & STRUCTURAL BRIEF */}
      <section
        id="project-overview"
        className="py-16 lg:py-20 border-b border-white/10"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <Reveal className="apple-glass-strong rounded-3xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-mono tracking-wide text-[#FF6B47] font-semibold">
                Architectural Brief &amp; Spatial Strategy
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Design vision &amp; structural engineering
              </h2>
              <p className="text-base text-zinc-200 leading-relaxed">
                {project.summary}
              </p>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {project.designThesis}
              </p>

              <div className="pt-4 space-y-3">
                <p className="text-xs font-mono font-semibold text-white">
                  Building Specifications &amp; Amenities
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 text-sm text-zinc-200 bg-white/[0.05] border border-white/10 rounded-2xl p-3.5 hover:border-white/20 transition-colors"
                    >
                      <Check
                        size={15}
                        className="text-[#FF6B47] shrink-0 mt-0.5"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <GlowGlassCard
              lift={false}
              className="lg:col-span-5 apple-glass-card rounded-2xl p-6 space-y-4"
            >
              <p className="text-xs font-mono font-semibold text-zinc-400">
                Project Data Sheet
              </p>
              <dl className="divide-y divide-white/10 text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-zinc-400">Project Code</dt>
                  <dd className="font-mono font-semibold text-white">
                    {project.code}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-zinc-400">Location</dt>
                  <dd className="font-medium text-white text-right">
                    {project.location}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-zinc-400">Elevation Stories</dt>
                  <dd className="font-mono font-semibold text-white">
                    {project.stories}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-zinc-400">Unit &amp; Plot Scale</dt>
                  <dd className="font-medium text-white text-right">
                    {project.scale}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-zinc-400 mb-1">Structural System</dt>
                  <dd className="font-medium text-white">
                    {project.structuralSystem}
                  </dd>
                </div>
              </dl>
            </GlowGlassCard>
          </Reveal>
        </div>
      </section>

      {/* 3. INTEGRATED FLOOR PLANS & SITE LAYOUTS EXPLORER */}
      <section
        id="project-floor-plans"
        className="py-16 lg:py-24 border-b border-white/10"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <Reveal className="apple-glass-strong rounded-3xl p-6 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-mono tracking-wide text-[#FF6B47] font-semibold mb-2">
                  Integrated Floor Plans · {project.title}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                  Architectural floor plates, parking &amp; site plans
                </h2>
                <p className="mt-2 text-sm sm:text-base text-zinc-300 max-w-2xl">
                  Switch between unit configurations, parking decks, and
                  statutory layout drawings integrated directly for this
                  building.
                </p>
              </div>
            </div>

            {project.floorPlans.length > 0 && activePlan ? (
              <div className="space-y-6">
                {/* Floor / Level Selector Tabs with Animated Glide */}
                <div
                  role="tablist"
                  aria-label={`${project.title} floor plans`}
                  className="flex flex-wrap items-center gap-2"
                >
                  {project.floorPlans.map((plan, idx) => {
                    const isActive = idx === activePlanIdx;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActivePlanIdx(idx)}
                        className={`relative px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-full border transition-colors cursor-pointer whitespace-nowrap ${
                          isActive
                            ? 'text-white border-transparent'
                            : 'bg-white/[0.06] border-white/12 text-zinc-300 hover:bg-white/12 hover:text-white'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="project-detail-plan-pill"
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 bg-[#D94A27] rounded-full"
                          />
                        )}
                        <span className="relative z-10">
                          <span className="font-mono opacity-80 mr-1.5">
                            0{idx + 1}.
                          </span>
                          {plan.tabLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Floor Plan Drawing Canvas + Spatial Details */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePlan.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.34, ease: APPLE_EASE }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 apple-glass-card rounded-2xl p-5 sm:p-8 items-start"
                  >
                    {/* Architectural Drawing Viewport */}
                    <div className="lg:col-span-7 bg-[#F4F3EF] rounded-xl p-3 sm:p-4 relative group bg-drafting-grid border border-white/15">
                      <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-zinc-300/80 text-xs font-mono text-zinc-700">
                        <span>
                          <strong className="text-[#D94A27]">
                            {activePlan.code}
                          </strong>{' '}
                          · {activePlan.level}
                        </span>
                        <span>{activePlan.scale}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setLightboxPlan(activePlan)}
                        className="relative w-full aspect-[4/3] flex items-center justify-center bg-[#F4F3EF] overflow-hidden cursor-zoom-in rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94A27]"
                      >
                        <ProjectImage
                          src={activePlan.imageSrc}
                          alt={`${activePlan.title} — ${project.title}`}
                          fallbackTitle={activePlan.title}
                          loading="eager"
                          className="max-h-[480px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-zinc-900 bg-white/95 border border-black/15 rounded-full shadow-xs">
                          <Maximize2 size={13} />
                          Enlarge Plan
                        </span>
                      </button>
                    </div>

                    {/* Plan Spatial & Room Specification Panel */}
                    <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400">
                          <span className="text-[#FF6B47] font-semibold">
                            {activePlan.unitArea}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{activePlan.level}</span>
                        </div>

                        <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                          {activePlan.title}
                        </h3>

                        <p className="text-xs font-mono text-zinc-200 bg-white/[0.06] border border-white/10 rounded-xl px-3.5 py-2.5">
                          {activePlan.dimensions}
                        </p>

                        <p className="text-sm text-zinc-300 leading-relaxed">
                          {activePlan.description}
                        </p>

                        <ul className="space-y-2.5 pt-2">
                          {activePlan.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-zinc-200"
                            >
                              <Check
                                size={15}
                                className="text-[#FF6B47] shrink-0 mt-0.5"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Plan Actions */}
                      <div className="pt-5 border-t border-white/10 flex flex-wrap items-center gap-2.5">
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => setLightboxPlan(activePlan)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-full transition-colors cursor-pointer"
                        >
                          <Maximize2 size={14} />
                          Inspect Fullscreen
                        </motion.button>

                        {activePlan.pdfHref && (
                          <>
                            <a
                              href={activePlan.pdfHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-full transition-colors"
                            >
                              <ExternalLink size={14} />
                              View CAD PDF
                            </a>
                            <a
                              href={activePlan.pdfHref}
                              download
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#D94A27] hover:bg-[#B83819] rounded-full transition-colors"
                            >
                              <Download size={14} />
                              Download PDF
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            ) : (
              <div className="apple-glass-card rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-xs font-mono text-[#FF6B47] font-semibold">
                    Bespoke Floor Plate Commission
                  </p>
                  <h3 className="font-display text-xl font-bold text-white">
                    Twin-Core Typical Floor Plates Available via Studio
                    Consultation
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {project.title} features customizable 3-sided daylight
                    typical floors paired with our twin structural core. Request
                    architectural CAD working drawings directly from our
                    Planners Tower office.
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() =>
                    onInquireProject(
                      `${project.title} — Request CAD Floor Plans`
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#D94A27] hover:bg-[#B83819] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Request CAD Floor Package
                  <ArrowRight size={15} />
                </motion.button>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* 4. COMPLETE VISUAL GALLERY */}
      <section
        id="project-gallery"
        className="py-16 lg:py-20 border-b border-white/10"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <Reveal className="apple-glass-strong rounded-3xl p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
              <div>
                <p className="text-xs font-mono tracking-wide text-[#FF6B47] font-semibold mb-2">
                  Architectural Perspectives &amp; Interiors
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Exterior renders, suite studies &amp; context
                </h2>
              </div>

              {mediaKinds.length > 2 && (
                <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/[0.06] border border-white/10 rounded-2xl self-start sm:self-auto">
                  {mediaKinds.map((kind) => {
                    const active = mediaFilter === kind;
                    return (
                      <button
                        key={kind}
                        type="button"
                        onClick={() => {
                          setMediaFilter(kind);
                          setActiveMediaIdx(0);
                        }}
                        className={`relative px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'text-zinc-950'
                            : 'text-zinc-300 hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="project-gallery-filter-pill"
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 bg-white rounded-xl shadow-xs"
                          />
                        )}
                        <span className="relative z-10">{kind}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="bg-black/45 rounded-2xl overflow-hidden border border-white/10">
              <div className="relative h-[340px] sm:h-[540px] flex items-center justify-center p-4 overflow-hidden">
                <AnimatePresence mode="wait">
                  {currentMedia && (
                    <motion.div
                      key={currentMedia.src}
                      initial={{ opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.985 }}
                      transition={{ duration: 0.34, ease: APPLE_EASE }}
                      className="w-full h-full flex items-center justify-center"
                    >
                      <ProjectImage
                        src={currentMedia.src}
                        alt={currentMedia.caption}
                        fallbackTitle={project.title}
                        loading="eager"
                        className="max-h-full max-w-full object-contain rounded-xl"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {filteredMedia.length > 1 && (
                  <>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() =>
                        setActiveMediaIdx(
                          (safeMediaIdx - 1 + filteredMedia.length) %
                            filteredMedia.length
                        )
                      }
                      aria-label="Previous project image"
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 backdrop-blur-md border border-white/15 hover:bg-[#D94A27] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={20} />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() =>
                        setActiveMediaIdx(
                          (safeMediaIdx + 1) % filteredMedia.length
                        )
                      }
                      aria-label="Next project image"
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 backdrop-blur-md border border-white/15 hover:bg-[#D94A27] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight size={20} />
                    </motion.button>
                  </>
                )}
              </div>

              <div className="px-6 py-4 bg-white/[0.04] border-t border-white/10 space-y-3">
                {currentMedia && (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-zinc-200 font-medium">
                      {currentMedia.caption}
                    </span>
                    <span className="font-mono text-[#FF6B47] font-semibold">
                      {safeMediaIdx + 1} / {filteredMedia.length} ·{' '}
                      {currentMedia.kind}
                    </span>
                  </div>
                )}

                {filteredMedia.length > 1 && (
                  <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                    {filteredMedia.map((item, idx) => (
                      <motion.button
                        key={item.src}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setActiveMediaIdx(idx)}
                        className={`relative w-24 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                          idx === safeMediaIdx
                            ? 'border-[#FF6B47] opacity-100'
                            : 'border-white/15 opacity-55 hover:opacity-100'
                        }`}
                      >
                        <ProjectImage
                          src={item.src}
                          alt={item.caption}
                          className="w-full h-full object-cover"
                        />
                      </motion.button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. BROCHURES, RAJUK APPROVALS & NEXT PROJECT */}
      <section id="project-documents" className="py-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
          {project.documents.length > 0 && (
            <Reveal className="apple-glass-strong rounded-3xl p-6 sm:p-10">
              <p className="text-xs font-mono tracking-wide text-[#FF6B47] font-semibold mb-2">
                Official Documentation &amp; Downloads
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white mb-6">
                Project brochures, CAD sheets &amp; approvals
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.documents.map((doc) => (
                  <div
                    key={doc.href}
                    className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-white/20 transition-colors"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <FileText
                        size={18}
                        className="text-[#FF6B47] shrink-0 mt-0.5"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white">
                          {doc.label}
                        </p>
                        <p className="text-xs font-mono text-zinc-400 mt-0.5">
                          {doc.type} · {doc.fileSize}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={doc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white border border-white/20 hover:border-white rounded-full transition-colors"
                      >
                        <ExternalLink size={13} />
                        Open
                      </a>
                      <a
                        href={doc.href}
                        download
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-zinc-950 bg-white hover:bg-[#D94A27] hover:text-white rounded-full transition-colors"
                      >
                        <Download size={13} />
                        PDF
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          {/* Direct Booking & Cross-Project Navigation */}
          <Reveal className="apple-glass-strong rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-mono font-semibold text-[#FF6B47]">
                Direct Architectural Consultation
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1.5">
                Interested in {project.title}?
              </h3>
              <p className="mt-2 text-sm text-zinc-300 max-w-xl">
                Connect with our Planners Tower studio for unit availability,
                custom floor modifications, or a guided site inspection.
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_SNAPPY}
              onClick={() => onInquireProject(project.title)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#D94A27] hover:bg-[#B83819] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-[0_10px_26px_-8px_rgba(217,74,39,0.8)]"
            >
              Book Consultation for This Project
              <ArrowRight size={16} />
            </motion.button>
          </Reveal>

          {/* Prev / Next Project Footer Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.button
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.985 }}
              transition={SPRING_SNAPPY}
              onClick={() => onSelectProject(prevProject.id)}
              className="group apple-glass p-5 rounded-3xl hover:border-[#FF6B47] text-left transition-colors cursor-pointer"
            >
              <span className="text-xs font-mono text-zinc-400 flex items-center gap-1">
                <ChevronLeft size={14} /> Previous Building
              </span>
              <p className="font-display text-lg font-bold text-white group-hover:text-[#FF6B47] mt-1">
                {prevProject.title}
              </p>
              <p className="text-xs text-zinc-400 mt-0.5">
                {prevProject.location}
              </p>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.985 }}
              transition={SPRING_SNAPPY}
              onClick={() => onSelectProject(nextProject.id)}
              className="group apple-glass p-5 rounded-3xl hover:border-[#FF6B47] text-left sm:text-right transition-colors cursor-pointer"
            >
              <span className="text-xs font-mono text-zinc-400 inline-flex items-center gap-1 sm:justify-end">
                Next Building <ChevronRight size={14} />
              </span>
              <p className="font-display text-lg font-bold text-white group-hover:text-[#FF6B47] mt-1">
                {nextProject.title}
              </p>
              <p className="text-xs text-zinc-400 mt-0.5">
                {nextProject.location}
              </p>
            </motion.button>
          </div>
        </div>
      </section>

      {/* Fullscreen Floor Plan Inspection Lightbox */}
      <AnimatePresence>
        {lightboxPlan && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-plan-lightbox-title"
            onClick={() => setLightboxPlan(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={SPRING_SNAPPY}
              className="relative w-full max-w-6xl max-h-[94vh] overflow-y-auto bg-[#121620]/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/15 text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-[#121620]/95 backdrop-blur-md border-b border-white/10">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-300">
                  <span className="text-[#FF6B47] font-semibold">
                    {lightboxPlan.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.title}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lightboxPlan.unitArea}</span>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ rotate: 90, scale: 1.05 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setLightboxPlan(null)}
                  aria-label="Close fullscreen floor plan"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-full text-zinc-200 hover:bg-white/10 cursor-pointer"
                >
                  <X size={18} />
                </motion.button>
              </div>

              <div className="bg-[#0B0E15] p-4 sm:p-8 flex items-center justify-center border-b border-white/10">
                <ProjectImage
                  src={lightboxPlan.imageSrc}
                  alt={lightboxPlan.title}
                  loading="eager"
                  className="max-h-[72vh] w-auto object-contain bg-[#F4F3EF] rounded-xl shadow-xs"
                />
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3
                    id="project-plan-lightbox-title"
                    className="font-display text-xl font-bold text-white"
                  >
                    {lightboxPlan.title}
                  </h3>
                  <p className="mt-1 text-xs font-mono text-[#FF6B47]">
                    {lightboxPlan.dimensions}
                  </p>
                </div>
                {lightboxPlan.pdfHref && (
                  <div className="flex items-center gap-2.5 shrink-0">
                    <a
                      href={lightboxPlan.pdfHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white border border-white/20 hover:border-white rounded-full transition-colors"
                    >
                      <ExternalLink size={14} />
                      Open CAD PDF
                    </a>
                    <a
                      href={lightboxPlan.pdfHref}
                      download
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#D94A27] hover:bg-[#B83819] rounded-full transition-colors"
                    >
                      <Download size={14} />
                      Download PDF
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
