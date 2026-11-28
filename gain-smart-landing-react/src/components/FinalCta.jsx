import { FINAL_CTA, PRODUCT } from '../data/content.js';
import Reveal from './Reveal.jsx';
import BuyLink from './BuyLink.jsx';

export default function FinalCta() {
  return (
    <Reveal as="section" className="wrap final">
      <div className="eyebrow"><span className="dot"></span> {FINAL_CTA.eyebrow}</div>
      <h2>{FINAL_CTA.title}</h2>
      <p>{FINAL_CTA.text}</p>
      <BuyLink>Get {PRODUCT.name} — {PRODUCT.price} ↗</BuyLink>
    </Reveal>
  );
}
