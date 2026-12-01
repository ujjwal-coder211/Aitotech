import { problems } from '@/data/homepage';
import CxSectionHead from '@/components/cx/CxSectionHead';
import Reveal from './Reveal';

export default function ProblemSection() {
  return (
    <section className="ap-sec bg-wash">
      <div className="ap-wrap">
        <CxSectionHead
          eyebrow="The problem"
          title="Growth rarely stops for lack of effort. It stops here."
          wordReveal
          lead="If two or three of these sound like your week, the fix is not working harder — it is putting the right system behind the work."
          className="mb-12 sm:mb-14"
        />

        <Reveal stagger={0.05} y={16} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((p) => (
            <div
              key={p.title}
              className="cx-card p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[#cfdcec] hover:shadow-[0_18px_40px_-28px_rgba(13,33,84,0.35)]"
            >
              <h3 className="mb-2 text-[16.5px] font-bold">{p.title}</h3>
              <p className="text-sm leading-relaxed text-quiet">{p.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
