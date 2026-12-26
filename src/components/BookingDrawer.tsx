import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Phone, X } from 'lucide-react';
import { BUSINESS_CONTACT, FLORIDA_MARKETS } from '../data/siteData';
import { ARCH_EASE } from './MotionPrimitives';

interface BookingDrawerProps {
  isOpen: boolean;
  initialSubject?: string;
  initialMarket?: string;
  onClose: () => void;
}

const INTENTS = [
  'Buying a Home',
  'Selling a Home',
  'Off-Market Sourcing',
  'Valuation Review',
] as const;

const TIMINGS = [
  'This Week',
  'Next Week',
  'Morning Call',
  'Afternoon Tour',
] as const;

export function BookingDrawer({
  isOpen,
  initialSubject,
  initialMarket,
  onClose,
}: BookingDrawerProps) {
  const prefersReduced = useReducedMotion();
  const [intent, setIntent] = useState<string>(INTENTS[0]);
  const [market, setMarket] = useState<string>(
    initialMarket || FLORIDA_MARKETS[0]
  );
  const [timing, setTiming] = useState<string>(TIMINGS[0]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialMarket) {
      setMarket(initialMarket);
    }
    setCopied(false);
  }, [initialMarket, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  const subjectLine = initialSubject
    ? `${initialSubject} — ${BUSINESS_CONTACT.brand}`
    : `${intent} Inquiry (${market}) — ${BUSINESS_CONTACT.brand}`;

  const briefText = `Hi Shaunda,\n\nI would like to schedule a private conversation regarding ${intent.toLowerCase()}${
    initialSubject ? ` (${initialSubject})` : ''
  }.\n\n• Preferred Florida market: ${market}\n• Preferred timing: ${timing}\n\nLooking forward to connecting directly.`;

  const mailtoHref = `mailto:${BUSINESS_CONTACT.directEmail}?subject=${encodeURIComponent(
    subjectLine
  )}&body=${encodeURIComponent(briefText)}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${BUSINESS_CONTACT.directEmail}\nSubject: ${subjectLine}\n\n${briefText}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: ARCH_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0C0D10]/55 backdrop-blur-[3px]"
          />

          {/* Sharp Slide-Over Private Briefing Panel */}
          <motion.aside
            initial={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReduced ? { opacity: 1 } : { x: '0%' }}
            exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.48, ease: ARCH_EASE }}
            className="relative z-10 flex h-full w-full max-w-[520px] flex-col overflow-y-auto border-l border-[#0C0D10]/14 bg-[#F2F5F9] text-[#0C0D10]"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#0C0D10]/12 bg-[#F2F5F9]/92 px-6 py-4 backdrop-blur-md md:px-8">
              <span className="font-mono-index text-[11.5px] uppercase tracking-[0.06em] text-[#5B6270]">
                Private Briefing
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close consultation drawer"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#0C0D10]/16 text-[#0C0D10] transition-colors hover:bg-[#0C0D10] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between px-6 py-8 md:px-8">
              <div>
                <h2
                  id="booking-drawer-title"
                  className="editorial-display text-[clamp(2rem,3.6vw,2.75rem)] font-normal leading-[1.04] text-[#0C0D10]"
                >
                  Prepare a <em className="italic">direct</em> intro call
                </h2>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-[#4E5563]">
                  Select your focus below. We compose a ready-to-send email
                  directly to {BUSINESS_CONTACT.advisor}.
                </p>

                {/* Step 1: Intent */}
                <div className="mt-8">
                  <span className="block font-mono-index text-[11px] uppercase tracking-[0.06em] text-[#5B6270]">
                    01 · Focus
                  </span>
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {INTENTS.map((item) => {
                      const active = intent === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setIntent(item)}
                          className={`min-h-[44px] border px-3.5 py-2 text-left text-[13px] font-medium transition-colors duration-200 cursor-pointer ${
                            active
                              ? 'border-[#0C0D10] bg-[#0C0D10] text-white'
                              : 'border-[#0C0D10]/16 bg-transparent text-[#0C0D10] hover:border-[#0C0D10]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Market */}
                <div className="mt-7">
                  <span className="block font-mono-index text-[11px] uppercase tracking-[0.06em] text-[#5B6270]">
                    02 · Florida Market
                  </span>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {FLORIDA_MARKETS.map((item) => {
                      const active = market === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setMarket(item)}
                          className={`min-h-[44px] border px-3.5 py-2 text-left text-[13px] font-medium transition-colors duration-200 cursor-pointer ${
                            active
                              ? 'border-[#0C0D10] bg-[#0C0D10] text-white'
                              : 'border-[#0C0D10]/16 bg-transparent text-[#0C0D10] hover:border-[#0C0D10]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Timing */}
                <div className="mt-7">
                  <span className="block font-mono-index text-[11px] uppercase tracking-[0.06em] text-[#5B6270]">
                    03 · Timing
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {TIMINGS.map((item) => {
                      const active = timing === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTiming(item)}
                          className={`min-h-[40px] border px-4 py-1.5 text-[12.5px] font-medium transition-colors duration-200 cursor-pointer ${
                            active
                              ? 'border-[#0C0D10] bg-[#0C0D10] text-white'
                              : 'border-[#0C0D10]/16 bg-transparent text-[#0C0D10] hover:border-[#0C0D10]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-10 border-t border-[#0C0D10]/12 pt-6">
                <a
                  href={mailtoHref}
                  className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-[#0C0D10] px-6 py-3 text-[14px] font-medium tracking-[0.01em] text-white transition-colors hover:bg-[#232730]"
                >
                  <span>Open Email to {BUSINESS_CONTACT.advisor.split(' ')[0]}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.6}
                  />
                </a>

                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#0C0D10]/18 px-4 py-2 text-[13px] font-medium text-[#0C0D10] transition-colors hover:bg-[#0C0D10] hover:text-white cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Brief Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>

                  <a
                    href={BUSINESS_CONTACT.phoneHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#0C0D10]/18 px-4 py-2 font-mono-index text-[12.5px] font-medium text-[#0C0D10] transition-colors hover:bg-[#0C0D10] hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>{BUSINESS_CONTACT.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
