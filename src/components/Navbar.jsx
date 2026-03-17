import { Link } from 'react-router-dom';
import { ShoppingCart, User, Globe, Menu, X } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const { t, lang, toggleLanguage } = useTranslation();
  const { cartCount, toggleCart } = useCart();
  const { user, openLogin } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="container nav-content">
          <Link to="/" className="nav-logo">
            Oro Bianco
          </Link>

          {/* Desktop Menu */}
          <ul className="nav-links hide-on-mobile">
            <li><Link to="/prodotti">{t('navbar.prodotti')}</Link></li>
            <li><Link to="/sedi">{t('navbar.sedi')}</Link></li>
            <li><Link to="/storia">{t('navbar.storia')}</Link></li>
            <li><Link to="/contatti">{t('navbar.contatti')}</Link></li>
          </ul>

          <div className="nav-actions">
            <button className="icon-btn hide-on-mobile" onClick={toggleLanguage} title={lang === 'it' ? 'English' : 'Italiano'}>
              <Globe size={20} />
              <span className="lang-text">{lang.toUpperCase()}</span>
            </button>
            
            <button className="icon-btn" onClick={user ? undefined : openLogin} title={user ? user.name : t('auth.login')}>
              {user ? (
                <div className="user-avatar">{user.initial}</div>
              ) : (
                <User size={20} />
              )}
            </button>

            <button className="icon-btn cart-btn" onClick={toggleCart}>
              <ShoppingCart size={20} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>

            <button className="icon-btn mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu slide-up">
            <Link to="/prodotti" onClick={() => setIsMobileMenuOpen(false)}>{t('navbar.prodotti')}</Link>
            <Link to="/sedi" onClick={() => setIsMobileMenuOpen(false)}>{t('navbar.sedi')}</Link>
            <Link to="/storia" onClick={() => setIsMobileMenuOpen(false)}>{t('navbar.storia')}</Link>
            <Link to="/contatti" onClick={() => setIsMobileMenuOpen(false)}>{t('navbar.contatti')}</Link>
            <button onClick={() => { toggleLanguage(); setIsMobileMenuOpen(false); }} className="mobile-lang-btn">
              <Globe size={20} /> {lang === 'it' ? 'Switch to English' : 'Passa all\'Italiano'}
            </button>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
