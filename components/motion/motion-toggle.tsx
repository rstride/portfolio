'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { watchPortfolio } from './watch-portfolio';

function subscribe(onChange: () => void) {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  preference.addEventListener('change', onChange);
  window.addEventListener('portfolio-motion', onChange);
  return () => {
    preference.removeEventListener('change', onChange);
    window.removeEventListener('portfolio-motion', onChange);
  };
}

function motionOff() {
  return document.documentElement.dataset.motion === 'off'
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function toggleMotion() {
  const root = document.documentElement;
  const next = root.dataset.motion === 'off' ? 'on' : 'off';
  root.dataset.motion = next;
  try {
    localStorage.setItem('portfolio-motion', next);
  } catch {
    // The control still works on this page if browser storage is disabled.
  }
  window.dispatchEvent(new Event('portfolio-motion'));
}

export function MotionToggle({ english }: { english: boolean }) {
  const pathname = usePathname();
  const off = useSyncExternalStore(subscribe, motionOff, () => false);
  const label = english
    ? (off ? 'Enable animations' : 'Pause animations')
    : (off ? 'Activer les animations' : 'Suspendre les animations');

  useEffect(() => {
    if (!off) return watchPortfolio();
  }, [off, pathname]);

  return (
    <button className="motion-toggle" type="button" onClick={toggleMotion} aria-label={label} data-tip={label}>
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" aria-hidden="true">
        <circle cx="12" cy="12" r="10" strokeWidth="1.6" strokeDasharray="23 5 5 5 20 5" />
        {off
          ? <path d="M10 7.5 16.5 12 10 16.5Z" fill="currentColor" strokeLinejoin="round" />
          : <path d="M9.6 8.5v7m4.8-7v7" strokeWidth="2.4" strokeLinecap="round" />}
      </svg>
    </button>
  );
}
