/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { PropertyItem } from './data/siteData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExhibitionStage } from './components/ExhibitionStage';
import { ResidencesSection } from './components/ResidencesSection';
import { EnclavesDirectory } from './components/EnclavesDirectory';
import { AboutSection } from './components/AboutSection';
import { ProcessSection } from './components/ProcessSection';
import { FooterConsultation } from './components/FooterConsultation';
import { PropertyDrawer } from './components/PropertyDrawer';
import { BookingDrawer } from './components/BookingDrawer';
import { BuiltByBadge } from './components/BuiltByBadge';

export default function App() {
  const [selectedProperty, setSelectedProperty] = useState<PropertyItem | null>(
    null
  );
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSubject, setBookingSubject] = useState<string | undefined>(
    undefined
  );
  const [bookingMarket, setBookingMarket] = useState<string | undefined>(
    undefined
  );

  const lenisRef = useRef<Lenis | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (selectedProperty || bookingOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [selectedProperty, bookingOpen]);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;

      if (lenisRef.current && !prefersReduced) {
        lenisRef.current.scrollTo(target, {
          offset: sectionId === 'top' ? 0 : -68,
          duration: 1.1,
        });
      } else {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      }
    },
    [prefersReduced]
  );

  const openPropertyDossier = useCallback((property: PropertyItem) => {
    setSelectedProperty(property);
  }, []);

  const openGeneralBooking = useCallback(() => {
    setBookingSubject(undefined);
    setBookingMarket(undefined);
    setBookingOpen(true);
  }, []);

  const openMarketBrief = useCallback(
    (marketLabel: string, enclaveName: string) => {
      setBookingSubject(`Off-Market Brief — ${enclaveName}`);
      setBookingMarket(marketLabel);
      setBookingOpen(true);
    },
    []
  );

  const openPropertyBrief = useCallback((property: PropertyItem) => {
    setSelectedProperty(null);
    setBookingSubject(`${property.title} (${property.city})`);
    if (property.city.includes('Winter Park')) {
      setBookingMarket('Olde Winter Park');
    } else if (property.city.includes('Naples')) {
      setBookingMarket('Naples & Aqualane Shores');
    } else if (property.city.includes('Miami')) {
      setBookingMarket('Coconut Grove, Miami');
    } else {
      setBookingMarket('Sarasota Bay & Longboat Key');
    }
    setBookingOpen(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#0C0D10]">
        <Navbar onNavigate={scrollToSection} onBookCall={openGeneralBooking} />

        <main>
          <Hero
            onExploreListings={() => scrollToSection('residences')}
            onScheduleTour={openGeneralBooking}
            onInspectFeatured={openPropertyDossier}
          />

          <ExhibitionStage onSelectProperty={openPropertyDossier} />

          <ResidencesSection onSelectProperty={openPropertyDossier} />

          <EnclavesDirectory
            onSelectProperty={openPropertyDossier}
            onInquireMarket={openMarketBrief}
          />

          <AboutSection onBookCall={openGeneralBooking} />

          <ProcessSection />
        </main>

        <FooterConsultation onOpenBooking={openGeneralBooking} />

        <PropertyDrawer
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          onCustomizeBrief={openPropertyBrief}
        />

        <BookingDrawer
          isOpen={bookingOpen}
          initialSubject={bookingSubject}
          initialMarket={bookingMarket}
          onClose={() => setBookingOpen(false)}
        />

        <BuiltByBadge />
      </div>
    </MotionConfig>
  );
}
