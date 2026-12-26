import React, { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { BUYING_STEPS, SELLING_STEPS } from '../data/siteData';
import { ARCH_EASE, DrawRule, MaskReveal } from './MotionPrimitives';

type ProcessMode = 'buying' | 'selling';

export function ProcessSection() {
  const [mode, setMode] = useState<ProcessMode>('buying');
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const steps = mode === 'buying' ? BUYING_STEPS : SELLING_STEPS;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'end 45%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      ref={sectionRef}
      id="process"
      className="py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-index text-[11px] uppercase tracking-[0.08em] text-[#5B6270]">
              Advisory Sequence
            </p>
            <h2 className="editorial-display mt-3 text-[clamp(2.4rem,4.4vw,3.9rem)] font-normal leading-[1.02] text-[#0C0D10]">
              <MaskReveal>
                How we <em className="italic">work together</em>
              </MaskReveal>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Representation workflow"
            className="inline-flex items-center gap-8 border-b border-[#0C0D10]/14"
          >
            {(
              [
                { id: 'buying', label: 'Buying with me' },
                { id: 'selling', label: 'Selling with me' },
              ] as const
            ).map((tab) => {
              const isSelected = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setMode(tab.id)}
                  className={`relative pb-3 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0D10] ${
                    isSelected
                      ? 'text-[#0C0D10]'
                      : 'text-[#5B6270] hover:text-[#0C0D10]'
                  }`}
                >
                  {tab.label}
                  {isSelected && (
                    <motion.span
                      layoutId="process-underline"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { duration: 0.45, ease: ARCH_EASE }
                      }
                      className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#0C0D10]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scroll-linked hairline timeline */}
        <div className="relative mt-10 h-px w-full bg-[#0C0D10]/14 md:mt-12">
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              style={{ scaleX: lineScale }}
              className="absolute inset-0 origin-left bg-[#0C0D10]"
            />
          )}
        </div>

        {/* Unboxed Hairline-Divided 3-Column Editorial Sequence */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: ARCH_EASE }}
            className="grid grid-cols-1 divide-y divide-[#0C0D10]/14 md:grid-cols-3 md:divide-x md:divide-y-0"
          >
            {steps.map((step, idx) => (
              <div
                key={step.index}
                className={`flex flex-col justify-between py-9 md:py-11 ${
                  idx === 0
                    ? 'md:pr-10'
                    : idx === 1
                    ? 'md:px-10'
                    : 'md:pl-10'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono-index text-[11.5px] text-[#5B6270]">
                    <span className="text-[#0C0D10]">{step.index}</span>
                    <span>{step.duration}</span>
                  </div>

                  <h3 className="mt-6 font-editorial text-[clamp(1.85rem,2.5vw,2.3rem)] font-normal leading-[1.08] text-[#0C0D10]">
                    {step.title}
                  </h3>

                  <p className="mt-3.5 text-[15px] leading-[1.68] text-[#3A3F4B]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#0C0D10]/12 pt-4">
                  <span className="block font-mono-index text-[10.5px] uppercase tracking-[0.06em] text-[#5B6270]">
                    Deliverable
                  </span>
                  <span className="mt-1 block text-[13.5px] font-medium text-[#0C0D10]">
                    {step.deliverable}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <DrawRule />
      </div>
    </section>
  );
}
