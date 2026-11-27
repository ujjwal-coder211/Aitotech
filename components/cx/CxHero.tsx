import Reveal from '@/components/ap/Reveal';
import TrackedLink from '@/components/ap/TrackedLink';
import HeroShowcase from '@/components/ap/HeroShowcase';

/**
 * Hero in the Califyai-style layer: centred, a lot of air, one highlighted
 * phrase carrying the promise, and the product shown directly underneath
 * rather than beside the copy.
 *
 * Everything stated here is something the business can stand behind — the
 * registration, the free consultation, the scoping promise. The reference
 * sites all run a "trusted by N clients" badge with stock avatars; that badge
 * is missing here on purpose, and stays missing until there are real numbers
 * and real logos to put in it.
 */

const CHECKS = [
  'Free 30-minute consultation',
  'Scope agreed before any quote',
  'One team builds and runs it',
];

export default function CxHero() {
  return (
    <section className="relative overflow-hidden">
      {/* the soft blue wash the whole look rests on */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -top-24 bg-gradient-to-b from-[#e8f2fd] via-[#f4f9fe] to-white"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 42% at 50% 0%, rgba(99,102,241,0.14), transparent 72%)',
        }}
      />

      <div className="ap-wrap relative pb-16 pt-12 sm:pb-20 sm:pt-16">
        <Reveal stagger={0.08} className="mx-auto max-w-[920px] text-center">
          <span className="cx-pill">
            <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-ok-wash">
              <svg width="11" height="9" viewBox="0 0 12 10" fill="none" aria-hidden>
                <path
                  d="M1 5l3.2 3.2L11 1.4"
                  stroke="#17a34a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            Udyam-registered business · Delhi, India
          </span>

          <h1 className="cx-h1 mt-7">
            Building digital solutions that{' '}
            <span className="cx-mark">grow businesses</span>
          </h1>

          <p className="mx-auto mt-7 max-w-[62ch] text-[17px] leading-relaxed text-quiet sm:text-[19px]">
            Websites, applications and AI automation, built around how your business actually
            works — so more people find you, more of them become customers, and the work behind it
            runs without the chaos.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <TrackedLink
              href="/contact"
              event="Book a Free Consultation"
              location="hero"
              className="cx-btn cx-btn-grad"
            >
              Book a Free Consultation
              <svg width="16" height="14" viewBox="0 0 17 14" fill="none" aria-hidden>
                <path
                  d="M1 7h14m0 0l-5.2-5.2M15 7l-5.2 5.2"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </TrackedLink>
            <TrackedLink
              href="/services"
              event="Explore Services"
              location="hero"
              className="cx-btn cx-btn-plain"
            >
              Explore our services
            </TrackedLink>
          </div>

          <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            {CHECKS.map((check) => (
              <li key={check} className="cx-check">
                <svg width="15" height="12" viewBox="0 0 12 10" fill="none" aria-hidden>
                  <path
                    d="M1 5l3.2 3.2L11 1.4"
                    stroke="#2ea3e8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {check}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.18} y={30} className="mt-14 sm:mt-16">
          <HeroShowcase />
        </Reveal>
      </div>
    </section>
  );
}
