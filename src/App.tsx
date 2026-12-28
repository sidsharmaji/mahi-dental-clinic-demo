import { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  Accessibility,
  Award,
  Check,
  ChevronDown,
  Clock,
  GraduationCap,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  X,
} from 'lucide-react';
import heroSanctuary from './assets/hero-sanctuary.jpg';
import implantModel from './assets/implant-model.jpg';
import sterileSuite from './assets/sterile-suite.jpg';
import smileCalm from './assets/smile-calm.jpg';
import {
  CLINIC_INFO,
  FAQS,
  REVIEW_THEMES,
  TREATMENTS,
  type Lang,
} from './data/clinicData';
import { SymptomNavigator } from './components/SymptomNavigator';
import { BookingModal } from './components/BookingModal';

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [stuck, setStuck] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingConcern, setBookingConcern] = useState('');

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openBooking = (concern = '') => {
    setBookingConcern(concern);
    setBookingOpen(true);
  };

  const navLinks = [
    { href: '#doctor', label: lang === 'en' ? 'Doctor' : 'डॉक्टर' },
    { href: '#treatments', label: lang === 'en' ? 'Treatments' : 'इलाज' },
    { href: '#navigator', label: lang === 'en' ? 'Care Guide' : 'केयर गाइड' },
    { href: '#reviews', label: lang === 'en' ? 'Reviews' : 'रिव्यूज़' },
    { href: '#faq', label: 'FAQ' },
    { href: '#visit', label: lang === 'en' ? 'Visit' : 'पता' },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* Solid State-Aware Sticky Header */}
        <header className={`site-header${stuck ? ' is-stuck' : ''}`}>
          <div className="container header-inner">
            <a href="#top" className="brand" onClick={() => setMenuOpen(false)}>
              <span className="brand-monogram" aria-hidden="true">
                M
              </span>
              <span className="brand-text">
                <span className="brand-name">
                  {lang === 'en' ? CLINIC_INFO.name : CLINIC_INFO.nameHi}
                </span>
                <span className="brand-sub">{CLINIC_INFO.shortLocation[lang]}</span>
              </span>
            </a>

            <nav className="desktop-nav" aria-label="Primary navigation">
              {navLinks.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="header-actions">
              <div className="lang-toggle" role="group" aria-label="Language switcher">
                <button
                  type="button"
                  className={`lang-btn${lang === 'en' ? ' active' : ''}`}
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                >
                  EN
                </button>
                <button
                  type="button"
                  className={`lang-btn${lang === 'hi' ? ' active' : ''}`}
                  onClick={() => setLang('hi')}
                  aria-pressed={lang === 'hi'}
                >
                  हिं
                </button>
              </div>

              <button
                type="button"
                className="btn btn-dark btn-sm hide-mobile"
                onClick={() => openBooking()}
              >
                {lang === 'en' ? 'Book Visit' : 'अपॉइंटमेंट'}
              </button>

              <button
                type="button"
                className="menu-btn"
                aria-expanded={menuOpen}
                aria-controls="mahi-mobile-nav"
                aria-label={lang === 'en' ? 'Toggle menu' : 'मेनू खोलें'}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav id="mahi-mobile-nav" className="mobile-drawer" aria-label="Mobile navigation">
              {navLinks.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                className="btn btn-dark"
                style={{ marginTop: 8, width: '100%' }}
                onClick={() => {
                  setMenuOpen(false);
                  openBooking();
                }}
              >
                {lang === 'en' ? 'Book Direct on WhatsApp' : 'सीधे WhatsApp पर बुक करें'}
              </button>
            </nav>
          )}
        </header>

        <main id="top">
          {/* Editorial Hero */}
          <section className="hero">
            <div className="container hero-grid">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <span className="eyebrow">
                  {lang === 'en'
                    ? 'Vinoba Nagar · Vyapar Vihar Road · Bilaspur'
                    : 'विनोबा नगर · व्यापार विहार रोड · बिलासपुर'}
                </span>
                <h1>
                  {lang === 'en' ? (
                    <>
                      Calm precision for <em>implants, surgery</em> &amp; lasting smiles.
                    </>
                  ) : (
                    <>
                      <em>इम्प्लांट, सर्जरी</em> और सुरक्षित मुस्कान के लिए शांत व भरोसेमंद देखभाल।
                    </>
                  )}
                </h1>
                <p className="hero-lead">
                  {lang === 'en'
                    ? 'Led by Dr. Khemraj Agrawal (BDS, Manipal · MDS Oral & Maxillofacial Surgery, RGUHS). Direct clinic appointments with zero third-party commission and strict sterilization standards.'
                    : 'डॉ. खेमराज अग्रवाल (BDS, मणिपाल · MDS ओरल एवं मैक्सिलोफेशियल सर्जरी, RGUHS) के नेतृत्व में। बिना किसी थर्ड-पार्टी ऐप के सीधा अपॉइंटमेंट और उच्च स्तरीय स्टरलाइज़ेशन।'}
                </p>

                <div className="hero-cta">
                  <button
                    type="button"
                    className="btn btn-sage"
                    onClick={() => openBooking()}
                  >
                    <MessageCircle size={17} />
                    {lang === 'en' ? 'Book Direct Appointment' : 'सीधा अपॉइंटमेंट बुक करें'}
                  </button>
                  <a href={CLINIC_INFO.phoneTel} className="btn btn-outline">
                    <Phone size={16} />
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>

                <div className="hero-stats">
                  <div>
                    <div className="stat-value tabular">
                      {CLINIC_INFO.justdialRating}
                      <span className="stat-star" aria-hidden="true">
                        ★
                      </span>
                    </div>
                    <div className="stat-label">
                      {lang === 'en'
                        ? `${CLINIC_INFO.justdialCount} Justdial · ${CLINIC_INFO.googleCount} Google`
                        : `${CLINIC_INFO.justdialCount} Justdial · ${CLINIC_INFO.googleCount} Google`}
                    </div>
                  </div>
                  <div>
                    <div className="stat-value tabular">20+</div>
                    <div className="stat-label">
                      {lang === 'en' ? 'Years since BDS (2006)' : 'वर्षों का अनुभव (2006 से)'}
                    </div>
                  </div>
                  <div>
                    <div className="stat-value">MDS</div>
                    <div className="stat-label">
                      {lang === 'en' ? 'Oral & Maxillofacial' : 'ओरल एवं मैक्सिलोफेशियल'}
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
              >
                <div className="hero-media">
                  <img
                    src={heroSanctuary}
                    alt={
                      lang === 'en'
                        ? 'Calm modern dental implant and oral surgery clinic interior'
                        : 'शांत व आधुनिक डेंटल इम्प्लांट और ओरल सर्जरी क्लिनिक इंटीरियर'
                    }
                    loading="eager"
                  />
                </div>
                <div className="hero-meta-bar">
                  <span>
                    {lang === 'en'
                      ? 'Behind Shiva Mandir, Near Gayatri Mandir'
                      : 'शिव मंदिर के पीछे, गायत्री मंदिर के पास'}
                  </span>
                  <span>
                    {lang === 'en' ? 'Open Sun 10 AM – 2 PM' : 'रविवार सुबह 10 – 2 खुला'}
                  </span>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Calm Credentials Strip */}
          <div className="calm-strip">
            <div className="container">
              <ul className="calm-list">
                <li className="calm-item">
                  <ShieldCheck size={17} />
                  <span>
                    {lang === 'en' ? 'High-Grade Sterilization' : 'उच्च स्तरीय स्टरलाइज़ेशन'}
                  </span>
                </li>
                <li className="calm-item">
                  <Sparkles size={17} />
                  <span>
                    {lang === 'en' ? 'Laser Dentistry Suite' : 'लेज़र डेंटिस्ट्री सुविधा'}
                  </span>
                </li>
                <li className="calm-item">
                  <Stethoscope size={17} />
                  <span>
                    {lang === 'en' ? 'Specialist Implant Planning' : 'विशेषज्ञ इम्प्लांट प्लानिंग'}
                  </span>
                </li>
                <li className="calm-item">
                  <Accessibility size={17} />
                  <span>
                    {lang === 'en' ? 'Wheelchair Accessible' : 'व्हीलचेयर-फ्रेंडली प्रवेश'}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Doctor Profile Section */}
          <section id="doctor" className="section section-white">
            <div className="container doctor-grid">
              <div className="doctor-photo">
                <img
                  src={smileCalm}
                  alt={
                    lang === 'en'
                      ? 'Relaxed healthy smiles in sunlit architectural lounge'
                      : 'स्वस्थ और आत्मविश्वास भरी मुस्कान'
                  }
                  loading="eager"
                />
              </div>

              <div>
                <span className="eyebrow">
                  {lang === 'en' ? 'Lead Specialist' : 'प्रमुख विशेषज्ञ'}
                </span>
                <h2 style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.1rem)' }}>
                  {CLINIC_INFO.doctor.name[lang]}
                </h2>
                <p className="doctor-role">{CLINIC_INFO.doctor.role[lang]}</p>
                <p style={{ marginTop: 16, color: 'var(--ink-muted)', maxWidth: '54ch' }}>
                  {CLINIC_INFO.doctor.bio[lang]}
                </p>

                <div className="cred-list">
                  {CLINIC_INFO.doctor.credentials.map((cred, idx) => (
                    <div key={cred.title.en} className="cred-item">
                      <span className="cred-icon" aria-hidden="true">
                        {idx === 0 ? <GraduationCap size={17} /> : <Award size={17} />}
                      </span>
                      <div>
                        <div className="cred-title">{cred.title[lang]}</div>
                        <div className="cred-inst">{cred.inst[lang]}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Treatments Grid */}
          <section id="treatments" className="section">
            <div className="container">
              <div className="section-head">
                <span className="eyebrow">
                  {lang === 'en' ? 'Clinical Specialties' : 'प्रमुख उपचार'}
                </span>
                <h2>
                  {lang === 'en'
                    ? 'Surgical expertise meets everyday gentle care.'
                    : 'सर्जिकल विशेषज्ञता और हर दिन की सौम्य देखभाल।'}
                </h2>
                <p>
                  {lang === 'en'
                    ? 'Whether it is a permanent titanium implant, an impacted wisdom tooth, laser gum therapy, or a painless root canal—every step is explained before we begin.'
                    : 'चाहे स्थायी डेंटल इम्प्लांट हो, अक्ल दाढ़ का दर्द, लेज़र गम केयर या पेनलेस रूट कैनाल—हर इलाज से पहले आपको सरल भाषा में समझाया जाता है।'}
                </p>
              </div>

              <div className="treatments-grid">
                {TREATMENTS.map((item) => (
                  <article key={item.id} className="treatment-card">
                    <span className="treatment-tag">{item.tag[lang]}</span>
                    <h3>{item.title[lang]}</h3>
                    <p>{item.summary[lang]}</p>
                    <ul className="treatment-points">
                      {item.points.map((pt) => (
                        <li key={pt.en}>
                          <Check size={15} />
                          <span>{pt[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Craftsmanship & Hygiene Visual Showcase */}
          <section className="section section-white">
            <div className="container gallery-grid">
              <article className="gallery-card">
                <div className="gallery-img">
                  <img
                    src={implantModel}
                    alt={
                      lang === 'en'
                        ? 'Precision brushed titanium dental implant and ceramic crown'
                        : 'प्रिसिज़न टाइटेनियम डेंटल इम्प्लांट और सिरेमिक क्राउन'
                    }
                    loading="eager"
                  />
                </div>
                <div className="gallery-body">
                  <span className="treatment-tag">
                    {lang === 'en' ? 'Implant Center' : 'इम्प्लांट सेंटर'}
                  </span>
                  <h3>
                    {lang === 'en'
                      ? 'Built to feel & chew like a natural tooth'
                      : 'असली दाँत जैसा मज़बूत व प्राकृतिक अनुभव'}
                  </h3>
                  <p>
                    {lang === 'en'
                      ? 'Careful surgical planning by an MDS Oral & Maxillofacial Surgeon for long-term comfort and bite harmony.'
                      : 'लंबे समय की मज़बूती और आराम के लिए MDS सर्जन द्वारा सटीक इम्प्लांट प्लानिंग।'}
                  </p>
                </div>
              </article>

              <article className="gallery-card">
                <div className="gallery-img">
                  <img
                    src={sterileSuite}
                    alt={
                      lang === 'en'
                        ? 'Spotless sterilized instrument tray and laser dentistry room'
                        : 'स्टरलाइज़्ड उपकरण ट्रे और आधुनिक लेज़र डेंटिस्ट्री रूम'
                    }
                    loading="eager"
                  />
                </div>
                <div className="gallery-body">
                  <span className="treatment-tag">
                    {lang === 'en' ? 'Sterilization & Laser' : 'स्टरलाइज़ेशन व लेज़र'}
                  </span>
                  <h3>
                    {lang === 'en'
                      ? 'Sealed-pouch hygiene patients consistently notice'
                      : 'साफ़-सफ़ाई और स्वच्छता जिस पर मरीज़ भरोसा करते हैं'}
                  </h3>
                  <p>
                    {lang === 'en'
                      ? 'High-quality sterilization protocols and calm modern equipment designed for low-discomfort recovery.'
                      : 'कम दर्द और तेज़ रिकवरी के लिए उच्च स्तरीय स्टरलाइज़ेशन व आधुनिक लेज़र उपकरण।'}
                  </p>
                </div>
              </article>
            </div>
          </section>

          {/* Interactive Symptom & Care Navigator */}
          <section id="navigator" className="section section-warm">
            <div className="container">
              <div className="section-head">
                <span className="eyebrow">
                  {lang === 'en' ? 'Interactive Patient Guide' : 'इंटरैक्टिव मरीज़ गाइड'}
                </span>
                <h2>
                  {lang === 'en'
                    ? 'Find the right consultation before you book.'
                    : 'बुक करने से पहले सही परामर्श चुनें।'}
                </h2>
                <p>
                  {lang === 'en'
                    ? 'Skip guesswork and third-party directory confusion. Select what is bothering you to see the recommended visit pathway and book directly.'
                    : 'अलग-अलग ऐप पर भटकने की ज़रूरत नहीं। अपनी समस्या चुनें, सही जाँच योजना देखें और सीधे क्लिनिक पर बुक करें।'}
                </p>
              </div>

              <SymptomNavigator
                lang={lang}
                onBookConcern={(concern) => openBooking(concern)}
              />
            </div>
          </section>

          {/* Reviews */}
          <section id="reviews" className="section">
            <div className="container">
              <div className="section-head">
                <span className="eyebrow">
                  {lang === 'en' ? 'Patient Trust' : 'मरीज़ों का विश्वास'}
                </span>
                <h2>
                  {lang === 'en'
                    ? 'What Bilaspur families say after treatment.'
                    : 'इलाज के बाद बिलासपुर के मरीज़ क्या कहते हैं।'}
                </h2>
              </div>

              <div className="rating-banner">
                <div className="rating-num tabular">
                  {CLINIC_INFO.justdialRating}
                  <Star size={24} fill="#9e6240" color="#9e6240" aria-hidden="true" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                    {lang === 'en'
                      ? `${CLINIC_INFO.justdialCount} Justdial ratings · ${CLINIC_INFO.googleCount} Google reviews`
                      : `${CLINIC_INFO.justdialCount} Justdial रेटिंग्स · ${CLINIC_INFO.googleCount} Google रिव्यूज़`}
                  </div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--ink-muted)' }}>
                    {lang === 'en'
                      ? 'Honest summary of public patient feedback — no invented reviewer names.'
                      : 'पब्लिक मरीज़ फ़ीडबैक का ईमानदार सार — कोई मनगढ़ंत नाम नहीं।'}
                  </div>
                </div>
              </div>

              <div className="reviews-grid">
                {REVIEW_THEMES.map((rev) => (
                  <article key={rev.id} className="review-card">
                    <span className="review-tag">{rev.tag[lang]}</span>
                    <blockquote>“{rev.quote[lang]}”</blockquote>
                    <p className="review-source">{rev.source[lang]}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Native FAQ Accordion */}
          <section id="faq" className="section section-white">
            <div className="container">
              <div className="section-head">
                <span className="eyebrow">FAQ</span>
                <h2>
                  {lang === 'en'
                    ? 'Helpful answers before your appointment.'
                    : 'अपॉइंटमेंट से पहले ज़रूरी सवाल।'}
                </h2>
              </div>

              <div className="faq-list">
                {FAQS.map((item) => (
                  <details key={item.id} className="faq-item">
                    <summary>
                      <span>{item.q[lang]}</span>
                      <ChevronDown className="faq-chevron" aria-hidden="true" />
                    </summary>
                    <div className="faq-answer">{item.a[lang]}</div>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* Visit & Hours */}
          <section id="visit" className="section">
            <div className="container visit-grid">
              <div>
                <span className="eyebrow">
                  {lang === 'en' ? 'Visit the Clinic' : 'क्लिनिक का पता'}
                </span>
                <h2 style={{ fontSize: 'clamp(2rem, 3.6vw, 2.9rem)', marginBottom: 14 }}>
                  {lang === 'en'
                    ? 'Calmly tucked in Vinoba Nagar, Bilaspur.'
                    : 'विनोबा नगर, बिलासपुर में शांत व आसान लोकेशन।'}
                </h2>
                <p style={{ color: 'var(--ink-muted)', maxWidth: '50ch', marginBottom: 26 }}>
                  {lang === 'en'
                    ? 'Direct WhatsApp booking takes under 30 seconds. Reach us behind Shiva Mandir near Gayatri Mandir off Vyapar Vihar Road.'
                    : 'सीधे WhatsApp से अपॉइंटमेंट बुक करने में 30 सेकंड से भी कम लगता है। व्यापार विहार रोड पर शिव मंदिर के पीछे, गायत्री मंदिर के पास मिलें।'}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                  <a
                    href={CLINIC_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark"
                  >
                    <Navigation size={16} />
                    {lang === 'en' ? 'Open Google Maps' : 'Google Maps खोलें'}
                  </a>
                  <button
                    type="button"
                    className="btn btn-sage"
                    onClick={() => openBooking()}
                  >
                    <MessageCircle size={17} />
                    {lang === 'en' ? 'Book on WhatsApp' : 'WhatsApp पर बुक करें'}
                  </button>
                </div>
              </div>

              <div className="hours-card">
                <h3>{lang === 'en' ? CLINIC_INFO.name : CLINIC_INFO.nameHi}</h3>

                <div className="info-row">
                  <MapPin size={19} />
                  <div>
                    <strong>{CLINIC_INFO.addressLine1[lang]}</strong>
                    <span>{CLINIC_INFO.addressLine2[lang]}</span>
                  </div>
                </div>

                <div className="info-row">
                  <Clock size={19} />
                  <div>
                    <strong>{CLINIC_INFO.hours.weekday[lang]}</strong>
                    <span className="tabular">{CLINIC_INFO.hours.weekdaySlots}</span>
                    <strong style={{ marginTop: 8 }}>{CLINIC_INFO.hours.sunday[lang]}</strong>
                    <span className="tabular">{CLINIC_INFO.hours.sundaySlots}</span>
                  </div>
                </div>

                <div className="info-row">
                  <Phone size={19} />
                  <div>
                    <strong>{CLINIC_INFO.phoneDisplay}</strong>
                    <span>
                      {lang === 'en'
                        ? 'Direct clinic desk · Call or WhatsApp'
                        : 'सीधा क्लिनिक डेस्क · कॉल या WhatsApp'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="container footer-bottom">
            <span>
              © {new Date().getFullYear()} {CLINIC_INFO.name}, Vinoba Nagar, Bilaspur (CG)
            </span>
            <span>
              {lang === 'en'
                ? 'Concept demo crafted for Dr. Khemraj Agrawal · Confirm consultation fee at clinic desk.'
                : 'डॉ. खेमराज अग्रवाल के लिए कॉन्सेप्ट डेमो · फ़ीस व स्लॉट सीधे क्लिनिक पर कन्फ़र्म करें।'}
            </span>
          </div>
        </footer>

        <button
          type="button"
          className="fab-book"
          onClick={() => openBooking()}
        >
          <MessageCircle size={17} />
          <span>{lang === 'en' ? 'Book Visit' : 'बुक करें'}</span>
        </button>

        <BookingModal
          open={bookingOpen}
          lang={lang}
          initialConcern={bookingConcern}
          onClose={() => setBookingOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
