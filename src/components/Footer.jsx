import { footerLinks, profile } from '../data';
import { IconGithub, IconMail } from './Icons';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <div className="footer-links">
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : '_self'} rel="noreferrer">
              {link.label === 'GitHub' && <IconGithub className="footer-icon" />}
              {link.label === 'Email' && <IconMail className="footer-icon" />}
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
