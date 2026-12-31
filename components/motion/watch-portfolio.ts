// Keep the server-rendered page readable even before hydration. Only animate
// entries which cross into view after the initial viewport has been painted.
const entries = [
  '.section-heading', '.selected-work article', '.writing-list article',
  '.archive-highlights', '.project-card', '.project-cover', '.project-closing', '.article-body > h2',
  '.article-body > figure', 'article > footer',
].join(',');

// These surfaces have looping animations to pause when they leave the viewport.
const animated = '.home-hero, .selected-work article, .project-card, .archive-highlights';

function observeEntries(main: HTMLElement) {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((changes) => {
    for (const { target, isIntersecting } of changes) {
      if (target.matches(animated)) {
        target.toggleAttribute('data-outside', !isIntersecting);
      }
      if (!isIntersecting) continue;
      if (target.hasAttribute('data-waiting')) {
        target.removeAttribute('data-waiting');
        target.setAttribute('data-entered', '');
      }
      if (!target.matches(animated)) observer.unobserve(target);
    }
  });

  const targets = main.querySelectorAll(entries + ',.home-hero');
  for (const target of targets) {
    if (target.getBoundingClientRect().top >= window.innerHeight) {
      target.setAttribute('data-waiting', '');
    }
    observer.observe(target);
  }

  return () => {
    observer.disconnect();
    for (const target of targets) {
      target.removeAttribute('data-outside');
      target.removeAttribute('data-waiting');
      target.removeAttribute('data-entered');
    }
  };
}

// Read the fixed hit area rather than the tilted artwork. CSS handles the
// easing, and idle pages have no running JavaScript animation loop.
function trackPointer(main: HTMLElement) {
  let active: HTMLElement | null = null;
  let frame = 0;

  function reset() {
    cancelAnimationFrame(frame);
    active?.style.removeProperty('--pointer-x');
    active?.style.removeProperty('--pointer-y');
    active = null;
  }

  function move({ pointerType, target, clientX, clientY }: PointerEvent) {
    if (pointerType === 'touch' || !(target instanceof Element)) return;
    const surface = target.closest<HTMLElement>('.home-hero, .work-link');
    if (surface !== active) reset();
    if (!surface) return;
    active = surface;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const { left, top, width, height } = surface.getBoundingClientRect();
      surface.style.setProperty('--pointer-x', String(2 * (clientX - left) / width - 1));
      surface.style.setProperty('--pointer-y', String(2 * (clientY - top) / height - 1));
    });
  }

  main.addEventListener('pointermove', move);
  main.addEventListener('pointerleave', reset);
  main.addEventListener('pointercancel', reset);
  return () => {
    main.removeEventListener('pointermove', move);
    main.removeEventListener('pointerleave', reset);
    main.removeEventListener('pointercancel', reset);
    reset();
  };
}

export function watchPortfolio() {
  const main = document.getElementById('main');
  if (!main) return;

  const stopObserving = observeEntries(main);
  const stopTracking = trackPointer(main);
  return () => {
    stopObserving?.();
    stopTracking();
  };
}
