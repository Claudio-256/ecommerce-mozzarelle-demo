import { useTranslation } from '../contexts/LanguageContext';
import ProductCard from '../components/ProductCard';
import { productsData } from '../data/products';

const Products = () => {
  const { t } = useTranslation();

  return (
    <div className="container" style={{ padding: '80px 20px', minHeight: '60vh' }}>
      <div className="fade-in">
        <h1 style={{ marginBottom: '40px', fontSize: '2.5rem', textAlign: 'center' }}>
          {t('products.title')}
        </h1>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '32px'
        }}>
          {productsData.map((product, index) => (
            <div key={product.id} className="slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
