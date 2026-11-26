import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartItems, selectCartCount } from './CartSlice.jsx';

const images = import.meta.glob('./assets/*.svg', { eager: true, query: '?url', import: 'default' });
const plant = (id, name, description, price) => ({ id, name, description, price, image: images[`./assets/${id}.svg`] });
export const plantCategories = [
  { name: 'Air-purifying plants', plants: [
    plant('snake','Snake Plant','Upright patterned leaves; tolerates low light.',15),
    plant('peace','Peace Lily','Glossy foliage and elegant white blooms.',19),
    plant('spider','Spider Plant','Arching striped leaves and easy care.',12),
    plant('rubber','Rubber Plant','Bold, glossy leaves with rich green colour.',24),
    plant('pothos','Golden Pothos','Trailing heart-shaped, variegated leaves.',14),
    plant('fern','Boston Fern','Soft, feathery fronds for humid rooms.',18),
  ]},
  { name: 'Aromatic plants', plants: [
    plant('lavender','Lavender','Fragrant purple blooms for a bright spot.',17),
    plant('rosemary','Rosemary','Needle-like foliage with a woody scent.',13),
    plant('mint','Mint','Refreshing, fragrant green leaves.',9),
    plant('basil','Sweet Basil','Aromatic leaves for a sunny kitchen.',10),
    plant('jasmine','Jasmine','Delicate white flowers with a sweet fragrance.',22),
    plant('lemon','Lemon Balm','Lemon-scented foliage for a bright window.',11),
  ]},
  { name: 'Succulents and cacti', plants: [
    plant('aloe','Aloe Vera','Fleshy, upright leaves; prefers bright light.',16),
    plant('jade','Jade Plant','Rounded, glossy leaves on woody stems.',18),
    plant('echeveria','Echeveria','A pastel rosette of thick leaves.',12),
    plant('haworthia','Zebra Haworthia','Compact rosette with distinctive white stripes.',13),
    plant('cactus','Bunny Ears Cactus','Playful paired pads; needs bright light.',15),
    plant('pearls','String of Pearls','Trailing stems of bead-shaped leaves.',20),
  ]}
];
export const formatPrice = amount => `$${amount.toFixed(2)}`;

export function Navbar({ onNavigate, currentPage }) {
  const count = useSelector(selectCartCount);
  return <header className="navbar">
    <a className="brand" href="#home" onClick={e=>{e.preventDefault();onNavigate('home');}}><span className="brand-mark" aria-hidden="true">✳</span><span>Paradise Nursery<small>Grow a little joy</small></span></a>
    <nav aria-label="Main navigation">
      <a href="#home" onClick={e=>{e.preventDefault();onNavigate('home');}}>Home</a>
      <a href="#plants" aria-current={currentPage==='plants'?'page':undefined} onClick={e=>{e.preventDefault();onNavigate('plants');}}>Plants</a>
      <a className="cart-link" href="#cart" aria-current={currentPage==='cart'?'page':undefined} onClick={e=>{e.preventDefault();onNavigate('cart');}}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M2 3h3l2.5 12h12l2-8H6"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg>
        Cart <span className="cart-count" aria-live="polite" aria-label={`${count} items in cart`}>{count}</span>
      </a>
    </nav>
  </header>;
}

export default function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  return <><Navbar onNavigate={onNavigate} currentPage="plants"/><main className="catalogue">
    <div className="page-intro"><span className="eyebrow">The greenhouse collection</span><h1>Find your perfect plant.</h1><p>18 thoughtfully selected houseplants, ready to brighten your home.</p></div>
    {plantCategories.map(category => <section className="category" key={category.name}>
      <h2>{category.name}</h2><div className="plant-grid">
        {category.plants.map(item => {
          const added = cartItems.some(cartItem => cartItem.id === item.id);
          return <article className="plant-card" key={item.id}>
            <img src={item.image} alt={item.name} loading="lazy"/>
            <div className="plant-info"><h3>{item.name}</h3><p>{item.description}</p><div className="plant-bottom"><strong>{formatPrice(item.price)}</strong><button className="primary" disabled={added} onClick={()=>dispatch(addItem(item))}>{added?'Added to Cart':'Add to Cart'}</button></div></div>
          </article>;
        })}
      </div>
    </section>)}
  </main></>;
}
