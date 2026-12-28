import { useEffect, useRef, useState } from 'react';
import { Calendar, MessageCircle, Phone, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLINIC_INFO,
  TIME_SLOTS,
  type Lang,
} from '../data/clinicData';

interface BookingModalProps {
  open: boolean;
  lang: Lang;
  initialConcern?: string;
  onClose: () => void;
}

export function BookingModal({ open, lang, initialConcern = '', onClose }: BookingModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerDownTargetRef = useRef<EventTarget | null>(null);

  const [patientName, setPatientName] = useState('');
  const [dayType, setDayType] = useState<'today' | 'tomorrow' | 'sunday'>('tomorrow');
  const [slotId, setSlotId] = useState<string>('10-11');
  const [concern, setConcern] = useState(initialConcern);

  useEffect(() => {
    setConcern(initialConcern);
  }, [initialConcern, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const availableSlots =
    dayType === 'sunday'
      ? TIME_SLOTS.filter((s) => s.group === 'morning')
      : TIME_SLOTS;

  useEffect(() => {
    if (!availableSlots.some((s) => s.id === slotId)) {
      setSlotId(availableSlots[0].id);
    }
  }, [dayType, availableSlots, slotId]);

  const chosenSlot =
    availableSlots.find((s) => s.id === slotId)?.label[lang] ?? availableSlots[0].label[lang];

  const dayLabel =
    dayType === 'today'
      ? lang === 'en'
        ? 'Today'
        : 'आज'
      : dayType === 'tomorrow'
        ? lang === 'en'
          ? 'Tomorrow'
          : 'कल'
        : lang === 'en'
          ? 'This Sunday (Morning OPD)'
          : 'इस रविवार (सुबह की OPD)';

  const waMessage =
    lang === 'en'
      ? [
          `Hello ${CLINIC_INFO.name} (Vinoba Nagar, Bilaspur),`,
          `I would like to book a direct appointment with ${CLINIC_INFO.doctor.name.en}.`,
          patientName.trim() ? `• Patient Name: ${patientName.trim()}` : null,
          `• Preferred Day: ${dayLabel}`,
          `• Preferred Slot: ${chosenSlot}`,
          concern.trim() ? `• Concern: ${concern.trim()}` : null,
          `Please confirm slot availability and current consultation fee.`,
        ]
          .filter(Boolean)
          .join('\n')
      : [
          `नमस्ते ${CLINIC_INFO.nameHi} (विनोबा नगर, बिलासपुर),`,
          `मैं ${CLINIC_INFO.doctor.name.hi} के साथ सीधा अपॉइंटमेंट बुक करना चाहता/चाहती हूँ।`,
          patientName.trim() ? `• मरीज़ का नाम: ${patientName.trim()}` : null,
          `• पसंदीदा दिन: ${dayLabel}`,
          `• पसंदीदा समय: ${chosenSlot}`,
          concern.trim() ? `• समस्या / विषय: ${concern.trim()}` : null,
          `कृपया स्लॉट और कंसल्टेशन फ़ीस कन्फ़र्म करें।`,
        ]
          .filter(Boolean)
          .join('\n');

  return (
    <dialog
      ref={dialogRef}
      className="mahi-dialog"
      closedby="any"
      aria-labelledby="mahi-booking-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => onClose()}
      onPointerDown={(e) => {
        pointerDownTargetRef.current = e.target;
      }}
      onPointerUp={(e) => {
        if (
          e.target === dialogRef.current &&
          pointerDownTargetRef.current === dialogRef.current
        ) {
          onClose();
        }
        pointerDownTargetRef.current = null;
      }}
    >
      <div className="dialog-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Calendar size={20} color="#3f5b4f" aria-hidden="true" />
          <h3 id="mahi-booking-title">
            {lang === 'en' ? 'Direct Appointment Desk' : 'सीधा अपॉइंटमेंट बुकिंग'}
          </h3>
        </div>
        <button
          type="button"
          className="icon-close"
          onClick={onClose}
          aria-label={lang === 'en' ? 'Close modal' : 'बंद करें'}
        >
          <X size={18} />
        </button>
      </div>

      <div className="dialog-body">
        <div className="field">
          <label htmlFor="mahi-patient-name">
            {lang === 'en' ? 'Patient Name (optional)' : 'मरीज़ का नाम (वैकल्पिक)'}
          </label>
          <input
            id="mahi-patient-name"
            type="text"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder={lang === 'en' ? 'e.g. Priya Sharma' : 'जैसे: प्रिया शर्मा'}
          />
        </div>

        <div className="field">
          <label htmlFor="mahi-day">
            {lang === 'en' ? 'Preferred Day' : 'पसंदीदा दिन'}
          </label>
          <select
            id="mahi-day"
            value={dayType}
            onChange={(e) => setDayType(e.target.value as 'today' | 'tomorrow' | 'sunday')}
          >
            <option value="today">{lang === 'en' ? 'Today' : 'आज'}</option>
            <option value="tomorrow">{lang === 'en' ? 'Tomorrow' : 'कल'}</option>
            <option value="sunday">
              {lang === 'en' ? 'Sunday (10 AM – 2 PM only)' : 'रविवार (केवल सुबह 10 – 2)'}
            </option>
          </select>
        </div>

        <div className="field">
          <label>{lang === 'en' ? 'Verified Clinic Slots (Zero AM/PM Mix-ups)' : 'क्लिनिक के सही समय स्लॉट'}</label>
          <div className="slot-grid" role="radiogroup" aria-label="Preferred time slot">
            {availableSlots.map((slot) => (
              <button
                key={slot.id}
                type="button"
                role="radio"
                aria-checked={slotId === slot.id}
                className={`slot-pill${slotId === slot.id ? ' selected' : ''}`}
                onClick={() => setSlotId(slot.id)}
              >
                {slot.label[lang]}
              </button>
            ))}
          </div>
          <span className="slot-note">
            {lang === 'en'
              ? 'Zero third-party commission — direct confirmation from +91 73896 87373.'
              : 'बिना किसी थर्ड-पार्टी कमीशन के सीधे +91 73896 87373 पर कन्फ़र्मेशन।'}
          </span>
        </div>

        <div className="field">
          <label htmlFor="mahi-concern">
            {lang === 'en' ? 'Concern or Treatment (optional)' : 'समस्या या इलाज (वैकल्पिक)'}
          </label>
          <textarea
            id="mahi-concern"
            rows={2}
            value={concern}
            onChange={(e) => setConcern(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'e.g. Dental implant consultation, wisdom tooth pain, RCT'
                : 'जैसे: डेंटल इम्प्लांट सलाह, अक्ल दाढ़ दर्द, रूट कैनाल'
            }
          />
        </div>

        <div className="dialog-actions">
          <a
            href={CLINIC_INFO.phoneTel}
            className="btn btn-outline"
          >
            <Phone size={16} />
            {lang === 'en' ? 'Call Desk' : 'कॉल करें'}
          </a>
          <a
            href={buildWhatsAppUrl(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <MessageCircle size={17} />
            {lang === 'en' ? 'Confirm on WhatsApp' : 'WhatsApp पर कन्फ़र्म करें'}
          </a>
        </div>
      </div>
    </dialog>
  );
}
