export type Lang = 'en' | 'hi';

export interface BiText {
  en: string;
  hi: string;
}

export const CLINIC_INFO = {
  name: 'Mahi Dental Clinic',
  nameHi: 'माही डेंटल क्लिनिक',
  doctor: {
    name: { en: 'Dr. Khemraj Agrawal', hi: 'डॉ. खेमराज अग्रवाल' },
    role: {
      en: 'Oral & Maxillofacial Surgeon · Implant Specialist',
      hi: 'ओरल एवं मैक्सिलोफेशियल सर्जन · इम्प्लांट विशेषज्ञ',
    },
    credentials: [
      {
        title: { en: 'BDS (2006)', hi: 'BDS (2006)' },
        inst: {
          en: 'Manipal College of Dental Sciences',
          hi: 'मणिपाल कॉलेज ऑफ डेंटल साइंसेज',
        },
      },
      {
        title: {
          en: 'MDS — Oral & Maxillofacial Surgery (2010)',
          hi: 'MDS — ओरल एवं मैक्सिलोफेशियल सर्जरी (2010)',
        },
        inst: {
          en: 'Rajiv Gandhi University of Health Sciences, Bengaluru',
          hi: 'राजीव गांधी यूनिवर्सिटी ऑफ हेल्थ साइंसेज, बेंगलुरु',
        },
      },
    ],
    bio: {
      en: 'Known across Vinoba Nagar and Bilaspur for calm explanations, high-grade sterilization, and gentle surgical hands. Over 16 years of post-MDS surgical practice (20 years since BDS) across implants, wisdom teeth, and painless root canal care.',
      hi: 'विनोबा नगर और बिलासपुर में शांत व साफ़ मार्गदर्शन, उच्च स्तरीय स्टरलाइज़ेशन और बिना दर्द वाले सर्जिकल इलाज के लिए प्रसिद्ध। BDS के बाद 20 वर्ष (MDS के बाद 16+ वर्ष) का क्लिनिकल अनुभव।',
    },
  },
  phoneDisplay: '+91 73896 87373',
  phoneTel: 'tel:+917389687373',
  whatsappDigits: '917389687373',
  addressLine1: {
    en: 'R-5, Behind Shiva Mandir, Near Gayatri Mandir',
    hi: 'R-5, शिव मंदिर के पीछे, गायत्री मंदिर के पास',
  },
  addressLine2: {
    en: 'Vinoba Nagar, Vyapar Vihar Road, Bilaspur, CG 495004',
    hi: 'विनोबा नगर, व्यापार विहार रोड, बिलासपुर (छ.ग.) 495004',
  },
  shortLocation: {
    en: 'Vinoba Nagar · Bilaspur',
    hi: 'विनोबा नगर · बिलासपुर',
  },
  hours: {
    weekday: { en: 'Mon – Sat', hi: 'सोम – शनि' },
    weekdaySlots: '10:00 AM – 2:00 PM · 5:00 PM – 7:00 PM',
    sunday: { en: 'Sunday', hi: 'रविवार' },
    sundaySlots: '10:00 AM – 2:00 PM',
  },
  justdialRating: '4.9',
  justdialCount: '289+',
  googleRating: '4.9',
  googleCount: '212',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Mahi+Dental+Clinic+R-5+Vinoba+Nagar+Vyapar+Vihar+Road+Bilaspur',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export interface TreatmentItem {
  id: string;
  tag: BiText;
  title: BiText;
  summary: BiText;
  points: BiText[];
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'implants',
    tag: { en: 'Specialty', hi: 'विशेषज्ञता' },
    title: { en: 'Dental Implants', hi: 'डेंटल इम्प्लांट्स' },
    summary: {
      en: 'Permanent, natural-feeling replacement for missing teeth—planned carefully by an MDS Oral & Maxillofacial Surgeon.',
      hi: 'टूटे या न होने वाले दाँत का स्थायी व प्राकृतिक विकल्प—MDS ओरल एवं मैक्सिलोफेशियल सर्जन द्वारा सुरक्षित योजना।',
    },
    points: [
      { en: 'Single & multiple tooth replacement', hi: 'एक या अधिक दाँतों का इम्प्लांट' },
      { en: 'Bone & bite stability assessment', hi: 'जबड़े व बाइट की सटीक जाँच' },
    ],
  },
  {
    id: 'oral-surgery',
    tag: { en: 'Surgical Care', hi: 'सर्जिकल केयर' },
    title: { en: 'Oral & Maxillofacial Surgery', hi: 'ओरल एवं मैक्सिलोफेशियल सर्जरी' },
    summary: {
      en: 'Gentle, low-discomfort removal of impacted wisdom teeth, complex extractions, cysts, and jaw-related conditions.',
      hi: 'अक्ल दाढ़ (Impacted Wisdom Tooth), जटिल दाँत निकालना और जबड़े से जुड़ी समस्याओं का सुरक्षित व कम दर्द वाला इलाज।',
    },
    points: [
      { en: 'Impacted wisdom tooth care', hi: 'अक्ल दाढ़ का सुरक्षित उपचार' },
      { en: 'Clear post-op recovery guidance', hi: 'इलाज के बाद साफ़ देखभाल निर्देश' },
    ],
  },
  {
    id: 'laser',
    tag: { en: 'Modern Tech', hi: 'आधुनिक तकनीक' },
    title: { en: 'Laser Dentistry', hi: 'लेज़र डेंटिस्ट्री' },
    summary: {
      en: 'Precision soft-tissue procedures with minimal bleeding, faster healing, and calmer chair time for anxious patients.',
      hi: 'कम ब्लीडिंग और तेज़ रिकवरी के साथ आधुनिक लेज़र प्रक्रिया—सेंसिटिव और घबराने वाले मरीज़ों के लिए बेहतर।',
    },
    points: [
      { en: 'Gentle gum & soft-tissue care', hi: 'मसूड़ों की सुरक्षित लेज़र केयर' },
      { en: 'Reduced post-visit discomfort', hi: 'इलाज के बाद कम तकलीफ़' },
    ],
  },
  {
    id: 'rct',
    tag: { en: 'Pain Relief', hi: 'दर्द से राहत' },
    title: { en: 'Painless Root Canal (RCT)', hi: 'पेनलेस रूट कैनाल (RCT)' },
    summary: {
      en: 'Save infected natural teeth under strict sterilization protocols and gentle local comfort.',
      hi: 'उच्च स्टरलाइज़ेशन और आरामदायक प्रक्रिया के साथ संक्रमित असली दाँत को सुरक्षित बचाएँ।',
    },
    points: [
      { en: 'Tooth decay & deep sensitivity relief', hi: 'गहरी सड़न व झनझनाहट से राहत' },
      { en: 'Crown fit & bite check guidance', hi: 'कैप/क्राउन की सही फिटिंग सलाह' },
    ],
  },
  {
    id: 'prosthetics',
    tag: { en: 'Restoration', hi: 'पुनर्स्थापना' },
    title: { en: 'Maxillofacial Prosthetics', hi: 'मैक्सिलोफेशियल प्रोस्थेटिक्स' },
    summary: {
      en: 'Custom functional rehabilitation designed to restore chewing comfort, speech clarity, and natural facial balance.',
      hi: 'चबाने की सुविधा, बोलने की स्पष्टता और प्राकृतिक मुस्कान लौटाने के लिए कस्टम रिस्टोरेशन समाधान।',
    },
    points: [
      { en: 'Individualized comfort fit', hi: 'आपकी सुविधा के अनुसार कस्टम फिट' },
      { en: 'Long-term function focus', hi: 'लंबे समय तक मज़बूत कार्यक्षमता' },
    ],
  },
  {
    id: 'gums-checkup',
    tag: { en: 'Preventive', hi: 'निवारक देखभाल' },
    title: { en: 'Bleeding Gums & Routine Care', hi: 'मसूड़ों से खून व नियमित जाँच' },
    summary: {
      en: 'Early treatment for gingivitis, periodontitis, sensitivity, ulcers, bruxism, and chipped teeth—explained plainly.',
      hi: 'मसूड़ों से खून, बदबू, झनझनाहट, छाले और दाँत पीसने जैसी समस्याओं की साफ़ समझ और समय पर इलाज।',
    },
    points: [
      { en: 'Gum health & scaling guidance', hi: 'मसूड़ों की सेहत व स्केलिंग सलाह' },
      { en: 'Wheelchair-accessible clinic', hi: 'व्हीलचेयर-फ्रेंडली प्रवेश द्वार' },
    ],
  },
];

// ── Interactive Symptom & Care Navigator Data ──

export type SymptomId =
  | 'missing'
  | 'toothache'
  | 'wisdom'
  | 'gums'
  | 'broken'
  | 'checkup';

export interface SymptomOption {
  id: SymptomId;
  label: BiText;
  recommended: BiText;
  why: BiText;
  visitWindow: BiText;
  prepTip: BiText;
}

export const SYMPTOM_OPTIONS: SymptomOption[] = [
  {
    id: 'missing',
    label: { en: 'Missing tooth / gap', hi: 'टूटा या खाली दाँत' },
    recommended: {
      en: 'Dental Implant or Prosthetic Consultation',
      hi: 'डेंटल इम्प्लांट या प्रोस्थेटिक परामर्श',
    },
    why: {
      en: 'Replacing a gap early prevents neighboring teeth from shifting and helps restore natural chewing.',
      hi: 'खाली जगह को समय पर भरने से आसपास के दाँत टेढ़े नहीं होते और चबाना आसान रहता है।',
    },
    visitWindow: { en: 'Planned consultation (20–30 min)', hi: 'नियोजित परामर्श (20–30 मिनट)' },
    prepTip: {
      en: 'Bring any previous dental X-rays if available.',
      hi: 'अगर कोई पुराना डेंटल X-ray हो तो साथ लाएँ।',
    },
  },
  {
    id: 'toothache',
    label: { en: 'Sharp pain / sensitivity', hi: 'तेज़ दर्द या झनझनाहट' },
    recommended: {
      en: 'Root Canal (RCT) & Decay Evaluation',
      hi: 'रूट कैनाल (RCT) व सड़न जाँच',
    },
    why: {
      en: 'Deep cavities or nerve irritation are best calmed early—before swelling or abscess develops.',
      hi: 'गहरी कैविटी या नस की सूजन का समय पर इलाज करने से सूजन और बड़ा दर्द रोका जा सकता है।',
    },
    visitWindow: { en: 'Same-day slot recommended', hi: 'सेम-डे अपॉइंटमेंट बेहतर' },
    prepTip: {
      en: 'Avoid chewing on the painful side and note hot/cold triggers.',
      hi: 'दर्द वाली तरफ़ से न चबाएँ और नोट करें कि गर्म/ठंडे से दर्द बढ़ता है या नहीं।',
    },
  },
  {
    id: 'wisdom',
    label: { en: 'Wisdom tooth / jaw pain', hi: 'अक्ल दाढ़ / जबड़े में दर्द' },
    recommended: {
      en: 'Oral & Maxillofacial Surgical Assessment',
      hi: 'ओरल एवं मैक्सिलोफेशियल सर्जिकल जाँच',
    },
    why: {
      en: 'Impacted wisdom teeth often press on nearby molars or trap food beneath the gums.',
      hi: 'फँसी हुई अक्ल दाढ़ पास के दाँत पर दबाव डाल सकती है या मसूड़ों में संक्रमण पैदा कर सकती है।',
    },
    visitWindow: { en: 'Priority surgical consult', hi: 'प्राथमिक सर्जिकल परामर्श' },
    prepTip: {
      en: 'Share if you feel swelling, difficulty opening the mouth, or fever.',
      hi: 'अगर सूजन, मुँह खोलने में दिक्कत या बुखार हो तो मैसेज में ज़रूर लिखें।',
    },
  },
  {
    id: 'gums',
    label: { en: 'Bleeding gums / bad breath', hi: 'मसूड़ों से खून / बदबू' },
    recommended: {
      en: 'Laser / Periodontal Gum Evaluation',
      hi: 'लेज़र / पेरियोडोंटल मसूड़ों की जाँच',
    },
    why: {
      en: 'Early gingivitis is easy to reverse with gentle cleaning and targeted laser gum care.',
      hi: 'शुरुआती मसूड़ों की सूजन हल्की सफाई और लेज़र केयर से आसानी से ठीक हो सकती है।',
    },
    visitWindow: { en: 'Standard OPD visit', hi: 'सामान्य OPD विज़िट' },
    prepTip: {
      en: 'Mention any blood-thinning medicines or diabetes history during booking.',
      hi: 'यदि शुगर या खून पतला करने की दवा चल रही हो तो डॉक्टर को पहले बताएँ।',
    },
  },
  {
    id: 'broken',
    label: { en: 'Chipped / broken tooth', hi: 'टूटा / चिप्ड दाँत' },
    recommended: {
      en: 'Restorative & Prosthetic Check',
      hi: 'रिस्टोरेशन और क्राउन जाँच',
    },
    why: {
      en: 'Protecting a chipped edge keeps bacteria out and prevents deeper fractures.',
      hi: 'टूटे हिस्से को समय पर ठीक करने से संक्रमण और आगे टूटने का ख़तरा रुकता है।',
    },
    visitWindow: { en: 'Within 1–2 days', hi: '1–2 दिन के भीतर दिखाएँ' },
    prepTip: {
      en: 'Rinse gently with warm water and avoid hard foods on that tooth.',
      hi: 'गुनगुने पानी से हल्का कुल्ला करें और सख्त चीज़ उस दाँत से न खाएँ।',
    },
  },
  {
    id: 'checkup',
    label: { en: 'Routine family checkup', hi: 'नियमित फैमिली चेकअप' },
    recommended: {
      en: 'Preventive Checkup & Cleaning',
      hi: 'निवारक जाँच और क्लीनिंग',
    },
    why: {
      en: 'A quick 6-month check catches tiny cavities and gum buildup before they turn urgent.',
      hi: 'हर 6 महीने में जाँच से छोटी कैविटी और मसूड़ों की समस्या बड़ी होने से पहले पकड़ में आ जाती है।',
    },
    visitWindow: { en: 'Morning or evening OPD', hi: 'सुबह या शाम की OPD' },
    prepTip: {
      en: 'Sunday morning (10 AM – 2 PM) is also open for working families.',
      hi: 'नौकरीपेशा परिवारों के लिए रविवार सुबह (10 AM – 2 PM) भी क्लिनिक खुला रहता है।',
    },
  },
];

// ── Valid Morning / Evening / Sunday Slot Options (Zero AM/PM Bugs!) ──

export interface TimeSlot {
  id: string;
  label: BiText;
  group: 'morning' | 'evening';
}

export const TIME_SLOTS: TimeSlot[] = [
  { id: '10-11', label: { en: '10:00 AM – 11:00 AM', hi: 'सुबह 10:00 – 11:00' }, group: 'morning' },
  { id: '11-12', label: { en: '11:00 AM – 12:00 PM', hi: 'सुबह 11:00 – दोपहर 12:00' }, group: 'morning' },
  { id: '12-1', label: { en: '12:00 PM – 1:00 PM', hi: 'दोपहर 12:00 – 1:00' }, group: 'morning' },
  { id: '1-2', label: { en: '1:00 PM – 2:00 PM', hi: 'दोपहर 1:00 – 2:00' }, group: 'morning' },
  { id: '5-6', label: { en: '5:00 PM – 6:00 PM', hi: 'शाम 5:00 – 6:00' }, group: 'evening' },
  { id: '6-7', label: { en: '6:00 PM – 7:00 PM', hi: 'शाम 6:00 – 7:00' }, group: 'evening' },
];

// ── Verified Public Review Themes (No Fabricated Reviewer Names) ──

export interface ReviewTheme {
  id: string;
  tag: BiText;
  quote: BiText;
  source: BiText;
}

export const REVIEW_THEMES: ReviewTheme[] = [
  {
    id: 'painless-rct',
    tag: { en: 'Painless Care & Sterilization', hi: 'बिना दर्द इलाज और स्वच्छता' },
    quote: {
      en: 'Patients consistently praise the high-quality sterilization and virtually painless experience after root canal treatments and tooth extractions.',
      hi: 'मरीज़ बार-बार उच्च स्तरीय स्टरलाइज़ेशन और रूट कैनाल व दाँत निकालने के बाद बिना दर्द वाले अनुभव की सराहना करते हैं।',
    },
    source: { en: 'Summary of verified Justdial reviews', hi: 'वेरिफ़ाइड Justdial रिव्यूज़ का सार' },
  },
  {
    id: 'implant-expertise',
    tag: { en: 'Implant & Surgical Trust', hi: 'इम्प्लांट और सर्जरी का भरोसा' },
    quote: {
      en: 'Repeatedly recommended across Bilaspur as a reliable implant center led by experienced, calm hands and a positive clinical attitude.',
      hi: 'बिलासपुर में अनुभवी हाथों और सकारात्मक व्यवहार के साथ एक भरोसेमंद डेंटल इम्प्लांट सेंटर के रूप में अनुशंसित।',
    },
    source: { en: 'Summary of verified Justdial reviews', hi: 'वेरिफ़ाइड Justdial रिव्यूज़ का सार' },
  },
  {
    id: 'clear-guidance',
    tag: { en: 'Clear Explanation', hi: 'साफ़ और ईमानदार मार्गदर्शन' },
    quote: {
      en: 'Visitors appreciate how Dr. Khemraj Agrawal takes time to explain the root cause and long-term dental care instead of rushing procedures.',
      hi: 'मरीज़ बताते हैं कि डॉ. खेमराज अग्रवाल जल्दबाज़ी के बजाय हर समस्या और आगे की देखभाल को आराम से समझाते हैं।',
    },
    source: { en: '4.9★ (289+ Justdial · 212 Google)', hi: '4.9★ (289+ Justdial · 212 Google)' },
  },
];

// ── Native FAQ Items ──

export interface FaqItem {
  id: string;
  q: BiText;
  a: BiText;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-book',
    q: {
      en: 'How do I book an appointment without third-party apps?',
      hi: 'बिना किसी थर्ड-पार्टी ऐप के अपॉइंटमेंट कैसे बुक करें?',
    },
    a: {
      en: 'Use the Booking button on this page to send your preferred day and slot directly to the clinic on WhatsApp (+91 73896 87373). Unlike Practo or aggregator portals, there is zero commission and direct confirmation from the clinic desk.',
      hi: 'इस पेज के Booking बटन से अपनी पसंद का दिन और समय सीधे क्लिनिक के WhatsApp (+91 73896 87373) पर भेजें। किसी थर्ड-पार्टी ऐप की ज़रूरत नहीं—सीधे क्लिनिक डेस्क से कन्फ़र्मेशन मिलता है।',
    },
  },
  {
    id: 'faq-hours',
    q: {
      en: 'Is Mahi Dental Clinic open on Sundays?',
      hi: 'क्या माही डेंटल क्लिनिक रविवार को भी खुला रहता है?',
    },
    a: {
      en: 'Yes. Morning OPD runs Sunday from 10:00 AM to 2:00 PM. Monday to Saturday hours are 10:00 AM – 2:00 PM and 5:00 PM – 7:00 PM. Please confirm festival or emergency timings via WhatsApp.',
      hi: 'जी हाँ। रविवार सुबह 10:00 AM से 2:00 PM तक OPD खुली रहती है। सोमवार से शनिवार समय 10:00 AM – 2:00 PM और शाम 5:00 PM – 7:00 PM है।',
    },
  },
  {
    id: 'faq-fee',
    q: {
      en: 'What is the consultation fee?',
      hi: 'कंसल्टेशन फ़ीस कितनी है?',
    },
    a: {
      en: 'Third-party directories list differing consultation estimates. Please confirm the current direct clinic consultation fee when messaging on WhatsApp or calling +91 73896 87373.',
      hi: 'थर्ड-पार्टी वेबसाइटों पर अलग-अलग फ़ीस लिखी होती है। सही और लेटेस्ट क्लिनिक फ़ीस जानने के लिए सीधे WhatsApp या +91 73896 87373 पर कॉल करके कन्फ़र्म करें।',
    },
  },
  {
    id: 'faq-access',
    q: {
      en: 'Is the clinic accessible for senior citizens and wheelchairs?',
      hi: 'क्या क्लिनिक सीनियर सिटिज़न और व्हीलचेयर के लिए सुविधाजनक है?',
    },
    a: {
      en: 'Yes, Mahi Dental Clinic features a wheelchair-accessible entrance and exit, located calmly behind Shiva Mandir near Gayatri Mandir in Vinoba Nagar.',
      hi: 'जी हाँ, क्लिनिक में व्हीलचेयर-फ्रेंडली प्रवेश व निकास द्वार है और यह विनोबा नगर में शिव मंदिर के पीछे, गायत्री मंदिर के पास शांत स्थान पर स्थित है।',
    },
  },
  {
    id: 'faq-sterile',
    q: {
      en: 'How does the clinic handle sterilization and anxious patients?',
      hi: 'स्टरलाइज़ेशन और दर्द के डर वाले मरीज़ों के लिए क्या व्यवस्था है?',
    },
    a: {
      en: 'Patients repeatedly highlight strict sterilization standards and gentle, unhurried explanations before implants, root canals, and laser procedures.',
      hi: 'मरीज़ हमारे उच्च स्तरीय स्टरलाइज़ेशन प्रोटोकॉल और इम्प्लांट, RCT या लेज़र से पहले शांत व साफ़ समझाने के तरीके की खास तारीफ़ करते हैं।',
    },
  },
];
