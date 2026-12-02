'use client';

import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import Link from 'next/link';
import {
  MotionConfig,
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowRight, ScanSearch } from 'lucide-react';
import './xray-lens-hero.css';

const cn = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(' ');
const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const SPRING_SOFT = { type: 'spring', stiffness: 240, damping: 30 } as const;
const FOLLOW_SPRING = { stiffness: 160, damping: 22, mass: 0.6 };
const BEATS = { eyebrow: 0, title: 0.08, description: 0.35, actions: 0.45 } as const;

const beat = (b: keyof typeof BEATS) => ({
  initial: { opacity: 0, y: 12, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { delay: BEATS[b], duration: 0.6, ease: EASE_OUT },
});

function useWanderingPointer(ref: RefObject<HTMLElement | null>) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const [isSteering, setIsSteering] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      rawX.set(e.clientX - box.left);
      rawY.set(e.clientY - box.top);
      setIsSteering(true);
    };
    const leave = () => setIsSteering(false);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [ref, rawX, rawY]);

  useAnimationFrame((time) => {
    const el = ref.current;
    if (!el || isSteering) return;
    const t = reduce ? 0 : time;
    rawX.set((0.5 + 0.38 * Math.sin(t / 1700)) * el.clientWidth);
    rawY.set((0.5 + 0.28 * Math.sin(t / 850)) * el.clientHeight);
  });

  const x: MotionValue<number> = useSpring(rawX, FOLLOW_SPRING);
  const y: MotionValue<number> = useSpring(rawY, FOLLOW_SPRING);
  return { x, y, isSteering };
}

function LensHeadline({ title, hiddenTitle }: { title: string; hiddenTitle: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const { x, y, isSteering } = useWanderingPointer(boxRef);
  const radius = useSpring(84, SPRING_SOFT);
  const diameter = useTransform(radius, (v) => v * 2);
  const lensMask = useMotionTemplate`radial-gradient(circle ${radius}px at ${x}px ${y}px, black 98%, transparent 100%)`;
  const surfaceMask = useMotionTemplate`radial-gradient(circle ${radius}px at ${x}px ${y}px, transparent 98%, black 100%)`;

  useEffect(() => {
    radius.set(isSteering ? 124 : 84);
  }, [isSteering, radius]);

  return (
    <div ref={boxRef} className="xrl-lens-box">
      <motion.h1
        style={{ maskImage: surfaceMask, WebkitMaskImage: surfaceMask }}
        className="xrl-layer xrl-layer--top"
      >
        {title}
        <span className="sr-only"> {hiddenTitle}</span>
      </motion.h1>
      <motion.p
        aria-hidden
        style={{ maskImage: lensMask, WebkitMaskImage: lensMask }}
        className="xrl-layer xrl-layer--hidden"
      >
        {hiddenTitle}
      </motion.p>
      <motion.span
        aria-hidden
        style={{
          x,
          y,
          width: diameter,
          height: diameter,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="xrl-lens-ring"
      />
    </div>
  );
}

export interface Cta {
  label: string;
  href: string;
}

export interface XRayLensHeroProps {
  eyebrow?: ReactNode;
  title: string;
  hiddenTitle: string;
  description: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
  className?: string;
}

export function XRayLensHero({
  eyebrow,
  title,
  hiddenTitle,
  description,
  primaryCta,
  secondaryCta,
  className,
}: XRayLensHeroProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section className={cn('xrl-hero', className)}>
        {eyebrow && (
          <motion.p {...beat('eyebrow')} className="xrl-eyebrow">
            <span aria-hidden className="xrl-ping-wrap">
              <span className="xrl-ping-ring" />
              <span className="xrl-ping-dot" />
            </span>
            {eyebrow}
          </motion.p>
        )}

        <motion.div {...beat('title')} className="xrl-title-outer">
          <LensHeadline title={title} hiddenTitle={hiddenTitle} />
        </motion.div>

        <motion.p {...beat('description')} className="xrl-description">
          {description}
        </motion.p>

        <motion.div {...beat('actions')} className="xrl-actions-wrap">
          <div className="xrl-cta-row">
            <Link href={primaryCta.href} className="xrl-btn-primary">
              {primaryCta.label}
              <ArrowRight className="xrl-btn-arrow" aria-hidden />
            </Link>
            {secondaryCta && (
              <Link href={secondaryCta.href} className="xrl-btn-secondary">
                {secondaryCta.label}
              </Link>
            )}
          </div>
          <p className="xrl-hint">
            <ScanSearch aria-hidden style={{ width: 14, height: 14 }} />
            Move over the headline to see what&apos;s underneath
          </p>
        </motion.div>
      </section>
    </MotionConfig>
  );
}

export default XRayLensHero;
