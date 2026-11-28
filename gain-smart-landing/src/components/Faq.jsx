import { FAQ } from '../data/content.js';
import Reveal from './Reveal.jsx';

// Native <details> keeps the accordion accessible without extra state.
export default function Faq() {
  return (
    <section className="wrap section" id="faq">
      <Reveal className="faq">
        <div className="section-head">
          <div className="kicker">{FAQ.kicker}</div>
          <h2>{FAQ.title}</h2>
        </div>
        {FAQ.items.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
