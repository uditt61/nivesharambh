import { NextResponse, connection } from 'next/server';

export interface MarketIndexQuote {
  id: string;
  exchange: 'NSE' | 'BSE';
  symbol: string;
  label: string;
  instrumentKey: string;
  ltp: number | null;
  prevClose: number | null;
  change: number | null;
  changePercent: number | null;
}

export interface MarketIndicesPayload {
  ok: boolean;
  live: boolean;
  source: 'upstox' | 'unconfigured' | 'stale-cache' | 'error';
  updatedAt: string;
  indices: MarketIndexQuote[];
}

const INDEX_DEFINITIONS: Array<{
  id: string;
  exchange: 'NSE' | 'BSE';
  symbol: string;
  label: string;
  instrumentKey: string;
}> = [
  {
    id: 'nifty50',
    exchange: 'NSE',
    symbol: 'NIFTY 50',
    label: 'NSE Benchmark Index',
    instrumentKey: 'NSE_INDEX|Nifty 50',
  },
  {
    id: 'sensex',
    exchange: 'BSE',
    symbol: 'SENSEX',
    label: 'BSE Benchmark Index',
    instrumentKey: 'BSE_INDEX|Sensex',
  },
  {
    id: 'banknifty',
    exchange: 'NSE',
    symbol: 'BANK NIFTY',
    label: 'Banking Sector Index',
    instrumentKey: 'NSE_INDEX|Nifty Bank',
  },
  {
    id: 'finnifty',
    exchange: 'NSE',
    symbol: 'FINNIFTY',
    label: 'Financial Services Index',
    instrumentKey: 'NSE_INDEX|Nifty Fin Service',
  },
];

const CACHE_TTL_MS = 15_000;
let cachedResponse: { expiresAt: number; payload: MarketIndicesPayload } | null = null;

interface UpstoxLtpQuote {
  last_price?: number;
  cp?: number;
}

function buildFallbackIndices(): MarketIndexQuote[] {
  return INDEX_DEFINITIONS.map((def) => ({
    ...def,
    ltp: null,
    prevClose: null,
    change: null,
    changePercent: null,
  }));
}

function pickUpstoxEntry(
  data: Record<string, UpstoxLtpQuote> | undefined,
  instrumentKey: string
): UpstoxLtpQuote | undefined {
  if (!data) return undefined;
  return data[instrumentKey] ?? data[instrumentKey.replace('|', ':')];
}

export async function GET() {
  await connection();

  const token = (
    process.env.UPSTOX_ACCESS_TOKEN ||
    process.env.UPSTOX_ANALYTICS_TOKEN ||
    ''
  ).trim();

  if (!token) {
    return NextResponse.json(
      {
        ok: true,
        live: false,
        source: 'unconfigured',
        updatedAt: new Date().toISOString(),
        indices: buildFallbackIndices(),
      } satisfies MarketIndicesPayload,
      {
        headers: {
          'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
        },
      }
    );
  }

  const now = Date.now();
  if (cachedResponse && now < cachedResponse.expiresAt) {
    return NextResponse.json(cachedResponse.payload, {
      headers: {
        'Cache-Control': 'public, s-maxage=15, stale-while-revalidate=30',
      },
    });
  }

  try {
    const keysParam = INDEX_DEFINITIONS.map((d) => d.instrumentKey).join(',');
    const url = `https://api.upstox.com/v3/market-quote/ltp?instrument_key=${encodeURIComponent(keysParam)}`;

    const res = await fetch(url, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
      cache: 'no-store',
      signal: AbortSignal.timeout(6000),
    });

    if (!res.ok) {
      throw new Error(`Upstox API responded with status ${res.status}`);
    }

    const json = (await res.json()) as {
      status?: string;
      data?: Record<string, UpstoxLtpQuote>;
    };

    const indices: MarketIndexQuote[] = INDEX_DEFINITIONS.map((def) => {
      const entry = pickUpstoxEntry(json.data, def.instrumentKey);
      const ltp = typeof entry?.last_price === 'number' ? entry.last_price : null;
      const prevClose = typeof entry?.cp === 'number' ? entry.cp : null;
      const change = ltp !== null && prevClose !== null ? ltp - prevClose : null;
      const changePercent =
        change !== null && prevClose !== null && prevClose > 0 ? (change / prevClose) * 100 : null;

      return {
        ...def,
        ltp,
        prevClose,
        change,
        changePercent,
      };
    });

    const hasAnyQuote = indices.some((idx) => idx.ltp !== null);
    const payload: MarketIndicesPayload = {
      ok: true,
      live: hasAnyQuote,
      source: hasAnyQuote ? 'upstox' : 'error',
      updatedAt: new Date().toISOString(),
      indices,
    };

    if (hasAnyQuote) {
      cachedResponse = { expiresAt: now + CACHE_TTL_MS, payload };
    }

    return NextResponse.json(payload, {
      headers: {
        'Cache-Control': 'public, s-maxage=15, stale-while-revalidate=30',
      },
    });
  } catch {
    if (cachedResponse) {
      const stalePayload: MarketIndicesPayload = {
        ...cachedResponse.payload,
        source: 'stale-cache',
      };
      return NextResponse.json(stalePayload, {
        headers: {
          'Cache-Control': 'public, s-maxage=10, stale-while-revalidate=20',
        },
      });
    }

    return NextResponse.json(
      {
        ok: true,
        live: false,
        source: 'error',
        updatedAt: new Date().toISOString(),
        indices: buildFallbackIndices(),
      } satisfies MarketIndicesPayload,
      {
        headers: {
          'Cache-Control': 'public, s-maxage=15, stale-while-revalidate=30',
        },
      }
    );
  }
}
