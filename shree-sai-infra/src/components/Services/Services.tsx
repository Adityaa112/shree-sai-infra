import { useRef, useState, type KeyboardEvent } from 'react';
import { Fan, Flame, Zap, Cctv, Droplets, Compass, ChevronRight, type LucideIcon } from 'lucide-react';
import { disciplines, type DisciplineId } from '@/data/company';
import { imageByKey } from '@/data/gallery';
import { useReveal } from '@/hooks/useReveal';
import './Services.css';

const meta: Record<DisciplineId, { icon: LucideIcon; tone: string; image: string }> = {
  hvac: { icon: Fan, tone: 'var(--cyan)', image: 'hvac-036' },
  fire: { icon: Flame, tone: 'var(--red)', image: 'fire-032' },
  electrical: { icon: Zap, tone: 'var(--orange)', image: 'elec-052' },
  elv: { icon: Cctv, tone: 'var(--lime)', image: 'elec-046' },
  plumbing: { icon: Droplets, tone: 'var(--blue)', image: 'hvac-038' },
  engineering: { icon: Compass, tone: 'var(--steel-300)', image: 'elec-060' },
};

export default function Services() {
  const ref = useReveal<HTMLElement>();
  const [activeIdx, setActiveIdx] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = disciplines[activeIdx];
  const m = meta[active.id];

  // Arrow-key navigation per WAI-ARIA tabs pattern
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = disciplines.length - 1;
    let next = activeIdx;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = activeIdx === last ? 0 : activeIdx + 1;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = activeIdx === 0 ? last : activeIdx - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    else return;
    e.preventDefault();
    setActiveIdx(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="services" ref={ref} className="section section--dark blueprint services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow reveal">What We Do</p>
            <h2 id="services-title" className="reveal" style={{ marginTop: 16 }}>
              Six disciplines.
              <br />
              One coordinated design.
            </h2>
          </div>
          <p className="reveal">
            Mechanical, Electrical, Plumbing and Fire — plus ELV and design consultancy. Supply, installation, testing,
            commissioning, statutory approvals and annual maintenance, handled in-house so services never clash on site.
          </p>
        </div>

        <div className="services__layout reveal">
          <div className="services__tabs" role="tablist" aria-orientation="vertical" aria-label="Service disciplines" onKeyDown={onKeyDown}>
            {disciplines.map((d, i) => {
              const Icon = meta[d.id].icon;
              const selected = i === activeIdx;
              return (
                <button
                  key={d.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${d.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${d.id}`}
                  tabIndex={selected ? 0 : -1}
                  className={`services__tab ${selected ? 'is-active' : ''}`}
                  style={{ ['--tone' as string]: meta[d.id].tone }}
                  onClick={() => setActiveIdx(i)}
                >
                  <span className="services__code">{d.code}</span>
                  <Icon size={22} aria-hidden="true" />
                  <span className="services__tab-text">
                    <strong>{d.title}</strong>
                    <small>{d.short}</small>
                  </span>
                  <ChevronRight className="services__chev" size={20} aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div
            key={active.id}
            role="tabpanel"
            id={`panel-${active.id}`}
            aria-labelledby={`tab-${active.id}`}
            className="services__panel"
            style={{ ['--tone' as string]: m.tone }}
          >
            <div className="services__hero">
              <img src={imageByKey(m.image)} alt="" loading="lazy" />
              <div>
                <span className="services__code">{active.code}</span>
                <h3>{active.title}</h3>
              </div>
            </div>
            <p className="services__summary">{active.summary}</p>
            <div className="services__groups">
              {active.groups.map((g) => (
                <div key={g.heading}>
                  <h4>{g.heading}</h4>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
