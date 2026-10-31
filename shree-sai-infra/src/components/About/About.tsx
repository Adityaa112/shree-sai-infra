import { Target, Telescope, CheckCircle2 } from 'lucide-react';
import { company } from '@/data/company';
import { imageByKey } from '@/data/gallery';
import { useReveal } from '@/hooks/useReveal';
import './About.css';

const scope = ['Project Management', 'Fire & Life Safety Works', 'HVAC Systems', 'Electrical & ELV Systems', 'Plumbing Works', 'Design Consultancy'];

export default function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="section section--white about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__media reveal">
          <div className="frame about__photo">
            <img src={imageByKey('elec-050')} alt="Factory floor with power distribution installed by Shree Sai Infra" loading="lazy" />
          </div>
          <div className="about__badge">
            <strong>{company.established}</strong>
            <span>
              Established in Vadodara.
              <br />
              Backed by 20+ years of MEPF experience.
            </span>
          </div>
        </div>

        <div className="about__copy">
          <p className="eyebrow reveal">About Us</p>
          <h2 id="about-title" className="reveal">
            Consulting &amp; contracting for every service in your building.
          </h2>
          {company.about.map((p, i) => (
            <p key={i} className={`reveal ${i === 0 ? 'about__lead' : 'about__body'}`}>
              {p}
            </p>
          ))}
          <ul className="about__scope reveal" aria-label="Scope of work">
            {scope.map((s) => (
              <li key={s}>
                <CheckCircle2 size={18} aria-hidden="true" /> {s}
              </li>
            ))}
          </ul>

          <div className="about__vm">
            <article className="reveal">
              <Telescope aria-hidden="true" />
              <h3>Our Vision</h3>
              <p>{company.vision}</p>
            </article>
            <article className="reveal">
              <Target aria-hidden="true" />
              <h3>Our Mission</h3>
              <p>{company.mission}</p>
            </article>
          </div>
        </div>
      </div>

      <div className="container">
        <ul className="about__attrs" aria-label="Our attributes">
          {company.attributes.map((a, i) => (
            <li key={a.title} className="reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
