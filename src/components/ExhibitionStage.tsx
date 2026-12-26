import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PropertyItem, SHOWCASE_RESIDENCES } from '../data/siteData';
import { ARCH_EASE } from './MotionPrimitives';

interface ExhibitionStageProps {
  onSelectProperty: (property: PropertyItem) => void;
}

/**
 * Full-bleed obsidian monograph chapter that pins on desktop and smoothly
 * cross-fades three flagship Florida residences with gentle optical zoom.
 * Zero rounded boxes, zero shimmer gimmicks—pure gallery photography and type.
 */
export function ExhibitionStage({ onSelectProperty }: ExhibitionStageProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const count = SHOWCASE_RESIDENCES.length;
    const next = Math.min(count - 1, Math.max(0, Math.floor(v * count)));
    if (next !== activeIdx) setActiveIdx(next);
  });

  const barScale = useTransform(smooth, [0, 1], [0, 1]);
  const activeHome = SHOWCASE_RESIDENCES[activeIdx] || SHOWCASE_RESIDENCES[0];

  return (
    <section className="obsidian-surface relative w-full text-white">
      {/* Desktop Pinned Edge-to-Edge Exhibition */}
      <div
        ref={runwayRef}
        className={`relative hidden lg:block ${prefersReduced ? 'h-auto py-24' : 'h-[280vh]'}`}
      >
        <div
          className={`${
            prefersReduced
              ? 'mx-auto max-w-[1380px] px-12'
              : 'sticky top-[68px] flex h-[calc(100svh-68px)] w-full flex-col justify-between overflow-hidden'
          }`}
        >
          {/* Full-Bleed Cross-Fading Plates */}
          {!prefersReduced && (
            <div className="absolute inset-0">
              {SHOWCASE_RESIDENCES.map((home, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <motion.div
                    key={home.id}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1.0 : 1.06,
                    }}
                    transition={{ duration: 0.9, ease: ARCH_EASE }}
                    className="absolute inset-0 will-change-[transform,opacity]"
                    style={{ pointerEvents: isActive ? 'auto' : 'none' }}
                  >
                    <img
                      src={home.images[0]}
                      alt={`${home.title} in ${home.neighborhood}`}
                      loading="eager"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A0B0E]/88 via-[#0A0B0E]/20 to-[#0A0B0E]/54"
                    />
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Top Bar */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1380px] items-center justify-between px-12 pt-9">
            <span className="font-mono-index text-[11px] uppercase tracking-[0.08em] text-white/75">
              Monograph Selection · 0{activeIdx + 1} / 0{SHOWCASE_RESIDENCES.length}
            </span>

            <div className="flex items-center gap-6">
              {SHOWCASE_RESIDENCES.map((home, idx) => (
                <span
                  key={home.id}
                  className={`text-[12px] transition-colors duration-300 ${
                    idx === activeIdx ? 'text-white' : 'text-white/40'
                  }`}
                >
                  {home.neighborhood.split(' ')[0]}
                </span>
              ))}
              <div className="h-px w-24 overflow-hidden bg-white/20">
                <motion.div
                  style={{ scaleX: barScale }}
                  className="h-full w-full origin-left bg-white"
                />
              </div>
            </div>
          </div>

          {/* Bottom Editorial Readout */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1380px] items-end justify-between gap-12 px-12 pb-12">
            <div className="max-w-2xl">
              <motion.p
                key={activeHome.id + '-loc'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: ARCH_EASE }}
                className="font-mono-index text-[11.5px] uppercase tracking-[0.06em] text-white/75"
              >
                {activeHome.neighborhood}, {activeHome.city} · {activeHome.price}
              </motion.p>
              <motion.h2
                key={activeHome.id + '-title'}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: ARCH_EASE }}
                className="editorial-display mt-3 text-[clamp(3.2rem,5.4vw,5.1rem)] font-normal leading-[0.95] text-white"
              >
                {activeHome.title}
              </motion.h2>
              <motion.p
                key={activeHome.id + '-note'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: ARCH_EASE }}
                className="mt-4 max-w-[50ch] text-[15px] leading-[1.65] text-white/80"
              >
                {activeHome.architecturalNote}
              </motion.p>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-5">
              <p className="font-editorial italic text-[19px] text-white/90">
                {activeHome.materialPalette}
              </p>
              <button
                type="button"
                onClick={() => onSelectProperty(activeHome)}
                className="group inline-flex min-h-[46px] items-center gap-2.5 border border-white/40 px-7 py-2.5 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-white hover:text-[#0C0D10] cursor-pointer"
              >
                <span>Open Residence Dossier</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Editorial Full-Bleed Sequence */}
      <div className="px-5 py-20 md:px-10 lg:hidden">
        <p className="font-mono-index text-[11px] uppercase tracking-[0.08em] text-white/65">
          Monograph Selection
        </p>
        <div className="mt-8 space-y-14">
          {SHOWCASE_RESIDENCES.map((home, idx) => (
            <button
              key={home.id}
              type="button"
              onClick={() => onSelectProperty(home)}
              className="group block w-full text-left cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1D24]">
                <img
                  src={home.images[0]}
                  alt={`${home.title} in ${home.neighborhood}`}
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-white/15 pb-4">
                <div>
                  <span className="font-mono-index text-[11px] text-white/60">
                    0{idx + 1} · {home.neighborhood}
                  </span>
                  <h3 className="mt-1 font-editorial text-[30px] leading-[1.05] text-white">
                    {home.title}
                  </h3>
                </div>
                <span className="font-mono-index text-[14px] text-white shrink-0">
                  {home.price}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
