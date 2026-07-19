import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { navLinks, profile } from '../data';
import { IconSpark } from './Icons';

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container navbar">
        <Link className="brand" to="/#top" onClick={() => setMenuOpen(false)}>
          <span className="brand-icon">
            <IconSpark />
          </span>
          <span className="brand-mark">Ajro</span>
          <span className="brand-text">Portfolio</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav ${menuOpen ? 'open' : ''}`} aria-label="Primary navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
              end={link.end}
            >
              {link.label}
            </NavLink>
          ))}

          <button type="button" className="theme-toggle" onClick={onToggleTheme}>
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
          <a className="nav-cta" href={profile.githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
