import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../components/Button.jsx';
import { ProductImage } from '../components/ProductImage.jsx';
import { ProductCard } from '../components/ProductCard.jsx';
import { PlusIcon, MinusIcon, CheckIcon, StarOrnament } from '../components/Icons.jsx';
import { getProductBySlug, getRelatedProducts } from '../data/products.js';
import { useCart, formatPrice } from '../context/CartContext.jsx';
import './pages.css';

export default function Product() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  if (!product) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <h2 className="section-title">Product niet gevonden</h2>
        <p style={{ margin: '1rem 0 2rem', color: 'var(--color-text-muted-dark)' }}>
          Dit product bestaat niet (meer) in onze collectie.
        </p>
        <Button to="/collectie" variant="filled" arrow>Terug naar collectie</Button>
      </div>
    );
  }

  const related = getRelatedProducts(product.slug, 3);

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="page-enter">
      <section className="section section-light">
        <div className="container">
          <nav aria-label="Kruimelpad" style={{ marginBottom: '2rem', fontSize: '0.82rem', color: 'var(--color-text-muted-dark)', letterSpacing: '0.06em' }}>
            <Link to="/" style={{ color: 'inherit' }}>HOME</Link>
            <span style={{ margin: '0 0.5rem', color: 'var(--color-accent)' }}>/</span>
            <Link to="/collectie" style={{ color: 'inherit' }}>COLLECTIE</Link>
            <span style={{ margin: '0 0.5rem', color: 'var(--color-accent)' }}>/</span>
            <span style={{ color: 'var(--color-accent)' }}>{product.name.toUpperCase()}</span>
          </nav>

          <div className="product-detail">
            <div className="product-detail__media">
              <ProductImage product={product} size="lg" />
            </div>

            <div className="product-detail__body">
              <span className="kicker">{product.category.toUpperCase()} BLEND</span>
              <h1 className="product-detail__name">{product.name}</h1>
              <span className="product-detail__price">{formatPrice(product.price)}</span>
              <p className="product-detail__short">{product.shortDescription}</p>
              <p className="product-detail__long">{product.longDescription}</p>

              <div className="product-detail__ingredients">
                <h4>INGREDIËNTEN</h4>
                <ul>
                  {product.ingredients.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>

              <div className="product-detail__actions">
                <div className="qty-stepper" role="group" aria-label="Aantal">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Aantal verminderen">
                    <MinusIcon size={14} />
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, parseInt(e.target.value, 10) || 1))}
                    aria-label="Aantal"
                  />
                  <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Aantal verhogen">
                    <PlusIcon size={14} />
                  </button>
                </div>
                <Button variant={added ? 'cream' : 'filled'} onClick={handleAdd} arrow={!added}>
                  {added ? (<><CheckIcon size={16} /> Toegevoegd</>) : 'Toevoegen aan winkelwagen'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-light" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section-head">
              <span className="kicker">ONTDEK MEER</span>
              <h2 className="section-title">Mogelijk vind je dit ook lekker</h2>
              <span className="divider"><StarOrnament size={12} /></span>
            </div>
            <div className="related-grid">
              {related.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
