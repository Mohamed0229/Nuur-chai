import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext.jsx';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { ScrollToTop } from './components/ScrollToTop.jsx';

import Home from './pages/Home.jsx';
import Over from './pages/Over.jsx';
import Collectie from './pages/Collectie.jsx';
import Product from './pages/Product.jsx';
import Rituals from './pages/Rituals.jsx';
import Cadeau from './pages/Cadeau.jsx';
import Winkel from './pages/Winkel.jsx';
import Winkelwagen from './pages/Winkelwagen.jsx';
import Checkout from './pages/Checkout.jsx';
import Account from './pages/Account.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <CartProvider>
      <a href="#main" className="skip-link">Spring naar inhoud</a>
      <ScrollToTop />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/over-noor-chai" element={<Over />} />
          <Route path="/collectie" element={<Collectie />} />
          <Route path="/product/:slug" element={<Product />} />
          <Route path="/rituals" element={<Rituals />} />
          <Route path="/cadeau" element={<Cadeau />} />
          <Route path="/winkel" element={<Winkel />} />
          <Route path="/winkelwagen" element={<Winkelwagen />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </CartProvider>
  );
}
