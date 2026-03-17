import { useTranslation } from '../contexts/LanguageContext';
import { MapPin, Clock, Phone } from 'lucide-react';
import './Locations.css';

const locations = [
  {
    id: 1,
    name: 'Oro Bianco - Flagship Store Aversa',
    address: 'Via Roma 123, 81031 Aversa (CE)',
    hours: 'Lun - Sab: 08:30 - 20:30 | Dom: 08:30 - 13:30',
    phone: '+39 081 1234567',
    mapUrl: 'https://maps.app.goo.gl/2UwCJqVdREU6wkVK7',
    image: 'https://www.platformarchitecture.it/wp-content/uploads/2024/11/Tenuta_Doria_20-Grande.jpeg'
  },
  {
    id: 2,
    name: 'Oro Bianco - Caserta Centro',
    address: 'Corso Trieste 45, 81100 Caserta (CE)',
    hours: 'Lun - Sab: 09:00 - 20:00 | Dom: Chiuso',
    phone: '+39 0823 765432',
    mapUrl: 'https://maps.app.goo.gl/sDooEXSkL1Qg3qbc8',
    image: 'https://i2.wp.com/labuonatavola.org/wp-content/uploads/2020/11/la-baronia-interno-caseificio.jpg?fit=1030%2C686&ssl=1'
  },
  {
    id: 3,
    name: 'Oro Bianco - Santa Maria C.V.',
    address: 'Via Galatina 12, 81055 Santa Maria Capua Vetere (CE)',
    hours: 'Lun - Sab: 08:30 - 13:30, 16:30 - 20:30 | Dom: Chiuso',
    phone: '+39 0823 112233',
    mapUrl: 'https://maps.app.goo.gl/Ya3RMh8jfsrzH9Hd8',
    image: 'https://www.suedtirol.info/content/dam/idm/im/images/experiences/poi-type/h/h_1/smgpoi8ae08d6951e1088af77656fd22b5d01f/3779E503043821619738193C77F31602.jpeg'
  },
  {
    id: 4,
    name: 'Oro Bianco - Marcianise',
    address: 'Centro Commerciale Campania, Località Aurno, 81025 Marcianise (CE)',
    hours: 'Lun - Dom: 09:00 - 22:00',
    phone: '+39 0823 998877',
    mapUrl: 'https://maps.app.goo.gl/bfCgn3cVXxP148c18',
    image: 'https://www.caseificioilka.it/img/caseificio/2.jpg'
  }
];

const Locations = () => {
  const { t } = useTranslation();

  return (
    <div className="container" style={{ padding: '80px 20px', minHeight: '60vh' }}>
      <div className="fade-in">
        <h1 style={{ marginBottom: '40px', fontSize: '2.5rem', textAlign: 'center' }}>
          {t('locations.title')}
        </h1>

        <div className="locations-grid">
          {locations.map((loc, index) => (
            <div key={loc.id} className="location-card slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="location-image">
                <img src={loc.image} alt={loc.name} />
              </div>
              <div className="location-info">
                <h3>{loc.name}</h3>
                <ul>
                  <li>
                    <MapPin size={18} className="icon-gold" />
                    <span>{loc.address}</span>
                  </li>
                  <li>
                    <Clock size={18} className="icon-gold" />
                    <span>{loc.hours}</span>
                  </li>
                  <li>
                    <Phone size={18} className="icon-gold" />
                    <span>{loc.phone}</span>
                  </li>
                </ul>
                <a href={loc.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-full" style={{ marginTop: '24px' }}>
                  <MapPin size={18} /> {t('locations.directions')}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Locations;
