import CategoryCard from "./CategoryCard";
import { useState, useEffect } from "react";

// Dil çevirileri
const translations = {
  tr: {
    categories: "Kategoriler",
    popularLinks: "Popüler Linkler",
    jobListings: "İş İlanları",
    jobDesc: "Kariyer fırsatlarını incele",
    housing: "Konut & Emlak", 
    housingDesc: "Ev kirala, sat veya ara",
    community: "Topluluk",
    communityDesc: "Forumlar, etkinlikler, buluşmalar",
    services: "Hizmetler",
    servicesDesc: "Farklı sektörlerden hizmetler",
    forSale: "Satılık",
    forSaleDesc: "İkinci el ürünleri bul",
    fraudWarnings: "Sahtekarlık Uyarıları",
    faqHelp: "SSS & Yardım",
    globalCraigslist: "Global Craigslist",
    mobileApp: "Mobil & Uygulama",
    // Alt kategoriler
    it: "Bilişim",
    engineering: "Mühendislik",
    education: "Eğitim",
    apartment: "Daire",
    office: "Ofis",
    events: "Etkinlikler",
    meetings: "Buluşmalar",
    forums: "Forumlar",
    computer: "Bilgisayar",
    homeRepair: "Ev Tadilatı",
    transportation: "Nakliye",
    electronics: "Elektronik",
    furniture: "Mobilya",
    vehicles: "Araçlar"
  },
  en: {
    categories: "Categories",
    popularLinks: "Popular Links", 
    jobListings: "Job Listings",
    jobDesc: "Explore career opportunities",
    housing: "Housing & Real Estate",
    housingDesc: "Rent, sell or search homes",
    community: "Community",
    communityDesc: "Forums, events, meetings",
    services: "Services",
    servicesDesc: "Services from different sectors",
    forSale: "For Sale",
    forSaleDesc: "Find second-hand products",
    fraudWarnings: "Fraud Warnings",
    faqHelp: "FAQ & Help",
    globalCraigslist: "Global Craigslist",
    mobileApp: "Mobile & App",
    // Alt kategoriler
    it: "IT",
    engineering: "Engineering",
    education: "Education",
    apartment: "Apartment",
    office: "Office",
    events: "Events",
    meetings: "Meetings",
    forums: "Forums",
    computer: "Computer",
    homeRepair: "Home Repair",
    transportation: "Transportation",
    electronics: "Electronics",
    furniture: "Furniture",
    vehicles: "Vehicles"
  },
  de: {
    categories: "Kategorien",
    popularLinks: "Beliebte Links",
    jobListings: "Stellenanzeigen", 
    jobDesc: "Karrieremöglichkeiten erkunden",
    housing: "Wohnen & Immobilien",
    housingDesc: "Mieten, verkaufen oder suchen",
    community: "Gemeinschaft",
    communityDesc: "Foren, Veranstaltungen, Treffen",
    services: "Dienstleistungen",
    servicesDesc: "Dienstleistungen aus verschiedenen Bereichen",
    forSale: "Zu Verkaufen",
    forSaleDesc: "Gebrauchte Produkte finden",
    fraudWarnings: "Betrugswarnungen",
    faqHelp: "FAQ & Hilfe",
    globalCraigslist: "Global Craigslist",
    mobileApp: "Mobil & App",
    // Alt kategoriler
    it: "IT",
    engineering: "Ingenieurwesen",
    education: "Bildung",
    apartment: "Wohnung",
    office: "Büro",
    events: "Veranstaltungen",
    meetings: "Treffen",
    forums: "Foren",
    computer: "Computer",
    homeRepair: "Hausreparatur",
    transportation: "Transport",
    electronics: "Elektronik",
    furniture: "Möbel",
    vehicles: "Fahrzeuge"
  }
};

// Her kategori altına istediğin kadar subcategories ekleyebilirsin!
const getCategories = (lang) => [
  {
    icon: "🧑‍💼",
    title: translations[lang].jobListings,
    desc: translations[lang].jobDesc,
    href: "/is-ilanlari",
    subcategories: [
      { label: translations[lang].it, href: "/is-ilanlari/bilisim" },
      { label: translations[lang].engineering, href: "/is-ilanlari/muhendislik" },
      { label: translations[lang].education, href: "/is-ilanlari/egitim" }
    ]
  },
  {
    icon: "🏠",
    title: translations[lang].housing,
    desc: translations[lang].housingDesc,
    href: "/konut",
    subcategories: [
      { label: translations[lang].apartment, href: "/konut/daire" },
      { label: translations[lang].office, href: "/konut/ofis" }
    ]
  },
  {
    icon: "💬",
    title: translations[lang].community,
    desc: translations[lang].communityDesc,
    href: "#",
    subcategories: [
      { label: translations[lang].events, href: "/topluluk/etkinlikler" },
      { label: translations[lang].meetings, href: "/topluluk/bulusmalar" },
      { label: translations[lang].forums, href: "/topluluk/forumlar" }
    ]
  },
  {
    icon: "💼",
    title: translations[lang].services,
    desc: translations[lang].servicesDesc,
    href: "/hizmetler",
    subcategories: [
      { label: translations[lang].computer, href: "/hizmetler/bilgisayar" },
      { label: translations[lang].homeRepair, href: "/hizmetler/ev-tadilat" },
      { label: translations[lang].transportation, href: "/hizmetler/nakliye" }
    ]
  },
  {
    icon: "🛒",
    title: translations[lang].forSale,
    desc: translations[lang].forSaleDesc,
    href: "/satilik",
    subcategories: [
      { label: translations[lang].electronics, href: "/satilik/elektronik" },
      { label: translations[lang].furniture, href: "/satilik/mobilya" },
      { label: translations[lang].vehicles, href: "/satilik/araclar" }
    ]
  }
];

const getPopularLinks = (lang) => [
  {
    icon: "⚠️",
    title: translations[lang].fraudWarnings,
    href: "#"
  },
  {
    icon: "📄",
    title: translations[lang].faqHelp,
    href: "#"
  },
  {
    icon: "🌎",
    title: translations[lang].globalCraigslist,
    href: "#"
  },
  {
    icon: "📱",
    title: translations[lang].mobileApp,
    href: "#"
  }
];

export default function MainContent() {
  const [selectedLanguage, setSelectedLanguage] = useState("tr");

  useEffect(() => {
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang && translations[savedLang]) {
      setSelectedLanguage(savedLang);
    }
  }, []);

  // Dil değişikliklerini dinle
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

  const categories = getCategories(selectedLanguage);
  const popularLinks = getPopularLinks(selectedLanguage);
  const currentTranslations = translations[selectedLanguage];

  return (
    <main className="main-content">
      <section>
        <h2>{currentTranslations.categories}</h2>
        <div className="category-section">
          {categories.map(cat => (
            <CategoryCard key={cat.title} {...cat} />
          ))}
        </div>
      </section>
      <section>
        <h2>{currentTranslations.popularLinks}</h2>
        <div className="category-section two-col">
          {popularLinks.map(link => (
            <CategoryCard key={link.title} {...link} />
          ))}
        </div>
      </section>
    </main>
  );
}
