import { FOOTER } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <span>{FOOTER.left}</span>
        <span>{FOOTER.right}</span>
      </div>
    </footer>
  );
}
