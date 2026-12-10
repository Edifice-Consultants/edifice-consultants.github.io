import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { EdificeLogo } from './EdificeLogo';
import { APPLE_EASE, SPRING_SNAPPY } from './MotionPrimitives';

interface NavbarProps {
  onBookConsultation: () => void;
  onNavigateSection: (href: string) => void;
}

const NAV_LINKS = [
  { label: 'Projects', href: '#portfolio' },
  { label: 'Floor Plans', href: '#plans' },
  { label: 'Team', href: '#employees' },
  { label: 'Appliances', href: '#appliances' },
  { label: 'Leadership', href: '#leadership' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onBookConsultation,
  onNavigateSection,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 140;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.href.slice(1));
        if (el && el.offsetTop <= scrollPos) {
          current = link.href;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigateSection(href);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: APPLE_EASE }}
      className={`sticky top-0 z-40 apple-glass-nav text-white transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_14px_40px_-14px_rgba(0,0,0,0.75)]' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <motion.a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          whileHover={{ x: 1 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B47] rounded-md group"
        >
          <motion.span
            whileHover={{ rotate: -4, scale: 1.06 }}
            transition={SPRING_SNAPPY}
            className="inline-flex"
          >
            <EdificeLogo size={28} />
          </motion.span>
          <span className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
            Edifice Consultants
          </span>
        </motion.a>

        {/* Zone 2: 5 Clean Single-Line Navigation Links with Active Spring Indicator */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative py-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B47] ${
                  isActive ? 'text-white' : 'hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={SPRING_SNAPPY}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#FF6B47]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            onClick={onBookConsultation}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-tight text-white bg-[#D94A27] hover:bg-[#B83819] transition-colors duration-150 rounded-full whitespace-nowrap shrink-0 cursor-pointer shadow-[0_6px_20px_-6px_rgba(217,74,39,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B47] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0C12]"
          >
            Book Consultation
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-zinc-200 hover:bg-white/10 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B47]"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Smooth Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: APPLE_EASE }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-[#0B0E16]/95 backdrop-blur-2xl"
          >
            <div className="px-6 py-4 space-y-2">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.25 }}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block py-2.5 text-sm font-medium text-zinc-200 hover:text-[#FF6B47] border-b border-white/10 last:border-b-0"
                >
                  {link.label}
                </motion.a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookConsultation();
                }}
                className="w-full mt-2 py-2.5 px-4 text-sm font-semibold text-white bg-[#D94A27] hover:bg-[#B83819] rounded-full transition-colors cursor-pointer"
              >
                Book Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
