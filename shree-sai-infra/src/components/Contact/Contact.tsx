import { useState, type ChangeEvent, type FormEvent } from 'react';
import { MapPin, Mail, Phone, Send, CheckCircle2, AlertCircle, MessageCircle, User } from 'lucide-react';
import { company, disciplines, offices } from '@/data/company';
import { useReveal } from '@/hooks/useReveal';
import './Contact.css';

interface FormState {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const empty: FormState = { name: '', company: '', phone: '', email: '', service: '', message: '' };

function validate(f: FormState): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!/^[+\d][\d\s-]{8,14}$/.test(f.phone.trim())) e.phone = 'Enter a valid phone number.';
  if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email address.';
  if (!f.service) e.service = 'Select a service.';
  if (f.message.trim().length < 10) e.message = 'Tell us a little about the project (10+ characters).';
  return e;
}

export default function Contact() {
  const ref = useReveal<HTMLElement>();
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof FormState]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  /** Sends the enquiry via Web3Forms, which emails it to `company.email`. */
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    // Honeypot: bots fill hidden fields, humans don't.
    const botcheck = (e.currentTarget.elements.namedItem('botcheck') as HTMLInputElement | null)?.checked;
    if (botcheck) return;

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: company.web3formsKey,
          subject: `Website Enquiry: ${form.service} — ${form.name}`,
          from_name: 'Shree Sai Infra Website',
          ...(form.email && { replyto: form.email }),
          Name: form.name,
          Company: form.company || '-',
          Phone: form.phone,
          Email: form.email || '-',
          Service: form.service,
          Message: form.message,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) throw new Error(data?.message || `HTTP ${res.status}`);
      setStatus('sent');
      setForm(empty);
    } catch {
      setStatus('error');
    }
  };

  const field = (name: keyof FormState) => ({
    id: `f-${name}`,
    name,
    value: form[name],
    onChange,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `e-${name}` : undefined,
  });

  const err = (name: keyof FormState) =>
    errors[name] ? (
      <span id={`e-${name}`} className="field__err" role="alert">
        {errors[name]}
      </span>
    ) : null;

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&z=15&output=embed`;

  return (
    <section id="contact" ref={ref} className="section blueprint--light contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow reveal">Get in Touch</p>
          <h2 id="contact-title" className="reveal">
            Planning a project? Let's talk engineering.
          </h2>
          <p className="reveal">
            Share your requirement — new installation, retrofit, Fire NOC or AMC — and our engineers will get back to
            you with a plan.
          </p>
        </div>

        <div className="contact__grid">
          <form className="contact__form reveal" onSubmit={onSubmit} noValidate>
            {status === 'sent' && (
              <p className="contact__ok" role="status">
                <CheckCircle2 size={20} /> Thank you! Your enquiry has been sent. Our team will get back to you shortly.
              </p>
            )}
            {status === 'error' && (
              <p className="contact__ok contact__ok--error" role="alert">
                <AlertCircle size={20} /> Sorry, your enquiry could not be sent. Please try again, call{' '}
                <a href={`tel:${company.phoneRaw}`}>{company.phone}</a> or email{' '}
                <a href={`mailto:${company.email}`}>{company.email}</a>.
              </p>
            )}
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" hidden />

            <div className="contact__row">
              <label className="field">
                <span>Full name *</span>
                <input {...field('name')} autoComplete="name" />
                {err('name')}
              </label>
              <label className="field">
                <span>Company</span>
                <input {...field('company')} autoComplete="organization" />
              </label>
            </div>
            <div className="contact__row">
              <label className="field">
                <span>Phone *</span>
                <input {...field('phone')} type="tel" autoComplete="tel" inputMode="tel" />
                {err('phone')}
              </label>
              <label className="field">
                <span>Email</span>
                <input {...field('email')} type="email" autoComplete="email" />
                {err('email')}
              </label>
            </div>
            <label className="field">
              <span>Service required *</span>
              <select {...field('service')}>
                <option value="">Select a service</option>
                {disciplines.map((d) => (
                  <option key={d.id} value={d.title}>
                    {d.title}
                  </option>
                ))}
                <option value="Fire NOC / Liaisoning">Fire NOC / Liaisoning</option>
                <option value="CAMC / AMC">CAMC / AMC</option>
              </select>
              {err('service')}
            </label>
            <label className="field">
              <span>Project details *</span>
              <textarea {...field('message')} rows={5} placeholder="Site location, building type, area, timeline…" />
              {err('message')}
            </label>
            <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send Enquiry'} <Send size={18} />
            </button>
          </form>

          <aside className="contact__info reveal">
            <ul className="contact__direct">
              <li>
                <Phone aria-hidden="true" />
                <div>
                  <h3>Phone</h3>
                  <a href={`tel:${company.phoneRaw}`}>{company.phone}</a>
                </div>
              </li>
              <li>
                <Mail aria-hidden="true" />
                <div>
                  <h3>Email</h3>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </div>
              </li>
            </ul>

            <ul className="contact__offices">
              {offices.map((o) => (
                <li key={o.lines[0]} className={o.primary ? 'is-primary' : undefined}>
                  <p className="contact__otype">
                    <MapPin size={15} aria-hidden="true" /> {o.type} · {o.city}
                  </p>
                  <address>
                    {o.lines.map((l) => (
                      <span key={l}>{l}</span>
                    ))}
                  </address>
                  {o.contact && (
                    <a className="contact__person" href={`tel:${o.contact.phone.replace(/\s/g, '')}`}>
                      <User size={14} aria-hidden="true" /> {o.contact.name} · {o.contact.phone}
                    </a>
                  )}
                </li>
              ))}
            </ul>

            <a
              className="btn contact__wa"
              href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hello Shree Sai Infra, I would like to discuss a project.')}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
            <div className="contact__map">
              <iframe
                title="Shree Sai Infra Vadodara office (Chandan Complex) on map"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
