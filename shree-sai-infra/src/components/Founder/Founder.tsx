import { Quote, Hospital, Building2, GraduationCap, type LucideIcon } from 'lucide-react';
import founderImg from '@/assets/brand/founder.webp';
import { founder } from '@/data/company';
import { useReveal } from '@/hooks/useReveal';
import './Founder.css';

const categoryIcon: Record<string, LucideIcon> = {
  'Major Hospitals': Hospital,
  'Commercial & Residential': Building2,
  'Educational Institutes': GraduationCap,
};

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

          <ol className="founder__career" aria-label="Career timeline">
            {founder.career.map((c) => (
              <li key={c.period}>
                <span className="founder__period">{c.period}</span>
                <strong>{c.org}</strong>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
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

          <div className="founder__record reveal">
            <h3>
              Founder’s track record <span>at Cube Construction Engineering Ltd.</span>
            </h3>
            <div className="founder__record-grid">
              {founder.trackRecord.map((group) => {
                const Icon = categoryIcon[group.category] ?? Building2;
                return (
                  <div key={group.category} className="founder__record-group">
                    <h4>
                      <Icon size={18} aria-hidden="true" /> {group.category}
                    </h4>
                    <ul>
                      {group.items.map((it) => (
                        <li key={it.name}>
                          <strong>{it.name}</strong>
                          <span>{it.detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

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
