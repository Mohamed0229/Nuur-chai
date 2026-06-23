import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { ProductImage } from './ProductImage.jsx';
import { PlusIcon, CheckIcon } from './Icons.jsx';
import './ProductCard.css';

export function ProductCard({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="product-card">
      <Link to={`/product/${product.slug}`} className="product-card__media-link" aria-label={`Bekijk ${product.name}`}>
        <ProductImage product={product} />
      </Link>
      <div className="product-card__body">
        <h3 className="product-card__name">
          <Link to={`/product/${product.slug}`}>{product.name.toUpperCase()}</Link>
        </h3>
        <p className="product-card__desc">{product.shortDescription}</p>
        <div className="product-card__bottom">
          <span className="product-card__price">€ {product.price.toFixed(2).replace('.', ',')}</span>
          <button
            type="button"
            className={`product-card__add ${added ? 'is-added' : ''}`}
            onClick={handleAdd}
            aria-label={`Voeg ${product.name} toe aan winkelwagen`}
          >
            {added ? <CheckIcon size={16} /> : <PlusIcon size={16} />}
          </button>
        </div>
      </div>
    </article>
  );
}
