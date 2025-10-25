import { useState, useEffect } from "react";

const translations = {
  tr: {
    ads: "İlanlar",
    noAds: "Bu kategoride henüz ilan bulunmuyor",
    postFirstAd: "İlk ilanı siz yayınlayın!",
    price: "Fiyat",
    location: "Konum",
    posted: "Yayınlanma",
    contact: "İletişim",
    viewDetails: "Detayları Gör",
    filterBy: "Filtrele",
    sortBy: "Sırala",
    newest: "En Yeni",
    oldest: "En Eski",
    priceHigh: "Fiyat (Yüksek)",
    priceLow: "Fiyat (Düşük)",
    search: "Ara",
    searchPlaceholder: "İlan ara...",
    // Kategoriler
    jobListings: "İş İlanları",
    housing: "Konut & Emlak",
    services: "Hizmetler",
    forSale: "Satılık",
    it: "Bilişim",
    engineering: "Mühendislik",
    education: "Eğitim",
    apartment: "Daire",
    office: "Ofis",
    computer: "Bilgisayar",
    homeRepair: "Ev Tadilatı",
    transportation: "Nakliye",
    electronics: "Elektronik",
    furniture: "Mobilya",
    vehicles: "Araçlar"
  },
  en: {
    ads: "Ads",
    noAds: "No ads found in this category yet",
    postFirstAd: "Be the first to post an ad!",
    price: "Price",
    location: "Location",
    posted: "Posted",
    contact: "Contact",
    viewDetails: "View Details",
    filterBy: "Filter by",
    sortBy: "Sort by",
    newest: "Newest",
    oldest: "Oldest",
    priceHigh: "Price (High)",
    priceLow: "Price (Low)",
    search: "Search",
    searchPlaceholder: "Search ads...",
    // Kategoriler
    jobListings: "Job Listings",
    housing: "Housing & Real Estate",
    services: "Services",
    forSale: "For Sale",
    it: "IT",
    engineering: "Engineering",
    education: "Education",
    apartment: "Apartment",
    office: "Office",
    computer: "Computer",
    homeRepair: "Home Repair",
    transportation: "Transportation",
    electronics: "Electronics",
    furniture: "Furniture",
    vehicles: "Vehicles"
  },
  de: {
    ads: "Anzeigen",
    noAds: "Noch keine Anzeigen in dieser Kategorie",
    postFirstAd: "Seien Sie der Erste, der eine Anzeige aufgibt!",
    price: "Preis",
    location: "Standort",
    posted: "Veröffentlicht",
    contact: "Kontakt",
    viewDetails: "Details Anzeigen",
    filterBy: "Filtern nach",
    sortBy: "Sortieren nach",
    newest: "Neueste",
    oldest: "Älteste",
    priceHigh: "Preis (Hoch)",
    priceLow: "Preis (Niedrig)",
    search: "Suchen",
    searchPlaceholder: "Anzeigen suchen...",
    // Kategoriler
    jobListings: "Stellenanzeigen",
    housing: "Wohnen & Immobilien",
    services: "Dienstleistungen",
    forSale: "Zu Verkaufen",
    it: "IT",
    engineering: "Ingenieurwesen",
    education: "Bildung",
    apartment: "Wohnung",
    office: "Büro",
    computer: "Computer",
    homeRepair: "Hausreparatur",
    transportation: "Transport",
    electronics: "Elektronik",
    furniture: "Möbel",
    vehicles: "Fahrzeuge"
  }
};

// Örnek ilan verileri
const sampleAds = [
  {
    id: 1,
    title: "Yazılım Geliştirici İş İlanı",
    description: "React ve Node.js deneyimi olan yazılım geliştirici aranıyor.",
    price: "15.000 TL",
    location: "İstanbul",
    postedDate: "2024-01-15",
    category: "İş İlanları",
    subcategory: "Bilişim",
    contact: "0555 123 45 67",
    image: "https://via.placeholder.com/200x150?text=Job+Ad"
  },
  {
    id: 2,
    title: "2+1 Daire Kiralık",
    description: "Merkezi konumda, mobilyalı 2+1 daire kiralık.",
    price: "8.500 TL",
    location: "Ankara",
    postedDate: "2024-01-14",
    category: "Konut & Emlak",
    subcategory: "Daire",
    contact: "0555 987 65 43",
    image: "https://via.placeholder.com/200x150?text=Apartment"
  },
  {
    id: 3,
    title: "MacBook Pro Satılık",
    description: "2022 model MacBook Pro, çok az kullanılmış.",
    price: "25.000 TL",
    location: "İzmir",
    postedDate: "2024-01-13",
    category: "Satılık",
    subcategory: "Elektronik",
    contact: "0555 456 78 90",
    image: "https://via.placeholder.com/200x150?text=MacBook"
  },
  {
    id: 4,
    title: "Ev Temizlik Hizmeti",
    description: "Profesyonel ev temizlik hizmeti veriyorum.",
    price: "200 TL",
    location: "Bursa",
    postedDate: "2024-01-12",
    category: "Hizmetler",
    subcategory: "Ev Tadilatı",
    contact: "0555 321 54 76",
    image: "https://via.placeholder.com/200x150?text=Cleaning"
  },
  {
    id: 5,
    title: "React Developer",
    description: "Senior React developer position available.",
    price: "$3,000",
    location: "Remote",
    postedDate: "2024-01-11",
    category: "İş İlanları",
    subcategory: "Bilişim",
    contact: "contact@company.com",
    image: "https://via.placeholder.com/200x150?text=React+Job"
  }
];

export default function AdsListing({ category, subcategory }) {
  const [selectedLanguage, setSelectedLanguage] = useState("tr");
  const [ads, setAds] = useState(sampleAds);
  const [filteredAds, setFilteredAds] = useState(sampleAds);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");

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

  useEffect(() => {
    let filtered = ads;

    // Kategori ve alt kategori filtreleme
    if (category) {
      filtered = filtered.filter(ad => ad.category === category);
    }
    if (subcategory) {
      filtered = filtered.filter(ad => ad.subcategory === subcategory);
    }

    // Arama filtreleme
    if (searchTerm) {
      filtered = filtered.filter(ad => 
        ad.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ad.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ad.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sıralama
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.postedDate) - new Date(a.postedDate);
        case "oldest":
          return new Date(a.postedDate) - new Date(b.postedDate);
        case "priceHigh":
          return parseFloat(b.price.replace(/[^\d]/g, '')) - parseFloat(a.price.replace(/[^\d]/g, ''));
        case "priceLow":
          return parseFloat(a.price.replace(/[^\d]/g, '')) - parseFloat(b.price.replace(/[^\d]/g, ''));
        default:
          return 0;
      }
    });

    setFilteredAds(filtered);
  }, [ads, category, subcategory, searchTerm, sortBy]);

  const currentTranslations = translations[selectedLanguage];

  const getCategoryTranslation = (categoryName) => {
    const categoryMap = {
      "İş İlanları": currentTranslations.jobListings,
      "Konut & Emlak": currentTranslations.housing,
      "Hizmetler": currentTranslations.services,
      "Satılık": currentTranslations.forSale
    };
    return categoryMap[categoryName] || categoryName;
  };

  const getSubcategoryTranslation = (subcategoryName) => {
    const subcategoryMap = {
      "Bilişim": currentTranslations.it,
      "Mühendislik": currentTranslations.engineering,
      "Eğitim": currentTranslations.education,
      "Daire": currentTranslations.apartment,
      "Ofis": currentTranslations.office,
      "Bilgisayar": currentTranslations.computer,
      "Ev Tadilatı": currentTranslations.homeRepair,
      "Nakliye": currentTranslations.transportation,
      "Elektronik": currentTranslations.electronics,
      "Mobilya": currentTranslations.furniture,
      "Araçlar": currentTranslations.vehicles
    };
    return subcategoryMap[subcategoryName] || subcategoryName;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(selectedLanguage === 'tr' ? 'tr-TR' : selectedLanguage === 'de' ? 'de-DE' : 'en-US');
  };

  return (
    <div className="ads-listing">
      <div className="ads-container">
        <div className="ads-header">
          <h1>
            {category && subcategory ? `${getCategoryTranslation(category)} - ${getSubcategoryTranslation(subcategory)}` : 
             category ? getCategoryTranslation(category) : currentTranslations.ads}
          </h1>
          
          <div className="ads-controls">
            <div className="search-box">
              <input
                type="text"
                placeholder={currentTranslations.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="sort-controls">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="newest">{currentTranslations.newest}</option>
                <option value="oldest">{currentTranslations.oldest}</option>
                <option value="priceHigh">{currentTranslations.priceHigh}</option>
                <option value="priceLow">{currentTranslations.priceLow}</option>
              </select>
            </div>
          </div>
        </div>

        <div className="ads-grid">
          {filteredAds.length > 0 ? (
            filteredAds.map(ad => (
              <div key={ad.id} className="ad-card">
                <div className="ad-image">
                  <img src={ad.image} alt={ad.title} />
                </div>
                <div className="ad-content">
                  <h3 className="ad-title">{ad.title}</h3>
                  <p className="ad-description">{ad.description}</p>
                  <div className="ad-details">
                    <div className="ad-price">{ad.price}</div>
                    <div className="ad-location">📍 {ad.location}</div>
                    <div className="ad-date">📅 {formatDate(ad.postedDate)}</div>
                  </div>
                  <div className="ad-actions">
                    <button className="btn-contact">
                      📞 {currentTranslations.contact}
                    </button>
                    <button className="btn-details">
                      {currentTranslations.viewDetails}
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-ads">
              <h3>{currentTranslations.noAds}</h3>
              <p>{currentTranslations.postFirstAd}</p>
              <a href="/ilan-yayinla" className="btn-post-ad">
                İlan Yayınla
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
