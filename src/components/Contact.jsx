import { useState } from 'react';
import { contact, footerLinks, profile } from '../data';
import { IconMail, IconMapPin, IconSpark } from './Icons';

const initialForm = {
  name: '',
  email: '',
  message: ''
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: '', message: '' });

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      setStatus({ type: 'error', message: 'Please enter your name.' });
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    if (form.message.trim().length < 10) {
      setStatus({ type: 'error', message: 'Message should be at least 10 characters long.' });
      return;
    }

    setStatus({ type: 'success', message: 'Thanks for reaching out. Your message is ready to be shared.' });
    setForm(initialForm);
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <span className="section-label section-label-light">Contact</span>
        <h2>{contact.heading}</h2>
        <p className="section-intro section-intro-light">{contact.intro}</p>

        <div className="contact-grid">
          <form className="contact-card" onSubmit={handleSubmit}>
            <div className="field-grid">
              <label>
                Name
                <input name="name" value={form.name} onChange={updateField} placeholder="Your name" />
              </label>
              <label>
                Email
                <input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" />
              </label>
            </div>
            <label>
              Message
              <textarea
                name="message"
                rows="6"
                value={form.message}
                onChange={updateField}
                placeholder="Tell me about your project or opportunity..."
              />
            </label>
            <div className="contact-actions">
              <button className="btn btn-primary" type="submit">
                Send message
              </button>
              <a className="btn btn-ghost" href={`mailto:${contact.email}`}>
                Email direct
              </a>
            </div>
            <p className={`form-status ${status.type}`}>{status.message}</p>
          </form>

          <aside className="contact-aside">
            <div className="contact-block">
              <span className="contact-kicker"><IconMapPin className="section-icon" />Location</span>
              <p>{profile.location}</p>
            </div>
            <div className="contact-block">
              <span className="contact-kicker"><IconSpark className="section-icon" />Availability</span>
              <p>{profile.availability}</p>
            </div>
            <div className="contact-block">
              <span className="contact-kicker"><IconMail className="section-icon" />Links</span>
              <div className="contact-links">
                {footerLinks.map((link) => (
                  <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : '_self'} rel="noreferrer">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
