import { Link } from 'react-router-dom';
import { LotusIcon } from './Icons.jsx';
import './Logo.css';

export function Logo({ stacked = true, tagline = false, size = 38 }) {
  return (
    <Link to="/" className={`logo ${stacked ? 'logo--stacked' : 'logo--inline'}`} aria-label="Noor Chai home">
      <span className="logo__icon"><LotusIcon size={size} /></span>
      <span className="logo__text">
        <span className="logo__wordmark">NOOR CHAI</span>
        {tagline && <span className="logo__tagline">A MOMENT OF LIGHT</span>}
      </span>
    </Link>
  );
}
