'use client';

import { useEffect, useRef } from 'react';

export function ArticleBody({ html, className = '' }: { html: string; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new ResizeObserver(entries => {
      for (const { target } of entries) {
        const region = target.closest<HTMLElement>('.table-scroll');
        if (!region) continue;
        const wide = region.scrollWidth > region.clientWidth;
        region.classList.toggle('is-wide', wide);
        region.tabIndex = wide ? 0 : -1;
      }
    });
    root.current?.querySelectorAll('.table-scroll, .table-scroll table').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [html]);
  return <div ref={root} className={`article-body ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
