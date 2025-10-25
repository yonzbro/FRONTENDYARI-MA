import { useState, useEffect } from "react";

const translations = {
  tr: {
    title: "Hakkında",
    about: "Craigslist Türkiye Hakkında",
    mission: "Misyonumuz",
    team: "Ekibimiz",
    comingSoon: "Bu sayfa yakında aktif olacak",
    description: "Hakkında sayfası içeriği geliştiriliyor."
  },
  en: {
    title: "About",
    about: "About Craigslist Turkey",
    mission: "Our Mission",
    team: "Our Team",
    comingSoon: "This page will be active soon",
    description: "About page content is being developed."
  },
  de: {
    title: "Über",
    about: "Über Craigslist Türkei",
    mission: "Unsere Mission",
    team: "Unser Team",
    comingSoon: "Diese Seite wird bald aktiv",
    description: "Über-Seiteninhalt wird entwickelt."
  }
};

export default function About() {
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
          <h2>{currentTranslations.about}</h2>
          <p>{currentTranslations.comingSoon}</p>
          <p>{currentTranslations.description}</p>
        </div>
      </div>
    </div>
  );
}
