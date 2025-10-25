
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import AltKategoriSayfa from "./components/AltKategoriSayfa";
import ListingPage from "./components/ListingPage";
import PostAdForm from "./components/PostAdForm";
import AdsListing from "./components/AdsListing";
import MyAccount from "./components/MyAccount";
import Help from "./components/Help";
import Security from "./components/Security";
import About from "./components/About";
import "./App.css";

// Header çevirileri
const headerTranslations = {
  tr: {
    title: "Craigslist Türkiye",
    postAd: "İlan Yayınla",
    myAccount: "Hesabım",
    help: "Yardım",
    security: "Güvenlik",
    about: "Hakkında"
  },
  en: {
    title: "Craigslist Turkey",
    postAd: "Post Ad",
    myAccount: "My Account",
    help: "Help",
    security: "Security",
    about: "About"
  },
  de: {
    title: "Craigslist Türkei",
    postAd: "Anzeige Aufgeben",
    myAccount: "Mein Konto",
    help: "Hilfe",
    security: "Sicherheit",
    about: "Über"
  }
};

function Header() {
  const [selectedLanguage, setSelectedLanguage] = useState("tr");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang && headerTranslations[savedLang]) {
      setSelectedLanguage(savedLang);
    }
  }, []);

  // Dil değişikliklerini dinle
  useEffect(() => {
    const handleStorageChange = () => {
      const savedLang = localStorage.getItem('selectedLanguage');
      if (savedLang && headerTranslations[savedLang]) {
        setSelectedLanguage(savedLang);
      }
    };

    // Custom event listener for same-tab language changes
    const handleLanguageChange = () => {
      const savedLang = localStorage.getItem('selectedLanguage');
      if (savedLang && headerTranslations[savedLang]) {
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

  const currentTranslations = headerTranslations[selectedLanguage];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header>
      <Link to="/" className="logo">{currentTranslations.title}</Link>
      
      {/* Desktop Navigation */}
      <nav className="desktop-nav">
        <Link to="/ilan-yayinla">{currentTranslations.postAd}</Link>
        <Link to="/hesabim">{currentTranslations.myAccount}</Link>
        <Link to="/yardim">{currentTranslations.help}</Link>
        <Link to="/guvenlik">{currentTranslations.security}</Link>
        <Link to="/hakkimizda">{currentTranslations.about}</Link>
      </nav>

      {/* Mobile Menu Button */}
      <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
        <span className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}>
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>

      {/* Mobile Navigation */}
      <nav className={`mobile-nav ${isMobileMenuOpen ? 'active' : ''}`}>
        <Link to="/ilan-yayinla" onClick={closeMobileMenu}>{currentTranslations.postAd}</Link>
        <Link to="/hesabim" onClick={closeMobileMenu}>{currentTranslations.myAccount}</Link>
        <Link to="/yardim" onClick={closeMobileMenu}>{currentTranslations.help}</Link>
        <Link to="/guvenlik" onClick={closeMobileMenu}>{currentTranslations.security}</Link>
        <Link to="/hakkimizda" onClick={closeMobileMenu}>{currentTranslations.about}</Link>
      </nav>
    </header>
  );
}

function Footer() {
  const [selectedLanguage, setSelectedLanguage] = useState("tr");

  useEffect(() => {
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang && headerTranslations[savedLang]) {
      setSelectedLanguage(savedLang);
    }
  }, []);

  // Dil değişikliklerini dinle
  useEffect(() => {
    const handleStorageChange = () => {
      const savedLang = localStorage.getItem('selectedLanguage');
      if (savedLang && headerTranslations[savedLang]) {
        setSelectedLanguage(savedLang);
      }
    };

    // Custom event listener for same-tab language changes
    const handleLanguageChange = () => {
      const savedLang = localStorage.getItem('selectedLanguage');
      if (savedLang && headerTranslations[savedLang]) {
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

  const footerTranslations = {
    tr: {
      title: "Craigslist Türkiye",
      privacy: "Gizlilik",
      terms: "Kullanım Şartları"
    },
    en: {
      title: "Craigslist Turkey",
      privacy: "Privacy",
      terms: "Terms of Use"
    },
    de: {
      title: "Craigslist Türkei",
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen"
    }
  };

  const currentTranslations = footerTranslations[selectedLanguage];

  return (
    <footer>
      &copy; {new Date().getFullYear()} {currentTranslations.title} |{" "}
      <a href="#" style={{ color: "#60a5fa" }}>{currentTranslations.privacy}</a> |{" "}
      <a href="#" style={{ color: "#60a5fa" }}>{currentTranslations.terms}</a>
    </footer>
  );
}

function App() {
  return (
    <Router>
      <Header />
      <div className="container">
        <Sidebar />
        <Routes>
          {/* Ana sayfa */}
          <Route path="/" element={<MainContent />} />

          {/* İlan yayınlama formu */}
          <Route path="/ilan-yayinla" element={<PostAdForm />} />
          
          {/* İlan yayınlama başarı sayfası */}
          <Route path="/ilan-basarili" element={<ListingPage />} />

          {/* İlan listesi sayfaları */}
          <Route path="/is-ilanlari" element={<AdsListing category="İş İlanları" />} />
          <Route path="/is-ilanlari/bilisim" element={<AdsListing category="İş İlanları" subcategory="Bilişim" />} />
          <Route path="/is-ilanlari/muhendislik" element={<AdsListing category="İş İlanları" subcategory="Mühendislik" />} />
          <Route path="/is-ilanlari/egitim" element={<AdsListing category="İş İlanları" subcategory="Eğitim" />} />

          <Route path="/konut" element={<AdsListing category="Konut & Emlak" />} />
          <Route path="/konut/daire" element={<AdsListing category="Konut & Emlak" subcategory="Daire" />} />
          <Route path="/konut/ofis" element={<AdsListing category="Konut & Emlak" subcategory="Ofis" />} />

          <Route path="/hizmetler" element={<AdsListing category="Hizmetler" />} />
          <Route path="/hizmetler/bilgisayar" element={<AdsListing category="Hizmetler" subcategory="Bilgisayar" />} />
          <Route path="/hizmetler/ev-tadilat" element={<AdsListing category="Hizmetler" subcategory="Ev Tadilatı" />} />
          <Route path="/hizmetler/nakliye" element={<AdsListing category="Hizmetler" subcategory="Nakliye" />} />

          <Route path="/satilik" element={<AdsListing category="Satılık" />} />
          <Route path="/satilik/elektronik" element={<AdsListing category="Satılık" subcategory="Elektronik" />} />
          <Route path="/satilik/mobilya" element={<AdsListing category="Satılık" subcategory="Mobilya" />} />
          <Route path="/satilik/araclar" element={<AdsListing category="Satılık" subcategory="Araçlar" />} />

          {/* Alt kategoriler (eski sayfalar için) */}
          <Route path="/alt-kategori/bilisim" element={<AltKategoriSayfa baslik="Bilişim" />} />
          <Route path="/alt-kategori/muhendislik" element={<AltKategoriSayfa baslik="Mühendislik" />} />
          <Route path="/alt-kategori/egitim" element={<AltKategoriSayfa baslik="Eğitim" />} />

          {/* Diğer sayfalar */}
          <Route path="/hesabim" element={<MyAccount />} />
          <Route path="/yardim" element={<Help />} />
          <Route path="/guvenlik" element={<Security />} />
          <Route path="/hakkimizda" element={<About />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
