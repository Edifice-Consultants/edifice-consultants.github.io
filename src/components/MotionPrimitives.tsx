import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  type HTMLMotionProps,
} from 'motion/react';
import { ArrowUp } from 'lucide-react';

export const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 30,
  mass: 0.85,
};

export const SPRING_GENTLE = {
  type: 'spring' as const,
  stiffness: 240,
  damping: 28,
  mass: 1,
};

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-50 origin-left bg-gradient-to-r from-[#D94A27] via-[#FF7A56] to-[#FFB39A] shadow-[0_0_12px_rgba(255,107,71,0.65)] pointer-events-none"
    />
  );
};

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number;
  y?: number;
  children: React.ReactNode;
}

export const Reveal: React.FC<RevealProps> = ({
  delay = 0,
  y = 26,
  children,
  className = '',
  ...rest
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, delay, ease: APPLE_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

interface StaggerContainerProps extends HTMLMotionProps<'div'> {
  stagger?: number;
  delayChildren?: number;
  children: React.ReactNode;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  stagger = 0.075,
  delayChildren = 0.04,
  children,
  className = '',
  ...rest
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

interface StaggerItemProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = '',
  ...rest
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 22, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.58, ease: APPLE_EASE },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

interface GlowGlassCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  lift?: boolean;
}

export const GlowGlassCard: React.FC<GlowGlassCardProps> = ({
  children,
  className = '',
  lift = true,
  onMouseMove,
  ...rest
}) => {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
    onMouseMove?.(e);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      whileHover={lift ? { y: -4, transition: SPRING_SNAPPY } : undefined}
      className={`glow-card ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

export const BackToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 18, scale: 0.88 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.88 }}
          whileHover={{ y: -3, scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          transition={SPRING_SNAPPY}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full apple-glass-strong border border-white/20 hover:border-[#FF6B47]/60 text-white hover:text-[#FF6B47] flex items-center justify-center shadow-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B47]"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

interface ArchitecturalPlateDividerProps {
  plate: string;
  label: string;
  coordinate?: string;
}

export const ArchitecturalPlateDivider: React.FC<ArchitecturalPlateDividerProps> = ({
  plate,
  label,
  coordinate = 'Dhaka · 23°44′N 90°23′E',
}) => {
  return (
    <Reveal
      y={12}
      className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-2 pb-1 pointer-events-none select-none"
      aria-hidden="true"
    >
      <div className="flex items-center gap-3 text-[11px] font-mono text-zinc-300/80">
        <span className="text-[#FF6B47] font-semibold shrink-0">+</span>
        <span className="text-zinc-200 font-medium tracking-wide shrink-0">
          {plate}
        </span>
        <span className="text-zinc-500 shrink-0">·</span>
        <span className="text-zinc-300/85 truncate">{label}</span>
        <div className="flex-1 h-px bg-gradient-to-r from-white/20 via-white/10 to-transparent" />
        <span className="hidden sm:inline text-zinc-400/80 shrink-0">
          {coordinate}
        </span>
        <span className="text-white/35 shrink-0">+</span>
      </div>
    </Reveal>
  );
};
