import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONTACT } from '../data/siteData';
import { ARCH_EASE, ScrollProgressRule } from './MotionPrimitives';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onBookCall: () => void;
}

const NAV_LINKS = [
  { label: 'Residences', id: 'residences' },
  { label: 'Enclaves', id: 'enclaves' },
  { label: 'Advisory', id: 'about' },
];

export function Navbar({ onNavigate, onBookCall }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-300 backdrop-blur-md ${
        scrolled
          ? 'border-[#0C0D10]/12 bg-[#EEF2F7]/90'
          : 'border-[#0C0D10]/8 bg-[#F4F6FA]/78'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1380px] items-center justify-between gap-8 px-5 md:px-10 lg:px-12">
        {/* Zone 1: Brand Wordmark + Tiny Live Demo Site Badge directly beneath */}
        <div className="flex shrink-0 flex-col justify-center">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLink('top');
            }}
            className="group flex flex-col items-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0D10] focus-visible:ring-offset-2"
          >
            <span className="whitespace-nowrap font-editorial text-[21px] font-medium leading-[1.02] tracking-[-0.015em] text-[#0C0D10] transition-opacity duration-200 group-hover:opacity-70">
              {BUSINESS_CONTACT.brand}
            </span>
            <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-2 py-0.5 text-[9px] font-mono-index font-medium uppercase tracking-[0.06em] text-[#2D333D] backdrop-blur-xs">
              <span className="relative flex h-1.5 w-1.5">
                {!prefersReduced && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span>Live Demo Site</span>
            </span>
          </a>
        </div>

        {/* Zone 2: 3 Quiet Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-10 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLink(link.id);
              }}
              className="group relative whitespace-nowrap shrink-0 py-1 text-[13px] font-medium tracking-[0.01em] text-[#3A3F4B] transition-colors duration-200 hover:text-[#0C0D10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0D10] focus-visible:ring-offset-4"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#0C0D10] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Clean Action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookCall();
            }}
            className="hidden min-h-[40px] items-center justify-center whitespace-nowrap shrink-0 bg-[#0C0D10] px-5 py-2 text-[12.5px] font-medium tracking-[0.01em] text-white transition-colors duration-200 hover:bg-[#232730] cursor-pointer sm:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0D10] focus-visible:ring-offset-2"
          >
            Book a Call
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((p) => !p)}
            className="inline-flex h-11 w-11 items-center justify-center text-[#0C0D10] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <ScrollProgressRule />

      {/* Clean Mobile Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: ARCH_EASE }}
            className="border-t border-[#0C0D10]/10 bg-[#F4F6FA]/96 px-5 py-7 backdrop-blur-md md:hidden"
          >
            <nav className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink(link.id);
                  }}
                  className="border-b border-[#0C0D10]/10 py-3.5 font-editorial text-[28px] leading-none text-[#0C0D10]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookCall();
                }}
                className="mt-6 flex min-h-[48px] w-full items-center justify-center bg-[#0C0D10] text-[13.5px] font-medium text-white cursor-pointer"
              >
                Book a Call
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
