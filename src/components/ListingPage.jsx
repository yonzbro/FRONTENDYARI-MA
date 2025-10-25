import { useState, useEffect } from "react";

export default function ListingPage() {
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60); // 24 hours in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="listing-page">
      <div className="listing-container">
        <div className="status-card">
          <div className="status-icon">
            <div className="checkmark-circle">
              <span>✓</span>
            </div>
          </div>
          
          <h1>İlanınız Başarıyla Gönderildi!</h1>
          
          <div className="status-message">
            <p className="main-message">
              İlanınız yayınlanması için kontrol ediliyor.
            </p>
            <p className="sub-message">
              Genellikle 24 saat içinde yayınlanır. Onaylandığında e-posta ile bilgilendirileceksiniz.
            </p>
          </div>

          <div className="timer-section">
            <h3>Tahmini Yayın Süresi</h3>
            <div className="countdown-timer">
              {timeLeft > 0 ? formatTime(timeLeft) : "Yayınlandı!"}
            </div>
            <p className="timer-note">
              Bu süre tahminidir. İlanınız daha erken veya geç yayınlanabilir.
            </p>
          </div>

          <div className="action-buttons">
            <button className="btn-primary">
              İlanımı Düzenle
            </button>
            <button className="btn-secondary">
              Yeni İlan Yayınla
            </button>
          </div>

          <div className="help-section">
            <h4>Yardıma mı ihtiyacınız var?</h4>
            <div className="help-links">
              <a href="#" className="help-link">
                📞 Destek Hattı
              </a>
              <a href="#" className="help-link">
                📧 E-posta Desteği
              </a>
              <a href="#" className="help-link">
                ❓ SSS
              </a>
            </div>
          </div>
        </div>

        <div className="info-cards">
          <div className="info-card">
            <h3>📋 İlan Detayları</h3>
            <div className="info-item">
              <span className="label">Başlık:</span>
              <span className="value">Örnek İlan Başlığı</span>
            </div>
            <div className="info-item">
              <span className="label">Kategori:</span>
              <span className="value">İş İlanları > Bilişim</span>
            </div>
            <div className="info-item">
              <span className="label">Şehir:</span>
              <span className="value">İstanbul</span>
            </div>
            <div className="info-item">
              <span className="label">Gönderim Tarihi:</span>
              <span className="value">{new Date().toLocaleDateString('tr-TR')}</span>
            </div>
          </div>

          <div className="info-card">
            <h3>📊 İstatistikler</h3>
            <div className="stat-item">
              <span className="stat-number">0</span>
              <span className="stat-label">Görüntülenme</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">0</span>
              <span className="stat-label">İletişim</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">Beklemede</span>
              <span className="stat-label">Durum</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
