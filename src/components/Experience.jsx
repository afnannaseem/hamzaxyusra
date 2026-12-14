import Reveal from './Reveal.jsx';
import { experience } from '../data.js';

const delays = [0, 70, 130, 180];

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">02 — Experience</p>
          <h2 className="section-title">
            Where I've <em>worked</em>
          </h2>
        </Reveal>

        <Reveal as="ol" group className="timeline">
          {experience.map((job, i) => (
            <li key={job.company + job.period} className="job reveal-item" style={{ '--d': `${delays[i] ?? 200}ms` }}>
              <span className="job-period">{job.period}</span>
              <div>
                <h3 className="job-role">
                  {job.role} <span className="job-at">at</span> {job.company}
                </h3>
                <p className="job-summary">{job.summary}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
