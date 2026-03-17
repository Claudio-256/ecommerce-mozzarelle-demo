import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from '../contexts/LanguageContext';
import { Facebook, Mail, X } from 'lucide-react';
import { useState } from 'react';

const LoginModal = () => {
  const { isLoginModalOpen, closeLogin, login } = useAuth();
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);

  if (!isLoginModalOpen) return null;

  const handleLogin = async (e) => {
    e?.preventDefault();
    setIsLoading(true);
    await login();
    setIsLoading(false);
  };

  return (
    <div className="overlay" onClick={closeLogin}>
      <div className="modal login-modal" onClick={(e) => e.stopPropagation()}>
        <button className="btn-close" onClick={closeLogin}>
          <X size={20} />
        </button>
        
        <h2 style={{ marginBottom: '24px', textAlign: 'center' }}>{t('auth.login')}</h2>
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">{t('auth.username')}</label>
            <input type="text" className="form-input" required placeholder="Mario Rossi" />
          </div>
          <div className="form-group">
            <label className="form-label">{t('auth.password')}</label>
            <input type="password" className="form-input" required placeholder="••••••••" />
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '16px' }} disabled={isLoading}>
            {isLoading ? t('auth.loading') : t('auth.login')}
          </button>
        </form>

        <div style={{ margin: '24px 0', textAlign: 'center', color: 'var(--color-text-light)', fontSize: '0.9rem', position: 'relative' }}>
          <span style={{ background: 'var(--color-milk)', padding: '0 12px', position: 'relative', zIndex: 1 }}>{t('auth.social')}</span>
          <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'var(--color-border)', zIndex: 0 }}></div>
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={handleLogin}>
            <Facebook size={18} /> Facebook
          </button>
          <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={handleLogin}>
            <Mail size={18} /> Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
