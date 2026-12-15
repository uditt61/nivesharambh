'use client';

import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

function useIsHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

interface ObfuscatedEmailLinkProps {
  /** Base64-encoded email address so raw email text is absent from SSR HTML and RSC payloads. */
  encodedEmail: string;
  className?: string;
}

export function ObfuscatedEmailLink({ encodedEmail, className }: ObfuscatedEmailLinkProps) {
  const hydrated = useIsHydrated();

  let email: string | null = null;
  if (hydrated) {
    try {
      const decoded = window.atob(encodedEmail).trim();
      if (decoded.includes('@')) {
        email = decoded;
      }
    } catch {
      email = null;
    }
  }

  if (!email) {
    return (
      <span className={className} aria-label="Email advisory desk">
        Email Advisory Desk
      </span>
    );
  }

  return (
    <a href={`mailto:${email}`} className={className}>
      {email}
    </a>
  );
}
