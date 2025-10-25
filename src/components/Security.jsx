import { useState, useEffect } from "react";

const translations = {
  tr: {
    title: "Güvenlik",
    safety: "Güvenlik Önerileri",
    privacy: "Gizlilik",
    tips: "Güvenlik İpuçları",
    comingSoon: "Bu sayfa yakında aktif olacak",
    description: "Güvenlik ve gizlilik özellikleri geliştiriliyor."
  },
  en: {
    title: "Security",
    safety: "Safety Recommendations",
    privacy: "Privacy",
    tips: "Security Tips",
    comingSoon: "This page will be active soon",
    description: "Security and privacy features are being developed."
  },
  de: {
    title: "Sicherheit",
    safety: "Sicherheitsempfehlungen",
    privacy: "Datenschutz",
    tips: "Sicherheitstipps",
    comingSoon: "Diese Seite wird bald aktiv",
    description: "Sicherheits- und Datenschutzfunktionen werden entwickelt."
  }
};

export default function Security() {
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
          <h2>{currentTranslations.safety}</h2>
          <p>{currentTranslations.comingSoon}</p>
          <p>{currentTranslations.description}</p>
        </div>
      </div>
    </div>
  );
}
