import { Link } from 'react-router-dom';
import { LotusIcon, InstagramIcon, FacebookIcon, PinterestIcon } from './Icons.jsx';
import './Footer.css';

const PAY_METHODS = [
  { name: 'Apple Pay',  abbr: 'Pay' },
  { name: 'PayPal',     abbr: 'PayPal' },
  { name: 'Visa',       abbr: 'VISA' },
  { name: 'Mastercard', abbr: 'MC' },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <Link to="/" className="site-footer__logo" aria-label="Noor Chai home">
            <LotusIcon size={56} />
          </Link>
          <span className="site-footer__brand-name">NOOR CHAI</span>
          <span className="site-footer__brand-tagline">A MOMENT OF LIGHT</span>
        </div>

        <div className="site-footer__col">
          <h4 className="site-footer__title">INFORMATIE</h4>
          <ul>
            <li><Link to="/over-noor-chai">Over Noor Chai</Link></li>
            <li><Link to="/over-noor-chai#ingredienten">Ingrediënten</Link></li>
            <li><Link to="/rituals#verzending">Verzending &amp; Retour</Link></li>
            <li><Link to="/rituals#faq">Veelgestelde vragen</Link></li>
            <li><Link to="/account#contact">Contact</Link></li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h4 className="site-footer__title">KLANTENSERVICE</h4>
          <ul>
            <li><Link to="/account">Mijn account</Link></li>
            <li><Link to="/account#bestellingen">Bestellingen</Link></li>
            <li><Link to="/account#verlanglijst">Verlanglijst</Link></li>
            <li><Link to="/cadeau#bonnen">Cadeaubonnen</Link></li>
            <li><Link to="/cadeau#wholesale">Wholesale</Link></li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h4 className="site-footer__title">VOLG ONS</h4>
          <ul className="site-footer__socials">
            <li><a href="#" aria-label="Instagram"><InstagramIcon size={20} /></a></li>
            <li><a href="#" aria-label="Facebook"><FacebookIcon size={20} /></a></li>
            <li><a href="#" aria-label="Pinterest"><PinterestIcon size={20} /></a></li>
          </ul>

          <h4 className="site-footer__title" style={{ marginTop: '2rem' }}>BETAALMETHODEN</h4>
          <ul className="site-footer__pay">
            {PAY_METHODS.map((m) => (
              <li key={m.name} title={m.name}>{m.abbr}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <span>© 2026 Noor Chai. Alle rechten voorbehouden.</span>
          <span className="site-footer__legal">
            <Link to="/account#privacy">Privacybeleid</Link>
            <span>|</span>
            <Link to="/account#voorwaarden">Algemene voorwaarden</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
