import { clients } from '@/data/company';
import './Clients.css';

export default function Clients() {
  // Duplicated once so the marquee loops seamlessly.
  const row = [...clients, ...clients];

  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="container clients__head">
        <p className="eyebrow">Trusted By</p>
        <h2 id="clients-title">Our happy clients</h2>
      </div>

      <div className="clients__marquee">
        <ul className="clients__track" aria-hidden="true">
          {row.map((c, i) => (
            <li key={`${c}-${i}`} className={i >= clients.length ? 'is-dup' : undefined}>
              {c}
            </li>
          ))}
        </ul>
      </div>

      {/* Static, readable list for screen readers & no-motion users */}
      <ul className="sr-only">
        {clients.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </section>
  );
}
