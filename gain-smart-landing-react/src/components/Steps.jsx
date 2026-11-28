import { STEPS } from '../data/content.js';
import Reveal from './Reveal.jsx';

export default function Steps() {
  return (
    <section className="wrap section">
      <Reveal className="section-head">
        <div className="kicker">{STEPS.kicker}</div>
        <h2>{STEPS.title}</h2>
      </Reveal>
      <div className="steps">
        {STEPS.items.map((s) => (
          <Reveal className="step" key={s.label}>
            <strong>{s.label}</strong>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
