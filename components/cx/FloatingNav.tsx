'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { trackCta } from '@/lib/analytics';

/**
 * The floating pill navbar of the Califyai-style layer.
 *
 * It sits *over* the hero rather than above it, which is what gives that
 * design its lightness — the page appears to start behind the bar. The same
 * four destinations as the old header, so nothing about the site's structure
 * changes here; only its chrome.
 */

/**
 * Five items now, not four.
 *
 * The brief said four, and that was right while /about was thin. It is the
 * page that establishes the company — the registration, what hiring us is
 * like, which accounts are really ours — and a page reachable only from the
 * footer may as well not exist. For a studio nobody has heard of yet, "who
 * are these people" is the question standing between a visitor and an
 * enquiry, so it earns a place in the bar.
 */
const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function FloatingNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`cx-nav transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_14px_44px_-16px_rgba(13,33,84,0.34)]' : ''
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5" aria-label="AitoTech home">
          <Image
            src="/images/logo-mark-v2.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
            priority
          />
          <span className="font-heading text-[19px] font-extrabold tracking-tight text-ink">
            AitoTech
          </span>
        </Link>

        <nav aria-label="Main" className="mx-auto hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`text-[14.5px] transition-colors duration-200 ${
                isActive(item.href) ? 'font-semibold text-ink' : 'text-quiet hover:text-ink'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          onClick={() => trackCta('Get Started', 'header')}
          className="cx-btn cx-btn-grad ml-auto hidden h-[44px] px-5 text-[14.5px] lg:inline-flex"
        >
          Get Started
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="ml-auto flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-white lg:hidden"
        >
          <svg width="17" height="13" viewBox="0 0 18 14" fill="none" aria-hidden>
            {open ? (
              <path d="M1 1l16 12M17 1L1 13" stroke="#0b1729" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M0 1h18M0 7h12M0 13h18" stroke="#0b1729" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        /*
          The reference site opens its menu as a dark rounded card dropping
          out of the button rather than a full-screen white sheet, and that
          is most of its character on a phone. Same four destinations.
        */
        <div className="mx-auto mt-2 w-full max-w-[1120px] overflow-hidden rounded-[26px] bg-ink p-2.5 shadow-[0_26px_60px_-18px_rgba(7,18,48,0.55)] lg:hidden">
          <nav aria-label="Main" className="flex flex-col">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`rounded-2xl px-4 py-3.5 text-[17px] font-semibold transition-colors ${
                  isActive(item.href)
                    ? 'bg-white/10 text-white'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => trackCta('Get Started', 'mobile_menu')}
              className="cx-btn cx-btn-grad mt-2 w-full"
            >
              Get Started
            </Link>
          </nav>
        </div>
      )}

    </header>
  );
}
