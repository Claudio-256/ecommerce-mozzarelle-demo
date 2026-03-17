import { useTranslation } from '../contexts/LanguageContext';
import './Story.css';

const Story = () => {
  const { t } = useTranslation();

  return (
    <div className="story-page fade-in">
      <div className="story-hero">
        <div className="story-hero-overlay"></div>
        <div className="container story-hero-content">
          <h1>{t('story.title')}</h1>
        </div>
      </div>

      <div className="container story-content">
        <div className="story-grid">
          <div className="story-text slide-up">
            <p>{t('story.p1')}</p>
            <p>{t('story.p2')}</p>
            <p>{t('story.p3')}</p>
          </div>
          <div className="story-images slide-up" style={{ animationDelay: '0.2s' }}>
            <img src="https://www.casabufala.it/cdn/shop/files/Burratadilattevaccino.jpg?v=1737478814" alt="Mozzarella" className="story-img-main" />
            <img src="https://citynews-cibotoday.stgy.ovh/~media/original-hi/56020677989640/la-bottega-del-formagiatt-a-milano.jpeg" alt="Caseificio" className="story-img-sub" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Story;
