import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, FileText, Images, Layers } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  ProjectCategory,
} from '../data/companyData';
import { ProjectImage } from './ProjectImage';
import {
  APPLE_EASE,
  GlowGlassCard,
  Reveal,
  SPRING_SNAPPY,
} from './MotionPrimitives';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Signature Residential',
  'Hospitality & Resort',
  'Multi-Unit Housing',
];

interface PortfolioSectionProps {
  onOpenProject: (projectId: string, jumpToPlans?: boolean) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onOpenProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="pt-8 pb-20 lg:pt-10 lg:pb-24"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Section Header + Animated Gliding Filter Controls */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl apple-glass arch-frame rounded-3xl p-6 sm:p-7">
            <p className="text-xs font-mono tracking-wide text-[#FF6B47] font-semibold mb-2.5">
              Architectural &amp; Development Portfolio
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-white text-balance">
              Signature projects, resorts &amp; residential towers
            </h2>
            <p className="mt-3 text-base text-zinc-300 leading-relaxed">
              Select any building to open its dedicated project page with
              exterior perspectives, integrated floor plans, parking layouts,
              and RAJUK brochures.
            </p>
          </div>

          {/* Functional Segmented Filter Buttons with Shared Spring Indicator */}
          <div
            role="tablist"
            aria-label="Filter projects by typology"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 apple-glass rounded-2xl self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B47] ${
                    active ? 'text-zinc-950' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolio-tab-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 bg-white rounded-xl shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Architectural Portfolio Grid (Asymmetric Lead Bento for Featured Resort) */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isFeaturedLead =
                activeCategory === 'All' && index === 0 && project.featured;

              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(index * 0.06, 0.3),
                    ease: APPLE_EASE,
                  }}
                  className={isFeaturedLead ? 'md:col-span-2 lg:col-span-2' : ''}
                >
                  <GlowGlassCard className="group h-full apple-glass-strong arch-frame rounded-3xl overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-white/25">
                    <div>
                      <div
                        onClick={() => onOpenProject(project.id)}
                        className={`relative w-full overflow-hidden bg-zinc-950 border-b border-white/10 cursor-pointer ${
                          isFeaturedLead ? 'aspect-[16/9]' : 'aspect-[4/3]'
                        }`}
                      >
                        <ProjectImage
                          src={project.coverImage}
                          alt={`${project.title} — ${project.location}`}
                          fallbackTitle={project.title}
                          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />
                        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-3 text-xs font-mono text-white">
                          <span className="text-[#FF8566] font-semibold">
                            {project.code}
                          </span>
                          <span className="inline-flex items-center gap-3 text-white/95">
                            <span className="inline-flex items-center gap-1">
                              <Images size={13} />
                              {project.gallery.length} Views
                            </span>
                            {project.floorPlans.length > 0 && (
                              <span className="inline-flex items-center gap-1">
                                <Layers size={13} />
                                {project.floorPlans.length} Plans
                              </span>
                            )}
                            {project.documents.length > 0 && (
                              <span className="inline-flex items-center gap-1">
                                <FileText size={13} />
                                {project.documents.length} PDF
                              </span>
                            )}
                          </span>
                        </div>
                      </div>

                      <div className="p-6">
                        {/* Unboxed Metadata (Zero-Pill Rule) */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 mb-2">
                          <span className="font-semibold text-zinc-200">
                            {project.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.location}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{project.stories}</span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-[#FF6B47] transition-colors duration-150">
                          <button
                            type="button"
                            onClick={() => onOpenProject(project.id)}
                            className="text-left cursor-pointer focus-visible:outline-none focus-visible:underline"
                          >
                            {project.title}
                          </button>
                        </h3>

                        <p className="mt-1 text-xs font-medium text-zinc-400">
                          {project.subtitle}
                        </p>

                        <p className="mt-3 text-sm text-zinc-300 leading-relaxed line-clamp-3">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 py-4 border-t border-white/10 bg-white/[0.03] flex flex-wrap items-center justify-between gap-3">
                      {project.floorPlans.length > 0 ? (
                        <button
                          type="button"
                          onClick={() => onOpenProject(project.id, true)}
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-zinc-300 hover:text-[#FF6B47] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Layers size={13} className="text-[#FF6B47]" />
                          {project.floorPlans.length} Integrated Floor Plans
                        </button>
                      ) : (
                        <span className="font-mono text-xs text-zinc-400 truncate">
                          {project.scale}
                        </span>
                      )}

                      <motion.button
                        type="button"
                        whileHover={{ x: 2 }}
                        onClick={() => onOpenProject(project.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FF6B47] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B47] rounded-sm"
                      >
                        Open Project Page
                        <ArrowUpRight size={14} />
                      </motion.button>
                    </div>
                  </GlowGlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
