import { useState } from 'react';

function detectDesktopPointer(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    navigator.maxTouchPoints === 0 &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );
}

export function useIsDesktopPointer(): boolean {
  const [isDesktopPointer] = useState<boolean>(detectDesktopPointer);
  return isDesktopPointer;
}
