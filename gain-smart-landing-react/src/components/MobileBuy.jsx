import { PRODUCT } from '../data/content.js';
import BuyLink from './BuyLink.jsx';

// Fixed buy bar, shown by CSS on small screens only.
export default function MobileBuy() {
  return (
    <div className="mobile-buy">
      <div>
        <small>{PRODUCT.name} bundle</small>
        <b>
          {PRODUCT.price}{' '}
          <span style={{ color: '#8e9887', textDecoration: 'line-through', fontSize: 11 }}>{PRODUCT.oldPrice}</span>
        </b>
      </div>
      <BuyLink>Buy Now ↗</BuyLink>
    </div>
  );
}
