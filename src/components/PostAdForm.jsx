import { useState, useEffect } from "react";

const translations = {
  tr: {
    title: "İlan Yayınla",
    category: "Kategori",
    subcategory: "Alt Kategori",
    adTitle: "İlan Başlığı",
    description: "Açıklama",
    price: "Fiyat",
    location: "Konum",
    contactInfo: "İletişim Bilgileri",
    phone: "Telefon",
    email: "E-posta",
    images: "Fotoğraflar",
    submit: "İlanı Yayınla",
    cancel: "İptal",
    required: "Bu alan zorunludur",
    selectCategory: "Kategori seçin",
    selectSubcategory: "Alt kategori seçin",
    enterTitle: "İlan başlığını girin",
    enterDescription: "İlan açıklamasını girin",
    enterPrice: "Fiyat girin",
    enterLocation: "Konum girin",
    enterPhone: "Telefon numarası girin",
    enterEmail: "E-posta adresi girin"
  },
  en: {
    title: "Post Ad",
    category: "Category",
    subcategory: "Subcategory",
    adTitle: "Ad Title",
    description: "Description",
    price: "Price",
    location: "Location",
    contactInfo: "Contact Information",
    phone: "Phone",
    email: "Email",
    images: "Images",
    submit: "Post Ad",
    cancel: "Cancel",
    required: "This field is required",
    selectCategory: "Select category",
    selectSubcategory: "Select subcategory",
    enterTitle: "Enter ad title",
    enterDescription: "Enter ad description",
    enterPrice: "Enter price",
    enterLocation: "Enter location",
    enterPhone: "Enter phone number",
    enterEmail: "Enter email address"
  },
  de: {
    title: "Anzeige Aufgeben",
    category: "Kategorie",
    subcategory: "Unterkategorie",
    adTitle: "Anzeigentitel",
    description: "Beschreibung",
    price: "Preis",
    location: "Standort",
    contactInfo: "Kontaktinformationen",
    phone: "Telefon",
    email: "E-Mail",
    images: "Bilder",
    submit: "Anzeige Aufgeben",
    cancel: "Abbrechen",
    required: "Dieses Feld ist erforderlich",
    selectCategory: "Kategorie auswählen",
    selectSubcategory: "Unterkategorie auswählen",
    enterTitle: "Anzeigentitel eingeben",
    enterDescription: "Anzeigenbeschreibung eingeben",
    enterPrice: "Preis eingeben",
    enterLocation: "Standort eingeben",
    enterPhone: "Telefonnummer eingeben",
    enterEmail: "E-Mail-Adresse eingeben"
  }
};

const getCategories = (lang) => {
  const categoryTranslations = {
    tr: {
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

  const t = categoryTranslations[lang];
  
  return {
    [t.jobListings]: {
      [t.it]: ["Software Developer", "System Administrator", "Data Analyst"],
      [t.engineering]: ["Mechanical Engineer", "Electrical Engineer", "Civil Engineer"],
      [t.education]: ["Teacher", "Trainer", "Consultant"]
    },
    [t.housing]: {
      [t.apartment]: ["For Sale", "For Rent", "Shared"],
      [t.office]: ["For Sale", "For Rent", "Shared"]
    },
    [t.services]: {
      [t.computer]: ["Repair", "Installation", "Consulting"],
      [t.homeRepair]: ["Painting", "Renovation", "Cleaning"],
      [t.transportation]: ["Moving", "Shipping", "Logistics"]
    },
    [t.forSale]: {
      [t.electronics]: ["Phone", "Computer", "TV"],
      [t.furniture]: ["Sofa", "Table", "Wardrobe"],
      [t.vehicles]: ["Car", "Motorcycle", "Bicycle"]
    }
  };
};

export default function PostAdForm() {
  const [selectedLanguage, setSelectedLanguage] = useState("tr");
  const [formData, setFormData] = useState({
    category: "",
    subcategory: "",
    title: "",
    description: "",
    price: "",
    location: "",
    phone: "",
    email: ""
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dil değişikliklerini dinle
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Hata varsa temizle
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.category) newErrors.category = currentTranslations.required;
    if (!formData.subcategory) newErrors.subcategory = currentTranslations.required;
    if (!formData.title.trim()) newErrors.title = currentTranslations.required;
    if (!formData.description.trim()) newErrors.description = currentTranslations.required;
    if (!formData.location.trim()) newErrors.location = currentTranslations.required;
    if (!formData.phone.trim()) newErrors.phone = currentTranslations.required;
    if (!formData.email.trim()) newErrors.email = currentTranslations.required;
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = "Geçerli bir e-posta adresi girin";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log("Form submitted:", formData);
      setIsSubmitting(false);
      
      // Redirect to success page
      window.location.href = "/ilan-basarili";
    }, 2000);
  };

  const getSubcategories = () => {
    const categories = getCategories(selectedLanguage);
    if (!formData.category || !categories[formData.category]) {
      return [];
    }
    return Object.keys(categories[formData.category]);
  };

  const getSubSubcategories = () => {
    const categories = getCategories(selectedLanguage);
    if (!formData.category || !formData.subcategory || !categories[formData.category] || !categories[formData.category][formData.subcategory]) {
      return [];
    }
    return categories[formData.category][formData.subcategory];
  };

  return (
    <div className="post-ad-form">
      <div className="form-container">
        <h1>{currentTranslations.title}</h1>
        
        <form onSubmit={handleSubmit} className="ad-form">
          <div className="form-group">
            <label htmlFor="category">{currentTranslations.category} *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className={errors.category ? "error" : ""}
            >
              <option value="">{currentTranslations.selectCategory}</option>
              {Object.keys(getCategories(selectedLanguage)).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            {errors.category && <span className="error-message">{errors.category}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="subcategory">{currentTranslations.subcategory} *</label>
            <select
              id="subcategory"
              name="subcategory"
              value={formData.subcategory}
              onChange={handleInputChange}
              className={errors.subcategory ? "error" : ""}
              disabled={!formData.category}
            >
              <option value="">{currentTranslations.selectSubcategory}</option>
              {getSubcategories().map(subcat => (
                <option key={subcat} value={subcat}>{subcat}</option>
              ))}
            </select>
            {errors.subcategory && <span className="error-message">{errors.subcategory}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="title">{currentTranslations.adTitle} *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder={currentTranslations.enterTitle}
              className={errors.title ? "error" : ""}
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="description">{currentTranslations.description} *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder={currentTranslations.enterDescription}
              rows="5"
              className={errors.description ? "error" : ""}
            />
            {errors.description && <span className="error-message">{errors.description}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="price">{currentTranslations.price}</label>
              <input
                type="text"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder={currentTranslations.enterPrice}
              />
            </div>

            <div className="form-group">
              <label htmlFor="location">{currentTranslations.location} *</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder={currentTranslations.enterLocation}
                className={errors.location ? "error" : ""}
              />
              {errors.location && <span className="error-message">{errors.location}</span>}
            </div>
          </div>

          <div className="contact-section">
            <h3>{currentTranslations.contactInfo}</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">{currentTranslations.phone} *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder={currentTranslations.enterPhone}
                  className={errors.phone ? "error" : ""}
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">{currentTranslations.email} *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder={currentTranslations.enterEmail}
                  className={errors.email ? "error" : ""}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="images">{currentTranslations.images}</label>
            <input
              type="file"
              id="images"
              name="images"
              multiple
              accept="image/*"
            />
            <small>Maksimum 5 fotoğraf yükleyebilirsiniz</small>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel">
              {currentTranslations.cancel}
            </button>
            <button 
              type="submit" 
              className="btn-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Yayınlanıyor..." : currentTranslations.submit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
