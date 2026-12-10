import React from 'react';
import { HERO_FEATURED_SLIDES, PORTFOLIO_PROJECTS } from '../data/companyData';

interface AmbientProjectSlideshowProps {
  activeSlideIndex: number;
  activeProjectId?: string | null;
  isPlaying?: boolean;
}

/**
 * Full-viewport fixed architectural project slideshow driven directly by the
 * front-page hero slideshow, rendered crisply across the entire website with
 * measured dark shades so frosted dark-glass boxes pop elegantly off the canvas.
 */
export const AmbientProjectSlideshow: React.FC<AmbientProjectSlideshowProps> = ({
  activeSlideIndex,
  activeProjectId = null,
  isPlaying = true,
}) => {
  const activeProjectOverride = activeProjectId
    ? PORTFOLIO_PROJECTS.find((p) => p.id === activeProjectId)
    : null;

  const overrideSrc = activeProjectOverride
    ? activeProjectOverride.heroBackdropImage || activeProjectOverride.coverImage
    : null;

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden bg-[#06080D] pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Crisp full-bleed front-page project slideshow spanning the entire website */}
      {HERO_FEATURED_SLIDES.map((slide, index) => {
        const isActive = !overrideSrc && index === activeSlideIndex;
        return (
          <div
            key={slide.projectId}
            className={`absolute inset-0 transition-opacity duration-[1300ms] ease-out ${
              isActive ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className={`w-full h-full ${
                isActive && isPlaying ? 'animate-kenburns' : ''
              }`}
            >
              <img
                src={slide.src}
                alt=""
                referrerPolicy="no-referrer"
                loading={index === 0 ? 'eager' : 'lazy'}
                className="w-full h-full object-cover object-center brightness-[0.82] contrast-[1.06] saturate-[1.08]"
              />
            </div>
          </div>
        );
      })}

      {/* Dedicated building backdrop when viewing an individual project detail page */}
      {overrideSrc && (
        <div className="absolute inset-0 transition-opacity duration-[1000ms] ease-out opacity-100">
          <div className="w-full h-full animate-kenburns">
            <img
              src={overrideSrc}
              alt=""
              referrerPolicy="no-referrer"
              loading="eager"
              className="w-full h-full object-cover object-center brightness-[0.80] contrast-[1.06] saturate-[1.08]"
            />
          </div>
        </div>
      )}

      {/* Measured dark architectural shades keeping photography sharp while guaranteeing foreground legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(6, 8, 13, 0.56) 0%, rgba(7, 10, 16, 0.42) 38%, rgba(6, 9, 15, 0.50) 74%, rgba(5, 7, 12, 0.70) 100%)',
        }}
      />

      {/* Directional left-to-right readability shade matching hero typography flow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(6, 8, 13, 0.52) 0%, rgba(6, 8, 13, 0.22) 52%, rgba(6, 8, 13, 0.14) 100%)',
        }}
      />

      {/* Subtle architectural vignette framing edges so glass boxes pop toward the viewer */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 35%, rgba(6, 8, 14, 0.04) 0%, rgba(6, 8, 14, 0.34) 68%, rgba(4, 6, 10, 0.66) 100%)',
        }}
      />

      {/* Architectural blueprint coordinate grid & hairline drafting datum */}
      <div className="absolute inset-0 arch-backdrop-grid opacity-80" />
      <div className="hidden xl:block absolute inset-y-0 left-7 w-px bg-gradient-to-b from-transparent via-white/12 to-transparent" />
      <div className="hidden xl:block absolute inset-y-0 right-7 w-px bg-gradient-to-b from-transparent via-white/12 to-transparent" />

      {/* Soft warm architectural terracotta & twilight rim washes */}
      <div
        className="absolute -top-32 -left-24 w-[50vw] h-[50vw] max-w-[640px] max-h-[640px] rounded-full opacity-20 blur-3xl animate-ambient-a"
        style={{
          background:
            'radial-gradient(circle, rgba(217,74,39,0.36) 0%, rgba(217,74,39,0) 70%)',
        }}
      />
      <div
        className="absolute -bottom-36 -right-24 w-[55vw] h-[55vw] max-w-[680px] max-h-[680px] rounded-full opacity-18 blur-3xl animate-ambient-b"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.24) 0%, rgba(15,23,42,0) 70%)',
        }}
      />
    </div>
  );
};
