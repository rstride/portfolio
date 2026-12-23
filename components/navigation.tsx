'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { normalizeContactSource, getContactServiceOption } from '@/features/contact/schema';
import { Globe, Menu, X } from 'lucide-react';
import { BlogAlternates, type BlogSlugIndex } from '@/lib/blog-alternates';

export function Navigation({ publishedBlogSlugs }: { publishedBlogSlugs: BlogSlugIndex }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const mobileOverlayRef = useRef<HTMLDivElement>(null);
  const hasOpenedMobileMenuRef = useRef(false);
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');

  const navItems = isEnglish ? [
    { name: 'HOME', path: '/en' },
    { name: 'PROJECTS', path: '/en/projects' },
    { name: 'SERVICES', path: '/en/services' },
    { name: 'ARTICLES', path: '/en/blog' },
  ] : [
    { name: 'ACCUEIL', path: '/' },
    { name: 'PROJETS', path: '/projects' },
    { name: 'SERVICES', path: '/services' },
    { name: 'ARTICLES', path: '/blog' },
  ];
  const primaryCta = isEnglish
    ? { label: 'Contact me', path: '/en/contact?source=nav_cta' }
    : { label: 'Me contacter', path: '/contact?source=nav_cta' };
  const languageToggleLabel = isEnglish ? 'FR · Switch to French' : 'EN · Basculer en anglais';
  const openMenuLabel = isEnglish ? 'Open navigation menu' : 'Ouvrir le menu de navigation';
  const closeMenuLabel = isEnglish ? 'Close navigation menu' : 'Fermer le menu de navigation';

  const toggleLanguage = () => {
    const destination = BlogAlternates.languageSwitchPath(pathname, publishedBlogSlugs);
    const params = new URLSearchParams(location.search);
    const keep = new URLSearchParams();
    if (destination.endsWith('/blog')) {
      for (const key of ['category', 'tag', 'q']) {
        const value = params.get(key);
        if (value) keep.set(key, value);
      }
    }
    if (destination.endsWith('/contact')) {
      if (!window.dispatchEvent(new Event('contact-language-change', { cancelable: true }))) return;
      const source = normalizeContactSource(params.get('source'));
      const service = params.get('service');
      if (source) keep.set('source', source);
      if (service && getContactServiceOption(service)) keep.set('service', service);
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

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav className="fixed top-0 z-50 bg-[#0c0e12]/90 backdrop-blur-md border-b border-outline-variant/20 w-full py-4">
        <div className="chrome-frame flex justify-between items-center gap-6">
          <Link href={isEnglish ? "/en" : "/"} className="text-xl font-bold tracking-tighter text-primary font-headline uppercase whitespace-nowrap">
            ROMAIN_STRIDE //
          </Link>
          
          <div className="hidden xl:flex items-center gap-8 font-headline uppercase tracking-widest text-sm">
            {navItems.map((item) => {
              const isActive = pathname === item.path || (item.path !== '/' && item.path !== '/en' && pathname.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`transition-colors duration-300 ${
                    isActive 
                      ? 'text-primary font-black border-b-2 border-primary pb-1' 
                      : 'text-on-surface/60 hover:text-primary focus-visible:text-primary'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <Link
              href={primaryCta.path}
              className="cta-primary hidden xl:inline-flex whitespace-nowrap text-xs tracking-[0.16em] px-5 py-3"
            >
              {primaryCta.label}
            </Link>
            <button 
              onClick={toggleLanguage}
              className="min-h-11 p-2 text-on-surface/60 hover:text-primary focus-visible:text-primary hover:bg-surface-container transition-all duration-300 active:scale-90 flex items-center gap-2"
              title={languageToggleLabel}
              aria-label={languageToggleLabel}
            >
              <Globe className="w-5 h-5" />
              <span className="font-mono text-xs font-bold">{isEnglish ? 'FR' : 'EN'}</span>
            </button>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-overlay"
              aria-label={isMobileMenuOpen ? closeMenuLabel : openMenuLabel}
              onClick={() => setIsMobileMenuOpen(true)}
              className="xl:hidden min-h-11 p-2 text-on-surface/60 hover:text-primary focus-visible:text-primary"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen ? (
        <div
          ref={mobileOverlayRef}
          id="mobile-navigation-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="mobile-nav-overlay xl:hidden"
        >
          <div className="mobile-nav-grid"></div>
          <div className="mobile-nav-shell chrome-frame">
            <div className="mobile-nav-header">
              <Link
                href={isEnglish ? '/en' : '/'}
                className="text-xl font-bold tracking-tighter text-primary font-headline uppercase whitespace-nowrap"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                ROMAIN_STRIDE //
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mobile-nav-close"
                aria-label={closeMenuLabel}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mobile-nav-body">
              <div className="mobile-nav-rail">
                <span className="mobile-nav-kicker">{isEnglish ? 'Navigation // Mobile Access' : 'Navigation // Accès Mobile'}</span>
                <span className="mobile-nav-line"></span>
              </div>

              <Link
                href={primaryCta.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="mobile-nav-cta"
              >
                {primaryCta.label}
              </Link>

              <div className="mobile-nav-links">
                {navItems.map((item, index) => {
                  const isActive = pathname === item.path || (item.path !== '/' && item.path !== '/en' && pathname.startsWith(item.path));
                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`mobile-nav-link ${isActive ? 'mobile-nav-link-active' : ''}`}
                    >
                      <span className="mobile-nav-link-index">
                        {String(index).padStart(2, '0')}
                      </span>
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={toggleLanguage}
                className="mobile-nav-language"
                title={languageToggleLabel}
                aria-label={languageToggleLabel}
              >
                <Globe className="w-5 h-5" />
                <span>{isEnglish ? 'Switch to French' : 'Basculer en anglais'}</span>
                <span className="mobile-nav-language-code">{isEnglish ? 'FR' : 'EN'}</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
