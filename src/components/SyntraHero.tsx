'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type {
  CSSProperties,
  MouseEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
  SVGProps,
} from 'react';
import Link from 'next/link';
import {
  LazyMotion,
  animate,
  domAnimation,
  m,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import type { MotionValue } from 'motion/react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calculator,
  ChartNoAxesColumnIncreasing,
  Compass,
  FileCheck2,
  FilePen,
  Globe2,
  Landmark,
  Layers,
  MousePointer2,
  PieChart,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Umbrella,
  Users,
  Wallet,
} from 'lucide-react';

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

// ───── Shared isometric geometry ─────
const ISO_X = 0.866;
const ISO_Y = 0.5;
const CX = 500;
const CY = 500;
const RING_FLATTEN = 0.57;
const RING_RX = [400, 530] as const;

type SlabType = {
  half: number;
  radius: number;
  top: number;
  depth: number;
};

const BASE: SlabType = { half: 168, radius: 40, top: 475, depth: 34 };
const SEAM_GAP = 9;
const MID: SlabType = { half: 151, radius: 36, top: BASE.top - SEAM_GAP - 28, depth: 28 };
const CAP: SlabType = { half: 101, radius: 28, top: MID.top - 14, depth: 14 };

type Point = [number, number];

const round = (n: number) => Math.round(n * 100) / 100;

const project = (x: number, y: number, cx = CX, cy = CY): Point => {
  return [cx + (x - y) * ISO_X, cy + (x + y) * ISO_Y];
};

const footprint = (half: number, radius: number, steps = 14): Point[] => {
  const r = Math.min(radius, half);
  const c = half - r;
  const corners: [number, number, number][] = [
    [c, c, 0],
    [-c, c, 90],
    [-c, -c, 180],
    [c, -c, 270],
  ];
  const pts: Point[] = [];
  for (const [ox, oy, start] of corners) {
    for (let i = 0; i <= steps; i++) {
      const a = ((start + (90 * i) / steps) * Math.PI) / 180;
      pts.push([ox + r * Math.cos(a), oy + r * Math.sin(a)]);
    }
  }
  return pts;
};

const toPath = (pts: Point[]) =>
  `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`;

const topPath = (slab: SlabType, inset = 0, cx = CX, dy = 0) => {
  const half = slab.half - inset;
  const radius = Math.max(slab.radius - inset, 1);
  return toPath(footprint(half, radius).map(([x, y]) => project(x, y, cx, slab.top + dy)));
};

const hull = (points: Point[]): Point[] => {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Point, a: Point, b: Point) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);

  const build = (list: Point[]) => {
    const out: Point[] = [];
    for (const p of list) {
      while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop();
      out.push(p);
    }
    out.pop();
    return out;
  };

  return [...build(pts), ...build([...pts].reverse())];
};

const bodyPath = (slab: SlabType, inset = 0) => {
  const half = slab.half - inset;
  const radius = Math.max(slab.radius - inset, 1);
  const outline = footprint(half, radius);
  const upper = outline.map(([x, y]) => project(x, y, CX, slab.top));
  const lower = outline.map(([x, y]) => project(x, y, CX, slab.top + slab.depth));
  return toPath(hull([...upper, ...lower]));
};

const facePoint = (slab: SlabType, side: 'left' | 'right', u: number, v: number): Point => {
  const { half, top, depth } = slab;
  if (side === 'left') {
    const [x, y] = project(-half + 2 * half * u, half, CX, top);
    return [x, y + depth * v];
  }
  const [x, y] = project(half, half - 2 * half * u, CX, top);
  return [x, y + depth * v];
};

const FACE_MATRIX = {
  left: `${ISO_X} ${ISO_Y} 0 1`,
  right: `${ISO_X} ${-ISO_Y} 0 1`,
  top: `${ISO_X} ${ISO_Y} ${-ISO_X} ${ISO_Y}`,
};

const ringPoint = (rx: number, angleDeg: number): Point => {
  const a = (angleDeg * Math.PI) / 180;
  return [round(CX + rx * Math.cos(a)), round(CY + rx * RING_FLATTEN * Math.sin(a))];
};

const ringPath = (rx: number) => {
  const ry = rx * RING_FLATTEN;
  return `M${CX + rx} ${CY}A${rx} ${ry} 0 1 1 ${CX - rx} ${CY}A${rx} ${ry} 0 1 1 ${CX + rx} ${CY}Z`;
};

// ───── Core Ceramic Mark & Parts ─────
const LEAF =
  'M11 0H19A3 3 0 0 1 22 3V11A11 11 0 0 1 11 22H3A3 3 0 0 1 0 19V11A11 11 0 0 1 11 0Z';
const TURNS = [0, 90, 180, 270];
const OPACITY = [1, 0.9, 0.8, 0.9];

const SyntraLeaves = ({ fill, fades = false, stroke }: { fill: string; fades?: boolean; stroke?: string }) => (
  <>
    {TURNS.map((turn, i) => (
      <path
        key={turn}
        d={LEAF}
        transform={`rotate(${turn}) translate(-25 -25)`}
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? 0.6 : undefined}
        opacity={fades ? OPACITY[i] : 1}
      />
    ))}
  </>
);

const ORANGE = '#FF7A2F';

const FaceMark = ({
  slab,
  side,
  u,
  v,
  w,
  h,
  fill,
  glow,
}: {
  slab: SlabType;
  side: 'left' | 'right';
  u: number;
  v: number;
  w: number;
  h: number;
  fill: string;
  glow?: boolean;
}) => {
  const [x, y] = facePoint(slab, side, u, v);
  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) matrix(${FACE_MATRIX[side]} 0 0)`}>
      {glow && (
        <rect
          x={-w / 2 - 2}
          y={-h / 2 - 3}
          width={w + 4}
          height={h + 6}
          rx={h}
          fill={fill}
          filter="url(#n3-blur-sm)"
          opacity="0.75"
        />
      )}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} />
    </g>
  );
};

const PanelLine = ({
  slab,
  side,
  v,
  from = 0.14,
  to = 0.86,
}: {
  slab: SlabType;
  side: 'left' | 'right';
  v: number;
  from?: number;
  to?: number;
}) => {
  const [x1, y1] = facePoint(slab, side, from, v);
  const [x2, y2] = facePoint(slab, side, to, v);
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#A7A298" strokeWidth="0.9" opacity="0.55" />;
};

const Fastener = ({ slab, x, y }: { slab: SlabType; x: number; y: number }) => {
  const [px, py] = project(x, y, CX, slab.top);
  return (
    <g transform={`translate(${px.toFixed(2)} ${py.toFixed(2)}) matrix(${FACE_MATRIX.top} 0 0)`}>
      <circle r="6.5" fill="url(#n3-hole)" stroke="#C9C5BB" strokeWidth="1" />
    </g>
  );
};

const SlabBody = ({ slab }: { slab: SlabType }) => (
  <g>
    <path d={bodyPath(slab)} fill="url(#n3-side)" />
    <path d={bodyPath(slab)} fill="url(#n3-side-shade)" />
    <path d={bodyPath(slab)} fill="none" stroke="#CFCBC1" strokeWidth="1" opacity="0.85" />
  </g>
);

const SlabTop = ({ slab, groove }: { slab: SlabType; groove?: number }) => (
  <g>
    <path d={topPath(slab)} fill="url(#n3-bevel)" stroke="#D9D6D0" strokeWidth="1" />
    <path d={topPath(slab, 4.5)} fill="url(#n3-top)" stroke="#fff" strokeWidth="1" opacity="1" />
    {groove !== undefined && (
      <path d={topPath(slab, groove)} fill="none" stroke="#DAD6CE" strokeWidth="1.2" />
    )}
  </g>
);

const LOGO_SIDE = ['#B24C19', '#C3531C', '#D15A1F', '#DC6022', '#E46525', '#EA6A28'];
const LOGO_SCALE = 1.42;

const CoreLogo = ({ x, y }: { x: number; y: number }) => {
  const plane = (lift: number) =>
    `translate(${x} ${y - lift}) matrix(${FACE_MATRIX.top} 0 0) scale(${LOGO_SCALE})`;
  const top = LOGO_SIDE.length;

  return (
    <g>
      <g transform={`${plane(0)} translate(2.4 2.4)`} opacity="0.22" filter="url(#n3-blur-sm)">
        <SyntraLeaves fill="#6E6556" />
      </g>
      {LOGO_SIDE.map((fill, k) => (
        <g key={fill} transform={plane(k)}>
          <SyntraLeaves fill={fill} />
        </g>
      ))}
      <g transform={plane(top)}>
        <rect
          x="-27"
          y="-27"
          width="54"
          height="54"
          fill="url(#n3-logo-top)"
          clipPath="url(#n3-mark-clip)"
        />
        <SyntraLeaves fill="none" stroke="#FFD3B4" />
      </g>
    </g>
  );
};

const CoreDefs = () => (
  <defs>
    <linearGradient id="n3-side" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#F3F1EB" />
      <stop offset="0.46" stopColor="#E9E6DF" />
      <stop offset="0.5" stopColor="#DAD6CD" />
      <stop offset="1" stopColor="#E3DFD7" />
    </linearGradient>
    <linearGradient id="n3-side-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.45" stopColor="#7C7566" stopOpacity="0" />
      <stop offset="1" stopColor="#7C7566" stopOpacity="0.16" />
    </linearGradient>
    <linearGradient id="n3-bevel" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#FFFFFF" />
      <stop offset="1" stopColor="#E6E2DA" />
    </linearGradient>
    <linearGradient id="n3-top" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stopColor="#FFFFFF" />
      <stop offset="1" stopColor="#F2EFE9" />
    </linearGradient>
    <linearGradient id="n3-inlay" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#EFEBE4" />
      <stop offset="1" stopColor="#FFFFFF" />
    </linearGradient>
    <linearGradient id="n3-seam" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#FFC59F" />
      <stop offset="0.5" stopColor={ORANGE} />
      <stop offset="1" stopColor="#FFA470" />
    </linearGradient>
    <linearGradient id="n3-slot" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#5F5A52" />
      <stop offset="1" stopColor="#8E897F" />
    </linearGradient>
    <linearGradient id="n3-logo-top" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#FFB07C" />
      <stop offset="0.55" stopColor="#FF8442" />
      <stop offset="1" stopColor="#FF6E24" />
    </linearGradient>
    <clipPath id="n3-mark-clip">
      <SyntraLeaves fill="#000" />
    </clipPath>
    <radialGradient id="n3-hole" cx="0.5" cy="0.4" r="0.7">
      <stop offset="0" stopColor="#D9D5CC" />
      <stop offset="1" stopColor="#F3F1EB" />
    </radialGradient>
    <filter id="n3-blur-sm" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="3.5" />
    </filter>
    <filter id="n3-blur-glow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="9" />
    </filter>
    <filter id="n3-blur-spill" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="18" />
    </filter>
  </defs>
);

const SyntraCoreObject = (props: SVGProps<SVGSVGElement>) => {
  const seam: SlabType = {
    half: MID.half - 2,
    radius: MID.radius - 2,
    top: MID.top + MID.depth - 1,
    depth: SEAM_GAP + 1,
  };
  const spillDy = BASE.top - MID.top;
  const [logoX, logoY] = [CX, CAP.top];

  return (
    <svg viewBox="0 0 1000 1000" role="img" aria-label="Nivesh Arambh Wealth Architecture Core" {...props}>
      <CoreDefs />

      <SlabBody slab={BASE} />
      <SlabTop slab={BASE} groove={10} />
      <PanelLine slab={BASE} side="left" v={0.3} />
      <PanelLine slab={BASE} side="right" v={0.3} />
      <FaceMark slab={BASE} side="right" u={0.5} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
      <FaceMark slab={BASE} side="right" u={0.58} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
      <FaceMark slab={BASE} side="right" u={0.66} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
      <FaceMark slab={BASE} side="left" u={0.32} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
      <FaceMark slab={BASE} side="left" u={0.4} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />

      <g className="n3-seam-pulse">
        <path
          d={topPath(MID, 4, CX, spillDy)}
          fill={ORANGE}
          opacity="0.24"
          filter="url(#n3-blur-spill)"
        />
        <path d={bodyPath(seam)} fill={ORANGE} opacity="0.6" filter="url(#n3-blur-glow)" />
      </g>
      <path d={bodyPath(seam)} fill="url(#n3-seam)" />

      <SlabBody slab={MID} />
      <SlabTop slab={MID} groove={11} />
      <PanelLine slab={MID} side="left" v={0.78} />
      <PanelLine slab={MID} side="right" v={0.78} />
      <FaceMark slab={MID} side="left" u={0.62} v={0.42} w={34} h={7.5} fill="url(#n3-slot)" />
      <FaceMark slab={MID} side="left" u={0.34} v={0.42} w={5} h={5} fill="url(#n3-slot)" />
      <FaceMark slab={MID} side="left" u={0.42} v={0.42} w={5} h={5} fill="url(#n3-slot)" />
      <FaceMark slab={MID} side="right" u={0.44} v={0.42} w={5} h={5} fill="url(#n3-slot)" />
      <FaceMark slab={MID} side="right" u={0.52} v={0.42} w={5} h={5} fill="url(#n3-slot)" />
      <FaceMark slab={MID} side="right" u={0.68} v={0.42} w={22} h={4.5} fill="url(#n3-slot)" />
      <g className="n3-seam-pulse">
        <FaceMark slab={MID} side="left" u={0.2} v={0.42} w={7} h={2.6} fill={ORANGE} glow />
      </g>

      <Fastener slab={MID} x={0} y={-MID.half + 28} />
      <Fastener slab={MID} x={-MID.half + 28} y={0} />
      <Fastener slab={MID} x={MID.half - 28} y={0} />
      <Fastener slab={MID} x={0} y={MID.half - 28} />

      <SlabBody slab={CAP} />
      <SlabTop slab={CAP} />
      <path d={topPath(CAP, 19)} fill="url(#n3-inlay)" stroke="#DDD9D1" strokeWidth="1.2" />
      <path d={topPath(CAP, 20.5)} fill="none" stroke="#fff" strokeWidth="1" opacity="0.9" />

      <CoreLogo x={logoX} y={logoY} />
    </svg>
  );
};

const SyntraCoreShadow = (props: SVGProps<SVGSVGElement>) => {
  const floor = { ...BASE, top: BASE.top + BASE.depth + 30 };
  return (
    <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
      <defs>
        <filter id="n3-blur-lg" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
        <filter id="n3-blur-md" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <path d={topPath(floor, -14)} fill="#8A8377" opacity="0.2" filter="url(#n3-blur-lg)" />
      <path d={topPath(floor, 6)} fill="#5D574D" opacity="0.22" filter="url(#n3-blur-md)" />
    </svg>
  );
};

const NODES: [number, number][] = [
  [118, 132],
  [318, 82],
  [690, 96],
  [884, 188],
  [936, 470],
  [70, 512],
  [150, 858],
  [850, 846],
];

const SyntraDepthBackdrop = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
    <defs>
      <linearGradient id="n3-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
        <stop offset="1" stopColor="#fff" stopOpacity="0.12" />
      </linearGradient>
    </defs>
    <g fill="url(#n3-glass)" stroke="#E3E0D9" strokeWidth="1" opacity="0.35">
      <rect width="290" height="250" rx="22" transform="matrix(0.866 -0.5 0 1 232 300)" />
      <rect width="290" height="250" rx="22" transform="matrix(0.866 0.5 0 1 520 150)" />
    </g>
    <g fill="#fff" stroke="#CFCBC1" strokeWidth="1">
      {NODES.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 3} opacity="0.85" />
      ))}
    </g>
  </svg>
);

// ───── Nivesh Arambh Adapted Copy & Stages ─────
const EASE = [0.22, 1, 0.36, 1] as const;

const COPY = {
  eyebrow: 'Research-led wealth advisory',
  headline: ['Build, protect', 'and compound your', 'family wealth with'],
  accentWord: 'Clarity.',
  body: 'Nivesh Arambh helps Indian families, professionals, and NRIs structure mutual funds, SIPs, Demat accounts, protection, and retirement income in one calm system.',
  primaryCta: 'Start Your SIP',
  secondaryCta: 'Try Calculators',
};

const METRICS = [
  { value: '25,000+', label: 'Families served', icon: 'users' },
  { value: '₹200Cr+', label: 'Assets guided', icon: 'star' },
  { value: '25+ Yrs', label: 'Market perspective', icon: 'shield' },
] as const;

const MOTION = {
  floatDistance: 10,
  floatSeconds: 6.5,
  tiltDegrees: 3.5,
  ringParallax: 12,
  backdropParallax: 5,
  orbitSeconds: [70, 95],
  orbitOpenOpacity: 0.15,
};

const ARTBOARD = 1000;

type BadgeKey =
  | 'wallet'
  | 'compass'
  | 'briefcase'
  | 'shield'
  | 'umbrella'
  | 'landmark'
  | 'trending'
  | 'pie'
  | 'globe'
  | 'filecheck'
  | 'building'
  | 'layers'
  | 'calc'
  | 'sparkles';

const BADGE_META: Record<
  BadgeKey,
  { Icon: typeof TrendingUp; color: string; bg: string; label: string }
> = {
  wallet: { Icon: Wallet, color: '#0B2545', bg: '#EFF6FF', label: 'Cash Flow' },
  compass: { Icon: Compass, color: '#1D4ED8', bg: '#EFF6FF', label: 'Goal Mapping' },
  briefcase: { Icon: Briefcase, color: '#D97706', bg: '#FEF3C7', label: 'Assets & Debt' },
  shield: { Icon: ShieldCheck, color: '#059669', bg: '#ECFDF5', label: 'Term Cover' },
  umbrella: { Icon: Umbrella, color: '#0284C7', bg: '#E0F2FE', label: 'Health Shield' },
  landmark: { Icon: Landmark, color: '#0B2545', bg: '#F1F5F9', label: 'Liquid Reserve' },
  trending: { Icon: TrendingUp, color: '#FF7A2F', bg: '#FFF7ED', label: 'Mutual Funds & SIP' },
  pie: { Icon: PieChart, color: '#1D4ED8', bg: '#EFF6FF', label: 'Asset Allocation' },
  globe: { Icon: Globe2, color: '#0F766E', bg: '#F0FDFA', label: 'NRI Wealth Desk' },
  filecheck: { Icon: FileCheck2, color: '#1D4ED8', bg: '#EFF6FF', label: 'Paperless KYC' },
  building: { Icon: Building2, color: '#0B2545', bg: '#F1F5F9', label: 'Demat & ETFs' },
  layers: { Icon: Layers, color: '#7C3AED', bg: '#F5F3FF', label: 'E-Mandates' },
  calc: { Icon: Calculator, color: '#D97706', bg: '#FEF3C7', label: 'SWP & Tax' },
  sparkles: { Icon: Sparkles, color: '#059669', bg: '#ECFDF5', label: 'Annual Review' },
};

const STAGES = [
  {
    title: 'Financial Discovery',
    items: ['Cash Flow', 'Risk Profile', 'Liabilities'],
    badges: ['wallet', 'compass', 'briefcase'] as BadgeKey[],
    icon: 'sources' as const,
    side: 'right' as const,
  },
  {
    title: 'Protection & Buffer',
    items: ['Term Life', 'Health Cover', 'Emergency'],
    badges: ['shield', 'umbrella', 'landmark'] as BadgeKey[],
    icon: 'context' as const,
    side: 'left' as const,
  },
  {
    title: 'Wealth Architecture',
    items: ['Goal SIPs', '40+ AMCs', 'Allocation'],
    badges: ['trending', 'pie', 'globe'] as BadgeKey[],
    side: 'right' as const,
    main: true as const,
  },
  {
    title: 'Execution & KYC',
    items: ['Paperless KYC', 'Demat Setup', 'E-Mandates'],
    badges: ['filecheck', 'building', 'layers'] as BadgeKey[],
    icon: 'automation' as const,
    side: 'left' as const,
  },
  {
    title: 'Retirement & Review',
    items: ['Rebalancing', 'Tax Aware', 'SWP Income'],
    badges: ['calc', 'sparkles', 'trending'] as BadgeKey[],
    icon: 'outcomes' as const,
    side: 'right' as const,
  },
];

type Stage = (typeof STAGES)[number];

const isMain = (stage: Stage) => 'main' in stage && Boolean(stage.main);

const EXPLODE = {
  spring: { stiffness: 105, damping: 25, mass: 1 },
  gap: 94,
  aiLift: 12,
  topPlateY: 230,
  stagger: 0.05,
  scales: [0.63, 0.62, 0.7, 1.07, 1.06],
};

const STAGE_CARDS = {
  left: { edge: -2, width: 31 },
  right: { edge: 0, width: 29 },
  restInset: 10,
  outward: 2,
  beadSeconds: 1.6,
};

// ───── Exploded Layout Math ─────
const PLATE_SLABS: SlabType[] = [
  { ...BASE, top: BASE.top + 17, depth: 17 },
  { ...BASE, top: BASE.top, depth: 17 },
  MID,
  { ...CAP, top: CAP.top + 7, depth: 7 },
  { ...CAP, top: CAP.top, depth: 7 },
];

const AI_PLATE = 2;

const TARGET_TOPS = PLATE_SLABS.map(
  (_, i) =>
    EXPLODE.topPlateY +
    (PLATE_SLABS.length - 1 - i) * EXPLODE.gap -
    (i === AI_PLATE ? EXPLODE.aiLift : 0)
);

const TRAVEL = PLATE_SLABS.map((slab, i) => TARGET_TOPS[i] - slab.top);

const clamp = (v: number) => Math.min(1, Math.max(0, v));

const plateProgress = (i: number, p: number) => {
  const delay = Math.abs(i - AI_PLATE) * EXPLODE.stagger;
  return clamp((p - delay) / (1 - delay));
};

const plateY = (i: number, p: number) => TRAVEL[i] * plateProgress(i, p);
const plateScale = (i: number, p: number) => 1 + (EXPLODE.scales[i] - 1) * plateProgress(i, p);

const tipOffset = (i: number) => {
  const { half, radius } = PLATE_SLABS[i];
  return 0.866 * (2 * half - 0.586 * radius) * EXPLODE.scales[i];
};

const tipX = (i: number, side: 'left' | 'right') =>
  CX + (side === 'right' ? 1 : -1) * tipOffset(i);

const cornerY = (i: number) => TARGET_TOPS[i] + PLATE_SLABS[i].depth / 2;

const SKIRT = [0, 4, 0, 10, 10];

const Plate = ({
  index,
  progress,
  children,
}: {
  index: number;
  progress: MotionValue<number>;
  children: ReactNode;
}) => {
  const y = useTransform(progress, (v) => plateY(index, v));
  const scale = useTransform(progress, (v) => plateScale(index, v));
  const apart = useTransform(progress, (v) => plateProgress(index, v));
  const shadow = useTransform(apart, (v) => v * 0.16);

  const slab = PLATE_SLABS[index];
  const skirt = SKIRT[index];

  return (
    <m.g style={{ y, scale }}>
      {index > 0 && (
        <m.path
          d={topPath(slab, -6, CX, slab.depth + 34)}
          fill="#6E6556"
          filter="url(#n3-blur-spill)"
          style={{ opacity: shadow }}
        />
      )}
      {skirt > 0 && (
        <m.g style={{ opacity: apart }}>
          <SlabBody slab={{ ...slab, top: slab.top + slab.depth - 1, depth: skirt + 1 }} />
        </m.g>
      )}
      {children}
    </m.g>
  );
};

const PlateNumber = ({ slab, n, main = false }: { slab: SlabType; n: number; main?: boolean }) => {
  const k = slab.half * 0.56;
  const [x, y] = project(k, k, CX, slab.top);
  const plane = `matrix(${FACE_MATRIX.top} 0 0) rotate(-45)`;
  const label = String(n).padStart(2, '0');

  const text = {
    textAnchor: 'middle' as const,
    dominantBaseline: 'central' as const,
    fontSize: 25,
    fontWeight: 500,
    letterSpacing: 2.5,
  };

  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`} aria-hidden>
      <text {...text} transform={`translate(0 0.9) ${plane}`} fill="#FFFFFF" opacity="0.95">
        {label}
      </text>
      <text {...text} transform={plane} fill={main ? '#FF8C4D' : '#CBC6BC'}>
        {label}
      </text>
    </g>
  );
};

const AiEmphasis = ({ progress }: { progress: MotionValue<number> }) => {
  const on = useTransform(progress, (v) => clamp((v - 0.5) / 0.4));
  const rim = useTransform(on, (v) => v * 0.9);
  const halo = useTransform(on, (v) => v * 0.55);
  const spill = useTransform(halo, (v) => v * 0.35);

  return (
    <g transform={`translate(${CX} ${MID.top}) matrix(${FACE_MATRIX.top} 0 0)`}>
      <m.circle r="86" fill={ORANGE} filter="url(#n3-blur-spill)" style={{ opacity: spill }} />
      <m.circle r="56" fill="none" stroke={ORANGE} strokeWidth="1.4" style={{ opacity: rim }} />
      <m.circle
        r="38"
        fill="none"
        stroke={ORANGE}
        strokeWidth="1"
        strokeDasharray="3 6"
        style={{ opacity: halo }}
      />
      <m.circle r="9" fill={ORANGE} style={{ opacity: rim }} />
    </g>
  );
};

const SyntraExplodedCore = ({
  progress,
  ...props
}: SVGProps<SVGSVGElement> & { progress: MotionValue<number> }) => {
  const strongGlow = useTransform(progress, (v) => clamp((v - 0.4) / 0.5) * 0.6);
  const seam = {
    half: MID.half - 2,
    radius: MID.radius - 2,
    top: MID.top + MID.depth - 1,
    depth: SEAM_GAP + 1,
  };

  const inlay = (slab: (typeof PLATE_SLABS)[number]) => (
    <>
      <path d={topPath(slab, 19)} fill="url(#n3-inlay)" stroke="#DDD9D1" strokeWidth="1.2" />
      <path d={topPath(slab, 20.5)} fill="none" stroke="#fff" strokeWidth="1" opacity="0.9" />
    </>
  );

  return (
    <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
      <CoreDefs />

      <Plate index={0} progress={progress}>
        <SlabBody slab={PLATE_SLABS[0]} />
        <SlabTop slab={PLATE_SLABS[0]} groove={10} />
        <PlateNumber slab={PLATE_SLABS[0]} n={1} />
        <FaceMark slab={BASE} side="right" u={0.5} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
        <FaceMark slab={BASE} side="right" u={0.58} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
        <FaceMark slab={BASE} side="right" u={0.66} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
        <FaceMark slab={BASE} side="left" u={0.32} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
        <FaceMark slab={BASE} side="left" u={0.4} v={0.62} w={4.5} h={4.5} fill="url(#n3-slot)" />
      </Plate>

      <Plate index={1} progress={progress}>
        <SlabBody slab={PLATE_SLABS[1]} />
        <SlabTop slab={PLATE_SLABS[1]} groove={10} />
        <PlateNumber slab={PLATE_SLABS[1]} n={2} />
        <PanelLine slab={BASE} side="left" v={0.3} />
        <PanelLine slab={BASE} side="right" v={0.3} />
      </Plate>

      <Plate index={AI_PLATE} progress={progress}>
        <g className="n3-seam-pulse">
          <path
            d={topPath(MID, 4, CX, BASE.top - MID.top)}
            fill={ORANGE}
            opacity="0.24"
            filter="url(#n3-blur-spill)"
          />
          <path d={bodyPath(seam)} fill={ORANGE} opacity="0.6" filter="url(#n3-blur-glow)" />
        </g>
        <m.path
          d={bodyPath(seam)}
          fill={ORANGE}
          filter="url(#n3-blur-glow)"
          style={{ opacity: strongGlow }}
        />
        <path d={bodyPath(seam)} fill="url(#n3-seam)" />
        <SlabBody slab={MID} />
        <SlabTop slab={MID} groove={11} />
        <PlateNumber slab={MID} n={3} main />
        <PanelLine slab={MID} side="left" v={0.78} />
        <PanelLine slab={MID} side="right" v={0.78} />
        <FaceMark slab={MID} side="left" u={0.62} v={0.42} w={34} h={7.5} fill="url(#n3-slot)" />
        <FaceMark slab={MID} side="left" u={0.34} v={0.42} w={5} h={5} fill="url(#n3-slot)" />
        <FaceMark slab={MID} side="left" u={0.42} v={0.42} w={5} h={5} fill="url(#n3-slot)" />
        <FaceMark slab={MID} side="right" u={0.44} v={0.42} w={5} h={5} fill="url(#n3-slot)" />
        <FaceMark slab={MID} side="right" u={0.52} v={0.42} w={5} h={5} fill="url(#n3-slot)" />
        <FaceMark slab={MID} side="right" u={0.68} v={0.42} w={22} h={4.5} fill="url(#n3-slot)" />
        <g className="n3-seam-pulse">
          <FaceMark slab={MID} side="left" u={0.2} v={0.42} w={7} h={2.6} fill={ORANGE} glow />
        </g>
        <Fastener slab={MID} x={0} y={-MID.half + 28} />
        <Fastener slab={MID} x={-MID.half + 28} y={0} />
        <Fastener slab={MID} x={MID.half - 28} y={0} />
        <Fastener slab={MID} x={0} y={MID.half - 28} />
        <AiEmphasis progress={progress} />
      </Plate>

      <Plate index={3} progress={progress}>
        <SlabBody slab={PLATE_SLABS[3]} />
        <SlabTop slab={PLATE_SLABS[3]} />
        {inlay(PLATE_SLABS[3])}
        <PlateNumber slab={PLATE_SLABS[3]} n={4} />
      </Plate>

      <Plate index={4} progress={progress}>
        <SlabBody slab={PLATE_SLABS[4]} />
        <SlabTop slab={PLATE_SLABS[4]} />
        {inlay(CAP)}
        <CoreLogo x={CX} y={CAP.top} />
      </Plate>
    </svg>
  );
};

// ───── Orbits & Crystal Beads ─────
const SyntraOrbitalSystem = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
    <g fill="none" stroke="#D9D6D0" strokeWidth="1">
      <ellipse cx={CX} cy={CY} rx={RING_RX[0]} ry={RING_RX[0] * RING_FLATTEN} opacity="0.8" />
      <ellipse cx={CX} cy={CY} rx={RING_RX[1]} ry={RING_RX[1] * RING_FLATTEN} opacity="0.65" />
    </g>
  </svg>
);

const ORBIT_NODES: { ring: 0 | 1; angle: number; size: number }[] = [
  { ring: 0, angle: 20, size: 7 },
  { ring: 0, angle: 110, size: 5.5 },
  { ring: 0, angle: 200, size: 8 },
  { ring: 0, angle: 290, size: 6 },
  { ring: 1, angle: 60, size: 6 },
  { ring: 1, angle: 132, size: 8 },
  { ring: 1, angle: 204, size: 5.5 },
  { ring: 1, angle: 276, size: 7 },
  { ring: 1, angle: 348, size: 6.5 },
];

const Crystal = ({ size }: { size: number }) => (
  <g filter="url(#n3-crystal-shadow)">
    <circle r={size * 1.55} fill="url(#n3-crystal-halo)" />
    <circle r={size} fill="url(#n3-crystal-body)" />
    <circle r={size} fill="url(#n3-crystal-refract)" />
    <circle r={size - 0.5} fill="none" stroke="url(#n3-crystal-rim)" strokeWidth="1" />
    <ellipse
      cx={-size * 0.32}
      cy={-size * 0.4}
      rx={size * 0.36}
      ry={size * 0.2}
      transform={`rotate(-30 ${-size * 0.32} ${-size * 0.4})`}
      fill="#FFFFFF"
      opacity="0.95"
    />
    <circle
      cx={size * 0.34}
      cy={-size * 0.5}
      r={Math.max(0.7, size * 0.07)}
      fill="#FFFFFF"
      opacity="0.85"
    />
  </g>
);

const SyntraParticles = ({
  half,
  animate: doAnimate,
  paused = false,
  ...props
}: SVGProps<SVGSVGElement> & { half: 'back' | 'front'; animate: boolean; paused?: boolean }) => {
  const ref = useRef<SVGSVGElement>(null);
  const clipId = `n3-clip-${half}`;

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (paused) svg.pauseAnimations();
    else svg.unpauseAnimations();
  }, [paused]);

  return (
    <svg ref={ref} viewBox="0 0 1000 1000" aria-hidden {...props}>
      <defs>
        <clipPath id={clipId}>
          {half === 'back' ? (
            <rect x="-200" y="-200" width="1400" height={CY + 200} />
          ) : (
            <rect x="-200" y={CY} width="1400" height="700" />
          )}
        </clipPath>
        <linearGradient id="n3-crystal-body" x1="0.15" y1="0.1" x2="0.85" y2="0.95">
          <stop offset="0" stopColor="#FFE7D8" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#FFA56E" stopOpacity="0.88" />
          <stop offset="1" stopColor="#F2661F" stopOpacity="0.95" />
        </linearGradient>
        <radialGradient id="n3-crystal-refract" cx="0.6" cy="0.78" r="0.45">
          <stop offset="0" stopColor="#FFF4EC" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFF4EC" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="n3-crystal-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#C94F12" stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id="n3-crystal-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.5" stopColor="#FF7A2F" stopOpacity="0.12" />
          <stop offset="1" stopColor="#FF7A2F" stopOpacity="0" />
        </radialGradient>
        <filter id="n3-crystal-shadow" x="-80%" y="-80%" width="260%" height="260%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#9A4A1E" floodOpacity="0.25" />
        </filter>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {ORBIT_NODES.map((node, i) => {
          const rx = RING_RX[node.ring];
          const [x, y] = ringPoint(rx, node.angle);
          const dur = MOTION.orbitSeconds[node.ring];
          const reverse = node.ring === 1;
          const start = node.angle / 360;
          const begin = -dur * (reverse ? 1 - start : start);

          return (
            <g
              key={i}
              transform={doAnimate ? undefined : `translate(${x.toFixed(1)} ${y.toFixed(1)})`}
            >
              <Crystal size={node.size} />
              {doAnimate && (
                <animateMotion
                  dur={`${dur}s`}
                  begin={`${begin}s`}
                  repeatCount="indefinite"
                  path={ringPath(rx)}
                  {...(reverse && { keyPoints: '1;0', keyTimes: '0;1', calcMode: 'linear' })}
                />
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
};

// ───── Technical Backdrop ─────
const DOTS = Array.from({ length: 26 }, (_, i) => {
  const a = (i * 137.5 * Math.PI) / 180;
  const r = 160 + ((i * 53) % 340);
  return [
    round(CX + r * Math.cos(a) * 1.02),
    round(CY + r * Math.sin(a) * RING_FLATTEN * 1.6),
    0.8 + (i % 3) * 0.5,
  ] as const;
});

const SyntraTechnicalBackdrop = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
    <defs>
      <linearGradient id="n3-axis-v" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#C9C5BC" stopOpacity="0" />
        <stop offset="0.5" stopColor="#C9C5BC" stopOpacity="0.45" />
        <stop offset="1" stopColor="#C9C5BC" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="n3-axis-h" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#C9C5BC" stopOpacity="0" />
        <stop offset="0.5" stopColor="#C9C5BC" stopOpacity="0.7" />
        <stop offset="1" stopColor="#C9C5BC" stopOpacity="0" />
      </linearGradient>
    </defs>

    <rect x={CX - 0.5} y="110" width="1" height="780" fill="url(#n3-axis-v)" />
    <rect x="70" y={CY - 0.5} width="860" height="1" fill="url(#n3-axis-h)" />

    <g fill="#C9C5BC">
      {DOTS.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} opacity={0.35 + (i % 4) * 0.12} />
      ))}
    </g>

    <g stroke="#C9C5BC" strokeWidth="1" opacity="0.5">
      {(
        [
          [212, 292],
          [790, 690],
          [860, 430],
          [150, 560],
        ] as const
      ).map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x - 5} ${y}h10M${x} ${y - 5}v10`} />
      ))}
    </g>
  </svg>
);

// ───── Stage Card Body & Badges ─────
const STAGE_ICONS = {
  sources: Compass,
  context: FilePen,
  automation: Layers,
  outcomes: ChartNoAxesColumnIncreasing,
};

const StageBadges = ({
  stage,
  tiles,
  className,
}: {
  stage: Stage;
  tiles: boolean;
  className?: string;
}) => (
  <div
    className={cn(
      'hidden shrink-0 items-center @min-[641px]:flex',
      tiles
        ? 'mt-[0.75em] justify-end gap-[0.45em]'
        : 'col-3 row-span-2 gap-[0.3em] self-center',
      className
    )}
  >
    {stage.badges.map((key) => {
      const { Icon, color, bg, label } = BADGE_META[key];
      return tiles ? (
        <span
          key={key}
          className="grid h-[2.15em] w-[2.15em] place-items-center rounded-[0.6em] border border-hairline bg-white shadow-[0_1px_2px_rgb(60_50_40/0.06)]"
          title={label}
        >
          <Icon className="h-[1.2em] w-[1.2em]" style={{ color }} strokeWidth={1.9} aria-hidden />
        </span>
      ) : (
        <span
          key={key}
          title={label}
          className="grid h-[1.45em] w-[1.45em] place-items-center rounded-[0.38em]"
          style={{ background: bg }}
        >
          <Icon className="h-[0.95em] w-[0.95em]" style={{ color }} strokeWidth={2} aria-hidden />
        </span>
      );
    })}
    <span className="sr-only">
      Covers {stage.badges.map((k) => BADGE_META[k].label).join(', ')}
    </span>
  </div>
);

const StageCardBody = ({ index }: { index: number }) => {
  const stage = STAGES[index];
  const main = isMain(stage);
  const Icon = 'icon' in stage && stage.icon ? STAGE_ICONS[stage.icon] : null;

  return (
    <div className="grid grid-cols-[1.35em_minmax(0,1fr)_auto] items-start gap-x-[0.5em]">
      <span className="col-1 row-1 flex h-[1.64em] items-center text-[0.8em] font-medium text-muted-ink tabular-nums">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div
        className={cn(
          'col-2 row-1 flex flex-wrap items-baseline justify-between gap-x-[0.6em]',
          main && 'col-span-2'
        )}
      >
        <p className="text-[1.05em] leading-[1.25] font-semibold tracking-[-0.015em] text-ink md:whitespace-nowrap">
          {stage.title}
        </p>
        {main && (
          <span className="shrink-0 text-[0.72em] font-semibold tracking-[0.12em] text-brand uppercase">
            Main layer
          </span>
        )}
      </div>

      {Icon && (
        <span className="col-1 row-2 mt-[0.4em] flex h-[1.276em] items-center">
          <Icon className="h-[1.25em] w-[1.25em] text-brand" strokeWidth={1.7} aria-hidden />
        </span>
      )}
      <div className={cn('col-2 row-2 mt-[0.4em]', main && 'col-span-2')}>
        <p className="text-[0.88em] leading-[1.45] text-muted-ink">{stage.items.join(' · ')}</p>
        {main && <StageBadges stage={stage} tiles />}
      </div>

      {!main && <StageBadges stage={stage} tiles={false} />}
    </div>
  );
};

// ───── Stage Cards & Connectors ─────
const pct = (n: number) => `${(n / ARTBOARD) * 100}%`;
const cardDirection = (index: number) => (STAGES[index].side === 'left' ? -1 : 1);

const StageCard = ({
  index,
  progress,
  open,
  lit,
  onHover,
}: {
  index: number;
  progress: MotionValue<number>;
  open: boolean;
  lit: boolean;
  onHover: (index: number | null) => void;
}) => {
  const opacity = useTransform(progress, [0.35, 0.9], [0, 1]);
  const x = useTransform(
    progress,
    [0, 1],
    [
      -cardDirection(index) * STAGE_CARDS.restInset,
      cardDirection(index) * STAGE_CARDS.outward,
    ]
  );

  const stage = STAGES[index];
  const { edge, width } = STAGE_CARDS[stage.side];
  const left = stage.side === 'left' ? edge : 100 - edge - width;

  return (
    <li
      style={{ top: pct(cornerY(index)), left: `${left}%`, width: `${width}%` }}
      className="absolute -translate-y-1/2"
    >
      <m.div
        style={{ opacity, x }}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') onHover(index);
        }}
        onPointerLeave={() => onHover(null)}
        className={cn(
          'rounded-[1.3em] border bg-white/82 p-[0.85em_0.9em] backdrop-blur-md transition-[border-color,box-shadow] duration-300',
          open && 'pointer-events-auto',
          lit
            ? 'border-brand/35 shadow-[0_1px_2px_rgb(60_50_40/0.04),0_18px_38px_-18px_rgb(255_122_47/0.4),inset_0_1px_0_rgb(255_255_255/0.9)]'
            : 'border-ink/6 shadow-[0_1px_2px_rgb(60_50_40/0.04),0_14px_34px_-18px_rgb(90_78_62/0.3),inset_0_1px_0_rgb(255_255_255/0.9)]'
        )}
      >
        <StageCardBody index={index} />
      </m.div>
    </li>
  );
};

const StageCards = ({
  progress,
  open,
  hovered,
  onHover,
}: {
  progress: MotionValue<number>;
  open: boolean;
  hovered: number | null;
  onHover: (index: number | null) => void;
}) => (
  <ul
    aria-label="How Nivesh Arambh wealth architecture works"
    aria-hidden={!open}
    className="pointer-events-none absolute inset-0 m-0 hidden list-none p-0 text-[clamp(10px,1.7cqw,15px)] md:block"
  >
    {STAGES.map((stage, i) => (
      <StageCard
        key={stage.title}
        index={i}
        progress={progress}
        open={open}
        lit={hovered === i}
        onHover={onHover}
      />
    ))}
  </ul>
);

const lineEnds = (plate: number, card: number, side: 'left' | 'right') => {
  const dir = side === 'right' ? 1 : -1;
  return { plateX: plate + dir * 7, nodeX: card - dir * 10 };
};

const SyntraStageConnector = ({
  plate,
  card,
  y,
  side,
  index,
  main,
  lit,
  active,
  progress,
  className,
}: {
  className?: string;
  plate: number;
  card: number;
  y: number;
  side: 'left' | 'right';
  index: number;
  main: boolean;
  lit: boolean;
  active: boolean;
  progress: MotionValue<number>;
}) => {
  const show = useTransform(progress, [0.55, 0.9], [0, 1]);
  const t = useMotionValue(0);

  const beadX = useTransform(t, (k) => {
    const ends = lineEnds(plate, card, side);
    return ends.nodeX + (ends.plateX - ends.nodeX) * k;
  });

  const beadOpacity = useTransform([t, show], (vals: number[]) => {
    const [k, s] = vals;
    return s * Math.sin(Math.PI * k);
  });
  const { plateX, nodeX } = lineEnds(plate, card, side);

  useEffect(() => {
    if (!active) return;
    const controls = animate(t, [0, 1], {
      duration: STAGE_CARDS.beadSeconds,
      ease: 'easeInOut',
      repeat: Infinity,
      repeatDelay: 1.4,
      delay: 0.5 + index * 0.25,
    });
    return () => {
      controls.stop();
      t.set(0);
    };
  }, [active, index, t]);

  return (
    <m.svg
      aria-hidden
      viewBox={`0 0 ${ARTBOARD} ${ARTBOARD}`}
      style={{ opacity: show }}
      className={className}
    >
      <line x1={plateX} x2={nodeX} y1={y} y2={y} stroke="#CFCAC1" strokeWidth="1" />
      <m.line
        x1={plateX}
        x2={nodeX}
        y1={y}
        y2={y}
        stroke={ORANGE}
        strokeWidth="1.2"
        initial={false}
        animate={{ opacity: lit ? 0.9 : 0 }}
        transition={{ duration: 0.25 }}
      />
      <circle cx={plateX} cy={y} r="2.6" fill="#A8A399" />
      <m.circle
        cx={nodeX}
        cy={y}
        r={main ? 10 : 8}
        fill={ORANGE}
        initial={false}
        animate={{ opacity: lit || main ? 0.22 : 0.12 }}
        transition={{ duration: 0.25 }}
      />
      <circle cx={nodeX} cy={y} r="3.6" fill={ORANGE} />
      <m.circle cx={beadX} cy={y} r="2.6" fill={ORANGE} style={{ opacity: beadOpacity }} />
    </m.svg>
  );
};

const StageConnectors = ({
  progress,
  active,
  hovered,
}: {
  progress: MotionValue<number>;
  active: boolean;
  hovered: number | null;
}) => (
  <div className="pointer-events-none absolute inset-0 m-0 hidden list-none p-0 text-[clamp(10px,1.7cqw,15px)] md:block">
    {STAGES.map((stage, i) => {
      const { edge, width } = STAGE_CARDS[stage.side];
      const cardEdge = stage.side === 'left' ? (edge + width) * 10 : (100 - edge - width) * 10;
      return (
        <SyntraStageConnector
          key={stage.title}
          plate={tipX(i, stage.side)}
          card={cardEdge}
          y={cornerY(i)}
          side={stage.side}
          index={i}
          main={isMain(stage)}
          lit={hovered === i}
          active={active}
          progress={progress}
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        />
      );
    })}
  </div>
);

const StageList = ({ reduce }: { reduce: boolean }) => (
  <m.ul
    initial={reduce ? false : { opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
    aria-label="How Nivesh Arambh wealth architecture works"
    className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 text-[13px] sm:grid-cols-2 md:hidden"
  >
    {STAGES.map((stage, i) => (
      <li
        key={stage.title}
        className="rounded-[1.3em] border border-ink/6 bg-white/82 p-[0.95em_1.05em] shadow-[0_1px_2px_rgb(60_50_40/0.04),0_14px_34px_-18px_rgb(90_78_62/0.3),inset_0_1px_0_rgb(255_255_255/0.9)] backdrop-blur-md"
      >
        <StageCardBody index={i} />
      </li>
    ))}
  </m.ul>
);

// ───── Core Visual ─────
const subscribeToVisibility = (onChange: () => void) => {
  document.addEventListener('visibilitychange', onChange);
  return () => document.removeEventListener('visibilitychange', onChange);
};
const isPageVisible = () => !document.hidden;
const isPageVisibleOnServer = () => true;

const ParallaxLayer = ({
  x,
  y,
  reach,
  children,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  reach: number;
  children: ReactNode;
}) => {
  const tx = useTransform(x, (v) => v * reach);
  const ty = useTransform(y, (v) => v * reach);
  return (
    <m.div style={{ x: tx, y: ty }} className="pointer-events-none absolute inset-0">
      {children}
    </m.div>
  );
};

const Tilted = ({
  rotateX,
  rotateY,
  children,
}: {
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
  children: ReactNode;
}) => (
  <div className="pointer-events-none absolute inset-0 [perspective:1400px]">
    <m.div style={{ rotateX, rotateY }} className="absolute inset-0">
      <div className="n3-float-layer">{children}</div>
    </m.div>
  </div>
);

const CoreVisual = () => {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const pointerType = useRef('mouse');
  const visualRef = useRef<HTMLDivElement>(null);

  const reduce = useReducedMotion() ?? false;
  const onScreen = useInView(visualRef, { initial: true, margin: '40px' });
  const pageVisible = useSyncExternalStore(
    subscribeToVisibility,
    isPageVisible,
    isPageVisibleOnServer
  );

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 55, damping: 18, mass: 0.9 });
  const y = useSpring(py, { stiffness: 55, damping: 18, mass: 0.9 });
  const rotateY = useTransform(x, (v) => v * MOTION.tiltDegrees);

  const target = useMotionValue(0);
  const progress = useSpring(target, reduce ? { duration: 0.01 } : EXPLODE.spring);

  const rotateX = useTransform([y, progress], (vals: number[]) => {
    const [v, p] = vals;
    return v * -MOTION.tiltDegrees + p * 4;
  });
  const restOpacity = useTransform(progress, [0, 0.04], [1, 0]);
  const explodedOpacity = useTransform(progress, [0, 0.03], [0, 1]);
  const shadowOpacity = useTransform(progress, [0, 1], [1, 0.55]);
  const orbitOpacity = useTransform(progress, [0, 0.6], [1, MOTION.orbitOpenOpacity]);
  const hintOpacity = useTransform(progress, [0, 0.25], [1, 0]);

  const beadsPaused = open || !onScreen || !pageVisible;

  useEffect(() => {
    target.set(open ? 1 : 0);
  }, [open, target]);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - box.left) / box.width - 0.5) * 2);
    py.set(((e.clientY - box.top) / box.height - 0.5) * 2);
  };

  const handlePointerLeave = () => {
    px.set(0);
    py.set(0);
    setOpen(false);
  };

  const handleCardHover = (index: number | null) => {
    setHovered(index);
    if (index !== null && !reduce) setOpen(true);
  };

  const handleCorePointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    pointerType.current = e.pointerType;
  };

  const handleCorePointerEnter = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'mouse' && !reduce) setOpen(true);
  };

  const handleCoreClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (e.detail === 0 || pointerType.current !== 'mouse') setOpen((v) => !v);
  };

  const handleCoreBlur = () => {
    setOpen(false);
  };

  const absSvgClass = 'absolute inset-0 h-full w-full overflow-visible';

  return (
    <LazyMotion features={domAnimation}>
      <>
        <div
          ref={visualRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="n3-enter relative mx-auto aspect-square w-full max-w-[440px] @container md:max-w-[780px] lg:mx-0 lg:w-[104%] lg:max-w-none"
        >
          <div className="absolute inset-0">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.9),rgb(255_255_255/0))]"
            />

            <div className="absolute inset-0 lg:[mask-image:linear-gradient(to_right,transparent_0%,#000_14%)]">
              <ParallaxLayer x={x} y={y} reach={-MOTION.backdropParallax}>
                <SyntraDepthBackdrop className={absSvgClass} />
                <SyntraTechnicalBackdrop className={absSvgClass} />
              </ParallaxLayer>
            </div>

            <ParallaxLayer x={x} y={y} reach={MOTION.ringParallax}>
              <m.div style={{ opacity: orbitOpacity }} className="absolute inset-0">
                <SyntraOrbitalSystem className={absSvgClass} />
                <SyntraParticles
                  half="back"
                  animate={!reduce}
                  paused={beadsPaused}
                  className={absSvgClass}
                />
              </m.div>
            </ParallaxLayer>

            <m.div style={{ opacity: shadowOpacity }} className="absolute inset-0">
              <SyntraCoreShadow className={cn(absSvgClass, 'pointer-events-none')} />
            </m.div>

            <Tilted rotateX={rotateX} rotateY={rotateY}>
              <m.div style={{ opacity: restOpacity }} className="absolute inset-0">
                <SyntraCoreObject className={absSvgClass} />
              </m.div>
              <m.div style={{ opacity: explodedOpacity }} className="absolute inset-0">
                <SyntraExplodedCore progress={progress} className={absSvgClass} />
              </m.div>
              <StageConnectors progress={progress} active={open && !reduce} hovered={hovered} />
            </Tilted>

            <ParallaxLayer x={x} y={y} reach={MOTION.ringParallax}>
              <m.div style={{ opacity: orbitOpacity }} className="absolute inset-0">
                <SyntraParticles
                  half="front"
                  animate={!reduce}
                  paused={beadsPaused}
                  className={absSvgClass}
                />
              </m.div>
            </ParallaxLayer>

            <Tilted rotateX={rotateX} rotateY={rotateY}>
              <StageCards
                progress={progress}
                open={open}
                hovered={hovered}
                onHover={handleCardHover}
              />
            </Tilted>
          </div>

          <m.p
            aria-hidden
            style={{ opacity: hintOpacity }}
            className="pointer-events-none absolute top-[84%] left-1/2 m-0 flex -translate-x-1/2 items-center gap-1.5 text-[12.5px] whitespace-nowrap text-muted-ink"
          >
            <MousePointer2 className="h-3.5 w-3.5 text-brand" strokeWidth={1.8} />
            <span className="hidden [@media(hover:hover)]:inline">Hover to see how it works</span>
            <span className="inline [@media(hover:hover)]:hidden">Tap to see how it works</span>
          </m.p>

          <button
            type="button"
            aria-expanded={open}
            aria-label="Show how Nivesh Arambh wealth architecture works"
            onPointerDown={handleCorePointerDown}
            onPointerEnter={handleCorePointerEnter}
            onClick={handleCoreClick}
            onBlur={handleCoreBlur}
            className="focus-visible:outline-brand absolute top-[30%] left-[22%] h-[44%] w-[56%] cursor-default rounded-[3rem] focus-visible:outline-2 focus-visible:outline-offset-4"
          />
        </div>
        <StageList reduce={reduce} />
      </>
    </LazyMotion>
  );
};

// ───── Flip Label & Hero Copy ─────
const FlipLabel = ({
  children,
  secondary,
}: {
  children: ReactNode;
  secondary?: boolean;
}) => (
  <span className="n3-flip-box">
    <span className={cn('n3-flip-face', secondary ? 'gap-3' : 'gap-2.5')}>{children}</span>
    <span
      aria-hidden
      className={cn('n3-flip-face n3-flip-back', secondary ? 'gap-3' : 'gap-2.5')}
    >
      {children}
    </span>
  </span>
);

const ICONS = { users: Users, star: Star, shield: ShieldCheck };
const rise = (delay: number) => ({ style: { animationDelay: `${delay}s` } });

const HeroCopy = () => (
  <div className="flex flex-col justify-center">
    <p
      {...rise(0.1)}
      className="n3-rise flex items-center gap-3 text-[12px] font-medium tracking-[0.22em] text-muted-ink uppercase"
    >
      <span
        aria-hidden
        className="h-2 w-2 shrink-0 rounded-full bg-brand shadow-[0_0_0_4px_rgb(255_122_47/0.14)]"
      />
      {COPY.eyebrow}
    </p>

    <h1
      id="n3-title"
      {...rise(0.18)}
      className="n3-rise mt-5 text-[clamp(2.25rem,1.1rem+3.6vw,4.35rem)] leading-[1.06] font-normal tracking-[-0.035em] text-ink sm:mt-7"
    >
      {COPY.headline.map((line, i) => (
        <span key={line} className="block">
          {line}
          {i === COPY.headline.length - 1 && (
            <span className="text-brand"> {COPY.accentWord}</span>
          )}
        </span>
      ))}
    </h1>

    <p
      {...rise(0.3)}
      className="n3-rise mt-5 max-w-[30rem] text-[15.5px] leading-[1.6] text-muted-ink sm:mt-7 sm:text-[17px] lg:text-[19px]"
    >
      {COPY.body}
    </p>

    <div
      {...rise(0.4)}
      className="n3-rise mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center"
    >
      <Link
        href="/start-your-sip"
        className="n3-flip inline-flex h-[52px] w-full items-center justify-center rounded-full bg-brand px-6.5 text-[15.5px] font-medium text-white no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:h-[56px] sm:w-auto sm:px-7 sm:text-[16px]"
      >
        <FlipLabel>
          {COPY.primaryCta}
          <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden />
        </FlipLabel>
      </Link>
      <Link
        href="/calculators"
        className="n3-flip inline-flex h-[52px] w-full items-center justify-center rounded-full border border-hairline bg-white/50 px-6 text-[15.5px] font-medium text-ink no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:h-[56px] sm:w-auto sm:text-[16px]"
      >
        <FlipLabel secondary>
          <span className="grid h-5 w-5 place-items-center rounded-full border border-ink">
            <Play className="h-2.5 w-2.5 fill-current" strokeWidth={0} aria-hidden />
          </span>
          {COPY.secondaryCta}
        </FlipLabel>
      </Link>
    </div>

    <dl
      {...rise(0.58)}
      className="n3-rise mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 sm:mt-12 sm:flex-nowrap sm:items-stretch sm:gap-0 lg:mt-20"
    >
      {METRICS.map(({ value, label, icon }, i) => {
        const Icon = ICONS[icon];
        return (
          <div
            key={label}
            className={cn(
              'flex items-center gap-3 sm:pr-6 lg:pr-8',
              i > 0 && 'sm:border-l sm:border-hairline sm:pl-6 lg:pl-8'
            )}
          >
            <Icon className="h-7 w-7 shrink-0 text-ink sm:h-8 sm:w-8" strokeWidth={1.25} aria-hidden />
            <div>
              <dd className="text-[14px] leading-5 font-medium text-ink">{value}</dd>
              <dt className="text-[12.5px] leading-5 text-muted-ink sm:text-[13px]">{label}</dt>
            </div>
          </div>
        );
      })}
    </dl>
  </div>
);

// ───── Floor Grid ─────
const CELL = { w: 84, h: 48 };

const SyntraFloorGrid = ({
  id,
  stroke = '#D3CFC6',
  strokeWidth = 0.8,
  className,
}: SVGProps<SVGSVGElement> & { id: string; stroke?: string; strokeWidth?: number }) => (
  <svg aria-hidden width="100%" height="100%" className={className}>
    <defs>
      <pattern id={id} width={CELL.w} height={CELL.h} patternUnits="userSpaceOnUse">
        <path
          d={`M0 ${CELL.h / 2}L${CELL.w / 2} 0L${CELL.w} ${CELL.h / 2}M0 ${CELL.h / 2}L${CELL.w / 2} ${CELL.h}L${CELL.w} ${CELL.h / 2}`}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
);

const SPOT = 340;

const HeroFloor = () => {
  const ref = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const litRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const spot = spotRef.current;
    const lit = litRef.current;
    const section = el?.parentElement;
    if (!el || !spot || !lit || !section) return;

    const resize = new ResizeObserver(([entry]) => {
      lit.style.width = `${entry.contentRect.width}px`;
      lit.style.height = `${entry.contentRect.height}px`;
    });
    resize.observe(section);

    let frame = 0;
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = section.getBoundingClientRect();
        const x = e.clientX - box.left - SPOT / 2;
        const y = e.clientY - box.top - SPOT / 2;
        spot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        lit.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
        el.dataset.spot = 'on';
      });
    };

    const handlePointerLeave = () => {
      cancelAnimationFrame(frame);
      el.dataset.spot = 'off';
    };

    section.addEventListener('pointermove', handlePointerMove);
    section.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      data-spot="off"
      className="group/floor pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <SyntraFloorGrid id="n3-floor-cell" className="n3-floor-mask absolute inset-0 opacity-35" />
      <div
        ref={spotRef}
        style={{ width: SPOT, height: SPOT }}
        className="absolute top-0 left-0 opacity-0 transition-opacity duration-400 will-change-[transform,opacity] [mask-image:radial-gradient(closest-side,#000_0%,transparent_100%)] group-data-[spot=on]/floor:opacity-70"
      >
        <div ref={litRef} className="n3-floor-mask absolute top-0 left-0 will-change-transform">
          <SyntraFloorGrid
            id="n3-floor-cell-lit"
            stroke="#FF7A2F"
            strokeWidth={1}
            className="absolute inset-0"
          />
        </div>
      </div>
    </div>
  );
};

const motionVars = {
  '--n3-float': MOTION.floatDistance,
  '--n3-float-seconds': `${MOTION.floatSeconds}s`,
} as CSSProperties;

export default function SyntraHero({ className }: { className?: string }) {
  return (
    <div
      style={motionVars}
      className={cn(
        'w-full bg-[radial-gradient(ellipse_60%_70%_at_74%_52%,rgb(255_255_255/0.95)_0%,rgb(255_255_255/0)_70%),radial-gradient(ellipse_40%_45%_at_78%_58%,rgb(255_122_47/0.07)_0%,rgb(255_122_47/0)_70%),radial-gradient(ellipse_50%_40%_at_100%_0%,rgb(233_230_223/0.7)_0%,rgb(233_230_223/0)_70%)] bg-ivory text-ink antialiased [font-family:var(--font-onest),ui-sans-serif,system-ui,sans-serif]',
        className
      )}
    >
      <section
        aria-labelledby="n3-title"
        className="relative isolate overflow-x-clip pt-[84px] sm:pt-[96px] lg:min-h-[100dvh] lg:pt-[104px]"
      >
        <HeroFloor />
        <div className="mx-auto grid max-w-[1440px] items-center gap-6 px-4 pt-5 pb-10 sm:px-8 lg:min-h-[calc(100dvh-104px)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:px-14 lg:py-10 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] xl:gap-20">
          <HeroCopy />
          <CoreVisual />
        </div>
      </section>
    </div>
  );
}
