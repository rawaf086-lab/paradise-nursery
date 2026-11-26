import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity, selectCartItems, selectCartCount, selectCartTotal } from './CartSlice.jsx';
import { Navbar, formatPrice } from './ProductList.jsx';

export default function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  const [checkoutMessage, setCheckoutMessage] = useState(false);
  const changeQuantity = (item, delta) => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + delta }));
  return <><Navbar onNavigate={onNavigate} currentPage="cart"/><main className="cart-page">
    <div className="page-intro"><span className="eyebrow">Your selection</span><h1>Shopping Cart</h1><p>{count} {count===1?'plant':'plants'} in your cart</p></div>
    <div className="cart-layout"><section className="cart-items" aria-label="Shopping cart items">
      {items.length===0 && <div className="empty-cart"><h2>Your cart is empty.</h2><p>Find a little green inspiration in our collection.</p></div>}
      {items.map(item=><article className="cart-row" key={item.id}>
        <img src={item.image} alt={item.name}/><div className="cart-details"><h2>{item.name}</h2><p>Unit price: {formatPrice(item.price)}</p>
          <div className="quantity"><button aria-label={`Decrease ${item.name} quantity`} onClick={()=>changeQuantity(item,-1)}>−</button><span aria-live="polite">{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={()=>changeQuantity(item,1)}>+</button></div>
          <button className="delete" onClick={()=>dispatch(removeItem(item.id))}>Delete</button>
        </div><div className="line-total"><span>Item total</span><strong>{formatPrice(item.price*item.quantity)}</strong></div>
      </article>)}
    </section><aside className="order-summary"><h2>Order summary</h2><div><span>Total items</span><strong>{count}</strong></div><div className="grand-total"><span>Total cart amount</span><strong aria-live="polite">{formatPrice(total)}</strong></div>
      <button className="primary" onClick={()=>setCheckoutMessage(true)} disabled={items.length===0}>Checkout</button>
      {checkoutMessage && <p role="status" className="notice">Coming Soon! Checkout is not available yet.</p>}
      <button className="secondary" onClick={()=>onNavigate('plants')}>Continue Shopping</button>
    </aside></div>
  </main></>;
}
