import Reveal from './Reveal.jsx';
import { couple, families, message } from '../data.js';

export default function Invitation() {
  return (
    <section className="section" id="invite">
      <Reveal className="section-head">
        <p className="label">Together with their families</p>
        <h2 className="section-title">You are invited</h2>
      </Reveal>

      <Reveal as="p" className="message">
        {message}
      </Reveal>

      <Reveal group className="families">
        <div className="family reveal-item">
          <p className="family-name">{couple.groom}</p>
          <p className="family-relation">{families.groom.relation}</p>
          <p className="family-parents">{families.groom.parents}</p>
        </div>
        <div className="families-amp reveal-item" style={{ '--d': '80ms' }} aria-hidden>
          &amp;
        </div>
        <div className="family reveal-item" style={{ '--d': '140ms' }}>
          <p className="family-name">{couple.bride}</p>
          <p className="family-relation">{families.bride.relation}</p>
          <p className="family-parents">{families.bride.parents}</p>
        </div>
      </Reveal>
    </section>
  );
}
