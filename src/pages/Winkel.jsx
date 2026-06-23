import { Link } from 'react-router-dom';
import { Button } from '../components/Button.jsx';
import { ProductCard } from '../components/ProductCard.jsx';
import { LotusIcon, StarOrnament } from '../components/Icons.jsx';
import { products } from '../data/products.js';
import './pages.css';

export default function Winkel() {
  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="page-hero__lotus"><LotusIcon size={56} /></span>
          <span className="kicker">WINKEL</span>
          <h1>ALLE NOOR CHAI PRODUCTEN</h1>
          <p>
            Onze volledige collectie op één plek — van signature blends tot cadeausets. Vind wat past bij jouw moment.
          </p>
          <Button to="/collectie" variant="outline" arrow>Open de collectie</Button>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className="section-head">
            <span className="kicker">VERS IN DE WINKEL</span>
            <h2 className="section-title">Onze aanraders</h2>
            <span className="divider"><StarOrnament size={12} /></span>
          </div>

          <div className="product-grid">
            {products.slice(0, 8).map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/collectie" style={{ color: 'var(--color-accent)', fontSize: '0.82rem', letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase' }}>
              Of bekijk de volledige collectie →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
