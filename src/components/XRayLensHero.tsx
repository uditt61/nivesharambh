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
import { cn } from '@/lib/utils';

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
    <div
      ref={boxRef}
      className="relative mt-4 grid w-full max-w-5xl cursor-none touch-pan-y"
    >
      <motion.h1
        style={{ maskImage: surfaceMask, WebkitMaskImage: surfaceMask }}
        className="col-start-1 row-start-1 flex items-center justify-center px-4 py-8 text-5xl leading-[1.04] font-bold tracking-[-0.05em] text-balance text-ink sm:text-7xl lg:text-8xl"
      >
        {title}
        <span className="sr-only"> {hiddenTitle}</span>
      </motion.h1>
      <motion.p
        aria-hidden
        style={{ maskImage: lensMask, WebkitMaskImage: lensMask }}
        className="col-start-1 row-start-1 flex items-center justify-center rounded-3xl bg-brand px-4 py-8 font-serif text-5xl leading-[1.04] font-normal tracking-[-0.025em] text-balance text-white italic sm:text-7xl lg:text-8xl"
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
        className="pointer-events-none absolute top-0 left-0 rounded-full shadow-[0_25px_50px_-12px_rgb(23_23_23/0.25),0_0_0_1px_rgb(255_122_47/0.35)]"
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
      <section
        className={cn(
          'relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden bg-linear-to-b from-soft-orange via-ivory to-ivory px-5 pt-[clamp(116px,12vw,144px)] pb-20 text-center text-ink',
          className
        )}
      >
        {eyebrow && (
          <motion.p
            {...beat('eyebrow')}
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-ivory/80 px-3.5 py-1.5 text-xs font-semibold text-muted-ink backdrop-blur-md"
          >
            <span aria-hidden className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-brand/60" />
              <span className="relative h-2 w-2 rounded-full bg-brand" />
            </span>
            {eyebrow}
          </motion.p>
        )}

        <motion.div {...beat('title')} className="flex w-full justify-center">
          <LensHeadline title={title} hiddenTitle={hiddenTitle} />
        </motion.div>

        <motion.p
          {...beat('description')}
          className="mt-2.5 max-w-xl text-lg leading-[1.65] text-balance text-muted-ink"
        >
          {description}
        </motion.p>

        <motion.div
          {...beat('actions')}
          className="mt-8 flex flex-col items-center gap-5"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href={primaryCta.href}
              className="group inline-flex h-[46px] items-center gap-2 rounded-full bg-brand px-6.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              {primaryCta.label}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="inline-flex h-[46px] items-center gap-2 rounded-full border border-hairline bg-white/80 px-6.5 text-[14.5px] font-semibold text-ink transition-colors hover:border-ink"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
          <p className="inline-flex items-center gap-2 text-xs text-muted-ink">
            <ScanSearch aria-hidden className="h-3.5 w-3.5" />
            Move over the headline to see what&apos;s underneath
          </p>
        </motion.div>
      </section>
    </MotionConfig>
  );
}

export default XRayLensHero;
