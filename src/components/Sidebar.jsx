
import { useState, useEffect, useContext, createContext } from "react";

// Dil çevirileri
const translations = {
  tr: {
    regions: "Bölgeler",
    languages: "Diller",
    allTurkey: "Tüm Türkiye"
  },
  en: {
    regions: "Regions", 
    languages: "Languages",
    allTurkey: "All Turkey"
  },
  de: {
    regions: "Regionen",
    languages: "Sprachen", 
    allTurkey: "Ganz Türkei"
  }
};

const LanguageContext = createContext();

const cities = ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Adana", "Konya", "Gaziantep", "Mersin", "Diyarbakır"];
const languages = [
  { code: "tr", name: "Türkçe" },
  { code: "en", name: "English" },
  { code: "de", name: "Deutsch" }
];

export default function Sidebar() {
  const [selectedLanguage, setSelectedLanguage] = useState("tr");
  const [selectedCity, setSelectedCity] = useState(translations[selectedLanguage].allTurkey);
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setSelectedLanguage(newLang);
    setSelectedCity(translations[newLang].allTurkey);
    
    // Sayfa başlığını değiştir
    document.title = newLang === "tr" ? "Craigslist Türkiye" : 
                    newLang === "en" ? "Craigslist Turkey" : 
                    "Craigslist Türkei";
    
    // Local storage'a kaydet
    localStorage.setItem('selectedLanguage', newLang);
    
    // Custom event'i tetikle
    window.dispatchEvent(new CustomEvent('languageChanged'));
  };

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setShowCityDropdown(false);
    // Here you can add logic to filter content by city
    console.log("City selected:", city);
  };

  // Sayfa yüklendiğinde kaydedilen dili al
  useEffect(() => {
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang && translations[savedLang]) {
      setSelectedLanguage(savedLang);
      setSelectedCity(translations[savedLang].allTurkey);
    }
  }, []);

  const currentTranslations = translations[selectedLanguage];

  return (
    <aside className="sidebar">
      <div className="city-section">
        <h3>{currentTranslations.regions}</h3>
        <div 
          className="city-dropdown-container"
          onMouseEnter={() => setShowCityDropdown(true)}
          onMouseLeave={() => setShowCityDropdown(false)}
        >
          <div className="city-selector">
            <span>{selectedCity}</span>
            <span className="dropdown-arrow">▼</span>
          </div>
          {showCityDropdown && (
            <div className="city-dropdown">
              {cities.map((city) => (
                <div 
                  key={city} 
                  className={`city-option ${city === selectedCity ? 'selected' : ''}`}
                  onClick={() => handleCitySelect(city)}
                >
                  {city}
                </div>
              ))}
              <div 
                className={`city-option ${currentTranslations.allTurkey === selectedCity ? 'selected' : ''}`}
                onClick={() => handleCitySelect(currentTranslations.allTurkey)}
              >
                {currentTranslations.allTurkey}
              </div>
            </div>
          )}
        </div>
      </div>
      <div>
        <h3>{currentTranslations.languages}</h3>
        <select value={selectedLanguage} onChange={handleLanguageChange}>
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>{lang.name}</option>
          ))}
        </select>
      </div>
    </aside>
  );
}
