import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

/**
 * Top spring scroll progress indicator.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#011F4B] via-[#06C1A6] to-[#2AE8C8] pointer-events-none"
    />
  );
};

/**
 * Staggered word-by-word masked clip reveal for hero & section headlines.
 */
export const WordReveal: React.FC<{
  text: string;
  className?: string;
  delayOffset?: number;
}> = ({ text, className, delayOffset = 0 }) => {
  const words = text.split(' ').filter(Boolean);
  return (
    <span className={cn('inline', className)}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em] mr-[0.26em] last:mr-0"
        >
          <motion.span
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.58,
              delay: delayOffset + idx * 0.045,
              ease: EASE_EDITORIAL,
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Smooth viewport entrance reveal.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className,
  delay = 0,
  y = 20,
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.55, delay, ease: EASE_EDITORIAL }}
    className={className}
  >
    {children}
  </motion.div>
);

/**
 * 3D cursor-reactive perspective tilt wrapper for hero visual showcases.
 */
export const TiltStage: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 24,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 1200 }}
      className={className}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Interactive spotlight & spring-lift card.
 */
export const InteractiveCard: React.FC<
  React.HTMLAttributes<HTMLDivElement> & {
    children: React.ReactNode;
    dark?: boolean;
  }
> = ({ children, className, dark = false }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        'relative overflow-hidden rounded-2xl transition-shadow duration-300',
        dark
          ? 'border border-white/12 bg-white/[0.04] hover:border-[#06C1A6]/50'
          : 'border border-[#011F4B]/10 bg-white shadow-[0_4px_20px_-8px_rgba(1,31,75,0.08)] hover:border-[#06C1A6]/55 hover:shadow-[0_24px_48px_-18px_rgba(1,31,75,0.16)]',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, ${
            dark ? 'rgba(6,193,166,0.16)' : 'rgba(6,193,166,0.11)'
          }, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};

/**
 * Infinite kinetic ticker strip.
 */
export const TickerStrip: React.FC<{ items: string[] }> = ({ items }) => {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-[#011F4B]/10 bg-white py-4 select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent"
      />
      <div className="animate-veralica-ticker items-center gap-9">
        {doubled.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-9 shrink-0">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#011F4B]/70">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#06C1A6]" />
          </div>
        ))}
      </div>
    </div>
  );
};

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  metricLabel?: string;
  metricValue?: string;
  children?: React.ReactNode;
}

/**
 * Rich animated architectural header for inner pages (Blog, Services, Products, Work, About).
 */
export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  metricLabel = 'Veralica Standard',
  metricValue = 'Strategy · Craft · SaaS',
  children,
}) => (
  <section className="relative overflow-hidden bg-hero-mesh border-b border-[#011F4B]/10 pt-14 pb-16 sm:pt-20 sm:pb-20">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-75"
    />
    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8 space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            className="inline-flex items-center gap-2 rounded-full border border-[#011F4B]/12 bg-white/90 px-3.5 py-1.5 shadow-2xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#06C1A6]" />
            <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#011F4B]">
              {eyebrow}
            </span>
          </motion.div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-[-0.03em] leading-[1.07] text-[#011F4B]">
            <WordReveal text={title} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE_EDITORIAL }}
            className="text-base sm:text-lg leading-relaxed text-[#0B1220]/68 max-w-2xl"
          >
            {subtitle}
          </motion.p>

          {children && <div className="pt-1">{children}</div>}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: EASE_EDITORIAL }}
          className="lg:col-span-4 lg:flex lg:justify-end"
        >
          <div className="inline-flex flex-col rounded-2xl border border-[#011F4B]/10 bg-white/90 backdrop-blur-md px-6 py-4 shadow-[0_14px_34px_-16px_rgba(1,31,75,0.16)]">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#06C1A6]">
              {metricLabel}
            </span>
            <span className="mt-1 font-display text-base font-bold text-[#011F4B]">
              {metricValue}
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);
