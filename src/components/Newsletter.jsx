import { useState } from 'react';
import { MailIcon, ArrowRight } from './Icons.jsx';
import './Newsletter.css';

const isEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const submit = (e) => {
    e.preventDefault();
    if (!isEmail(email)) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section className="newsletter">
      <div className="container newsletter__inner">
        <div className="newsletter__intro">
          <span className="newsletter__icon" aria-hidden="true"><MailIcon size={28} /></span>
          <div>
            <h3 className="newsletter__title">ONTVANG INSPIRATIE EN EXCLUSIEVE VOORDELEN</h3>
            <p className="newsletter__sub">Meld je aan voor onze nieuwsbrief en ontvang 10% korting op je eerste bestelling.</p>
          </div>
        </div>

        <form className="newsletter__form" onSubmit={submit} noValidate>
          <label htmlFor="newsletter-email" className="visually-hidden">E-mailadres</label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setStatus(null); }}
            placeholder="Jouw e-mail"
            aria-invalid={status === 'error'}
          />
          <button type="submit" aria-label="Aanmelden">
            <ArrowRight size={18} />
          </button>
        </form>
      </div>
      {status === 'success' && (
        <p className="newsletter__msg newsletter__msg--ok" role="status">
          Bedankt! Check je inbox voor je kortingscode.
        </p>
      )}
      {status === 'error' && (
        <p className="newsletter__msg newsletter__msg--err" role="alert">
          Vul a.u.b. een geldig e-mailadres in.
        </p>
      )}
    </section>
  );
}
