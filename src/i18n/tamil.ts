/**
 * Tamil Translation Engine for Sri Lanka A/L Pathway Finder
 */

export const TA_DISTRICTS: Record<string, string> = {
  COLOMBO: 'கொழும்பு',
  GAMPAHA: 'கம்பஹா',
  KALUTARA: 'களுத்துறை',
  MATALE: 'மாத்தளை',
  KANDY: 'கண்டி',
  'NUWARA ELIYA': 'நுவரெலியா',
  GALLE: 'காலி',
  MATARA: 'மாத்தறை',
  HAMBANTOTA: 'ஹம்பாந்தோட்டை',
  JAFFNA: 'யாழ்ப்பாணம்',
  KILINOCHCHI: 'கிளிநொச்சி',
  MANNAR: 'மன்னார்',
  MULLAITIVU: 'முல்லைத்தீவு',
  VAVUNIYA: 'வவுனியா',
  TRINCOMALEE: 'திருகோணமலை',
  BATTICALOA: 'மட்டக்களப்பு',
  AMPARA: 'அம்பாறை',
  PUTTALAM: 'புத்தளம்',
  KURUNEGALA: 'குருநாகல்',
  ANURADHAPURA: 'அனுராதபுரம்',
  POLONNARUWA: 'பொலன்னறுவை',
  BADULLA: 'பதுளை',
  MONARAGALA: 'மொனராகலை',
  KEGALLE: 'கேகாலை',
  RATNAPURA: 'இரத்தினபுரி',
};

export const TA_STREAMS: Record<string, string> = {
  MATHS: 'பௌதிகவியல் (கணிதம்)',
  BIO: 'உயிரியல் (Bio)',
  COMMERCE: 'வர்த்தகம்',
  ARTS: 'கலை',
  ET: 'பொறியியல் தொழில்நுட்பவியல் (ET)',
  BST: 'உயிர்முறைமை தொழில்நுட்பவியல் (BST)',
  PHYSICAL_SCIENCE: 'பௌதிகவியல் (கணிதம்)',
  BIOLOGICAL_SCIENCE: 'உயிரியல் (Bio)',
  ENGINEERING_TECHNOLOGY: 'பொறியியல் தொழில்நுட்பவியல் (ET)',
  BIOSYSTEMS_TECHNOLOGY: 'உயிர்முறைமை தொழில்நுட்பவியல் (BST)',
};

export const TA_SUBJECTS: Record<string, string> = {
  'Combined Mathematics': 'இணைந்த கணிதம்',
  Physics: 'பௌதிகவியல்',
  Chemistry: 'இரசாயனவியல்',
  Biology: 'உயிரியல்',
  'Information & Communication Technology': 'தகவல் மற்றும் தொடர்பாடல் தொழில்நுட்பம் (ICT)',
  ICT: 'தகவல் மற்றும் தொடர்பாடல் தொழில்நுட்பம் (ICT)',
  'Agricultural Science': 'விவசாய அறிவியல்',
  Accounting: 'கணக்கீடு',
  'Business Studies': 'வணிகக் கல்வி',
  Economics: 'பொருளியல்',
  'Business Statistics': 'வணிகப் புள்ளிவிபரவியல்',
  'Engineering Technology': 'பொறியியல் தொழில்நுட்பவியல்',
  'Biosystems Technology': 'உயிர்முறைமை தொழில்நுட்பவியல்',
  'Science for Technology': 'தொழில்நுட்பத்திற்கான விஞ்ஞானம் (SFT)',
  Sinhala: 'சிங்களம்',
  Tamil: 'தமிழ்',
  English: 'ஆங்கிலம்',
  Geography: 'புவியியல்',
  'Political Science': 'அரசியல் அறிவியல்',
  History: 'வரலாறு',
  Logic: 'அளவையியல்',
  'Buddhist Civilization': 'பௌத்த நாகரிகம்',
  'Communication & Media Studies': 'தொடர்பாடல் மற்றும் ஊடகக் கல்வி',
  'Home Economics': 'மனையியல்',
  'Higher Mathematics': 'உயர் கணிதம்',
};

export const TA_CATEGORIES: Record<string, string> = {
  Engineering: 'பொறியியல்',
  'IT & Computing': 'தகவல் தொழில்நுட்பம் & கணினி',
  'Medicine & Healthcare': 'மருத்துவம் & சுகாதாரம்',
  'Management & Commerce': 'முகாமைத்துவம் & வர்த்தகம்',
  'Physical & Applied Sciences': 'பௌதிக & பிரயோக விஞ்ஞானம்',
  'Biological & Agricultural Sciences': 'உயிரியல் & விவசாய விஞ்ஞானம்',
  'Arts & Humanities': 'கலை & மானுடவியல்',
  'Architecture & Design': 'கட்டிடக்கலை & வடிவமைப்பு',
  Technology: 'தொழில்நுட்பவியல்',
  Law: 'சட்டம்',
  'Other / Interdisciplinary': 'ஏனைய / பல்துறை',
};

export const TA_PROVINCES: Record<string, string> = {
  Western: 'மேல் மாகாணம்',
  Central: 'மத்திய மாகாணம்',
  Southern: 'தென் மாகாணம்',
  Northern: 'வட மாகாணம்',
  Eastern: 'கிழக்கு மாகாணம்',
  'North Central': 'வடமத்திய மாகாணம்',
  'North Western': 'வடமேல் மாகாணம்',
  Sabaragamuwa: 'சபரகமுவ மாகாணம்',
  Uva: 'ஊவா மாகாணம்',
  'State Campus': 'அரச பல்கலைக்கழகம்',
};

export const TA_CITIES: Record<string, string> = {
  Colombo: 'கொழும்பு',
  Moratuwa: 'மொரட்டுவை',
  Nugegoda: 'நுகேகொடை',
  Kelaniya: 'களனி',
  Horana: 'ஹொரணை',
  'Yakkala (Gampaha)': 'யக்கல (கம்பஹா)',
  'Peradeniya (Kandy)': 'பேராதனை (கண்டி)',
  'Matara / Galle': 'மாத்தறை / காலி',
  Jaffna: 'யாழ்ப்பாணம்',
  Vavuniya: 'வவுனியா',
  Trincomalee: 'திருகோணமலை',
  Batticaloa: 'மட்டக்களப்பு',
  'Vantharumoolai (Batticaloa)': 'வந்தாறுமூலை (மட்டக்களப்பு)',
  'Oluvil (Ampara)': 'ஒலுவில் (அம்பாறை)',
  'Mihintale (Anuradhapura)': 'மிஹிந்தலை (அனுராதபுரம்)',
  'Belihuloya (Ratnapura)': 'பெலிஹுல்ஓயா (இரத்தினபுரி)',
  'Kuliyapitiya / Makandura': 'குளியாப்பிட்டிய / மாகந்துர',
  Badulla: 'பதுளை',
  'Sri Lanka': 'இலங்கை',
};

export const TA_SECTORS: Record<string, string> = {
  'Private Sector': 'தனியார் துறை',
  Government: 'அரச துறை',
  'Tech & Remote': 'தொழில்நுட்பம் / Remote',
  'Migration-Friendly': 'வெளிநாட்டு வாய்ப்புகள்',
  'Research & Academia': 'ஆராய்ச்சி & கல்வி',
  'Self-Employment': 'சுயதொழில் / தொழில்முனைவு',
};

export const TA_DEMAND: Record<string, string> = {
  High: 'அதிக தேவை',
  Steady: 'நிலையான தேவை',
  Niche: 'சிறப்புத் துறை',
};

export const TA_INTERNSHIP: Record<string, string> = {
  Mandatory: 'கட்டாய பயிற்சி',
  'Clinical / Practicum': 'மருத்துவ / செய்முறை பயிற்சி',
  'Optional / Varies': 'விருப்பத் தெரிவு / பல்கலை. ஏற்ப',
  None: 'இல்லை',
};

export const TA_MEDIUM: Record<string, string> = {
  English: 'ஆங்கிலம்',
  Sinhala: 'சிங்களம்',
  Tamil: 'தமிழ்',
};

export function trUniversityTa(name: string): string {
  const u = name.toUpperCase();
  if (u.includes('UCSC') || u.includes('SCHOOL OF COMPUTING')) {
    return 'கொழும்பு பல்கலைக்கழக கணினிப் பள்ளி (UCSC)';
  }
  if (u.includes('SRIPALEE')) return 'ஸ்ரீபாலி வளாகம் (கொழும்பு பல்கலைக்கழகம்)';
  if (u.includes('TRINCOMALEE')) return 'திருகோணமலை வளாகம் (கிழக்கு பல்கலைக்கழகம்)';
  if (u.includes('VIPULANANDA')) return 'சுவாமி விபுலாநந்த அழகியல் கற்கைகள் நிறுவனம்';
  if (u.includes('VISUAL') && u.includes('PERFORMING')) {
    return 'கட்புல மற்றும் அரங்காற்றுகைக் கலைகள் பல்கலைக்கழகம்';
  }
  if (u.includes('GAMPAHA') || u.includes('WICKRAMARACHCHI')) {
    return 'கம்பஹா விக்கிரமாராச்சி சுதேச மருத்துவப் பல்கலைக்கழகம்';
  }
  if (u.includes('INDIGENOUS MEDICINE')) {
    return 'சுதேச மருத்துவ நிறுவனம் (கொழும்பு பல்கலைக்கழகம்)';
  }
  if (u.includes('COLOMBO')) return 'கொழும்பு பல்கலைக்கழகம்';
  if (u.includes('PERADENIYA')) return 'பேராதனைப் பல்கலைக்கழகம்';
  if (u.includes('JAYEWARDENEPURA')) return 'ஸ்ரீ ஜயவர்தனபுர பல்கலைக்கழகம்';
  if (u.includes('KELANIYA')) return 'களனிப் பல்கலைக்கழகம்';
  if (u.includes('MORATUWA')) return 'மொரட்டுவைப் பல்கலைக்கழகம்';
  if (u.includes('JAFFNA')) return 'யாழ்ப்பாணப் பல்கலைக்கழகம்';
  if (u.includes('RUHUNA')) return 'உருகுணைப் பல்கலைக்கழகம்';
  if (u.includes('SOUTH EASTERN')) return 'இலங்கை தென்கிழக்குப் பல்கலைக்கழகம்';
  if (u.includes('EASTERN')) return 'இலங்கை கிழக்குப் பல்கலைக்கழகம்';
  if (u.includes('RAJARATA')) return 'இலங்கை ரஜரட்ட பல்கலைக்கழகம்';
  if (u.includes('SABARAGAMUWA')) return 'இலங்கை சபரகமுவ பல்கலைக்கழகம்';
  if (u.includes('WAYAMBA')) return 'இலங்கை வயம்ப பல்கலைக்கழகம்';
  if (u.includes('UVA WELLASSA')) return 'இலங்கை ஊவா வெல்லஸ்ஸ பல்கலைக்கழகம்';
  if (u.includes('VAVUNIYA')) return 'வவுனியாப் பல்கலைக்கழகம்';
  return name;
}

export function trCourseNameTa(name: string): string {
  const c = name.trim();
  const exact: Record<string, string> = {
    Medicine: 'மருத்துவம் (MBBS)',
    'Dental Surgery': 'பல் அறுவை சிகிச்சை (BDS)',
    'Veterinary Science': 'கால்நடை மருத்துவ அறிவியல் (BVSc)',
    Agriculture: 'விவசாய அறிவியல்',
    'Food Science & Nutrition': 'உணவு அறிவியல் மற்றும் ஊட்டச்சத்து',
    'Food Science & Technology': 'உணவு அறிவியல் மற்றும் தொழில்நுட்பம்',
    'Biological Science': 'உயிரியல் விஞ்ஞானம்',
    Engineering: 'பொறியியல்',
    'Engineering (EM)': 'பொறியியல் (EM)',
    'Engineering (TM)': 'பொறியியல் (TM)',
    'Computer Science': 'கணினி அறிவியல் (CS)',
    'Software Engineering': 'மென்பொருள் பொறியியல் (SE)',
    'Physical Science': 'பௌதிக விஞ்ஞானம்',
    'Physical Science - ICT': 'பௌதிக விஞ்ஞானம் - ICT',
    Management: 'முகாமைத்துவம்',
    Commerce: 'வர்த்தகம்',
    Arts: 'கலை',
    Architecture: 'கட்டிடக்கலை',
    'Landscape Architecture': 'நிலத்தோற்ற கட்டிடக்கலை',
    'Quantity Surveying': 'அளவை மற்றும் மதிப்பீட்டியல் (QS)',
    Law: 'சட்டம் (LL.B)',
    'Information Technology': 'தகவல் தொழில்நுட்பம் (IT)',
    'Information Technology (IT)': 'தகவல் தொழில்நுட்பம் (IT)',
    'Information Systems': 'தகவல் முறைமைகள் (IS)',
    'Information & Communication Technology': 'தகவல் மற்றும் தொடர்பாடல் தொழில்நுட்பம் (ICT)',
    'Town & Country Planning': 'நகர மற்றும் கிராமத் திட்டமிடல்',
    'Transport & Logistics Management': 'போக்குவரத்து மற்றும் தளவாட முகாமைத்துவம்',
    'Surveying Science': 'நில அளவை அறிவியல்',
    'Facilities Management': 'வசதிகள் முகாமைத்துவம் (FM)',
    Nursing: 'தாதியியல் (Nursing)',
    Pharmacy: 'மருந்தாக்கல் (Pharmacy)',
    'Medical Laboratory Sciences': 'மருத்துவ ஆய்வக அறிவியல் (MLS)',
    Radiography: 'கதிரியக்கவியல் (Radiography)',
    Physiotherapy: 'இயன்மருத்துவம் (Physiotherapy)',
    'Speech and Hearing Sciences': 'பேச்சு மற்றும் செவிப்புலன் அறிவியல்',
    'Occupational Therapy': 'தொழில்சார் சிகிச்சை',
    Optometry: 'கண் பார்வை அளவியல் (Optometry)',
    'Ayurveda Medicine and Surgery': 'ஆயுர்வேத மருத்துவம் மற்றும் அறுவை சிகிச்சை',
    'Unani Medicine and Surgery': 'யுனானி மருத்துவம் மற்றும் அறுவை சிகிச்சை',
    'Siddha Medicine and Surgery': 'சித்த மருத்துவம் மற்றும் அறுவை சிகிச்சை',
    'Engineering Technology (ET)': 'பொறியியல் தொழில்நுட்பவியல் (ET)',
    'Biosystems Technology (BST)': 'உயிர்முறைமை தொழில்நுட்பவியல் (BST)',
    'Translation Studies': 'மொழிபெயர்ப்பு கற்கைகள்',
    'Fashion Design & Product Development': 'ஆடை வடிவமைப்பு மற்றும் தயாரிப்பு மேம்பாடு',
    'Data Science': 'தரவு அறிவியல் (Data Science)',
    'Artificial Intelligence': 'செயற்கை நுண்ணறிவு (AI)',
  };

  if (exact[c]) return exact[c];

  return c
    .replace(/Engineering Technology/gi, 'பொறியியல் தொழில்நுட்பவியல்')
    .replace(/Biosystems Technology/gi, 'உயிர்முறைமை தொழில்நுட்பவியல்')
    .replace(/Software Engineering/gi, 'மென்பொருள் பொறியியல்')
    .replace(/Computer Science/gi, 'கணினி அறிவியல்')
    .replace(/Information Systems/gi, 'தகவல் முறைமைகள்')
    .replace(/Information Technology/gi, 'தகவல் தொழில்நுட்பம்')
    .replace(/Applied Sciences/gi, 'பிரயோக விஞ்ஞானம்')
    .replace(/Physical Science/gi, 'பௌதிக விஞ்ஞானம்')
    .replace(/Biological Science/gi, 'உயிரியல் விஞ்ஞானம்')
    .replace(/Management/gi, 'முகாமைத்துவம்')
    .replace(/Tourism & Hospitality/gi, 'சுற்றுலா மற்றும் விருந்தோம்பல்')
    .replace(/Sports Science/gi, 'விளையாட்டு அறிவியல்')
    .replace(/Statistics/gi, 'புள்ளிவிபரவியல்')
    .replace(/Molecular Biology/gi, 'மூலக்கூறு உயிரியல்')
    .replace(/Animal Science/gi, 'விலங்கு அறிவியல்')
    .replace(/Fisheries/gi, 'மீன்பிடி அறிவியல்')
    .replace(/Mass Media/gi, 'வெகுஜன ஊடகம்');
}
