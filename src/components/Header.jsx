import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { LotusIcon, CartIcon, ChevronDown, MenuIcon, CloseIcon } from './Icons.jsx';
import './Header.css';

const MAIN_NAV = [
  { to: '/',                label: 'Home' },
  { to: '/over-noor-chai',  label: 'Over Noor Chai' },
  { to: '/collectie',       label: 'Collectie' },
  { to: '/rituals',         label: 'Rituals' },
  { to: '/cadeau',          label: 'Cadeau' },
];

const SECONDARY_NAV = [
  { to: '/winkel',  label: 'Winkel' },
  { to: '/account', label: 'Account' },
];

export function Header() {
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState('NL');

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        {/* Left nav (desktop) */}
        <nav className="site-header__nav site-header__nav--left" aria-label="Hoofd">
          {MAIN_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            >
              {item.label.toUpperCase()}
            </NavLink>
          ))}
        </nav>

        {/* Center logo */}
        <Link to="/" className="site-header__brand" aria-label="Noor Chai home">
          <span className="site-header__lotus"><LotusIcon size={42} /></span>
          <span className="site-header__wordmark">NOOR CHAI</span>
        </Link>

        {/* Right side (desktop) */}
        <div className="site-header__right">
          <nav className="site-header__secondary" aria-label="Account">
            {SECONDARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link nav-link--small ${isActive ? 'is-active' : ''}`}
              >
                {item.label.toUpperCase()}
              </NavLink>
            ))}
          </nav>

          <div className="lang-switch">
            <button
              type="button"
              className="lang-switch__btn"
              onClick={() => setLangOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
            >
              <span>{lang}</span>
              <ChevronDown size={10} />
            </button>
            {langOpen && (
              <ul className="lang-switch__menu" role="listbox">
                {['NL', 'EN', 'FR'].map((l) => (
                  <li key={l}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={lang === l}
                      onClick={() => { setLang(l); setLangOpen(false); }}
                      className={lang === l ? 'is-current' : ''}
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Link to="/winkelwagen" className="cart-link" aria-label={`Winkelwagen, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}>
            <CartIcon size={22} />
            <span className="cart-link__count" aria-hidden="true">{itemCount}</span>
          </Link>

          <button
            type="button"
            className="site-header__menu-toggle"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <MenuIcon size={22} />
          </button>
        </div>
      </div>

      {/* Mobile overlay menu */}
      {mobileOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-menu__top">
            <span className="site-header__lotus"><LotusIcon size={40} /></span>
            <button
              type="button"
              className="mobile-menu__close"
              onClick={() => setMobileOpen(false)}
              aria-label="Sluit menu"
            >
              <CloseIcon size={24} />
            </button>
          </div>
          <nav className="mobile-menu__nav" aria-label="Mobiele navigatie">
            {[...MAIN_NAV, ...SECONDARY_NAV].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => `mobile-menu__link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/winkelwagen"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `mobile-menu__link ${isActive ? 'is-active' : ''}`}
            >
              Winkelwagen ({itemCount})
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
