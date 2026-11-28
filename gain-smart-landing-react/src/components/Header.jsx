import { NAV_LINKS } from '../data/content.js';
import BuyLink from './BuyLink.jsx';

// Sticky header: .site-header (position: sticky) spans the full width,
// the inner .wrap.nav keeps the original layout.
export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap nav">
        <a className="brand" href="#">
          <span className="mark">G</span> GAIN SMART
        </a>
        <nav className="navlinks">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <BuyLink className="nav-cta">Get the toolkit ↗</BuyLink>
      </div>
    </header>
  );
}
