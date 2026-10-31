import { MapPin, Plane } from 'lucide-react';
import { projects } from '@/data/company';
import { imageByKey } from '@/data/gallery';
import { useReveal } from '@/hooks/useReveal';
import './Projects.css';

export default function Projects() {
  const ref = useReveal<HTMLElement>();
  const [featured, ...rest] = projects;

  return (
    <section id="projects" ref={ref} className="section section--white projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow reveal">Project Experience</p>
            <h2 id="projects-title" className="reveal" style={{ marginTop: 16 }}>
              Power systems we've delivered.
            </h2>
          </div>
          <p className="reveal">
            A selection of electrical projects across aviation, pharma, manufacturing, education and hospitality —
            each designed, installed, tested and commissioned by our team.
          </p>
        </div>

        <article className="featured reveal">
          <div className="featured__img">
            <img src={imageByKey('elec-045')} alt="Vadodara International Airport new terminal building" loading="lazy" />
            <span className="featured__tag">
              <Plane size={14} aria-hidden="true" /> Flagship Project
            </span>
          </div>
          <div className="featured__body">
            <p className="featured__meta">
              {featured.sector} · <MapPin size={14} aria-hidden="true" /> {featured.location}
            </p>
            <h3>{featured.name}</h3>
            <p className="featured__scope">{featured.scope}</p>
            <ul className="featured__specs">
              {featured.specs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </article>

        <ul className="projects__grid">
          {rest.map((p, i) => (
            <li key={p.name} className="pcard reveal" style={{ transitionDelay: `${(i % 4) * 60}ms` }}>
              <p className="pcard__sector">{p.sector}</p>
              <h3>{p.name}</h3>
              <p className="pcard__loc">
                <MapPin size={14} aria-hidden="true" /> {p.location}
              </p>
              <p className="pcard__scope">{p.scope}</p>
              <ul className="pcard__specs">
                {p.specs.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
