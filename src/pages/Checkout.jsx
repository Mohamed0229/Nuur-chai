import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button.jsx';
import { useCart, formatPrice } from '../context/CartContext.jsx';
import { CheckIcon, StarOrnament } from '../components/Icons.jsx';
import './pages.css';

export default function Checkout() {
  const { items, subtotal, shipping, total, clear } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    naam: '', email: '', straat: '', huisnummer: '', postcode: '', plaats: '', betaling: 'ideal',
  });

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    clear();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submitted) {
    return (
      <section className="section section-light">
        <div className="container">
          <div className="confirmation page-enter">
            <span className="confirmation__check"><CheckIcon size={36} /></span>
            <span className="kicker">BESTELLING BEVESTIGD</span>
            <h2>Bedankt voor je bestelling!</h2>
            <p>
              Wij hebben jouw bestelling ontvangen en sturen je binnen enkele minuten een bevestigingsmail. Geniet alvast van een rustig moment — jouw chai is onderweg.
            </p>
            <Button to="/" variant="filled" arrow>Terug naar home</Button>
          </div>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="section section-light">
        <div className="container" style={{ textAlign: 'center', padding: '3rem 0' }}>
          <span style={{ color: 'var(--color-accent)' }}><StarOrnament size={20} /></span>
          <h2 className="section-title" style={{ margin: '1rem 0' }}>Je winkelwagen is leeg</h2>
          <p style={{ marginBottom: '2rem', color: 'var(--color-text-muted-dark)' }}>
            Voeg eerst producten toe voordat je naar de kassa gaat.
          </p>
          <Button to="/collectie" variant="filled" arrow>Naar de collectie</Button>
        </div>
      </section>
    );
  }

  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="kicker">AFREKENEN</span>
          <h1>JOUW BESTELLING AFRONDEN</h1>
          <p>Vul je gegevens in en plaats de bestelling. Wij sturen je vervolgens een bevestiging per e-mail.</p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className="checkout-layout">
            <form className="checkout-form" onSubmit={submit}>
              <h3>Verzendgegevens</h3>
              <div className="field">
                <label htmlFor="naam">Naam</label>
                <input id="naam" name="naam" required value={form.naam} onChange={onChange} placeholder="Volledige naam" />
              </div>
              <div className="field">
                <label htmlFor="email">E-mail</label>
                <input id="email" name="email" type="email" required value={form.email} onChange={onChange} placeholder="naam@email.com" />
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="straat">Straat</label>
                  <input id="straat" name="straat" required value={form.straat} onChange={onChange} />
                </div>
                <div className="field">
                  <label htmlFor="huisnummer">Huisnummer</label>
                  <input id="huisnummer" name="huisnummer" required value={form.huisnummer} onChange={onChange} />
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="postcode">Postcode</label>
                  <input id="postcode" name="postcode" required value={form.postcode} onChange={onChange} placeholder="1234 AB" />
                </div>
                <div className="field">
                  <label htmlFor="plaats">Plaats</label>
                  <input id="plaats" name="plaats" required value={form.plaats} onChange={onChange} />
                </div>
              </div>

              <h3 style={{ marginTop: '1rem' }}>Betaalmethode</h3>
              <div className="field">
                <select name="betaling" value={form.betaling} onChange={onChange}>
                  <option value="ideal">iDEAL</option>
                  <option value="paypal">PayPal</option>
                  <option value="creditcard">Creditcard</option>
                  <option value="applepay">Apple Pay</option>
                </select>
              </div>
              <div className="payment-grid">
                <div>iDEAL</div><div>PayPal</div><div>VISA</div><div>MasterCard</div><div>Apple Pay</div>
              </div>

              <Button type="submit" variant="cream" arrow>Bestelling plaatsen</Button>

              <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted-dark)', textAlign: 'center', marginTop: '0.5rem' }}>
                Door te bestellen ga je akkoord met onze <Link to="/account#voorwaarden" style={{ color: 'var(--color-accent)' }}>voorwaarden</Link>.
              </p>
            </form>

            <aside className="cart-summary" aria-label="Ordersamenvatting">
              <h3>Ordersamenvatting</h3>
              {items.map((i) => (
                <div className="cart-summary__row" key={i.slug}>
                  <span>{i.name} × {i.quantity}</span>
                  <span>{formatPrice(i.price * i.quantity)}</span>
                </div>
              ))}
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
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
