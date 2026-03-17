import { useCart } from '../contexts/CartContext';
import { useTranslation } from '../contexts/LanguageContext';
import { ShoppingBag, Eye } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { t, lang } = useTranslation();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const productData = product[lang] || product.it;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    e.preventDefault();
    addToCart(product);
  };

  const handleViewDetails = (e) => {
    e.stopPropagation();
    e.preventDefault();
    navigate(`/prodotto/${product.id}`);
  };

  return (
    <div className="product-card" onClick={handleViewDetails}>
      <div className="product-image-container">
        <img src={product.image} alt={productData.name} className="product-image" />
        <div className="product-overlay">
          <button className="btn-icon" onClick={handleAddToCart} title={t('products.add_to_cart')}>
            <ShoppingBag size={20} />
          </button>
          <button className="btn-icon" onClick={handleViewDetails} title={t('products.back')}>
            <Eye size={20} />
          </button>
        </div>
      </div>
      
      <div className="product-info">
        <h3>{productData.name}</h3>
        <div className="product-meta">
          <span className="product-price">€{product.price.toFixed(2)}</span>
          <span className="product-availability">
            <span className="dot"></span> {t('products.in_stock')}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
