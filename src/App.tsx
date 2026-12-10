import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { AmbientProjectSlideshow } from './components/AmbientProjectSlideshow';
import { Navbar } from './components/Navbar';
import { LivelyHeroSection } from './components/LivelyHeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { FloorPlansSection } from './components/FloorPlansSection';
import { EmployeeDirectorySection } from './components/EmployeeDirectorySection';
import { AppliancesSection } from './components/AppliancesSection';
import { LeadershipAndCardSection } from './components/LeadershipAndCardSection';
import { ConsultationSection } from './components/ConsultationSection';
import { Footer } from './components/Footer';
import {
  APPLE_EASE,
  ArchitecturalPlateDivider,
  BackToTopButton,
  GlowGlassCard,
  Reveal,
  ScrollProgressBar,
  StaggerContainer,
  StaggerItem,
} from './components/MotionPrimitives';
import {
  CAPABILITIES,
  HERO_FEATURED_SLIDES,
  PORTFOLIO_PROJECTS,
} from './data/companyData';

const SLIDE_DURATION_MS = 6000;

function parseHashRoute(): {
  projectId: string | null;
  focus: 'overview' | 'floor-plans';
} {
  const hash = window.location.hash;
  if (hash.startsWith('#project/')) {
    const rest = hash.slice('#project/'.length);
    const [id, sub] = rest.split('/');
    if (PORTFOLIO_PROJECTS.some((p) => p.id === id)) {
      return {
        projectId: id,
        focus: sub === 'plans' ? 'floor-plans' : 'overview',
      };
    }
  }
  return { projectId: null, focus: 'overview' };
}

export default function App() {
  const initialRoute = parseHashRoute();
  const [prefilledSubject, setPrefilledSubject] = useState<string>('');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(
    initialRoute.projectId
  );
  const [heroSlideIdx, setHeroSlideIdx] = useState<number>(0);
  const [heroIsPlaying, setHeroIsPlaying] = useState<boolean>(true);
  const [projectFocusSection, setProjectFocusSection] = useState<
    'overview' | 'floor-plans'
  >(initialRoute.focus);

  useEffect(() => {
    if (!heroIsPlaying || activeProjectId) return;
    const timer = window.setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % HERO_FEATURED_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [heroIsPlaying, activeProjectId]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setActiveProjectId(next.projectId);
      setProjectFocusSection(next.focus);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleStepSlide = (delta: number) => {
    setHeroSlideIdx(
      (prev) =>
        (prev + delta + HERO_FEATURED_SLIDES.length) %
        HERO_FEATURED_SLIDES.length
    );
  };

  const handleSelectSlide = (idx: number) => {
    setHeroSlideIdx(idx);
    setHeroIsPlaying(false);
  };

  const openProjectPage = (projectId: string, jumpToPlans = false) => {
    const focus = jumpToPlans ? 'floor-plans' : 'overview';
    setActiveProjectId(projectId);
    setProjectFocusSection(focus);
    const nextHash = jumpToPlans
      ? `#project/${projectId}/plans`
      : `#project/${projectId}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  };

  const navigateHomeSection = (href: string) => {
    const targetId = href.startsWith('#') ? href.slice(1) : href;
    if (activeProjectId) {
      setActiveProjectId(null);
      window.history.pushState(null, '', href === '#top' ? '#top' : href);
      window.setTimeout(() => {
        if (targetId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(targetId)?.scrollIntoView({
            behavior: 'smooth',
          });
        }
      }, 120);
    } else if (targetId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: 'smooth',
      });
    }
  };

  const scrollToContact = (subject?: string) => {
    if (subject) {
      setPrefilledSubject(subject);
    }
    navigateHomeSection('#contact');
  };

  const activeProject = activeProjectId
    ? PORTFOLIO_PROJECTS.find((p) => p.id === activeProjectId) ?? null
    : null;

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative min-h-screen flex flex-col text-[#F5F5F7]">
        {/* Architectural Top Scroll Progress Hairline */}
        <ScrollProgressBar />

        {/* Unified Front-Page Architectural Projects Slideshow as Whole-Website Background */}
        <AmbientProjectSlideshow
          activeSlideIndex={heroSlideIdx}
          activeProjectId={activeProjectId}
          isPlaying={heroIsPlaying}
        />

        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar
            onBookConsultation={() => scrollToContact()}
            onNavigateSection={navigateHomeSection}
          />

          <main className="flex-1">
            <AnimatePresence mode="wait">
              {activeProject ? (
                <motion.div
                  key={`project-${activeProject.id}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: APPLE_EASE }}
                >
                  <ProjectDetailPage
                    project={activeProject}
                    initialFocusSection={projectFocusSection}
                    onBackToHome={() => navigateHomeSection('#portfolio')}
                    onSelectProject={(id) => openProjectPage(id, false)}
                    onInquireProject={(title) => scrollToContact(title)}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="home-view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: APPLE_EASE }}
                >
                  {/* 1. LIVELY FULL-BLEED HERO SHOWCASE OVER UNIFIED SLIDESHOW */}
                  <LivelyHeroSection
                    activeIdx={heroSlideIdx}
                    isPlaying={heroIsPlaying}
                    slideDurationMs={SLIDE_DURATION_MS}
                    onSelectSlide={handleSelectSlide}
                    onStep={handleStepSlide}
                    onTogglePlay={() => setHeroIsPlaying((prev) => !prev)}
                    onOpenProject={(id, jumpToPlans) =>
                      openProjectPage(id, jumpToPlans)
                    }
                    onExplorePortfolio={() => navigateHomeSection('#portfolio')}
                    onBookConsultation={() => scrollToContact()}
                  />

                  <div className="pt-12 lg:pt-16">
                    <ArchitecturalPlateDivider
                      plate="Plate 01"
                      label="Practice & Engineering Scope"
                      coordinate="BNBC · RAJUK Compliance"
                    />
                  </div>

                  {/* 2. CAPABILITIES & PRACTICE BENTO SECTION */}
                  <section id="practice" className="pt-8 pb-20 lg:pt-10 lg:pb-24">
                    <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
                      <Reveal className="apple-glass-strong arch-frame rounded-3xl p-6 sm:p-10 lg:p-12">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
                          <div className="lg:col-span-7">
                            <p className="text-xs font-mono tracking-wide text-[#FF6B47] font-semibold mb-2.5">
                              Multidisciplinary Practice
                            </p>
                            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-white text-balance">
                              Engineering precision paired with architectural
                              restraint
                            </h2>
                          </div>
                          <div className="lg:col-span-5">
                            <p className="text-base text-zinc-300 leading-relaxed">
                              From statutory RAJUK feasibility and pre-cast pile
                              frameworks to seafront hospitality resorts and
                              architectural home appliances, every commission is
                              governed by principal oversight.
                            </p>
                          </div>
                        </div>

                        {/* Asymmetric Bento Grid with Staggered Liquid-Glass Cards */}
                        <StaggerContainer
                          stagger={0.08}
                          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                        >
                          {CAPABILITIES.map((cap) => (
                            <StaggerItem
                              key={cap.index}
                              className={
                                cap.spanWide ? 'lg:col-span-2' : 'lg:col-span-1'
                              }
                            >
                              <GlowGlassCard className="h-full apple-glass-card rounded-2xl p-7 flex flex-col justify-between transition-colors">
                                <div>
                                  <div className="flex items-center justify-between gap-4 mb-4">
                                    <span className="font-mono text-sm font-semibold text-[#FF6B47]">
                                      {cap.index}.
                                    </span>
                                    <span className="text-xs font-mono text-zinc-400">
                                      {cap.highlightMetric}
                                    </span>
                                  </div>

                                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                                    {cap.title}
                                  </h3>

                                  <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                                    {cap.scope}
                                  </p>
                                </div>

                                <ul className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                  {cap.deliverables.map((del) => (
                                    <li
                                      key={del}
                                      className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200"
                                    >
                                      <Check
                                        size={14}
                                        className="text-[#FF6B47] shrink-0 mt-0.5"
                                      />
                                      <span>{del}</span>
                                    </li>
                                  ))}
                                </ul>
                              </GlowGlassCard>
                            </StaggerItem>
                          ))}
                        </StaggerContainer>
                      </Reveal>
                    </div>
                  </section>

                  <ArchitecturalPlateDivider
                    plate="Plate 02"
                    label="Selected Developments & Architectural Works"
                    coordinate="Residential · Coastal Hospitality"
                  />

                  {/* 3. PORTFOLIO SECTION */}
                  <PortfolioSection
                    onOpenProject={(id, jumpToPlans) =>
                      openProjectPage(id, jumpToPlans)
                    }
                  />

                  <ArchitecturalPlateDivider
                    plate="Plate 03"
                    label="Working Drawings & Floor Plan Archive"
                    coordinate="Scaled CAD & RAJUK Sheets"
                  />

                  {/* 4. BUILDING-LINKED FLOOR PLANS & TECHNICAL ARCHIVE */}
                  <FloorPlansSection
                    onOpenProject={(id, jumpToPlans) =>
                      openProjectPage(id, jumpToPlans)
                    }
                  />

                  <ArchitecturalPlateDivider
                    plate="Plate 04"
                    label="Studio Directory & Design Professionals"
                    coordinate="Planners Tower · Floor-19"
                  />

                  {/* 5. SEPARATE EMPLOYEE DETAILS SECTION */}
                  <EmployeeDirectorySection />

                  <ArchitecturalPlateDivider
                    plate="Plate 05"
                    label="Architectural Hardware & Appliances"
                    coordinate="Edifice Home Appliances"
                  />

                  {/* 6. EDIFICE HOME APPLIANCES DIVISION */}
                  <AppliancesSection
                    onSelectApplianceInquiry={(applianceName) =>
                      scrollToContact(
                        `Edifice Home Appliances — ${applianceName}`
                      )
                    }
                  />

                  <ArchitecturalPlateDivider
                    plate="Plate 06"
                    label="Principal Architect & Credentials"
                    coordinate="MIAB A-140 · BUET"
                  />

                  {/* 7. PRINCIPAL ARCHITECT & INTERACTIVE 3D VISITING CARD */}
                  <LeadershipAndCardSection />

                  <ArchitecturalPlateDivider
                    plate="Plate 07"
                    label="Commission & Landowner Consultation"
                    coordinate="Bangla Motor · Dhaka-1000"
                  />

                  {/* 8. CONSULTATION BRIEF & BANGLA MOTOR STUDIO */}
                  <ConsultationSection prefilledSubject={prefilledSubject} />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          <Footer onNavigateSection={navigateHomeSection} />
        </div>
        <BackToTopButton />
      </div>
    </MotionConfig>
  );
}
