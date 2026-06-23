import { Link } from 'react-router-dom';
import { useCart, formatPrice } from '../context/CartContext.jsx';
import { ProductImage } from '../components/ProductImage.jsx';
import { Button } from '../components/Button.jsx';
import { PlusIcon, MinusIcon, TrashIcon, StarOrnament } from '../components/Icons.jsx';
import './pages.css';

export default function Winkelwagen() {
  const { items, itemCount, subtotal, shipping, total, setQty, removeItem, freeShipFrom } = useCart();
  const remainingToFreeShip = Math.max(0, freeShipFrom - subtotal);

  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="kicker">JOUW BESTELLING</span>
          <h1>WINKELWAGEN</h1>
          <p>{itemCount === 0 ? 'Je winkelwagen is nog leeg.' : `${itemCount} ${itemCount === 1 ? 'item' : 'items'} in jouw winkelwagen.`}</p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          {items.length === 0 ? (
            <div className="cart-empty">
              <span style={{ display: 'inline-flex', color: 'var(--color-accent)', marginBottom: '1rem' }}>
                <StarOrnament size={28} />
              </span>
              <h3 className="section-title" style={{ fontSize: '1.8rem' }}>Je winkelwagen is leeg</h3>
              <p>Begin je ontdekkingsreis en vind jouw favoriete blend.</p>
              <Button to="/collectie" variant="filled" arrow>Naar de collectie</Button>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-list">
                {items.map((item) => (
                  <article className="cart-item" key={item.slug}>
                    <div className="cart-item__media">
                      <ProductImage product={item} />
                    </div>
                    <div className="cart-item__body">
                      <h3 className="cart-item__name">
                        <Link to={`/product/${item.slug}`}>{item.name}</Link>
                      </h3>
                      <span className="cart-item__price">{formatPrice(item.price)} per stuk</span>
                      <div className="cart-item__controls">
                        <div className="qty-stepper">
                          <button type="button" onClick={() => setQty(item.slug, item.quantity - 1)} aria-label="Minder">
                            <MinusIcon size={14} />
                          </button>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => setQty(item.slug, Math.max(1, parseInt(e.target.value, 10) || 1))}
                            aria-label={`Aantal ${item.name}`}
                          />
                          <button type="button" onClick={() => setQty(item.slug, item.quantity + 1)} aria-label="Meer">
                            <PlusIcon size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="cart-item__total">
                      <span className="cart-item__total-amount">{formatPrice(item.price * item.quantity)}</span>
                      <button type="button" className="cart-item__remove" onClick={() => removeItem(item.slug)} aria-label={`Verwijder ${item.name}`}>
                        <TrashIcon size={18} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <aside className="cart-summary" aria-label="Ordersamenvatting">
                <h3>Samenvatting</h3>
                {remainingToFreeShip > 0 && (
                  <div className="free-ship">
                    Nog {formatPrice(remainingToFreeShip)} tot gratis verzending
                  </div>
                )}
                <div className="cart-summary__row">
                  <span>Subtotaal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="cart-summary__row">
                  <span>Verzending</span>
                  <span>{shipping === 0 ? 'Gratis' : formatPrice(shipping)}</span>
                </div>
                <div className="cart-summary__row cart-summary__row--total">
                  <span>Totaal</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <Button to="/checkout" variant="cream" arrow>Naar afrekenen</Button>
                <div style={{ marginTop: '0.8rem', textAlign: 'center' }}>
                  <Link to="/collectie" style={{ color: 'var(--color-text-muted-light)', fontSize: '0.8rem', letterSpacing: '0.06em' }}>
                    Verder winkelen
                  </Link>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
