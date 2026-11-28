import { HERO, PRODUCT } from '../data/content.js';
import BuyLink from './BuyLink.jsx';

export default function Hero() {
  return (
    <section className="wrap hero">
      <div>
        <div className="eyebrow"><span className="dot"></span> {HERO.eyebrow}</div>
        <h1>
          {HERO.titleLine1}
          <br />
          <span>{HERO.titleLine2}</span>
        </h1>
        <p className="lead">{HERO.lead}</p>
        <div className="hero-actions">
          <BuyLink>Buy {PRODUCT.name} ↗</BuyLink>
          <a className="text-link" href="#inside">Explore what's included</a>
        </div>
        <p className="micro">{HERO.micro}</p>
      </div>
      <div className="visual">
        <div className="float-tag tag-one"><b>{HERO.tagOne.big}</b>{HERO.tagOne.small}</div>
        <div className="cover">
          <img src={PRODUCT.coverImage} alt="GAIN SMART digital product cover" />
        </div>
        <div className="float-tag tag-two"><b>{HERO.tagTwo.big}</b>{HERO.tagTwo.small}</div>
      </div>
    </section>
  );
}
