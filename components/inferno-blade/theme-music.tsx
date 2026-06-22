'use client';

import { useEffect } from 'react';
import { preloadThemeMusic } from '@/lib/theme-music-player';

export default function ThemeMusic({ isActive = true }: { isActive?: boolean }) {
  useEffect(() => {
    if (!isActive) return;
    preloadThemeMusic().catch(() => undefined);
  }, [isActive]);

  return null;
}
