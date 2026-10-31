import { MapPin, Plane, CheckCircle2, Loader } from 'lucide-react';
import { projects, mepfProjects } from '@/data/company';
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
              Projects we've delivered.
            </h2>
          </div>
          <p className="reveal">
            Hospitals, infrastructure, industry, housing and hospitality — MEPF packages and complete power systems,
            each designed, installed, tested and commissioned by our team.
          </p>
        </div>

        {/* ---------- MEPF projects ---------- */}
        <div className="mepf reveal">
          <div className="mepf__col">
            <h3 className="mepf__title">
              <CheckCircle2 size={20} aria-hidden="true" /> MEPF Projects Completed
              <span>{mepfProjects.completed.length}</span>
            </h3>
            <ul className="mepf__list">
              {mepfProjects.completed.map((p) => (
                <li key={p.name}>
                  <div>
                    <strong>{p.name}</strong>
                    <span className="mepf__loc">
                      <MapPin size={13} aria-hidden="true" /> {p.location}
                    </span>
                  </div>
                  <em>{p.sector}</em>
                </li>
              ))}
            </ul>
          </div>

          <div className="mepf__col mepf__col--live">
            <h3 className="mepf__title">
              <Loader size={20} aria-hidden="true" /> Under Execution
              <span>{mepfProjects.ongoing.length}</span>
            </h3>
            <ul className="mepf__list">
              {mepfProjects.ongoing.map((p) => (
                <li key={p.name}>
                  <div>
                    <strong>{p.name}</strong>
                    <span className="mepf__loc">
                      <MapPin size={13} aria-hidden="true" /> {p.location}
                    </span>
                  </div>
                  <em className="mepf__live">
                    <i aria-hidden="true" /> In progress
                  </em>
                </li>
              ))}
            </ul>
            <p className="mepf__note">
              Sectors served: healthcare, government housing, railways, oil &amp; gas, industrial and public
              institutions.
            </p>
          </div>
        </div>

        {/* ---------- Electrical portfolio ---------- */}
        <h3 className="projects__sub reveal">
          <span>E-03</span> Electrical portfolio
        </h3>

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
