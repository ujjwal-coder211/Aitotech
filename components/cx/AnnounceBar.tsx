import Link from 'next/link';

/**
 * The thin dark strip above the navbar, the way the reference site opens.
 *
 * It carries one offer and nothing else. What it says has to stay true: the
 * consultation is genuinely free and genuinely does come before any quote, so
 * this is the site's existing promise moved somewhere people read first — not
 * a new claim invented to fill the bar.
 */
export default function AnnounceBar() {
  return (
    <div className="bg-navy-deep text-white">
      <Link
        href="/contact"
        className="mx-auto flex max-w-[1120px] items-center justify-center gap-3 px-5 py-2.5 text-center transition-opacity hover:opacity-90"
      >
        <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-white/10">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path
              d="M8 1.6v12.8M1.6 8h12.8"
              stroke="#2ea3e8"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <span className="text-[13.5px] leading-snug">
          <span className="font-semibold">Free 30-minute consultation.</span>{' '}
          <span className="text-white/70">We map what you need before quoting anything.</span>
        </span>
      </Link>
    </div>
  );
}
