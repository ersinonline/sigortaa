import React, { useMemo, useState } from 'react'

const SERVICES = [
  { label: 'Trafik Sigortası', icon: '🚗' },
  { label: 'Kasko', icon: '🚘' },
  { label: 'İMM', icon: '⚖️' },
  { label: 'DASK', icon: '🏠' },
  { label: 'Konut Sigortası', icon: '🏡' },
  { label: 'Tamamlayıcı Sağlık', icon: '🏥' },
  { label: 'Özel Sağlık', icon: '🩺' },
  { label: 'Ferdi Kaza', icon: '🛡️' },
  { label: 'Seyahat Sağlık', icon: '✈️' },
  { label: 'İşyeri Sigortası', icon: '🏢' },
  { label: 'Nakliye Sigortası', icon: '🚚' },
  { label: 'İnşaat Sigortası', icon: '🏗️' },
]

const FEATURES = [
  { title: 'En Uygun Fiyat', desc: 'Birden fazla şirketten karşılaştırmalı teklifler ile tasarruf.' },
  { title: 'Hızlı Teklif', desc: 'Dakikalar içinde ihtiyacınıza uygun poliçe önerileri.' },
  { title: '7/24 Destek', desc: 'Hasar ve asistans süreçlerinde kesintisiz destek.' },
]

const FAQ = [
  { q: 'Trafik sigortası neyi kapsar?', a: 'Zorunlu trafik sigortası, üçüncü kişilere vereceğiniz maddi ve bedeni zararları poliçe limitleri dahilinde karşılar.' },
  { q: 'Kasko ile trafik sigortası farkı nedir?', a: 'Kasko, kendi aracınızda meydana gelebilecek hasarları güvence altına alır; trafik sigortası ise karşı tarafın zararlarını.' },
  { q: 'Sağlık sigortasında bekleme süresi var mı?', a: 'Plan ve teminata göre değişir. Tamamlayıcı ve özel sağlıkta bazı teminatlarda bekleme süreleri olabilir.' },
]

export default function App() {
  const email = 'example@example.com'
  const phone = '+905000000000'
  const whatsapp = 'https://wa.me/905000000000'
  const [openFaq, setOpenFaq] = useState(null)
  const [selected, setSelected] = useState([])
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SERVICES
    return SERVICES.filter(s => s.label.toLowerCase().includes(q))
  }, [query])

  const toggleService = (label) => {
    setSelected((prev) => prev.includes(label) ? prev.filter(x => x !== label) : [...prev, label])
  }

  const buildWaText = () => {
    const base = selected.length ? `Merhaba, şu hizmetler için teklif almak istiyorum: ${selected.join(', ')}.` : 'Merhaba, sigorta teklifi almak istiyorum.'
    return encodeURIComponent(base)
  }

  const buildMailTo = () => {
    const subject = encodeURIComponent('Sigorta Teklif Talebi')
    const bodyText = selected.length ? `Merhaba, aşağıdaki hizmetler için teklif talep ediyorum:\n- ${selected.join('\n- ')}` : 'Merhaba, sigorta teklifi talep ediyorum.'
    const body = encodeURIComponent(bodyText)
    return `mailto:${email}?subject=${subject}&body=${body}`
  }

  return (
    <div className="page">
      

      <main>
        <section className="hero">
          <div className="container hero-inner">
            <h1>Sigorta Çözümlerinde Doğru Adres</h1>
            <p>
              Trafik, kasko, sağlık, konut ve daha fazlasında hızlı teklif, doğru teminat ve uygun fiyat.
            </p>
            <div className="cta">
              <a className="btn primary" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp’tan Yaz</a>
              <a className="btn dark" href={`mailto:${email}`}>E‑posta Gönder</a>
              <a className="btn outline" href={`tel:${phone}`}>Hemen Ara</a>
            </div>
            <div className="hero-badges">
              <span className="badge">Hızlı Teklif</span>
              <span className="badge">Geniş Teminat</span>
              <span className="badge">Uygun Fiyat</span>
            </div>
          </div>
        </section>

        <section className="features">
          <div className="container">
            <h2>Neden Bizi Tercih Etmelisiniz?</h2>
            <div className="feature-grid">
              {FEATURES.map((f) => (
                <div key={f.title} className="feature-card">
                  <div className="feature-title">{f.title}</div>
                  <div className="feature-desc">{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="services">
          <div className="container">
            <h2>Hizmetlerimiz</h2>
            <div className="services-toolbar">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Hizmet ara"
                className="input"
              />
            </div>
            <div className="grid">
              {filtered.map((s) => (
                <button
                  key={s.label}
                  className={`card ${selected.includes(s.label) ? 'selected' : ''}`}
                  onClick={() => toggleService(s.label)}
                >
                  <div className="card-title"><span className="icon">{s.icon}</span>{s.label}</div>
                </button>
              ))}
            </div>
            <div className="services-cta">
              <a className="btn primary" href={`${whatsapp}?text=${buildWaText()}`} target="_blank" rel="noreferrer">Hizmet Seçip Teklif Al (WhatsApp)</a>
              <a className="btn outline" href={buildMailTo()}>E‑posta ile Teklif İste</a>
            </div>
          </div>
        </section>

        <section className="contact">
          <div className="container contact-inner">
            <div className="contact-info">
              <h3>İletişim</h3>
              <p>Size en uygun teklifi hemen paylaşalım.</p>
              <ul>
                <li>
                  <span>E‑posta</span>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
                <li>
                  <span>Telefon</span>
                  <a href={`tel:${phone}`}>0500 000 00 00</a>
                </li>
                <li>
                  <span>WhatsApp</span>
                  <a href={whatsapp} target="_blank" rel="noreferrer">Mesaj Gönder</a>
                </li>
              </ul>
            </div>
            
          </div>
        </section>

        <section className="faq">
          <div className="container">
            <h2>Sık Sorulan Sorular</h2>
            <div className="faq-list">
              {FAQ.map((item, i) => (
                <div key={item.q} className="faq-item">
                  <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>{item.q}</button>
                  {openFaq === i && <div className="faq-a">{item.a}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-title">Sigorta Acentesi</div>
          <div className="footer-links">
            <a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
            <a href={`mailto:${email}`}>E‑posta</a>
            <a href={`tel:${phone}`}>Ara</a>
          </div>
          <div className="footer-copy">© {new Date().getFullYear()} Tüm Hakları Saklıdır</div>
        </div>
      </footer>
    </div>
  )
}