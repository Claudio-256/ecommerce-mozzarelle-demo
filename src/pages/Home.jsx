import { useTranslation } from '../contexts/LanguageContext';
import { ArrowRight, ShieldCheck, Truck, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { productsData } from '../data/products';
import './Home.css';

const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="home-page fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1>{t('hero.title')}</h1>
          <p>{t('hero.subtitle')}</p>
          <Link to="/prodotti" className="btn btn-gold btn-hero">
            {t('hero.cta')} <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section container">
        <div className="feature-block slide-up">
          <div className="feature-icon">
            <Star size={32} />
          </div>
          <h2>{t('feature.why_title')}</h2>
          <p>{t('feature.why_desc')}</p>
        </div>

        <div className="feature-block slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="feature-icon">
            <Truck size={32} />
          </div>
          <h2>{t('feature.fresh_title')}</h2>
          <p>{t('feature.fresh_desc')}</p>
        </div>

        <div className="feature-block slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="feature-icon">
            <ShieldCheck size={32} />
          </div>
          <h2>Certificazione DOP</h2>
          <p>Tutti i nostri prodotti rispettano il severo disciplinare di produzione della mozzarella di bufala campana DOP.</p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container" style={{ padding: '64px 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '40px' }}>In Evidenza</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '32px',
          textAlign: 'left'
        }}>
          {productsData.filter(p => p.featured).map((product, index) => (
            <div key={product.id} className="slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        <Link to="/prodotti" className="btn btn-secondary" style={{ marginTop: '48px' }}>
          Vedi Tutti i Prodotti
        </Link>
      </section>

      {/* Mini preview for products or story */}
      <section className="story-preview-bg">
        <div className="container story-preview-content slide-up">
          <h2>Tradizione Aversana</h2>
          <p>
            Da oltre tre generazioni, la famiglia Aversa trasforma l'oro bianco della nostra terra seguendo metodi artigianali.
            La mozzatura a mano, il siero innesto naturale, la filatura: ogni gesto è un tributo alla storia di Caserta.
          </p>
          <Link to="/storia" className="btn btn-secondary" style={{ marginTop: '24px' }}>
            Scopri la nostra storia
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
