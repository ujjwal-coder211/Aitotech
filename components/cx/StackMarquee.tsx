import { stack } from '@/data/homepage';

/**
 * The tools the work is built on, scrolling past.
 *
 * Both reference sites run one of these, and it earns its place for the same
 * reason theirs do: it is a claim that can be checked. Naming the stack says
 * more about what a team can actually do than an adjective does, and unlike
 * a client-logo strip it needs nobody's permission to be true.
 *
 * The list is duplicated in the markup so translating the track by -50% lands
 * exactly on the copy and the loop is seamless. The duplicate is hidden from
 * screen readers, which would otherwise read every tool twice.
 */
export default function StackMarquee() {
  return (
    <section className="border-y border-hairline bg-white py-9">
      <p className="ap-wrap mb-6 text-center text-[12px] font-bold uppercase tracking-[0.16em] text-quiet-soft">
        Built on
      </p>

      <div className="cx-marquee-mask">
        <div className="cx-marquee">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className="flex shrink-0 gap-4 pr-4"
              aria-hidden={copy === 1 || undefined}
            >
              {stack.map((tool) => (
                <li
                  key={tool}
                  className="whitespace-nowrap rounded-full border border-hairline bg-wash px-5 py-2.5 text-[14.5px] font-semibold text-quiet"
                >
                  {tool}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
