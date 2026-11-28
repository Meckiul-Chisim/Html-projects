import { APPROACH } from '../data/content.js';
import Reveal from './Reveal.jsx';

export default function Approach() {
  const p = APPROACH.panel;
  return (
    <section className="wrap section" id="approach">
      <div className="split">
        <Reveal>
          <div className="kicker">{APPROACH.kicker}</div>
          <h2>{APPROACH.title}</h2>
          <p style={{ color: 'var(--muted)' }}>{APPROACH.text}</p>
          <div className="list">
            {APPROACH.items.map((i) => (
              <div className="list-item" key={i.title}>
                <span className="tick">✓</span>
                <div>
                  <b>{i.title}</b>
                  <small>{i.text}</small>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="panel">
          <div className="kicker">{p.kicker}</div>
          <h3 style={{ fontSize: 25, lineHeight: 1.2, margin: '12px 0' }}>{p.title}</h3>
          <p style={{ color: 'var(--muted)', fontSize: 14 }}>{p.text}</p>
          <div style={{ height: 1, background: 'var(--line)', margin: '24px 0' }}></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--muted)', fontSize: 12 }}>{p.resourcesLabel}</span>
            <strong style={{ fontSize: 28, color: 'var(--lime)' }}>{p.resourcesValue}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
            <span style={{ color: 'var(--muted)', fontSize: 12 }}>{p.formatLabel}</span>
            <strong style={{ fontSize: 13 }}>{p.formatValue}</strong>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
