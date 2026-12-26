import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { BUSINESS_CONTACT, TESTIMONIALS } from '../data/siteData';
import {
  ARCH_EASE,
  DrawRule,
  MaskReveal,
  SubtleMagnetic,
} from './MotionPrimitives';

interface FooterConsultationProps {
  onOpenBooking: () => void;
}

const QUOTE_INTERVAL_MS = 7000;
const MAILTO_HREF = `mailto:${BUSINESS_CONTACT.consultationEmail}?subject=${encodeURIComponent(
  'Private Real Estate Consultation — Killingsworth Homes'
)}`;

export function FooterConsultation({ onOpenBooking }: FooterConsultationProps) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const prefersReduced = useReducedMotion();

  const currentQuote = TESTIMONIALS[quoteIdx];

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setQuoteIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, QUOTE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [prefersReduced, quoteIdx]);

  const handlePrev = () => {
    setDirection(-1);
    setQuoteIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setDirection(1);
    setQuoteIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <footer>
      {/* Client Words — Quiet Monumental Pull Quotes on Liquid Silver */}
      <section id="voices" className="py-20 md:py-28">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="flex h-full flex-col justify-between lg:col-span-4">
              <div>
                <p className="font-mono-index text-[11px] uppercase tracking-[0.08em] text-[#5B6270]">
                  Client Words
                </p>
                <h2 className="editorial-display mt-3 text-[clamp(2.1rem,3vw,2.85rem)] font-normal leading-[1.06] text-[#0C0D10]">
                  <MaskReveal>
                    Trusted by buyers &amp; <em className="italic">sellers</em>{' '}
                    statewide
                  </MaskReveal>
                </h2>
              </div>

              <div className="mt-8">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="inline-flex h-11 w-11 items-center justify-center border border-[#0C0D10]/20 text-[#0C0D10] transition-colors hover:border-[#0C0D10] hover:bg-[#0C0D10] hover:text-white cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="inline-flex h-11 w-11 items-center justify-center border border-[#0C0D10]/20 text-[#0C0D10] transition-colors hover:border-[#0C0D10] hover:bg-[#0C0D10] hover:text-white cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <span className="ml-2 font-mono-index text-[11.5px] text-[#5B6270] tabular-nums">
                    {String(quoteIdx + 1).padStart(2, '0')} /{' '}
                    {String(TESTIMONIALS.length).padStart(2, '0')}
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-4 h-px w-36 overflow-hidden bg-[#0C0D10]/16"
                >
                  {prefersReduced ? (
                    <div
                      className="h-full bg-[#0C0D10]"
                      style={{
                        width: `${((quoteIdx + 1) / TESTIMONIALS.length) * 100}%`,
                      }}
                    />
                  ) : (
                    <motion.div
                      key={quoteIdx}
                      className="h-full origin-left bg-[#0C0D10]"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: QUOTE_INTERVAL_MS / 1000,
                        ease: 'linear',
                      }}
                    />
                  )}
                </div>
              </div>
            </div>

            <div className="flex min-h-[210px] flex-col justify-between overflow-hidden lg:col-span-7 lg:col-start-6">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.blockquote
                  key={currentQuote.id}
                  custom={direction}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, x: direction * 24 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * -24 }
                  }
                  transition={{ duration: 0.45, ease: ARCH_EASE }}
                  className="flex flex-col justify-between will-change-transform"
                >
                  <p className="font-editorial text-[clamp(1.75rem,3vw,2.6rem)] italic font-normal leading-[1.24] tracking-[-0.015em] text-[#0C0D10]">
                    &ldquo;{currentQuote.quote}&rdquo;
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px]">
                    <span className="font-medium text-[#0C0D10]">
                      {currentQuote.author}
                    </span>
                    <span aria-hidden="true" className="text-[#5B6270]">
                      ·
                    </span>
                    <span className="text-[#4E5563]">{currentQuote.context}</span>
                  </div>
                </motion.blockquote>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Edge-to-Edge Obsidian Closing Consultation Chapter */}
      <div
        id="contact"
        className="obsidian-surface w-full pt-24 pb-12 text-white md:pt-32 md:pb-14"
      >
        <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-12">
          <div className="flex flex-col items-center text-center">
            <p className="font-mono-index text-[11px] uppercase tracking-[0.08em] text-white/60">
              Direct Consultation
            </p>

            <h2 className="editorial-display mt-5 max-w-4xl text-[clamp(2.9rem,6.6vw,5.8rem)] font-normal leading-[0.95] text-white">
              <MaskReveal>
                Thinking of making <em className="italic text-[#CFD9E8]">a move?</em>
              </MaskReveal>
            </h2>

            <p className="mt-6 max-w-[50ch] text-[15.5px] leading-[1.68] text-white/75">
              Whether acquiring quietly off-market or preparing a Florida
              residence for launch, reach Shaunda directly for a private
              conversation.
            </p>

            {/* Big Centered Request Consultation Button Leading to fortuneallwell066@gmail.com */}
            <div className="mt-12 flex flex-col items-center gap-5">
              <SubtleMagnetic
                href={MAILTO_HREF}
                strength={0.14}
                className="group inline-flex min-h-[62px] items-center justify-center gap-3 bg-white px-11 py-4 text-[15px] font-medium tracking-[0.01em] text-[#0C0D10] transition-colors duration-200 hover:bg-[#E4E9F0] md:min-h-[68px] md:px-14 md:text-[16px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#0C0D10]"
              >
                <span>Request Consultation</span>
                <ArrowUpRight
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </SubtleMagnetic>

              <button
                type="button"
                onClick={onOpenBooking}
                className="group relative inline-flex items-center py-1 text-[13px] font-medium text-white/75 transition-colors hover:text-white cursor-pointer"
              >
                <span>Or prepare a quick call brief</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-px bg-white/45 transition-transform duration-300 group-hover:scale-x-75"
                />
              </button>
            </div>

            {/* Direct Contact Details (preserving shaundakillingsworth@gmail.com) */}
            <div className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px] text-white/60">
              <a
                href={BUSINESS_CONTACT.phoneHref}
                className="font-mono-index text-white transition-opacity hover:opacity-75"
              >
                {BUSINESS_CONTACT.phoneDisplay}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${BUSINESS_CONTACT.directEmail}?subject=${encodeURIComponent(
                  'Private Real Estate Consultation — Killingsworth Homes'
                )}`}
                className="text-white transition-opacity hover:opacity-75"
              >
                {BUSINESS_CONTACT.directEmail}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={BUSINESS_CONTACT.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                Instagram · {BUSINESS_CONTACT.instagramHandle}
              </a>
            </div>
          </div>

          <DrawRule dark className="mt-20" />

          {/* Quiet Brokerage License & Copyright Line */}
          <div className="mt-7 flex flex-col gap-3 text-[12px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()} {BUSINESS_CONTACT.brand} · Florida
            </span>
            <span>{BUSINESS_CONTACT.license}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
