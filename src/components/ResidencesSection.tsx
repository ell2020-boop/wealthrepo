import React, { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  ACTIVE_LISTINGS,
  SOLD_LISTINGS,
  PropertyItem,
} from '../data/siteData';
import { ARCH_EASE, DrawRule, MaskReveal, OpticalImage } from './MotionPrimitives';

interface ResidencesSectionProps {
  onSelectProperty: (property: PropertyItem) => void;
}

type FilterTab = 'active' | 'sold';

function GalleryPlate({
  property,
  index,
  spanWide = false,
  onSelect,
}: {
  property: PropertyItem;
  index: number;
  spanWide?: boolean;
  onSelect: (p: PropertyItem) => void;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const sx = useSpring(cx, { stiffness: 300, damping: 28, mass: 0.35 });
  const sy = useSpring(cy, { stiffness: 300, damping: 28, mass: 0.35 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    cx.set(e.clientX - rect.left);
    cy.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.85, delay: (index % 2) * 0.08, ease: ARCH_EASE }}
      className={`group ${spanWide ? 'md:col-span-12' : 'md:col-span-6'}`}
    >
      <button
        type="button"
        onClick={() => onSelect(property)}
        className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0D10] focus-visible:ring-offset-4"
      >
        <div
          ref={frameRef}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onMouseMove={handleMove}
          className={`relative w-full overflow-hidden bg-[#CBD3DF] ${
            spanWide
              ? 'aspect-[4/3] md:aspect-[16/8.2]'
              : index % 2 === 1
              ? 'aspect-[4/3] md:aspect-[4/3.6]'
              : 'aspect-[4/3]'
          }`}
        >
          <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
            <OpticalImage
              src={property.images[0]}
              alt={`${property.title} in ${property.neighborhood}`}
              className="h-full w-full"
              parallaxAmount={3.5}
            />
          </div>

          {/* Crisp Floating Label (Desktop Hover) */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              style={{ left: sx, top: sy, x: '-50%', y: '-50%' }}
              animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.88 }}
              transition={{ duration: 0.22, ease: ARCH_EASE }}
              className="pointer-events-none absolute z-20 hidden items-center gap-1.5 bg-[#0C0D10] px-4 py-2 text-[11.5px] font-medium tracking-[0.02em] text-white md:inline-flex"
            >
              <span>Inspect {property.plate}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </motion.div>
          )}
        </div>

        {/* Quiet Unboxed Architectural Metadata */}
        <div className="relative pt-4">
          <DrawRule delay={(index % 2) * 0.08} />
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 h-px w-full origin-left scale-x-0 bg-[#0C0D10] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
          />

          <div className="mt-3.5 flex items-baseline justify-between gap-4">
            <h3 className="font-editorial text-[clamp(1.65rem,2.4vw,2.2rem)] font-normal leading-[1.08] text-[#0C0D10] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
              {property.title}
            </h3>
            <span className="font-mono-index text-[15px] font-medium text-[#0C0D10] tabular-nums shrink-0">
              {property.price}
            </span>
          </div>

          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[13px] text-[#3A3F4B]">
            <span>
              <span className="font-mono-index mr-2 text-[11px] text-[#5B6270]">
                {property.plate}
              </span>
              {property.neighborhood} · {property.city}
            </span>
            <span className="font-mono-index text-[12px] tabular-nums">
              {property.beds} BD · {property.baths} BA · {property.sqft}
            </span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

export function ResidencesSection({ onSelectProperty }: ResidencesSectionProps) {
  const [tab, setTab] = useState<FilterTab>('active');
  const prefersReduced = useReducedMotion();

  const items = tab === 'active' ? ACTIVE_LISTINGS : SOLD_LISTINGS;

  return (
    <section id="residences" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-index text-[11px] uppercase tracking-[0.08em] text-[#5B6270]">
              Curated Portfolio
            </p>
            <h2 className="editorial-display mt-3 text-[clamp(2.4rem,4.4vw,3.9rem)] font-normal leading-[1.02] text-[#0C0D10]">
              <MaskReveal>
                Selected <em className="italic">residences</em>
              </MaskReveal>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter residences"
            className="flex items-center gap-8 border-b border-[#0C0D10]/14"
          >
            {(
              [
                { id: 'active', label: `Active Listings (${ACTIVE_LISTINGS.length})` },
                { id: 'sold', label: `Recently Sold (${SOLD_LISTINGS.length})` },
              ] as const
            ).map((opt) => {
              const selected = tab === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setTab(opt.id)}
                  className={`relative pb-3 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    selected ? 'text-[#0C0D10]' : 'text-[#5B6270] hover:text-[#0C0D10]'
                  }`}
                >
                  {opt.label}
                  {selected && (
                    <motion.span
                      layoutId="residences-underline"
                      transition={{ duration: 0.45, ease: ARCH_EASE }}
                      className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#0C0D10]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Museum Plates Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: ARCH_EASE }}
            className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12 md:gap-y-20"
          >
            {items.map((property, idx) => (
              <GalleryPlate
                key={property.id}
                property={property}
                index={idx}
                spanWide={tab === 'active' && idx === 0}
                onSelect={onSelectProperty}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
