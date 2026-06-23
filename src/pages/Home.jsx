import { Link } from 'react-router-dom';
import { Button } from '../components/Button.jsx';
import { HeroImage } from '../components/HeroImage.jsx';
import { StoryImage } from '../components/StoryImage.jsx';
import { ProductCard } from '../components/ProductCard.jsx';
import { LeafIcon, CupIcon, LotusIcon, GiftIcon, StarOrnament } from '../components/Icons.jsx';
import { Newsletter } from '../components/Newsletter.jsx';
import { products } from '../data/products.js';
import './Home.css';

const USPS = [
  { icon: LeafIcon,  title: 'PREMIUM INGREDIËNTEN', text: 'Alleen de beste kruiden, specerijen en theeën.' },
  { icon: CupIcon,   title: 'RITUEEL & BELEVING',   text: 'Chai als dagelijks ritueel van rust en verbinding.' },
  { icon: LotusIcon, title: 'AMBACHT & TRADITIE',   text: 'Geïnspireerd door eeuwenoude tradities uit het Oosten.' },
  { icon: GiftIcon,  title: 'PERFECT OM TE GEVEN',  text: 'Luxe verpakkingen, met liefde samengesteld.' },
];

export default function Home() {
  const featured = products.filter((p) => p.featured);

  return (
    <div className="page-enter">
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg" />
        <HeroImage />
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="kicker">PURE. WARM. TIMELESS.</span>
            <h1 className="hero__title">
              A MOMENT<br />OF LIGHT
            </h1>
            <p className="hero__sub">
              Nourishing chai blends, inspired by<br />
              tradition and crafted for modern rituals.
            </p>
            <Button to="/collectie" variant="outline" size="md" arrow>
              Ontdek de collectie
            </Button>
          </div>
        </div>
      </section>

      {/* USP BAR */}
      <section className="usp-bar">
        <div className="container usp-bar__inner">
          {USPS.map(({ icon: Icon, title, text }) => (
            <div className="usp" key={title}>
              <span className="usp__icon"><Icon size={36} /></span>
              <h3 className="usp__title">{title}</h3>
              <p className="usp__text">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COLLECTION PREVIEW */}
      <section className="collection-preview section section-light">
        <div className="container">
          <div className="section-head">
            <span className="kicker">ONZE COLLECTIE</span>
            <h2 className="section-title">BELEEF ONZE CHAI BLENDS</h2>
            <span className="divider"><StarOrnament size={12} /></span>
          </div>

          <div className="product-grid">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>

          <div className="collection-preview__cta">
            <Button to="/collectie" variant="filled" size="md" arrow>
              Bekijk de hele collectie
            </Button>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="story section section-dark">
        <div className="container story__inner">
          <div className="story__content">
            <span className="story__lotus" aria-hidden="true"><LotusIcon size={56} /></span>
            <h2 className="story__title">
              HET VERHAAL VAN<br />NOOR CHAI
            </h2>
            <span className="divider"><StarOrnament size={12} /></span>
            <p className="story__text">
              Noor betekent 'licht'. Wij geloven in de kracht van kleine momenten die je dag verlichten. Onze chai blends zijn met zorg samengesteld volgens traditionele recepten en met liefde verpakt voor jouw dagelijkse rituеel.
            </p>
            <Button to="/over-noor-chai" variant="outline" size="md" arrow>
              Meer over Noor Chai
            </Button>
          </div>
          <div className="story__media">
            <StoryImage />
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <Newsletter />
    </div>
  );
}
