import { useParams, Link } from 'react-router-dom';
import { useTranslation } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { productsData } from '../data/products';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const { t, lang } = useTranslation();
  const { addToCart } = useCart();
  
  const product = productsData.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container" style={{ padding: '120px 20px', textAlign: 'center', minHeight: '60vh' }}>
        <h2>{t('products.not_found')}</h2>
        <Link to="/prodotti" className="btn btn-secondary" style={{ marginTop: '24px' }}>
          {t('products.back')}
        </Link>
      </div>
    );
  }

  const productData = product[lang] || product.it;

  return (
    <div className="product-detail-page fade-in">
      <div className="container detail-container">
        <Link to="/prodotti" className="back-link">
          <ArrowLeft size={20} /> {t('products.back')}
        </Link>

        <div className="detail-content">
          <div className="detail-image-col">
            <img src={product.image} alt={productData.name} className="detail-image" />
          </div>
          
          <div className="detail-info-col">
            <h1>{productData.name}</h1>
            <div className="detail-price">€{product.price.toFixed(2)}</div>
            
            <p className="detail-description">{productData.description}</p>
            
            <div className="detail-specs">
              <div className="spec-item">
                <strong>{t('products.weight')}:</strong> {product.weight}
              </div>
              <div className="spec-item">
                <strong>{t('products.ingredients')}:</strong> {productData.ingredients}
              </div>
            </div>

            <div className="detail-section">
              <h3>{t('products.nutrition')}</h3>
              <ul className="nutrition-list">
                <li>Energia: {product.nutrition.energy}</li>
                <li>Grassi: {product.nutrition.fat}</li>
                <li>Carboidrati: {product.nutrition.carbs}</li>
                <li>Proteine: {product.nutrition.protein}</li>
              </ul>
            </div>

            <div className="detail-section">
              <h3>{t('products.pairing')}</h3>
              <p>{productData.pairing}</p>
            </div>

            <button 
              className="btn btn-primary btn-add-cart" 
              onClick={() => addToCart(product)}
            >
              <ShoppingBag size={20} /> 
              {t('products.add_to_cart')} - €{product.price.toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
