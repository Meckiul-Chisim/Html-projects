import { TRUST } from '../data/content.js';

export default function TrustBar() {
  return (
    <div className="trust">
      <div className="wrap trust-in">
        {TRUST.map((t) => (
          <span key={t}><i className="check">✓</i> {t}</span>
        ))}
      </div>
    </div>
  );
}
