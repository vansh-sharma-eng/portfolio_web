import { SKILLS } from '../data/vansh';

export default function Skills() {
  return (
    <section id="skills" className="section reveal">
      <div className="wrap">
        <div className="section-head">
          <h2>Skills</h2>
          <span className="section-kicker">Stack &amp; tooling</span>
        </div>
        <div className="skills-table">
          {SKILLS.map((group) => (
            <div className="skill-row" key={group.category}>
              <div className="skill-cat">
                <h3>{group.category}</h3>
                <p>{group.note}</p>
              </div>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
