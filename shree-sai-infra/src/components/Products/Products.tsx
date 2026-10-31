import { BadgeCheck, ShieldCheck } from 'lucide-react';
import { fireProducts, dealerships, standards } from '@/data/company';
import { useReveal } from '@/hooks/useReveal';
import './Products.css';

export default function Products() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="products" ref={ref} className="section section--dark blueprint products" aria-labelledby="products-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow reveal">Supply &amp; Installation</p>
            <h2 id="products-title" className="reveal" style={{ marginTop: 16 }}>
              Fire detection &amp; protection products.
            </h2>
          </div>
          <p className="reveal">
            We supply and install the complete chain of fire safety equipment — from the pump room to the last
            sprinkler head — using UL listed and FM approved products.
          </p>
        </div>

        <ul className="products__standards reveal" aria-label="Standards and approvals">
          {standards.map((s) => (
            <li key={s}>
              <ShieldCheck size={16} aria-hidden="true" /> {s}
            </li>
          ))}
        </ul>

        <div className="products__grid">
          {fireProducts.map((g, i) => (
            <article key={g.group} className="products__card reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <header>
                <span>F-{String(i + 1).padStart(2, '0')}</span>
                <h3>{g.group}</h3>
              </header>
              <ul>
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="dealers reveal">
          <div className="dealers__head">
            <BadgeCheck size={22} aria-hidden="true" />
            <h3>Authorized Dealerships</h3>
          </div>
          <ul className="dealers__list">
            {dealerships.map((d) => (
              <li key={d.name}>
                <strong>{d.name}</strong>
                <span>{d.category}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
