import { useTranslation } from '../contexts/LanguageContext';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const { t } = useTranslation();
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="contact-page fade-in">
      <div className="container" style={{ padding: '80px 20px' }}>
        <div className="contact-header text-center">
          <h1>{t('contact.title')}</h1>
          <p>{t('contact.subtitle')}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card slide-up">
            <h3>{t('contact.address_title')}</h3>
            <div className="contact-item">
              <MapPin size={24} className="icon-gold" />
              <div>
                <strong>Indirizzo</strong>
                <p>Via Roma 123, 81031 Aversa (CE), Italia</p>
              </div>
            </div>
            <div className="contact-item">
              <Phone size={24} className="icon-gold" />
              <div>
                <strong>Telefono</strong>
                <p>+39 081 1234567</p>
              </div>
            </div>
            <div className="contact-item">
              <Mail size={24} className="icon-gold" />
              <div>
                <strong>Email</strong>
                <p>info@orobiancoaversa.it</p>
              </div>
            </div>

            <div className="map-placeholder">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Mappa Aversa" />
            </div>
          </div>

          <div className="contact-form-card slide-up" style={{ animationDelay: '0.2s' }}>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">{t('contact.form_name')}</label>
                <input type="text" className="form-input" required />
              </div>
              <div className="form-group">
                <label className="form-label">{t('contact.form_email')}</label>
                <input type="email" className="form-input" required />
              </div>
              <div className="form-group">
                <label className="form-label">{t('contact.form_msg')}</label>
                <textarea className="form-input" rows="5" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-full">
                <Send size={18} /> {t('contact.form_send')}
              </button>
            </form>
          </div>
        </div>
      </div>

      {showToast && (
        <div className="toast-container">
          <div className="toast">
            {t('contact.form_toast')}
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;
