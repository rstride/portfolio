'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { normalizeContactSource, contactTopic } from '@/features/contact/schema';
import { ArrowUpRight, Globe, Menu, X } from 'lucide-react';
import { MotionToggle } from './motion/motion-toggle';
import { BlogAlternates, type BlogSlugIndex } from '@/lib/blog-alternates';

function Wordmark({ english, onClick }: { english: boolean; onClick?: () => void }) {
  return (
    <Link
      href={english ? '/en' : '/'}
      aria-label={english ? 'RS. Home of Romain Stride' : 'RS. Accueil de Romain Stride'}
      className="wordmark"
      onClick={onClick}
    >
      RS<span>.</span>
    </Link>
  );
}

export function Navigation({ publishedBlogSlugs }: { publishedBlogSlugs: BlogSlugIndex }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const mobileOverlayRef = useRef<HTMLDivElement>(null);
  const hasOpenedMobileMenuRef = useRef(false);
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');

  const base = isEnglish ? '/en' : '';
  const navItems = [
    { name: isEnglish ? 'Home' : 'Accueil', path: base || '/' },
    { name: isEnglish ? 'Projects' : 'Projets', path: base + '/projects' },
    { name: 'Blog', path: base + '/blog' },
  ];
  const menuLinks = navItems.map(({ name, path }) => {
    const isActive = pathname === path || (path !== '/' && path !== '/en' && pathname.startsWith(path + '/'));
    return (
      <Link
        key={path}
        href={path}
        aria-current={isActive ? 'page' : undefined}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        {name}
      </Link>
    );
  });
  const languageToggleLabel = isEnglish ? 'FR · Switch to French' : 'EN · Basculer en anglais';
  const openMenuLabel = isEnglish ? 'Open navigation menu' : 'Ouvrir le menu de navigation';
  const closeMenuLabel = isEnglish ? 'Close navigation menu' : 'Fermer le menu de navigation';

  const toggleLanguage = () => {
    const destination = BlogAlternates.languageSwitchPath(pathname, publishedBlogSlugs);
    const params = new URLSearchParams(location.search);
    const keep = new URLSearchParams();
    if (destination.endsWith('/blog')) {
      for (const key of ['category', 'tag', 'q', 'page']) {
        const value = params.get(key);
        if (value) keep.set(key, value);
      }
    }
    if (destination.endsWith('/contact')) {
      if (!window.dispatchEvent(new Event('contact-language-change', { cancelable: true }))) return;
      const source = normalizeContactSource(params.get('source'));
      const topic = contactTopic(params);
      if (source) keep.set('source', source);
      if (topic) keep.set('topic', topic);
    }
    setIsMobileMenuOpen(false);
    router.push(destination + (keep.size ? '?' + keep : ''));
  };

  useEffect(() => {
    if (!isMobileMenuOpen) {
      document.body.style.overflow = '';
      if (hasOpenedMobileMenuRef.current) {
        menuButtonRef.current?.focus();
        hasOpenedMobileMenuRef.current = false;
      }
      return;
    }

    hasOpenedMobileMenuRef.current = true;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const getFocusableElements = () => {
      const overlay = mobileOverlayRef.current;

      if (!overlay) {
        return [];
      }

      return Array.from(
        overlay.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute('disabled') && element.getAttribute('aria-hidden') !== 'true');
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const focusableElements = getFocusableElements();

      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    const desktop = window.matchMedia('(min-width: 60rem)');
    const onBreakpointChange = () => {
      if (desktop.matches) setIsMobileMenuOpen(false);
    };
    desktop.addEventListener('change', onBreakpointChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      desktop.removeEventListener('change', onBreakpointChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMobileMenuOpen]);

  const languageButton = (
    <button
      type="button"
      className="language-toggle"
      onClick={toggleLanguage}
      title={languageToggleLabel}
      aria-label={languageToggleLabel}
    >
      <Globe size={17} aria-hidden />{isEnglish ? 'FR' : 'EN'}
    </button>
  );

  const contact = (
    <Link
      href={base + '/contact?source=nav_cta'}
      aria-current={pathname === base + '/contact' ? 'page' : undefined}
      className="nav-contact"
      onClick={() => setIsMobileMenuOpen(false)}
    >
      Contact<ArrowUpRight size={17} aria-hidden />
    </Link>
  );

  return (
    <>
      <nav className="site-nav" aria-label={isEnglish ? 'Main navigation' : 'Navigation principale'}>
        <div className="chrome-frame">
          <Wordmark english={isEnglish} />
          <div className="nav-links">{menuLinks}</div>
          <div className="nav-actions">
            <MotionToggle english={isEnglish} />
            {languageButton}
            {contact}
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={isMobileMenuOpen}
              aria-controls={isMobileMenuOpen ? 'mobile-navigation-overlay' : undefined}
              aria-label={isMobileMenuOpen ? closeMenuLabel : openMenuLabel}
              onClick={() => setIsMobileMenuOpen(true)}
              className="mobile-nav-toggle"
            >
              <Menu size={23} aria-hidden />
            </button>
          </div>
        </div>
        {/^\/(?:en\/)?(?:blog|projects)\/[^/]+$/.test(pathname) && (
          <span key={pathname} className="reading-progress" aria-hidden="true" />
        )}
      </nav>

      {isMobileMenuOpen && (
        <div
          ref={mobileOverlayRef}
          id="mobile-navigation-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="mobile-nav-overlay"
        >
          <div className="chrome-frame">
            <div className="mobile-nav-header">
              <Wordmark english={isEnglish} onClick={() => setIsMobileMenuOpen(false)} />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mobile-nav-toggle"
                aria-label={closeMenuLabel}
              >
                <X size={23} aria-hidden />
              </button>
            </div>
            <div className="mobile-nav-links">{menuLinks}</div>
            <div className="mobile-nav-actions">{contact}{languageButton}</div>
          </div>
        </div>
      )}
    </>
  );
}
