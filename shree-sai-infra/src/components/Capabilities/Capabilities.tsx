import { HardHat, Wrench } from 'lucide-react';
import { team, tools } from '@/data/company';
import { useReveal } from '@/hooks/useReveal';
import './Capabilities.css';

export default function Capabilities() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="section blueprint--light caps" aria-labelledby="caps-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow reveal">Our Technical Strength</p>
          <h2 id="caps-title" className="reveal">
            Our own people. Our own machines.
          </h2>
          <p className="reveal">
            In-house design and execution crews with a dedicated equipment fleet mean we control quality and schedule
            instead of waiting on third parties.
          </p>
        </div>

        <div className="caps__grid">
          <article className="caps__panel reveal">
            <header>
              <HardHat aria-hidden="true" />
              <h3>Team Structure</h3>
            </header>
            <ol className="caps__team">
              {team.map((t, i) => (
                <li key={t}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {t}
                </li>
              ))}
            </ol>
          </article>

          <article className="caps__panel caps__panel--dark reveal">
            <header>
              <Wrench aria-hidden="true" />
              <h3>Tools &amp; Machinery</h3>
            </header>
            <ul className="caps__tools">
              {tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
