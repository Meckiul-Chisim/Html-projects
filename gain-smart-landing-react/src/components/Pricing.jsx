import { PRICING, PRODUCT } from '../data/content.js';
import Reveal from './Reveal.jsx';
import BuyLink from './BuyLink.jsx';

export default function Pricing() {
  return (
    <section className="wrap section" id="pricing">
      <Reveal className="price-wrap">
        <div className="price-card">
          <div>
            <div className="kicker">{PRICING.kicker}</div>
            <h2 style={{ fontSize: 30, margin: '10px 0 14px' }}>{PRICING.title}</h2>
            <div className="price">
              {PRODUCT.price} <small>{PRODUCT.currency}</small>
              <span className="old">{PRODUCT.oldPrice}</span>
            </div>
            <p>{PRICING.line}</p>
            <p style={{ marginBottom: 0, fontSize: 11 }}>{PRICING.note}</p>
          </div>
          <BuyLink>Buy Now ↗</BuyLink>
        </div>
      </Reveal>
    </section>
  );
}
