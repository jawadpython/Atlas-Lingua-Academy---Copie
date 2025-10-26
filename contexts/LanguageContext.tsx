'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation data - loaded from JSON files
let translations: any = {
  en: {},
  fr: {}
};

// Load translations from JSON files
const loadTranslations = async () => {
  try {
    const [enResponse, frResponse] = await Promise.all([
      fetch('/locales/en/common.json'),
      fetch('/locales/fr/common.json')
    ]);
    
    if (enResponse.ok && frResponse.ok) {
      const enData = await enResponse.json();
      const frData = await frResponse.json();
      
      // Convert nested objects to flat keys with dot notation
      const flattenObject = (obj: any, prefix = ''): any => {
        const flattened: any = {};
        for (const key in obj) {
          if (obj.hasOwnProperty(key)) {
            const newKey = prefix ? `${prefix}.${key}` : key;
            if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
              Object.assign(flattened, flattenObject(obj[key], newKey));
            } else {
              flattened[newKey] = obj[key];
            }
          }
        }
        return flattened;
      };
      
      translations.en = flattenObject(enData);
      translations.fr = flattenObject(frData);
    }
  } catch (error) {
    console.error('Error loading translations:', error);
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState('en');
  const [translationsLoaded, setTranslationsLoaded] = useState(false);

  useEffect(() => {
    // Load translations and language preference
    const initializeTranslations = async () => {
      await loadTranslations();
      setTranslationsLoaded(true);
      
      // Load language preference from localStorage
      const savedLanguage = localStorage.getItem('language');
      if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'fr')) {
        setLanguage(savedLanguage);
      }
    };
    
    initializeTranslations();
  }, []);

  const handleSetLanguage = (lang: string) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const toggleLanguage = () => {
    const newLanguage = language === 'en' ? 'fr' : 'en';
    handleSetLanguage(newLanguage);
  };

  const t = (key: string): string => {
    if (!translationsLoaded) {
      return key; // Return key while loading
    }
    return translations[language]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
