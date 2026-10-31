import { Mail, Phone, MapPin } from 'lucide-react';
import logo from '@/assets/brand/logo.webp';
import { company, disciplines, offices } from '@/data/company';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src={logo} alt="Shree Sai Infra logo" width={64} height={64} loading="lazy" />
          <p className="footer__name">Shree Sai Infra</p>
          <p className="footer__tag">{company.tagline}</p>
          <p className="footer__about">
            Established {company.established}. Engineering consultants &amp; contractors for HVAC, Fire &amp; Life
            Safety, Electrical, Plumbing and ELV systems.
          </p>
        </div>

        <nav aria-label="Services">
          <h3>Services</h3>
          <ul>
            {disciplines.map((d) => (
              <li key={d.id}>
                <a href="#services">{d.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h3>Company</h3>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#founder">Leadership</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        <div>
          <h3>Contact</h3>
          <ul className="footer__contact">
            {offices.map((o) => (
              <li key={o.lines[0]}>
                <MapPin size={16} aria-hidden="true" />
                <span>
                  <b>
                    {o.type}, {o.city}
                  </b>
                  {o.lines.join(', ')}
                </span>
              </li>
            ))}
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href={`tel:${company.phoneRaw}`}>{company.phone}</a>
            </li>
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {year} Shree Sai Infra. All rights reserved.</p>
        <p className="footer__stamp">Service · Solution · Support · Care · Trust</p>
      </div>
    </footer>
  );
}
