import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  AGENT_PORTRAIT,
  BUSINESS_CONTACT,
  TRACK_RECORD_STATS,
} from '../data/siteData';
import {
  ARCH_EASE,
  DrawRule,
  MaskReveal,
  OdometerNumber,
} from './MotionPrimitives';

interface AboutSectionProps {
  onBookCall: () => void;
}

export function AboutSection({ onBookCall }: AboutSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-12">
        {/* Heading Row */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-index text-[11px] uppercase tracking-[0.08em] text-[#5B6270]">
              Principal Advisory
            </p>
            <h2 className="editorial-display mt-3 text-[clamp(2.4rem,4.6vw,4.1rem)] font-normal leading-[0.98] text-[#0C0D10]">
              <MaskReveal>
                One advisor, <em className="italic">never</em>
              </MaskReveal>
              <MaskReveal delay={0.08}>handed down the chain.</MaskReveal>
            </h2>
          </div>

          <p className="max-w-[34ch] font-editorial italic text-[22px] leading-[1.3] text-[#3A3F4B] md:text-right">
            Deliberately capped at four active Florida clients at a time.
          </p>
        </div>

        <DrawRule className="mt-10 md:mt-12" />

        {/* Asymmetric Editorial Monograph Split */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left: High-Contrast Waterfront Portrait (guaranteed visible on all devices) */}
          <motion.figure
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: ARCH_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/4.4] w-full overflow-hidden bg-[#CBD3DF]">
              <img
                src={AGENT_PORTRAIT}
                alt="Shaunda Killingsworth on the Florida waterfront"
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover object-top contrast-[1.03]"
              />
            </div>

            <figcaption className="mt-3.5 flex items-baseline justify-between gap-4 border-b border-[#0C0D10]/14 pb-3 text-[12px] text-[#3A3F4B]">
              <span className="font-editorial italic text-[17px] text-[#0C0D10]">
                {BUSINESS_CONTACT.advisor}
              </span>
              <span className="font-mono-index text-[11px] uppercase tracking-[0.04em]">
                {BUSINESS_CONTACT.role}
              </span>
            </figcaption>
          </motion.figure>

          {/* Right: Editorial Drop-Cap Bio & Direct Line */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.08, ease: ARCH_EASE }}
            className="flex flex-col justify-between lg:col-span-6 lg:col-start-7"
          >
            <div className="max-w-[58ch] space-y-6 text-[16px] leading-[1.78] text-[#2A2F3A]">
              <p className="editorial-dropcap">
                Most brokerages win your listing with a senior partner, then
                quietly hand day-to-day showings, negotiations, and inspection
                deadlines to a junior team. At Killingsworth Homes, I work with
                a deliberate limit of four active clients at a time so you never
                get passed down the chain.
              </p>
              <p>
                Operating across Florida&apos;s Gulf Coast and Winter Park, I
                pair architectural fluency with strict underwriting—evaluating
                seawall life, flood elevation, wind-mitigation credits, and
                street-level comps before you ever draft an offer or set a list
                price.
              </p>
              <blockquote className="border-y border-[#0C0D10]/14 py-6 font-editorial text-[clamp(1.6rem,2.35vw,2.1rem)] italic leading-[1.28] text-[#0C0D10]">
                &ldquo;Architectural homes deserve representation that
                understands concrete, elevation, and light—not just square
                footage.&rdquo;
              </blockquote>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[#0C0D10]/14 pt-6">
              <div>
                <p className="text-[13px] font-medium text-[#0C0D10]">
                  Direct line for private buyers &amp; sellers
                </p>
                <a
                  href={BUSINESS_CONTACT.phoneHref}
                  className="mt-0.5 inline-block font-mono-index text-[13px] text-[#3A3F4B] transition-colors hover:text-[#0C0D10]"
                >
                  {BUSINESS_CONTACT.phoneDisplay}
                </a>
              </div>

              <button
                type="button"
                onClick={onBookCall}
                className="group inline-flex min-h-[46px] items-center gap-2.5 bg-[#0C0D10] px-7 py-2.5 text-[13px] font-medium tracking-[0.01em] text-white transition-colors duration-200 hover:bg-[#232730] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C0D10] focus-visible:ring-offset-2"
              >
                <span>Schedule a 15-minute intro call</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Unboxed Hairline-Divided Track Record Strip */}
        <div className="mt-20 md:mt-24">
          <DrawRule />
          <div className="grid grid-cols-1 divide-y divide-[#0C0D10]/14 md:grid-cols-3 md:divide-x md:divide-y-0">
            {TRACK_RECORD_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-8 md:py-10 ${
                  idx === 0
                    ? 'md:pr-10'
                    : idx === 1
                    ? 'md:px-10'
                    : 'md:pl-10'
                }`}
              >
                <div className="font-editorial text-[clamp(3.3rem,5.2vw,4.75rem)] font-normal leading-none tracking-[-0.025em] text-[#0C0D10]">
                  <OdometerNumber
                    prefix={stat.prefix}
                    value={stat.value}
                    suffix={stat.suffix}
                    delay={idx * 0.1}
                  />
                </div>
                <p className="mt-3 text-[14.5px] font-medium text-[#0C0D10]">
                  {stat.label}
                </p>
                <p className="mt-1 text-[13px] text-[#4E5563]">{stat.note}</p>
              </div>
            ))}
          </div>
          <DrawRule />
        </div>
      </div>
    </section>
  );
}
