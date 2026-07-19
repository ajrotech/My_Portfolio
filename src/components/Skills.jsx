import { skills } from '../data';
import { IconBriefcase, IconCode, IconSpark } from './Icons';

const categoryIcons = {
  Frontend: IconCode,
  Tools: IconBriefcase,
  Engineering: IconSpark
};

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <span className="section-label">Skills</span>
        <h2>Tools and strengths I bring into projects</h2>
        <div className="skills-grid">
          {skills.map((group) => (
            <article className="skill-card" key={group.category}>
              <h3>
                {(() => {
                  const Icon = categoryIcons[group.category] || IconSpark;
                  return <Icon className="card-icon" />;
                })()}
                {group.category}
              </h3>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span className="skill-tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
