import { useState, useEffect } from "react";

const translations = {
  tr: {
    title: "Hesabım",
    welcome: "Hoş Geldiniz",
    profile: "Profil Bilgileri",
    myAds: "İlanlarım",
    settings: "Ayarlar",
    logout: "Çıkış Yap",
    comingSoon: "Bu sayfa yakında aktif olacak",
    description: "Hesap yönetimi özellikleri geliştiriliyor."
  },
  en: {
    title: "My Account",
    welcome: "Welcome",
    profile: "Profile Information",
    myAds: "My Ads",
    settings: "Settings",
    logout: "Logout",
    comingSoon: "This page will be active soon",
    description: "Account management features are being developed."
  },
  de: {
    title: "Mein Konto",
    welcome: "Willkommen",
    profile: "Profilinformationen",
    myAds: "Meine Anzeigen",
    settings: "Einstellungen",
    logout: "Abmelden",
    comingSoon: "Diese Seite wird bald aktiv",
    description: "Kontoverwaltungsfunktionen werden entwickelt."
  }
};

export default function MyAccount() {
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
          <h2>{currentTranslations.welcome}</h2>
          <p>{currentTranslations.comingSoon}</p>
          <p>{currentTranslations.description}</p>
        </div>
      </div>
    </div>
  );
}
