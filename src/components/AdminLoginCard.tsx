'use client';

import { Component as SignInCard } from '@/components/ui/sign-in-card-2';

export function AdminLoginCard({ fullScreen = true }: { fullScreen?: boolean }) {
  return <SignInCard fullScreen={fullScreen} />;
}
