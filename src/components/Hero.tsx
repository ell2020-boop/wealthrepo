import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ACTIVE_LISTINGS, HERO_IMAGE, PropertyItem } from '../data/siteData';
import { ARCH_EASE, MaskReveal } from './MotionPrimitives';

interface HeroProps {
  onExploreListings: () => void;
  onScheduleTour: () => void;
  onInspectFeatured: (property: PropertyItem) => void;
}

export function Hero({
  onExploreListings,
  onScheduleTour,
  onInspectFeatured,
}: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const featured =
    ACTIVE_LISTINGS.find((p) => p.id === 'longboat-coastal-modern') ||
    ACTIVE_LISTINGS[0];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
  });

  const imgScale = useTransform(smooth, [0, 1], [1.0, 1.1]);
  const imgY = useTransform(smooth, [0, 1], ['0%', '12%']);
  const copyY = useTransform(smooth, [0, 1], ['0%', '-14%']);
  const copyOpacity = useTransform(smooth, [0, 0.78], [1, 0]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex min-h-[calc(100svh-68px)] w-full flex-col justify-between overflow-hidden bg-[#0C0D10]"
    >
      {/* Pure Unobstructed Full-Bleed Architectural Photograph */}
      <motion.div
        style={prefersReduced ? undefined : { scale: imgScale, y: imgY }}
        className="absolute inset-0 z-0 origin-center will-change-transform"
      >
        <motion.img
          src={HERO_IMAGE}
          alt="Contemporary board-formed concrete and travertine Florida coastal residence overlooking the Gulf"
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          initial={prefersReduced ? false : { scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: ARCH_EASE }}
          className="h-full w-full object-cover will-change-transform"
        />
        {/* Quiet, photographic contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0B0E]/82 via-[#0A0B0E]/18 to-[#0A0B0E]/38"
        />
      </motion.div>

      {/* Top Hairline Masthead */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pt-7 md:px-10 md:pt-10 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/20 pb-4 text-[12px] text-white/85">
          <span>Private Residential Advisory · Florida</span>
          <span className="hidden font-mono-index text-[11px] tracking-[0.04em] text-white/75 sm:inline">
            Sarasota Bay · Winter Park · Naples
          </span>
        </div>
      </div>

      {/* Bottom Monumental Editorial Anchor */}
      <motion.div
        style={prefersReduced ? undefined : { y: copyY, opacity: copyOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pt-24 pb-8 md:px-10 md:pb-12 lg:px-12 will-change-transform"
      >
        <div className="max-w-4xl">
          <h1 className="editorial-display text-[clamp(3.1rem,7.2vw,6.6rem)] font-normal leading-[0.94] text-white">
            <MaskReveal onLoad delay={0.08}>
              Architecture <em className="italic">worth</em>
            </MaskReveal>
            <MaskReveal onLoad delay={0.18}>
              holding in Florida.
            </MaskReveal>
          </h1>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.34, ease: ARCH_EASE }}
            className="mt-7 flex flex-wrap items-center gap-8"
          >
            <button
              type="button"
              onClick={onExploreListings}
              className="group inline-flex min-h-[46px] items-center gap-2.5 bg-white px-7 py-2.5 text-[13px] font-medium tracking-[0.01em] text-[#0C0D10] transition-colors duration-200 hover:bg-[#E5EAF1] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0D10]"
            >
              <span>View Curated Residences</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={onScheduleTour}
              className="group relative inline-flex min-h-[44px] items-center py-2 text-[13px] font-medium tracking-[0.01em] text-white cursor-pointer"
            >
              <span>Schedule a Private Tour</span>
              <span
                aria-hidden="true"
                className="absolute bottom-1.5 left-0 right-0 h-px bg-white/80 transition-transform duration-300 group-hover:scale-x-75"
              />
            </button>
          </motion.div>
        </div>

        {/* Single Razor-Thin Architectural Index Strip */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.48, ease: ARCH_EASE }}
          className="mt-12 flex flex-col gap-3 border-t border-white/20 pt-4 text-[12px] text-white/80 sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="max-w-[54ch]">
            Direct principal representation by Shaunda Killingsworth.
          </span>

          <button
            type="button"
            onClick={() => onInspectFeatured(featured)}
            className="group inline-flex items-center gap-3 text-left font-mono-index text-[11.5px] text-white transition-opacity hover:opacity-80 cursor-pointer"
          >
            <span className="hidden text-white/60 sm:inline">Featured:</span>
            <span>
              {featured.title} · {featured.price}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
