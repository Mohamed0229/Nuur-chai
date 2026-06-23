import { ProductCard } from '../components/ProductCard.jsx';
import { Button } from '../components/Button.jsx';
import { GiftIcon, LotusIcon, StarOrnament } from '../components/Icons.jsx';
import { giftProducts } from '../data/products.js';
import './pages.css';

export default function Cadeau() {
  const gifts = giftProducts();

  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="page-hero__lotus"><GiftIcon size={48} /></span>
          <span className="kicker">EEN CADEAU</span>
          <h1>GEEF HET GEVOEL VAN LICHT</h1>
          <p>
            Een cadeau van Noor Chai is meer dan thee — het is een uitnodiging om stil te staan, te genieten en samen te zijn. Verpakt met liefde, klaar om te ontvangen.
          </p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className="section-head">
            <span className="kicker">CADEAUSETS</span>
            <h2 className="section-title">Onze geschenkbox-collectie</h2>
            <span className="divider"><StarOrnament size={12} /></span>
            <p style={{ maxWidth: 580, color: 'var(--color-text-muted-dark)', marginTop: '1rem' }}>
              Van een eerste kennismaking tot een uitgebreid ritueel — wij hebben voor elke gelegenheid een passende cadeauset.
            </p>
          </div>

          <div className="product-grid" style={{ gridTemplateColumns: `repeat(${Math.min(3, gifts.length)}, 1fr)` }}>
            {gifts.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      <section className="section section-light" style={{ paddingTop: 0 }} id="bonnen">
        <div className="container">
          <div className="gift-cta">
            <span style={{ color: 'var(--color-accent)' }}><LotusIcon size={54} /></span>
            <span className="kicker" style={{ color: 'var(--color-accent-2)' }}>CADEAUBONNEN</span>
            <h3>Laat hen zelf kiezen</h3>
            <p style={{ maxWidth: 520, color: 'var(--color-text-muted-light)' }}>
              Niet zeker welke chai past? Onze digitale cadeaubonnen zijn vanaf €15 verkrijgbaar en blijven 12 maanden geldig — perfect voor wie graag zelf kiest.
            </p>
            <Button to="/collectie" variant="cream" arrow>Bekijk cadeaubonnen</Button>
          </div>
        </div>
      </section>

      <section className="section section-light" id="wholesale">
        <div className="container">
          <div className="section-head">
            <span className="kicker">WHOLESALE</span>
            <h2 className="section-title">Voor jouw zaak</h2>
            <span className="divider"><StarOrnament size={12} /></span>
          </div>
          <div className="prose">
            <p>
              Heb je een hotel, café, spa of conceptstore? Wij werken graag met partners die net als wij geloven in kwaliteit en beleving. Vraag onze wholesale-brochure aan voor onze handelsvoorwaarden en proefpakketten.
            </p>
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Button to="/account" variant="outline" arrow>Neem contact op</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
