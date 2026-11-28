import { INSIDE } from '../data/content.js';
import Reveal from './Reveal.jsx';

export default function Inside() {
  return (
    <section className="wrap section" id="inside">
      <Reveal className="section-head">
        <div className="kicker">{INSIDE.kicker}</div>
        <h2>{INSIDE.title}</h2>
        <p>{INSIDE.text}</p>
      </Reveal>
      <div className="grid">
        {INSIDE.cards.map((c) => (
          <Reveal as="article" className="card" key={c.num}>
            <div className="num">{c.num}</div>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
