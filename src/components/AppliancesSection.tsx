import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { APPLIANCE_LINES, COMPANY_INFO } from '../data/companyData';
import {
  APPLE_EASE,
  GlowGlassCard,
  Reveal,
  SPRING_SNAPPY,
} from './MotionPrimitives';

interface AppliancesSectionProps {
  onSelectApplianceInquiry: (applianceName: string) => void;
}

export const AppliancesSection: React.FC<AppliancesSectionProps> = ({
  onSelectApplianceInquiry,
}) => {
  const [activeId, setActiveId] = useState<string>(APPLIANCE_LINES[0].id);
  const activeLine =
    APPLIANCE_LINES.find((line) => line.id === activeId) ?? APPLIANCE_LINES[0];

  return (
    <section
      id="appliances"
      className="pt-8 pb-20 lg:pt-10 lg:pb-24"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <Reveal className="apple-glass-strong arch-frame rounded-3xl p-6 sm:p-10 lg:p-12 text-white">
          {/* Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-wide text-[#FF6B47] font-semibold mb-2.5">
                Sister Engineering Division · Proprietor &amp; Designer:{' '}
                {COMPANY_INFO.principal.name}
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-white text-balance">
                Edifice Home Appliances
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Extending architectural discipline into everyday domestic
                systems. Each appliance assembly is detailed for flush millwork
                fitment, monsoon humidity resilience, and quiet mechanical
                endurance.
              </p>
            </div>
          </div>

          {/* Asymmetric Interactive Division Explorer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Selector List */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {APPLIANCE_LINES.map((line) => {
                const selected = line.id === activeId;
                return (
                  <motion.button
                    key={line.id}
                    type="button"
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.985 }}
                    transition={SPRING_SNAPPY}
                    onClick={() => setActiveId(line.id)}
                    className={`relative text-left p-5 rounded-2xl border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B47] ${
                      selected
                        ? 'bg-white/12 border-[#FF6B47] text-white shadow-[0_12px_30px_-14px_rgba(255,107,71,0.5)]'
                        : 'bg-white/[0.04] border-white/10 text-zinc-300 hover:bg-white/[0.08] hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 mb-1.5">
                      <span className="font-mono text-xs font-semibold text-[#FF6B47]">
                        {line.code}
                      </span>
                      <span className="text-xs text-zinc-400">
                        {line.category}
                      </span>
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-semibold tracking-tight">
                      {line.name}
                    </h3>
                  </motion.button>
                );
              })}
            </div>

            {/* Right Detailed Hardware Specification Sheet with Animated Crossfade */}
            <GlowGlassCard
              lift={false}
              className="lg:col-span-7 apple-glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLine.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: APPLE_EASE }}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
                      <div>
                        <p className="font-mono text-xs font-semibold text-[#FF6B47] mb-1">
                          {activeLine.code} <span aria-hidden="true">·</span>{' '}
                          {activeLine.category}
                        </p>
                        <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                          {activeLine.name}
                        </h3>
                      </div>
                    </div>

                    <div className="mt-6 space-y-4">
                      <p className="text-base text-zinc-200 leading-relaxed">
                        {activeLine.summary}
                      </p>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {activeLine.engineeringFocus}
                      </p>
                    </div>

                    {/* 4-Cell Spec Matrix */}
                    <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-white/10">
                      {activeLine.specs.map((spec, idx) => (
                        <motion.div
                          key={spec.label}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05, duration: 0.3 }}
                        >
                          <p className="text-xs text-zinc-400 mb-1">
                            {spec.label}
                          </p>
                          <p className="font-mono text-sm font-semibold text-white">
                            {spec.value}
                          </p>
                        </motion.div>
                      ))}
                    </div>

                    {/* Architectural Integration Highlight */}
                    <div className="mt-6 flex items-start gap-3 text-sm text-zinc-200">
                      <Check
                        size={16}
                        className="text-[#FF6B47] shrink-0 mt-0.5"
                      />
                      <span>{activeLine.architecturalIntegration}</span>
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-zinc-400">
                      Available for residential projects, developer supply &amp;
                      direct architectural specification.
                    </p>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      transition={SPRING_SNAPPY}
                      onClick={() => onSelectApplianceInquiry(activeLine.name)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#D94A27] hover:bg-[#B83819] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Request Appliance Specs
                      <ArrowRight size={14} />
                    </motion.button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </GlowGlassCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
