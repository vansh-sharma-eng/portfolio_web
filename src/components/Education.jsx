import { ACHIEVEMENTS, EDUCATION } from '../data/vansh';

export default function Education() {
  return (
    <section id="education" className="section reveal">
      <div className="wrap">
        <div className="section-head">
          <h2>Education</h2>
          <span className="section-kicker">Academics &amp; milestones</span>
        </div>

        <div className="edu-card">
          <div>
            <h3>{EDUCATION.degree}</h3>
            <p className="muted">{EDUCATION.school}</p>
            <p className="muted">{EDUCATION.subjects}</p>
          </div>
          <div className="edu-meta">
            <div>{EDUCATION.period}</div>
            <div>{EDUCATION.cgpa}</div>
          </div>
        </div>

        <div className="achievements-box">
          <h3>Achievements</h3>
          <ul className="achievements-list">
            {ACHIEVEMENTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
