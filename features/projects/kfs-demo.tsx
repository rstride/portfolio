'use client';

import Image from 'next/image';
import { ArrowUpRight, Play, Square, Terminal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/lib/site-url';

const labels = {
  en: {
    title: 'KFS X in your browser',
    frame: 'Interactive KFS X terminal and examples',
    description: 'Boot a virtual PC, try the shell and switch between consoles. Each session starts with a fresh disk.',
    start: 'Run demo', stop: 'Close demo',
    disk: 'Closing or resetting the demo clears the virtual disk.',
    credits: 'Credits and licences',
    disabled: 'The demo requires JavaScript and WebAssembly.',
  },
  fr: {
    title: 'KFS X dans votre navigateur',
    frame: 'Terminal interactif de KFS X et exemples',
    description: 'Testez le shell et passez d’une console à l’autre sur un PC virtuel. Chaque session repart d’une copie du disque d’origine.',
    start: 'Lancer la démo', stop: 'Fermer la démo',
    disk: 'Fermer ou réinitialiser la démo efface les fichiers de la session.',
    credits: 'Crédits et licences',
    disabled: 'La démo nécessite JavaScript et WebAssembly.',
  },
};

export function KfsDemo({ locale, preview }: { locale: Locale; preview: string }) {
  const t = labels[locale];
  const [running, setRunning] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const observer = useRef<ResizeObserver | null>(null);

  function syncMotion() {
    const root = panel.current?.querySelector('iframe')?.contentDocument?.documentElement;
    root?.toggleAttribute('data-static', document.documentElement.dataset.motion === 'off');
  }

  useEffect(() => {
    // The projects index links straight to the live demo. A regular visit to
    // the article only downloads the preview, never the VM or disk image.
    const followLink = () => {
      if (location.hash === '#demo') setRunning(true);
    };
    const frame = requestAnimationFrame(followLink);
    window.addEventListener('hashchange', followLink);
    window.addEventListener('portfolio-motion', syncMotion);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', followLink);
      window.removeEventListener('portfolio-motion', syncMotion);
      observer.current?.disconnect();
    };
  }, []);

  function toggle() {
    if (running) {
      observer.current?.disconnect();
      if (location.hash === '#demo') history.replaceState(history.state, '', location.pathname + location.search);
    }
    setRunning(!running);
    panel.current?.scrollIntoView({ block: 'start' });
  }

  function fitTerminal(frame: HTMLIFrameElement) {
    // The command panel moves below the terminal on phones. Fit the content
    // after each resize and after an in-guest reset reloads the document.
    observer.current?.disconnect();
    const bench = frame.contentDocument?.querySelector('.bench');
    if (!bench) return;
    syncMotion();
    observer.current = new ResizeObserver(([entry]) => {
      // Changing the frame's height also resizes its document. Write on the
      // next frame so WebKit can finish delivering the current measurements.
      const height = Math.ceil(entry.contentRect.height);
      requestAnimationFrame(() => {
        if (frame.contentDocument !== bench.ownerDocument || bench.ownerDocument.body.classList.contains('expanded')) return;
        if (frame.clientHeight !== height) frame.style.height = height + 'px';
      });
    });
    observer.current.observe(bench);
  }

  return (
    <section id="demo" ref={panel} className="kfs-demo" aria-labelledby="demo-heading" data-running={running}>
      <div className="kfs-launcher">
        <div>
          <h2 id="demo-heading"><Terminal size={24} aria-hidden />{t.title}</h2>
          <p>{running ? t.disk : t.description}</p>
          <noscript><p>{t.disabled}</p></noscript>
        </div>
        <button type="button" className="cta-primary" onClick={toggle} aria-expanded={running} aria-controls="kfs-machine">
          {running ? <Square size={15} fill="currentColor" aria-hidden /> : <Play size={16} fill="currentColor" aria-hidden />}
          {running ? t.stop : t.start}
        </button>
        {!running && (
          <div className="kfs-preview" aria-hidden="true">
            <Image src={preview} width={1360} height={983} alt="" unoptimized />
          </div>
        )}
      </div>
      <div id="kfs-machine" hidden={!running}>
        {running && (
          <iframe
            title={t.frame}
            src={'/demos/kfs/index.html?embed=1&lang=' + locale}
            onLoad={(event) => fitTerminal(event.currentTarget)}
          />
        )}
      </div>
      <a className="portfolio-evidence" href="/demos/kfs/credits.html" target="_blank" rel="noopener noreferrer">
        {t.credits}<ArrowUpRight size={14} aria-hidden />
      </a>
    </section>
  );
}
