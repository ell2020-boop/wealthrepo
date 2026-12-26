import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Code2, X } from 'lucide-react';
import { ARCH_EASE } from './MotionPrimitives';

const CREATOR_INFO = {
  name: 'Fortune Allwell',
  email: 'fortuneallwell2020@gmail.com',
  portfolioUrl: 'https://Fortuneallwellportfolio.vercel.app',
} as const;

const MAILTO_HREF = `mailto:${CREATOR_INFO.email}?subject=${encodeURIComponent(
  'Website inquiry (from Killingsworth Homes site)'
)}&body=${encodeURIComponent(
  'Hi Fortune,\n\nI saw the Killingsworth Homes website and would like to discuss building a website for my business.\n'
)}`;

export function BuiltByBadge() {
  const [isReady, setIsReady] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isContactVisible, setIsContactVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  // Fade in 3 seconds after the page loads
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsReady(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  // Hide the badge while the contact section is visible on screen
  useEffect(() => {
    const contactEl = document.getElementById('contact');
    if (!contactEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsContactVisible(entry.isIntersecting);
          if (entry.isIntersecting) {
            setIsExpanded(false);
          }
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(contactEl);
    return () => observer.disconnect();
  }, []);

  // Close expanded card on Escape or outside tap/click
  useEffect(() => {
    if (!isExpanded) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsExpanded(false);
        pillRef.current?.focus();
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsExpanded(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isExpanded]);

  const shouldShow = isReady && !isContactVisible;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          ref={containerRef}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.45, ease: ARCH_EASE }}
          className="fixed bottom-[12px] left-[12px] z-40 origin-bottom-left"
        >
          <AnimatePresence mode="wait" initial={false}>
            {!isExpanded ? (
              <motion.button
                key="collapsed-pill"
                ref={pillRef}
                type="button"
                aria-label={`Built by ${CREATOR_INFO.name}. Open developer contact card`}
                aria-expanded={false}
                onClick={() => setIsExpanded(true)}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 0.94, y: 4 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.94, y: 4 }
                }
                transition={{ duration: 0.24, ease: ARCH_EASE }}
                className="inline-flex items-center gap-0 min-[340px]:gap-[6px] rounded-full border border-black/15 bg-gradient-to-r from-[#F8FAFD]/92 via-[#DFE5EF]/92 to-[#C8D1DF]/92 px-[12px] py-[7px] text-[12px] font-medium leading-none text-[#111111] shadow-[0_10px_28px_-8px_rgba(17,17,17,0.32)] backdrop-blur-md transition-all duration-200 hover:from-[#FFFFFF] hover:to-[#D4DCE8] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
              >
                <Code2
                  size={14}
                  className="h-[14px] w-[14px] shrink-0"
                  aria-hidden="true"
                />
                <span className="hidden min-[340px]:inline whitespace-nowrap">
                  Built by {CREATOR_INFO.name}
                </span>
              </motion.button>
            ) : (
              <motion.div
                key="expanded-card"
                role="dialog"
                aria-label={`Contact ${CREATOR_INFO.name}`}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 0.92, y: 6 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.92, y: 6 }
                }
                transition={{ duration: 0.28, ease: ARCH_EASE }}
                className="w-[215px] origin-bottom-left rounded-[12px] border border-black/15 bg-gradient-to-br from-[#F8FAFD] via-[#DCE3ED] to-[#C2CBD9] p-[12px] text-[#111111] shadow-[0_20px_48px_-14px_rgba(17,17,17,0.38)] backdrop-blur-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[13px] font-medium leading-[1.35] text-[#111111]">
                    Want a website like this for your business?
                  </p>
                  <button
                    type="button"
                    aria-label="Close developer card"
                    onClick={() => setIsExpanded(false)}
                    className="-m-1 inline-flex shrink-0 items-center justify-center rounded-[6px] p-1 text-[#3B404C] transition-colors hover:text-[#111111] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                  >
                    <X
                      size={14}
                      className="h-[14px] w-[14px]"
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div className="mt-[10px] flex flex-col gap-[6px]">
                  <a
                    href={MAILTO_HREF}
                    className="flex w-full items-center justify-center rounded-[8px] bg-[#111111] p-[8px] text-center text-[12px] font-medium leading-none text-white transition-colors duration-150 hover:bg-[#2A2A2A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-1"
                  >
                    Email me
                  </a>
                  <a
                    href={CREATOR_INFO.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center rounded-[8px] border border-black/25 bg-white/45 p-[8px] text-center text-[12px] font-medium leading-none text-[#111111] transition-colors duration-150 hover:bg-white/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-1"
                  >
                    View my work
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
