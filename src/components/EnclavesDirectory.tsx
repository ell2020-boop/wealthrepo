import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  ALL_LISTINGS,
  FLORIDA_ENCLAVES,
  HERO_IMAGE,
  PropertyItem,
} from '../data/siteData';
import { ARCH_EASE, DrawRule, MaskReveal } from './MotionPrimitives';

interface EnclavesDirectoryProps {
  onSelectProperty: (property: PropertyItem) => void;
  onInquireMarket: (bookingMarket: string, enclaveName: string) => void;
}

/**
 * Refined photographic index replacing the crude SVG map.
 * Hovering or clicking any Florida enclave row smoothly cross-fades its
 * architectural plate, coordinates, typical range, and linked residences.
 */
export function EnclavesDirectory({
  onSelectProperty,
  onInquireMarket,
}: EnclavesDirectoryProps) {
  const [selectedId, setSelectedId] = useState<string>(FLORIDA_ENCLAVES[0].id);
  const prefersReduced = useReducedMotion();

  const activeEnclave =
    FLORIDA_ENCLAVES.find((e) => e.id === selectedId) || FLORIDA_ENCLAVES[0];

  const matchingHomes = ALL_LISTINGS.filter(
    (p) => p.marketId === activeEnclave.id
  );
  const previewImage = matchingHomes[0]?.images[0] || HERO_IMAGE;

  return (
    <section id="enclaves" className="obsidian-surface w-full py-24 text-white md:py-32">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-index text-[11px] uppercase tracking-[0.08em] text-white/60">
              Florida Territory Index
            </p>
            <h2 className="editorial-display mt-3 text-[clamp(2.4rem,4.4vw,3.9rem)] font-normal leading-[1.02] text-white">
              <MaskReveal>
                Key <em className="italic">coastal</em> enclaves
              </MaskReveal>
            </h2>
          </div>

          <p className="max-w-[40ch] text-[14.5px] leading-[1.6] text-white/70">
            Select any enclave to preview its architectural character, guide
            range, and represented residences.
          </p>
        </div>

        <DrawRule dark className="mt-12" />

        {/* Asymmetric Split: Editorial Row Directory + Grand Preview Plate */}
        <div className="grid grid-cols-1 gap-12 pt-2 lg:grid-cols-12 lg:gap-14">
          {/* Left: Hairline-Divided Enclave Rows */}
          <div className="divide-y divide-white/12 border-b border-white/12 lg:col-span-6">
            {FLORIDA_ENCLAVES.map((enclave) => {
              const isSelected = enclave.id === activeEnclave.id;
              return (
                <button
                  key={enclave.id}
                  type="button"
                  onMouseEnter={() => setSelectedId(enclave.id)}
                  onFocus={() => setSelectedId(enclave.id)}
                  onClick={() => setSelectedId(enclave.id)}
                  className="group flex w-full items-baseline justify-between gap-4 py-5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`font-mono-index text-[11px] transition-colors ${
                        isSelected ? 'text-white' : 'text-white/40'
                      }`}
                    >
                      {enclave.code}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`block font-editorial text-[clamp(1.45rem,2.1vw,1.9rem)] leading-[1.1] transition-all duration-300 ${
                          isSelected
                            ? 'translate-x-1.5 text-white'
                            : 'text-white/60 group-hover:text-white/90'
                        }`}
                      >
                        {enclave.name}
                      </span>
                      <span className="mt-0.5 block text-[12px] text-white/45">
                        {enclave.region}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`hidden shrink-0 font-mono-index text-[12px] tabular-nums transition-colors sm:inline ${
                      isSelected ? 'text-white' : 'text-white/40'
                    }`}
                  >
                    {enclave.priceBand}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Crisp Architectural Preview Plate & Dossier Links */}
          <div className="pt-4 lg:col-span-6 lg:pt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeEnclave.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.42, ease: ARCH_EASE }}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161920]">
                  <img
                    src={previewImage}
                    alt={activeEnclave.name}
                    loading="eager"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 border-b border-white/14 pb-4">
                  <span className="font-editorial italic text-[22px] text-white">
                    {activeEnclave.character}
                  </span>
                  <span className="font-mono-index text-[11.5px] text-white/65">
                    {activeEnclave.coords}
                  </span>
                </div>

                <p className="mt-4 max-w-[54ch] text-[14.5px] leading-[1.68] text-white/75">
                  {activeEnclave.summary}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-6">
                  {matchingHomes[0] && (
                    <button
                      type="button"
                      onClick={() => onSelectProperty(matchingHomes[0])}
                      className="group inline-flex min-h-[44px] items-center gap-2 bg-white px-6 py-2.5 text-[12.5px] font-medium text-[#0C0D10] transition-colors hover:bg-[#E4E9F0] cursor-pointer"
                    >
                      <span>View {matchingHomes[0].title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      onInquireMarket(
                        activeEnclave.bookingMarket,
                        activeEnclave.name
                      )
                    }
                    className="group relative inline-flex min-h-[44px] items-center py-2 text-[12.5px] font-medium text-white cursor-pointer"
                  >
                    <span>Request off-market brief</span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2 left-0 right-0 h-px bg-white/75 transition-transform duration-300 group-hover:scale-x-75"
                    />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
