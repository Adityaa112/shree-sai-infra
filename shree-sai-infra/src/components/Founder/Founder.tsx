import { Quote } from 'lucide-react';
import founderImg from '@/assets/brand/founder.webp';
import { founder } from '@/data/company';
import { useReveal } from '@/hooks/useReveal';
import './Founder.css';

export default function Founder() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="founder" ref={ref} className="section section--dark founder" aria-labelledby="founder-title">
      <div className="container founder__grid">
        <div className="founder__portrait reveal">
          <div className="frame">
            <img src={founderImg} alt={`${founder.name}, ${founder.role} of Shree Sai Infra`} loading="lazy" />
          </div>
          <div className="founder__nameplate">
            <strong>{founder.name}</strong>
            <span>
              {founder.role} · {founder.qualification}
            </span>
          </div>
        </div>

        <div className="founder__copy">
          <p className="eyebrow reveal">Leadership</p>
          <h2 id="founder-title" className="reveal">
            Led by an engineer who has run MEPF departments.
          </h2>
          {founder.bio.map((p) => (
            <p key={p.slice(0, 20)} className="reveal founder__bio">
              {p}
            </p>
          ))}

          <dl className="founder__kpis reveal">
            {founder.highlights.map((h) => (
              <div key={h.v}>
                <dt>{h.k}</dt>
                <dd>{h.v}</dd>
              </div>
            ))}
          </dl>

          <blockquote className="founder__quote reveal">
            <Quote size={22} aria-hidden="true" />
            Designing, planning, execution, testing and commissioning — up to handing over the project within the
            targeted time.
          </blockquote>
        </div>
      </div>
    </section>
  );
}
