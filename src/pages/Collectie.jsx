import { useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard.jsx';
import { LotusIcon, StarOrnament } from '../components/Icons.jsx';
import { products } from '../data/products.js';
import './pages.css';

const CATEGORIES = [
  { value: 'all',      label: 'Alles' },
  { value: 'classic',  label: 'Klassiek' },
  { value: 'floral',   label: 'Bloemig' },
  { value: 'premium',  label: 'Premium' },
  { value: 'wellness', label: 'Wellness' },
  { value: 'seasonal', label: 'Seizoen' },
  { value: 'gift',     label: 'Cadeau' },
];

const SORTS = [
  { value: 'featured',  label: 'Aanbevolen' },
  { value: 'price-asc', label: 'Prijs ↑' },
  { value: 'price-desc',label: 'Prijs ↓' },
  { value: 'name-asc',  label: 'Naam A–Z' },
];

export default function Collectie() {
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');

  const visible = useMemo(() => {
    let list = category === 'all' ? products : products.filter((p) => p.category === category);
    list = [...list].sort((a, b) => {
      if (sort === 'price-asc')  return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'name-asc')   return a.name.localeCompare(b.name);
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
    return list;
  }, [category, sort]);

  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="page-hero__lotus"><LotusIcon size={56} /></span>
          <span className="kicker">ONZE COLLECTIE</span>
          <h1>BELEEF ONZE CHAI BLENDS</h1>
          <p>Tien zorgvuldig samengestelde chai blends — van klassiek tot bloemig, van premium tot wellness. Vind de smaak die bij jouw moment past.</p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-bar__controls">
              <label htmlFor="cat-select">Categorie</label>
              <select id="cat-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
            <span className="filter-bar__count">{visible.length} producten</span>
            <div className="filter-bar__controls">
              <label htmlFor="sort-select">Sorteer op</label>
              <select id="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
                {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>
          </div>

          {visible.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--color-text-muted-dark)' }}>
              Geen producten gevonden in deze categorie.
            </p>
          ) : (
            <div className="product-grid">
              {visible.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
