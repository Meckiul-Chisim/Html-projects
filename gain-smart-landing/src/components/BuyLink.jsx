import { PRODUCT } from '../data/content.js';

// Every purchase link opens the Peerseek product page in a new tab.
export default function BuyLink({ className = 'btn', children }) {
  return (
    <a className={className} href={PRODUCT.buyUrl} target="_blank" rel="noopener">
      {children}
    </a>
  );
}
