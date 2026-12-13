import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
} from 'lucide-react';
import {
  COMPANY_INFO,
  HERO_FEATURED_SLIDES,
  STUDIO_METRICS,
} from '../data/companyData';
import {
  APPLE_EASE,
  GlowGlassCard,
  SPRING_SNAPPY,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';

interface LivelyHeroSectionProps {
  activeIdx: number;
  isPlaying: boolean;
  slideDurationMs: number;
  onSelectSlide: (idx: number) => void;
  onStep: (delta: number) => void;
  onTogglePlay: () => void;
  onOpenProject: (projectId: string, jumpToPlans?: boolean) => void;
  onExplorePortfolio: () => void;
  onBookConsultation: () => void;
}

export const LivelyHeroSection: React.FC<LivelyHeroSectionProps> = ({
  activeIdx,
  isPlaying,
  slideDurationMs,
  onSelectSlide,
  onStep,
  onTogglePlay,
  onOpenProject,
  onExplorePortfolio,
  onBookConsultation,
}) => {
  const activeSlide = HERO_FEATURED_SLIDES[activeIdx] ?? HERO_FEATURED_SLIDES[0];

  return (
    <section className="relative text-white overflow-hidden">
      {/* Main Full-Bleed Animated Project Slideshow Stage (floats seamlessly over global slideshow) */}
      <div className="relative min-h-[660px] lg:min-h-[750px] flex flex-col justify-between">
        {/* Hero Foreground Content in Sleek Dark Smoked Glass */}
        <div className="relative z-30 max-w-[1280px] w-full mx-auto px-6 lg:px-10 pt-12 pb-10 lg:pt-20 lg:pb-12 flex-1 flex flex-col justify-between">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            {/* Primary Dark Frosted Glass Editorial Card */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.72, ease: APPLE_EASE }}
              className="lg:col-span-8"
            >
              <GlowGlassCard
                lift={false}
                className="apple-glass-strong arch-frame rounded-3xl p-7 sm:p-10 space-y-5 max-w-3xl"
              >
                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12, duration: 0.5, ease: APPLE_EASE }}
                  className="font-display text-[clamp(3rem,7vw,6.25rem)] leading-[0.94] font-extrabold tracking-[-0.055em] text-white text-balance"
                >
                  {COMPANY_INFO.name}
                </motion.h1>

                <motion.h2
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.62, ease: APPLE_EASE }}
                  className="font-display text-[clamp(1.15rem,2vw,1.65rem)] leading-tight font-semibold tracking-tight text-[#FF6B47] text-balance"
                >
                  {COMPANY_INFO.tagline}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.28, duration: 0.58, ease: APPLE_EASE }}
                  className="text-base sm:text-lg text-zinc-200 leading-relaxed max-w-2xl"
                >
                  Architectural consultancy, signature residential towers, and
                  coastal hospitality led by{' '}
                  <span className="font-semibold text-white">
                    Architect Faruk Ahmed (MIAB A-140)
                  </span>
                  , Former Faculty at BUET — Floor-19 Planners Tower, Dhaka.
                </motion.p>

                {/* Primary & Secondary Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.36, duration: 0.54, ease: APPLE_EASE }}
                  className="pt-2 flex flex-wrap items-center gap-3.5 sm:gap-4"
                >
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_SNAPPY}
                    onClick={onExplorePortfolio}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#D94A27] hover:bg-[#B83819] rounded-full transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 shadow-[0_10px_28px_-8px_rgba(217,74,39,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Explore All Projects
                    <ArrowRight size={16} />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_SNAPPY}
                    onClick={() => onOpenProject(activeSlide.projectId, true)}
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/20 rounded-full transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Layers size={15} className="text-[#FF6B47]" />
                    View {activeSlide.title} Plans
                  </motion.button>

                  <button
                    type="button"
                    onClick={onBookConsultation}
                    className="text-sm font-semibold text-zinc-200 hover:text-white border-b border-white/35 hover:border-[#FF6B47] pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Schedule Consultation
                  </button>
                </motion.div>
              </GlowGlassCard>
            </motion.div>

            {/* Active Featured Showcase Dark Frosted Glass Card on Right */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.22, duration: 0.68, ease: APPLE_EASE }}
              className="lg:col-span-4 lg:justify-self-end w-full max-w-md"
            >
              <GlowGlassCard className="apple-glass-strong arch-frame rounded-3xl p-6 space-y-3.5">
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-400">
                  <span className="text-[#FF6B47] font-semibold">
                    {activeSlide.code}
                  </span>
                  <span>
                    0{activeIdx + 1} / 0{HERO_FEATURED_SLIDES.length}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.projectId}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.34, ease: APPLE_EASE }}
                    className="space-y-2.5"
                  >
                    <div>
                      <h2 className="font-display text-xl font-bold text-white tracking-tight">
                        {activeSlide.title}
                      </h2>
                      <p className="text-xs text-zinc-300 mt-0.5">
                        {activeSlide.location}
                      </p>
                    </div>

                    <p className="text-xs text-zinc-400 leading-relaxed min-h-[36px]">
                      {activeSlide.tagline}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ x: 2 }}
                    onClick={() => onOpenProject(activeSlide.projectId)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FF6B47] transition-colors cursor-pointer"
                  >
                    Open Project Page
                    <ArrowUpRight size={14} />
                  </motion.button>

                  <div className="flex items-center gap-1.5">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => onStep(-1)}
                      aria-label="Previous project slide"
                      className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-zinc-200 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={14} />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={onTogglePlay}
                      aria-label={
                        isPlaying ? 'Pause slideshow' : 'Play slideshow'
                      }
                      className="inline-flex items-center gap-1 px-2.5 h-7 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-mono text-zinc-200 transition-colors cursor-pointer"
                    >
                      {isPlaying ? <Pause size={11} /> : <Play size={11} />}
                      {isPlaying ? 'Pause' : 'Play'}
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => onStep(1)}
                      aria-label="Next project slide"
                      className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-zinc-200 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight size={14} />
                    </motion.button>
                  </div>
                </div>
              </GlowGlassCard>
            </motion.div>
          </div>

          {/* Bottom Interactive Slide Selector Strip with Synchronized Progress */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.58, ease: APPLE_EASE }}
            className="mt-10 pt-4 flex items-center gap-2.5 overflow-x-auto pb-1"
          >
            {HERO_FEATURED_SLIDES.map((slide, idx) => {
              const active = idx === activeIdx;
              return (
                <motion.button
                  key={slide.projectId}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={SPRING_SNAPPY}
                  onClick={() => onSelectSlide(idx)}
                  className={`group relative px-4 py-2.5 rounded-2xl text-left transition-colors shrink-0 cursor-pointer overflow-hidden ${
                    active
                      ? 'apple-glass-strong text-white border-[#FF6B47]/45'
                      : 'bg-black/40 hover:bg-black/60 backdrop-blur-xl border border-white/14 text-zinc-300 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-[11px] ${
                        active ? 'text-[#FF6B47] font-semibold' : 'text-zinc-500'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-semibold whitespace-nowrap">
                      {slide.title}
                    </span>
                  </div>
                  <div className="mt-1.5 h-0.5 w-full rounded-full bg-white/15 overflow-hidden">
                    {active ? (
                      <motion.div
                        key={`progress-${activeIdx}-${isPlaying}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: isPlaying ? slideDurationMs / 1000 : 0.3,
                          ease: 'linear',
                        }}
                        className="h-full origin-left bg-[#FF6B47]"
                      />
                    ) : (
                      <div className="h-full w-0 group-hover:w-full bg-white/40 transition-all duration-300" />
                    )}
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Dark Frosted Glass Studio Credentials Bar with Staggered Reveal */}
      <div className="apple-glass-strong border-y border-white/10">
        <StaggerContainer
          stagger={0.08}
          className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {STUDIO_METRICS.map((item) => (
            <StaggerItem
              key={item.label}
              className="lg:border-l border-white/10 first:border-l-0 lg:pl-6 first:pl-0"
            >
              <p className="font-mono text-lg sm:text-xl font-semibold text-white tracking-tight">
                {item.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-zinc-200">
                {item.label}
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-400">{item.detail}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
