import { useCart } from '../contexts/CartContext';
import { useTranslation } from '../contexts/LanguageContext';
import { X, Trash2, Plus, Minus } from 'lucide-react';
import { useState, useEffect } from 'react';
import './CartDrawer.css';

const CartDrawer = () => {
  const { isCartOpen, closeCart, cartItems, removeFromCart, addToCart, cartTotal } = useCart();
  const { t } = useTranslation();
  const [showToast, setShowToast] = useState(false);

  // Close with Esc key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [closeCart]);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleUpdateQuantity = (item, delta) => {
    if (delta > 0) addToCart(item);
    else if (item.quantity > 1) {
      // Custom decrement logic can go here. For now, we support add or remove entirely.
      // Easiest way in this simple implementation: remove then add with new qty.
      // But standard addToCart only increments or adds new. 
      // Need a setItemQuantity in Context for true cart control.
    }
  };

  return (
    <div className="cart-overlay" onClick={closeCart}>
      <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`} onClick={e => e.stopPropagation()}>
        <div className="cart-header">
          <h2>{t('cart.title')}</h2>
          <button className="btn-close-drawer" onClick={closeCart}>
            <X size={24} />
          </button>
        </div>

        <div className="cart-body">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <p>{t('cart.empty')}</p>
            </div>
          ) : (
            <ul className="cart-list">
              {cartItems.map((item) => (
                <li key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <span className="cart-item-price">€{item.price.toFixed(2)}</span>
                    <div className="cart-item-controls">
                      <span>Qty: {item.quantity}</span>
                      <button className="btn-remove" onClick={() => removeFromCart(item.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>{t('cart.total')}</span>
              <span>€{cartTotal.toFixed(2)}</span>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', padding: '16px' }} onClick={handleCheckout}>
              {t('cart.checkout')}
            </button>
          </div>
        )}
      </div>

      {showToast && (
        <div className="toast-container">
          <div className="toast">
            {t('cart.checkout_toast')}
          </div>
        </div>
      )}
    </div>
  );
};

export default CartDrawer;
