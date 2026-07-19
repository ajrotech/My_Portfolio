import { Link } from 'react-router-dom';
import { hero, profile } from '../data';
import { IconBriefcase, IconCode, IconSpark } from './Icons';

export default function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">{hero.eyebrow}</span>
          <h1>{hero.title}</h1>
          <p className="hero-intro">{hero.intro}</p>

          <div className="hero-actions">
            <Link className="btn btn-primary" to="/projects">
              {hero.primaryCta}
            </Link>
            <a className="btn btn-secondary" href="#contact">
              {hero.secondaryCta}
            </a>
          </div>

          <div className="hero-meta">
            <span><IconCode className="inline-icon" />{profile.role}</span>
            <span><IconBriefcase className="inline-icon" />{profile.location}</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-shell">
            <img className="hero-image" src="/assets/profile.png" alt="Jai Kumar (Ajro)" />
          </div>
          <div className="hero-chip hero-chip-one"><IconSpark className="chip-icon" />React</div>
          <div className="hero-chip hero-chip-two"><IconCode className="chip-icon" />Routing</div>
          <div className="hero-chip hero-chip-three"><IconBriefcase className="chip-icon" />Hooks</div>
        </div>
      </div>
    </section>
  );
}
