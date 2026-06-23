import { useState } from 'react';
import { Button } from '../components/Button.jsx';
import { LotusIcon, StarOrnament } from '../components/Icons.jsx';
import './pages.css';

export default function Account() {
  const [tab, setTab] = useState('login');
  const [loggedIn, setLoggedIn] = useState(false);
  const [form, setForm] = useState({ naam: '', email: '', wachtwoord: '' });

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const submit = (e) => { e.preventDefault(); setLoggedIn(true); };
  const logout = () => { setLoggedIn(false); setForm({ naam: '', email: '', wachtwoord: '' }); };

  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="page-hero__lotus"><LotusIcon size={56} /></span>
          <span className="kicker">MIJN ACCOUNT</span>
          <h1>{loggedIn ? 'WELKOM TERUG' : 'INLOGGEN OF REGISTREREN'}</h1>
          <p>{loggedIn ? 'Beheer je bestellingen en voorkeuren op één plek.' : 'Maak een account aan om je bestellingen bij te houden en exclusieve aanbiedingen te ontvangen.'}</p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          {loggedIn ? (
            <div className="account-dashboard">
              <div className="account-dashboard__card">
                <h3>Persoonlijke gegevens</h3>
                <p style={{ color: 'var(--color-text-muted-dark)' }}>
                  Naam: <strong style={{ color: 'var(--color-text-dark)' }}>{form.naam || 'Onbekend'}</strong><br />
                  E-mail: <strong style={{ color: 'var(--color-text-dark)' }}>{form.email || '–'}</strong>
                </p>
              </div>

              <div className="account-dashboard__card" id="bestellingen">
                <h3>Recente bestellingen</h3>
                <div className="order-item">
                  <span>#NCH-1042 · 12-06-2026</span>
                  <span style={{ color: 'var(--color-accent)' }}>Verzonden</span>
                  <span>€ 34,90</span>
                </div>
                <div className="order-item">
                  <span>#NCH-0987 · 28-05-2026</span>
                  <span style={{ color: 'var(--color-accent)' }}>Geleverd</span>
                  <span>€ 14,95</span>
                </div>
                <div className="order-item">
                  <span>#NCH-0911 · 04-05-2026</span>
                  <span style={{ color: 'var(--color-accent)' }}>Geleverd</span>
                  <span>€ 29,95</span>
                </div>
              </div>

              <div className="account-dashboard__card" id="verlanglijst">
                <h3>Verlanglijst</h3>
                <p style={{ color: 'var(--color-text-muted-dark)' }}>Nog geen producten op je verlanglijst.</p>
              </div>

              <div style={{ textAlign: 'center' }}>
                <Button variant="outline" onClick={logout}>Uitloggen</Button>
              </div>
            </div>
          ) : (
            <div className="auth-card">
              <div className="tabs" role="tablist">
                <button type="button" role="tab" aria-selected={tab === 'login'}    className={tab === 'login'    ? 'is-active' : ''} onClick={() => setTab('login')}>Inloggen</button>
                <button type="button" role="tab" aria-selected={tab === 'register'} className={tab === 'register' ? 'is-active' : ''} onClick={() => setTab('register')}>Registreren</button>
              </div>

              <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {tab === 'register' && (
                  <div className="field">
                    <label htmlFor="naam">Naam</label>
                    <input id="naam" name="naam" required value={form.naam} onChange={onChange} />
                  </div>
                )}
                <div className="field">
                  <label htmlFor="email">E-mail</label>
                  <input id="email" name="email" type="email" required value={form.email} onChange={onChange} />
                </div>
                <div className="field">
                  <label htmlFor="wachtwoord">Wachtwoord</label>
                  <input id="wachtwoord" name="wachtwoord" type="password" required value={form.wachtwoord} onChange={onChange} />
                </div>
                <Button type="submit" variant="filled" arrow>
                  {tab === 'login' ? 'Inloggen' : 'Account aanmaken'}
                </Button>
              </form>

              <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.82rem', color: 'var(--color-text-muted-dark)' }}>
                {tab === 'login'
                  ? <>Nog geen account? <button type="button" onClick={() => setTab('register')} style={{ color: 'var(--color-accent)', cursor: 'pointer' }}>Registreer hier</button></>
                  : <>Al een account? <button type="button" onClick={() => setTab('login')}    style={{ color: 'var(--color-accent)', cursor: 'pointer' }}>Log in</button></>}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="section section-light" id="contact" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <span className="kicker">CONTACT</span>
            <h2 className="section-title">We helpen je graag</h2>
            <span className="divider"><StarOrnament size={12} /></span>
          </div>
          <div className="prose">
            <p style={{ textAlign: 'center' }}>
              Vragen of opmerkingen? Mail ons op <a href="mailto:hello@noorchai.com" style={{ color: 'var(--color-accent)' }}>hello@noorchai.com</a> — wij reageren binnen één werkdag.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
