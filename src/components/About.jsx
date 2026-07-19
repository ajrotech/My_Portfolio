import { about } from '../data';
import GitHubSummary from './GitHubSummary';
import { IconSpark } from './Icons';

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container section-grid">
        <div>
          <span className="section-label"><IconSpark className="section-icon" />About</span>
          <h2>{about.heading}</h2>
          <p className="section-intro">{about.intro}</p>
          <div className="stacked-copy">
            {about.details.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
        <GitHubSummary />
      </div>
    </section>
  );
}
