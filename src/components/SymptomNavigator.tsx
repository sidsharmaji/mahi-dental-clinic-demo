import { useState } from 'react';
import { ArrowRight, Clock, Info } from 'lucide-react';
import { SYMPTOM_OPTIONS, type Lang, type SymptomId } from '../data/clinicData';

interface SymptomNavigatorProps {
  lang: Lang;
  onBookConcern: (concern: string) => void;
}

export function SymptomNavigator({ lang, onBookConcern }: SymptomNavigatorProps) {
  const [selectedId, setSelectedId] = useState<SymptomId>('missing');
  const active = SYMPTOM_OPTIONS.find((s) => s.id === selectedId)!;

  return (
    <div className="nav-shell">
      <div style={{ display: 'grid', gap: 16 }}>
        <div>
          <p
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.09em',
              color: 'var(--clay)',
              marginBottom: 6,
            }}
          >
            {lang === 'en' ? 'Step 1 · Select What You Feel' : 'चरण 1 · अपनी समस्या चुनें'}
          </p>
          <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
            {lang === 'en'
              ? 'Not sure whether you need an implant check, RCT, or laser gum visit? Pick the closest symptom.'
              : 'पक्का नहीं है कि इम्प्लांट, RCT या लेज़र जाँच की ज़रूरत है? सबसे नज़दीकी लक्षण चुनें।'}
          </p>
        </div>

        <div className="symptom-grid" role="radiogroup" aria-label="Dental concern">
          {SYMPTOM_OPTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={selectedId === item.id}
              className={`symptom-btn${selectedId === item.id ? ' selected' : ''}`}
              onClick={() => setSelectedId(item.id)}
            >
              {item.label[lang]}
            </button>
          ))}
        </div>
      </div>

      <aside className="care-result" aria-live="polite">
        <span className="care-kicker">
          {lang === 'en' ? 'Suggested Visit Pathway' : 'सुझाई गई जाँच योजना'}
        </span>
        <h3>{active.recommended[lang]}</h3>
        <p>{active.why[lang]}</p>

        <div className="care-meta">
          <div className="care-meta-row">
            <Clock size={16} />
            <span>
              <strong style={{ color: '#ffffff' }}>
                {lang === 'en' ? 'Timing: ' : 'समय: '}
              </strong>
              {active.visitWindow[lang]}
            </span>
          </div>
          <div className="care-meta-row">
            <Info size={16} />
            <span>
              <strong style={{ color: '#ffffff' }}>
                {lang === 'en' ? 'Before visiting: ' : 'आने से पहले: '}
              </strong>
              {active.prepTip[lang]}
            </span>
          </div>
        </div>

        <p style={{ fontSize: '0.78rem', color: '#a8b0ab' }}>
          {lang === 'en'
            ? 'Guidance only — final diagnosis is confirmed in person by Dr. Khemraj Agrawal.'
            : 'यह केवल सामान्य जानकारी है — अंतिम जाँच डॉ. खेमराज अग्रवाल द्वारा क्लिनिक में होगी।'}
        </p>

        <button
          type="button"
          className="btn btn-sage"
          style={{ width: '100%' }}
          onClick={() => onBookConcern(active.recommended[lang])}
        >
          {lang === 'en' ? 'Book This Consultation' : 'इस जाँच के लिए बुक करें'}
          <ArrowRight size={16} />
        </button>
      </aside>
    </div>
  );
}
