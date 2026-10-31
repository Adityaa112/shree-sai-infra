import { Target, Telescope, CheckCircle2 } from 'lucide-react';
import { company } from '@/data/company';
import { imageByKey } from '@/data/gallery';
import { useReveal } from '@/hooks/useReveal';
import './About.css';

const scope = ['Project Management', 'Fire & Life Safety Works', 'HVAC Systems', 'Electrical & ELV Systems'];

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
            <strong>20+</strong>
            <span>
              years of technical
              <br />& execution experience
            </span>
          </div>
        </div>

        <div className="about__copy">
          <p className="eyebrow reveal">About Us</p>
          <h2 id="about-title" className="reveal">
            One accountable team for every service in your building.
          </h2>
          <p className="about__lead reveal">{company.about}</p>
          <p className="reveal about__muted">All engineering design solutions are carried out, including but not limited to:</p>
          <ul className="about__scope reveal">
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
    </section>
  );
}
