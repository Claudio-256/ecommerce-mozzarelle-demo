import { createContext, useState, useContext } from 'react';
import { translations } from '../i18n';

const LanguageContext = createContext();

export const useTranslation = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useTranslation must be used within a LanguageProvider');
    }
    return context;
};

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState('it');

    const toggleLanguage = () => {
        setLang((prev) => (prev === 'it' ? 'en' : 'it'));
    };

    const t = (keyPath) => {
        const keys = keyPath.split('.');
        let value = translations[lang];
        for (const key of keys) {
            value = value?.[key];
            if (!value) return keyPath;
        }
        return value;
    };

    return (
        <LanguageContext.Provider value={{ lang, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};
