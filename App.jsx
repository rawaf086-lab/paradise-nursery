import React, { useState } from 'react';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import './App.css';

export default function App() {
  const [page, setPage] = useState('home');
  function navigate(next) {
    setPage(next);
    window.scrollTo(0, 0);
  }
  if (page === 'home') return <main className="landing-page">
    <div className="landing-inner">
      <section className="hero">
        <span className="eyebrow">Indoor plants · Thoughtfully selected</span>
        <h1>Paradise<br/>Nursery<span>.</span></h1>
        <p className="tagline">Grow your own little paradise.</p>
        <button className="primary" onClick={() => navigate('plants')}>Get Started <span aria-hidden="true">→</span></button>
      </section>
      <AboutUs />
    </div>
  </main>;
  return page === 'cart' ? <CartItem onNavigate={navigate}/> : <ProductList onNavigate={navigate}/>;
}
