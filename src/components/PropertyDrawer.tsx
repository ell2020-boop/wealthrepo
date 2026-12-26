import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { BUSINESS_CONTACT, PropertyItem } from '../data/siteData';
import { ARCH_EASE } from './MotionPrimitives';

interface PropertyDrawerProps {
  property: PropertyItem | null;
  onClose: () => void;
  onCustomizeBrief: (property: PropertyItem) => void;
}

export function PropertyDrawer({
  property,
  onClose,
  onCustomizeBrief,
}: PropertyDrawerProps) {
  const prefersReduced = useReducedMotion();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setCopied(false);
  }, [property?.id]);

  useEffect(() => {
    if (!property) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setActiveImageIdx((prev) => (prev + 1) % property.images.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveImageIdx(
          (prev) => (prev - 1 + property.images.length) % property.images.length
        );
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [property, onClose]);

  const inquiryHref = property
    ? `mailto:${BUSINESS_CONTACT.directEmail}?subject=${encodeURIComponent(
        property.status === 'For Sale'
          ? `Private Tour Request — ${property.title} (${property.city})`
          : `Off-Market Comps Inquiry — ${property.title} (${property.city})`
      )}`
    : '#';

  const handleCopySummary = async () => {
    if (!property) return;
    try {
      await navigator.clipboard.writeText(
        `${property.title} · ${property.neighborhood}, ${property.city} · ${property.price} · ${property.beds} Beds / ${property.baths} Baths · ${property.sqft}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {property && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-property-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: ARCH_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0C0D10]/55 backdrop-blur-[3px]"
          />

          {/* Sharp Museum-Grade Slide-Over Residence Dossier */}
          <motion.aside
            initial={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReduced ? { opacity: 1 } : { x: '0%' }}
            exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.5, ease: ARCH_EASE }}
            className="relative z-10 flex h-full w-full max-w-[680px] flex-col overflow-y-auto border-l border-[#0C0D10]/14 bg-[#F2F5F9] text-[#0C0D10]"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#0C0D10]/12 bg-[#F2F5F9]/92 px-6 py-4 backdrop-blur-md md:px-9">
              <div className="flex items-center gap-3 font-mono-index text-[11.5px] uppercase tracking-[0.05em] text-[#5B6270]">
                <span className="text-[#0C0D10]">{property.plate}</span>
                <span aria-hidden="true">·</span>
                <span>{property.status}</span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="hidden sm:inline">
                  {activeImageIdx + 1} / {property.images.length}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close property details"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#0C0D10]/16 text-[#0C0D10] transition-colors hover:bg-[#0C0D10] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            <div className="flex-1 px-6 py-8 md:px-9">
              {/* Architectural Plate Gallery */}
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#CBD3DF]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={property.images[activeImageIdx]}
                      src={property.images[activeImageIdx]}
                      alt={`${property.title} view ${activeImageIdx + 1}`}
                      loading="eager"
                      referrerPolicy="no-referrer"
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                      transition={{ duration: 0.42, ease: ARCH_EASE }}
                      className="absolute inset-0 h-full w-full object-cover will-change-transform"
                    />
                  </AnimatePresence>
                </div>

                {property.images.length > 1 && (
                  <div className="mt-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      {property.images.map((imgUrl, idx) => (
                        <button
                          key={imgUrl}
                          type="button"
                          onClick={() => setActiveImageIdx(idx)}
                          aria-label={`View photo ${idx + 1}`}
                          className={`relative h-14 w-20 overflow-hidden border transition-opacity cursor-pointer ${
                            idx === activeImageIdx
                              ? 'border-[#0C0D10] opacity-100'
                              : 'border-[#0C0D10]/15 opacity-50 hover:opacity-90'
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt={`${property.title} thumbnail ${idx + 1}`}
                            loading="eager"
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous photo"
                        onClick={() =>
                          setActiveImageIdx(
                            (prev) =>
                              (prev - 1 + property.images.length) %
                              property.images.length
                          )
                        }
                        className="inline-flex h-9 w-9 items-center justify-center border border-[#0C0D10]/18 text-[#0C0D10] transition-colors hover:bg-[#0C0D10] hover:text-white cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next photo"
                        onClick={() =>
                          setActiveImageIdx(
                            (prev) => (prev + 1) % property.images.length
                          )
                        }
                        className="inline-flex h-9 w-9 items-center justify-center border border-[#0C0D10]/18 text-[#0C0D10] transition-colors hover:bg-[#0C0D10] hover:text-white cursor-pointer"
                      >
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Title & Price */}
              <div className="mt-8 border-b border-[#0C0D10]/12 pb-6">
                <p className="text-[13px] text-[#4E5563]">
                  {property.neighborhood} · {property.city}
                </p>
                <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
                  <h2
                    id="drawer-property-title"
                    className="editorial-display text-[clamp(2rem,3.4vw,2.75rem)] font-normal leading-[1.04] text-[#0C0D10]"
                  >
                    {property.title}
                  </h2>
                  <span className="font-mono-index text-xl font-medium tabular-nums text-[#0C0D10]">
                    {property.price}
                  </span>
                </div>

                {/* Accession Metadata Grid */}
                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#0C0D10]/12 pt-5 text-[13px] sm:grid-cols-4">
                  <div>
                    <dt className="font-mono-index text-[10.5px] uppercase tracking-[0.06em] text-[#5B6270]">
                      Bedrooms
                    </dt>
                    <dd className="mt-1 font-medium text-[#0C0D10] tabular-nums">
                      {property.beds}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-index text-[10.5px] uppercase tracking-[0.06em] text-[#5B6270]">
                      Bathrooms
                    </dt>
                    <dd className="mt-1 font-medium text-[#0C0D10] tabular-nums">
                      {property.baths}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-index text-[10.5px] uppercase tracking-[0.06em] text-[#5B6270]">
                      Interior
                    </dt>
                    <dd className="mt-1 font-medium text-[#0C0D10] tabular-nums">
                      {property.sqft}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-index text-[10.5px] uppercase tracking-[0.06em] text-[#5B6270]">
                      Year Built
                    </dt>
                    <dd className="mt-1 font-medium text-[#0C0D10] tabular-nums">
                      {property.yearBuilt}
                    </dd>
                  </div>
                </dl>

                <p className="mt-5 text-[13px] text-[#4E5563]">
                  {property.lotSummary}
                </p>
                <p className="mt-1 font-editorial italic text-[17px] text-[#0C0D10]">
                  {property.materialPalette}
                </p>
              </div>

              {/* Architectural Notes */}
              <div className="mt-6 border-b border-[#0C0D10]/12 pb-7">
                <p className="text-[15px] leading-[1.7] text-[#0C0D10]">
                  {property.architecturalNote}
                </p>
                <ul className="mt-4 space-y-2.5 text-[14px] text-[#3A3F4B]">
                  {property.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#0C0D10]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Action Strip (Zero Form Inputs) */}
              <div className="mt-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-editorial text-[26px] leading-none text-[#0C0D10]">
                      {property.status === 'For Sale'
                        ? 'Request a private tour'
                        : 'Inquire about similar off-market homes'}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[#4E5563]">
                      Direct response from {BUSINESS_CONTACT.advisor} within 2
                      hours.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#0C0D10]/18 px-3.5 py-1.5 text-[11.5px] font-medium text-[#0C0D10] transition-colors hover:bg-[#0C0D10] hover:text-white cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={inquiryHref}
                  className="group mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-[#0C0D10] px-6 py-3 text-[13.5px] font-medium tracking-[0.01em] text-white transition-colors hover:bg-[#232730]"
                >
                  <span>
                    {property.status === 'For Sale'
                      ? 'Schedule Private Walkthrough'
                      : 'Request Off-Market Comps'}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.6}
                  />
                </a>

                <div className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={() => onCustomizeBrief(property)}
                    className="text-[12.5px] font-medium text-[#4E5563] underline decoration-[#0C0D10]/25 underline-offset-4 transition-colors hover:text-[#0C0D10] cursor-pointer"
                  >
                    Or prepare a quick call brief
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
