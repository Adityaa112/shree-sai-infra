import { ArrowRight, ArrowDown, Flame, Zap, Fan, Cctv, Droplets } from 'lucide-react';
import { imageByKey } from '@/data/gallery';
import './Hero.css';

const disciplines = [
  { icon: Fan, label: 'HVAC', tone: 'cyan' },
  { icon: Flame, label: 'Fire & Life Safety', tone: 'red' },
  { icon: Zap, label: 'Electrical', tone: 'orange' },
  { icon: Droplets, label: 'Plumbing', tone: 'blue' },
  { icon: Cctv, label: 'IP · CCTV · ACS', tone: 'lime' },
];

export default function Hero() {
  return (
    <section id="top" className="hero blueprint" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">Engineering Consultants &amp; Contractors · Vadodara</p>
          <h1 id="hero-title">
            We design &amp; build the <span>systems</span> that keep buildings running.
          </h1>
          <p className="hero__lead">
            Shree Sai Infra delivers turnkey MEPF — HVAC, fire protection, power distribution up to 66&nbsp;kV,
            plumbing and ELV security — from concept design and tendering through installation, commissioning and long-term
            maintenance.
          </p>

          <div className="hero__actions">
            <a href="#contact" className="btn btn--primary">
              Request a Consultation <ArrowRight size={18} />
            </a>
            <a href="#projects" className="btn btn--ghost">
              View Projects
            </a>
          </div>

          <ul className="hero__chips" aria-label="Disciplines">
            {disciplines.map(({ icon: Icon, label, tone }) => (
              <li key={label} className={`chip chip--${tone}`}>
                <Icon size={16} aria-hidden="true" /> {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <figure className="hero__img hero__img--a frame">
            <img src={imageByKey('hvac-037')} alt="" loading="eager" />
            <figcaption>
              <span>M-01</span> Chiller plant
            </figcaption>
          </figure>
          <figure className="hero__img hero__img--b">
            <img src={imageByKey('fire-034')} alt="" />
            <figcaption>
              <span>F-02</span> Fire pump room
            </figcaption>
          </figure>
          <figure className="hero__img hero__img--c">
            <img src={imageByKey('elec-044')} alt="" />
            <figcaption>
              <span>E-03</span> LT panel room
            </figcaption>
          </figure>
          <svg className="hero__dim" viewBox="0 0 200 20" preserveAspectRatio="none">
            <line x1="0" y1="10" x2="200" y2="10" />
            <line x1="1" y1="2" x2="1" y2="18" />
            <line x1="199" y1="2" x2="199" y2="18" />
          </svg>
        </div>
      </div>

      <div className="container">
        <dl className="hero__titleblock">
          <div>
            <dt>Established</dt>
            <dd>2019</dd>
          </div>
          <div>
            <dt>Discipline</dt>
            <dd>MEPF Design + Execution</dd>
          </div>
          <div>
            <dt>Standards</dt>
            <dd>NBC-16 · NFPA · TAC · FM Global · UL</dd>
          </div>
          <div>
            <dt>Offices</dt>
            <dd>Vadodara · Rajkot</dd>
          </div>
        </dl>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to About">
        <ArrowDown size={18} />
      </a>
    </section>
  );
}
