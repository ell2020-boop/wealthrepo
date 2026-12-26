import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useReducedMotion,
  useMotionValue,
} from 'motion/react';

export const ARCH_EASE = [0.16, 1, 0.3, 1] as const;

export function ScrollProgressRule() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute bottom-[-1px] left-0 right-0 h-[1.5px] origin-left bg-[#0C0D10]"
    />
  );
}

interface DrawRuleProps {
  className?: string;
  dark?: boolean;
  delay?: number;
}

export function DrawRule({
  className = '',
  dark = false,
  delay = 0,
}: DrawRuleProps) {
  const prefersReduced = useReducedMotion();
  const tone = dark ? 'bg-white/18' : 'bg-[#0C0D10]/14';

  if (prefersReduced) {
    return <div aria-hidden="true" className={`h-px w-full ${tone} ${className}`} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.9, delay, ease: ARCH_EASE }}
      className={`h-px w-full origin-left ${tone} ${className}`}
    />
  );
}

interface MaskRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  onLoad?: boolean;
}

export function MaskReveal({
  children,
  delay = 0,
  className = '',
  onLoad = false,
}: MaskRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '105%' }}
        {...(onLoad
          ? { animate: { y: '0%' } }
          : {
              whileInView: { y: '0%' },
              viewport: { once: true, amount: 0.25 },
            })}
        transition={{ duration: 0.95, delay, ease: ARCH_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface OpticalImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  parallaxAmount?: number;
}

/**
 * Architectural photograph with subtle vertical optical parallax on scroll.
 * Uses absolute inset-0 inside an explicit aspect-ratio container so images
 * remain 100% visible across iOS Safari, Android, and desktop browsers.
 */
export function OpticalImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  parallaxAmount = 4,
}: OpticalImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.3,
  });
  const y = useTransform(smooth, [0, 1], [`-${parallaxAmount}%`, `${parallaxAmount}%`]);

  return (
    <div ref={frameRef} className={`relative overflow-hidden bg-[#CBD3DF] ${className}`}>
      {prefersReduced ? (
        <img
          src={src}
          alt={alt}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <motion.img
          src={src}
          alt={alt}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          style={{ y, scale: 1.09 }}
          className={`absolute inset-0 h-full w-full object-cover will-change-transform ${imgClassName}`}
        />
      )}
    </div>
  );
}

interface OdometerNumberProps {
  prefix?: string;
  value: string;
  suffix?: string;
  delay?: number;
}

function DigitColumn({
  char,
  active,
  delay,
}: {
  char: string;
  active: boolean;
  delay: number;
}) {
  const digit = parseInt(char, 10);
  const prefersReduced = useReducedMotion();

  if (Number.isNaN(digit) || prefersReduced) {
    return <span>{char}</span>;
  }

  return (
    <span className="relative inline-block h-[1.06em] overflow-hidden align-top leading-[1.06]">
      <motion.span
        initial={{ y: '0%' }}
        animate={active ? { y: `-${digit * 10}%` } : { y: '0%' }}
        transition={{ duration: 1.25, delay, ease: ARCH_EASE }}
        className="flex flex-col will-change-transform"
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="block h-[1.06em] leading-[1.06]">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function OdometerNumber({
  prefix = '',
  value,
  suffix = '',
  delay = 0,
}: OdometerNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });

  return (
    <span ref={ref} className="inline-flex items-baseline tabular-nums">
      {prefix && <span>{prefix}</span>}
      {value.split('').map((c, idx) => (
        <DigitColumn key={`${c}-${idx}`} char={c} active={inView} delay={delay + idx * 0.08} />
      ))}
      {suffix && <span>{suffix}</span>}
    </span>
  );
}

interface SubtleMagneticProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  strength?: number;
}

export function SubtleMagnetic({
  children,
  className = '',
  href,
  onClick,
  type = 'button',
  strength = 0.2,
}: SubtleMagneticProps) {
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 24, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 24, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (href) {
    return (
      <motion.a
        href={href}
        style={prefersReduced ? undefined : { x: sx, y: sy }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={className}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      style={prefersReduced ? undefined : { x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
    >
      {children}
    </motion.button>
  );
}
