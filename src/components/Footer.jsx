import { useTranslation } from '../contexts/LanguageContext';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const { lang } = useTranslation();

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <h3>Oro Bianco</h3>
          <p>La Vera Mozzarella di Bufala Campana DOP,<br />prodotta con passione ad Aversa.</p>
        </div>
        
        <div className="footer-links">
          <h4>{lang === 'it' ? 'Esplora' : 'Explore'}</h4>
          <ul>
            <li><a href="/prodotti">{lang === 'it' ? 'Prodotti' : 'Products'}</a></li>
            <li><a href="/sedi">{lang === 'it' ? 'Le Sedi' : 'Locations'}</a></li>
            <li><a href="/storia">{lang === 'it' ? 'Storia' : 'Story'}</a></li>
            <li><a href="/contatti">{lang === 'it' ? 'Contatti' : 'Contact'}</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>{lang === 'it' ? 'Contatti' : 'Contact'}</h4>
          <p>Via Roma 123, Aversa (CE)</p>
          <p>info@orobiancoaversa.it</p>
          <p>+39 081 1234567</p>
          <div className="social-links">
            <a href="#"><Facebook size={20} /></a>
            <a href="#"><Instagram size={20} /></a>
            <a href="#"><Twitter size={20} /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Oro Bianco - Caseificio Aversa. {lang === 'it' ? 'Tutti i diritti riservati.' : 'All rights reserved.'}</p>
      </div>
    </footer>
  );
};

export default Footer;
