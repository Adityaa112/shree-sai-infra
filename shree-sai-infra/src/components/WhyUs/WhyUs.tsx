import { Network, PhoneCall, Settings2, BookOpen, Cpu, Users, CalendarClock, type LucideIcon } from 'lucide-react';
import { whyUs } from '@/data/company';
import { useReveal } from '@/hooks/useReveal';
import './WhyUs.css';

const icons: Record<(typeof whyUs)[number]['icon'], LucideIcon> = {
  Network,
  PhoneCall,
  Settings2,
  BookOpen,
  Cpu,
  Users,
  CalendarClock,
};

export default function WhyUs() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="section section--white why" aria-labelledby="why-title">
      <div className="container why__grid">
        <div className="why__intro">
          <p className="eyebrow reveal">Why Shree Sai Infra</p>
          <h2 id="why-title" className="reveal">
            Large technical &amp; execution experience — more than 20 years.
          </h2>
          <p className="reveal">
            Service · Solution · Support · Care · Trust. That chain is how we work with every client, from the first site
            visit to the last AMC visit.
          </p>
          <a href="#contact" className="btn btn--dark reveal">
            Talk to an Engineer
          </a>
        </div>

        <ul className="why__cards">
          {whyUs.map((w, i) => {
            const Icon = icons[w.icon];
            return (
              <li key={w.title} className="why__card reveal" style={{ transitionDelay: `${i * 50}ms` }}>
                <Icon size={26} aria-hidden="true" />
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
