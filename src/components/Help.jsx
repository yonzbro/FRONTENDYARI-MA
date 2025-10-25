import { useState, useEffect } from "react";

const translations = {
  tr: {
    title: "Yardım",
    faq: "Sık Sorulan Sorular",
    contact: "İletişim",
    support: "Destek",
    comingSoon: "Bu sayfa yakında aktif olacak",
    description: "Yardım ve destek özellikleri geliştiriliyor."
  },
  en: {
    title: "Help",
    faq: "Frequently Asked Questions",
    contact: "Contact",
    support: "Support",
    comingSoon: "This page will be active soon",
    description: "Help and support features are being developed."
  },
  de: {
    title: "Hilfe",
    faq: "Häufig gestellte Fragen",
    contact: "Kontakt",
    support: "Support",
    comingSoon: "Diese Seite wird bald aktiv",
    description: "Hilfe- und Support-Funktionen werden entwickelt."
  }
};

export default function Help() {
  const [selectedLanguage, setSelectedLanguage] = useState("tr");

  useEffect(() => {
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang && translations[savedLang]) {
      setSelectedLanguage(savedLang);
    }
  }, []);

  useEffect(() => {
    const handleStorageChange = () => {
      const savedLang = localStorage.getItem('selectedLanguage');
      if (savedLang && translations[savedLang]) {
        setSelectedLanguage(savedLang);
      }
    };

    // Custom event listener for same-tab language changes
    const handleLanguageChange = () => {
      const savedLang = localStorage.getItem('selectedLanguage');
      if (savedLang && translations[savedLang]) {
        setSelectedLanguage(savedLang);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('languageChanged', handleLanguageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('languageChanged', handleLanguageChange);
    };
  }, []);

  const currentTranslations = translations[selectedLanguage];

  return (
    <div className="page-container">
      <div className="page-content">
        <h1>{currentTranslations.title}</h1>
        <div className="coming-soon-card">
          <h2>{currentTranslations.faq}</h2>
          <p>{currentTranslations.comingSoon}</p>
          <p>{currentTranslations.description}</p>
        </div>
      </div>
    </div>
  );
}
