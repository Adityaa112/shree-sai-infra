import { processSteps } from '@/data/company';
import { useReveal } from '@/hooks/useReveal';
import './Process.css';

export default function Process() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="section blueprint--light process" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow reveal">SSFS Design Process</p>
          <h2 id="process-title" className="reveal">
            From brief to handover, in seven controlled stages.
          </h2>
          <p className="reveal">
            Every project moves through the same documented sequence, so scope, cost and coordination are locked
            before a single pipe or cable goes in.
          </p>
        </div>

        <ol className="process__track">
          {processSteps.map((s, i) => (
            <li key={s.title} className="process__step reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="process__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
