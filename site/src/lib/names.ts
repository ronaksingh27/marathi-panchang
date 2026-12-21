// Names in Marathi and English. Index orders match the generator (see generator/src).
export type Lang = 'mr' | 'en';

const T = (mr: string[], en: string[]) => ({ mr, en });

export const TITHI = T(
  ['प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी', 'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'पौर्णिमा'],
  ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima'],
);
export function tithiName(i: number, l: Lang): string {
  if (i === 29) return l === 'mr' ? 'अमावास्या' : 'Amavasya';
  return TITHI[l][i % 15];
}
export function paksha(i: number, l: Lang) {
  return i < 15 ? (l === 'mr' ? 'शुक्ल पक्ष' : 'Shukla paksha') : (l === 'mr' ? 'कृष्ण पक्ष' : 'Krishna paksha');
}
export function tithiFull(i: number, l: Lang) {
  if (i === 14 || i === 29) return tithiName(i, l);
  return (i < 15 ? (l === 'mr' ? 'शुद्ध ' : 'Shukla ') : (l === 'mr' ? 'वद्य ' : 'Krishna ')) + tithiName(i, l);
}

export const NAKSHATRA = T(
  ['अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृग', 'आर्द्रा', 'पुनर्वसू', 'पुष्य', 'आश्लेषा', 'मघा', 'पूर्वा फाल्गुनी', 'उत्तरा फाल्गुनी', 'हस्त', 'चित्रा', 'स्वाती', 'विशाखा', 'अनुराधा', 'ज्येष्ठा', 'मूळ', 'पूर्वाषाढा', 'उत्तराषाढा', 'श्रवण', 'धनिष्ठा', 'शततारका', 'पूर्वा भाद्रपदा', 'उत्तरा भाद्रपदा', 'रेवती'],
  ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'],
);
export const YOGA = T(
  ['विष्कंभ', 'प्रीती', 'आयुष्मान', 'सौभाग्य', 'शोभन', 'अतिगंड', 'सुकर्मा', 'धृती', 'शूल', 'गंड', 'वृद्धी', 'ध्रुव', 'व्याघात', 'हर्षण', 'वज्र', 'सिद्धी', 'व्यतिपात', 'वरीयान', 'परिघ', 'शिव', 'सिद्ध', 'साध्य', 'शुभ', 'शुक्ल', 'ब्रह्म', 'इंद्र', 'वैधृती'],
  ['Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana', 'Atiganda', 'Sukarma', 'Dhriti', 'Shula', 'Ganda', 'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra', 'Siddhi', 'Vyatipata', 'Variyan', 'Parigha', 'Shiva', 'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma', 'Indra', 'Vaidhriti'],
);
const KAR_MOV = T(['बव', 'बालव', 'कौलव', 'तैतिल', 'गर', 'वणिज', 'विष्टी (भद्रा)'], ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Gara', 'Vanija', 'Vishti (Bhadra)']);
export function karanaName(i: number, l: Lang) {
  if (i === 0) return l === 'mr' ? 'किंस्तुघ्न' : 'Kimstughna';
  if (i === 57) return l === 'mr' ? 'शकुनी' : 'Shakuni';
  if (i === 58) return l === 'mr' ? 'चतुष्पाद' : 'Chatushpada';
  if (i === 59) return l === 'mr' ? 'नाग' : 'Naga';
  return KAR_MOV[l][(i - 1) % 7];
}
export const MONTH = T(
  ['चैत्र', 'वैशाख', 'ज्येष्ठ', 'आषाढ', 'श्रावण', 'भाद्रपद', 'आश्विन', 'कार्तिक', 'मार्गशीर्ष', 'पौष', 'माघ', 'फाल्गुन'],
  ['Chaitra', 'Vaishakha', 'Jyeshtha', 'Ashadha', 'Shravana', 'Bhadrapada', 'Ashwin', 'Kartika', 'Margashirsha', 'Pausha', 'Magha', 'Phalguna'],
);
export const RASHI = T(
  ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तूळ', 'वृश्चिक', 'धनु', 'मकर', 'कुंभ', 'मीन'],
  ['Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya', 'Tula', 'Vrishchika', 'Dhanu', 'Makara', 'Kumbha', 'Meena'],
);
export const WEEKDAY = T(
  ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'],
  ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
);
export const GMONTH = T(
  ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'],
  ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
);
export const SAMVATSARA_MR: Record<number, string> = { 40: 'पराभव', 41: 'प्लवंग' };
export const SAMVATSARA_EN: Record<number, string> = { 40: 'Parabhava', 41: 'Plavanga' };

export const EKADASHI: Record<string, { mr: string; en: string }> = {
  kamada: { mr: 'कामदा', en: 'Kamada' }, mohini: { mr: 'मोहिनी', en: 'Mohini' }, nirjala: { mr: 'निर्जला', en: 'Nirjala' },
  devshayani: { mr: 'देवशयनी (आषाढी)', en: 'Devshayani (Ashadhi)' }, 'shravana-putrada': { mr: 'पुत्रदा (श्रावण)', en: 'Putrada (Shravana)' },
  parivartini: { mr: 'परिवर्तिनी', en: 'Parivartini' }, papankusha: { mr: 'पाशांकुशा', en: 'Papankusha' },
  prabodhini: { mr: 'प्रबोधिनी (कार्तिकी)', en: 'Prabodhini (Kartiki)' }, mokshada: { mr: 'मोक्षदा', en: 'Mokshada' },
  'pausha-putrada': { mr: 'पुत्रदा (पौष)', en: 'Putrada (Pausha)' }, jaya: { mr: 'जया', en: 'Jaya' }, amalaki: { mr: 'आमलकी', en: 'Amalaki' },
  papmochani: { mr: 'पापमोचनी', en: 'Papmochani' }, varuthini: { mr: 'वरूथिनी', en: 'Varuthini' }, apara: { mr: 'अपरा', en: 'Apara' },
  yogini: { mr: 'योगिनी', en: 'Yogini' }, kamika: { mr: 'कामिका', en: 'Kamika' }, aja: { mr: 'अजा', en: 'Aja' },
  indira: { mr: 'इंदिरा', en: 'Indira' }, rama: { mr: 'रमा', en: 'Rama' }, utpanna: { mr: 'उत्पत्ती', en: 'Utpanna' },
  saphala: { mr: 'सफला', en: 'Saphala' }, shattila: { mr: 'षट्तिला', en: 'Shattila' }, vijaya: { mr: 'विजया', en: 'Vijaya' },
  padmini: { mr: 'पद्मिनी (अधिक)', en: 'Padmini (Adhik)' }, parama: { mr: 'परमा (अधिक)', en: 'Parama (Adhik)' },
};

export const CHOG: Record<string, { mr: string; en: string; c: 'g' | 'm' | 'b' }> = {
  Udveg: { mr: 'उद्वेग', en: 'Udveg', c: 'b' }, Char: { mr: 'चर', en: 'Char', c: 'm' }, Labh: { mr: 'लाभ', en: 'Labh', c: 'g' },
  Amrit: { mr: 'अमृत', en: 'Amrit', c: 'g' }, Kaal: { mr: 'काळ', en: 'Kaal', c: 'b' }, Shubh: { mr: 'शुभ', en: 'Shubh', c: 'g' }, Rog: { mr: 'रोग', en: 'Rog', c: 'b' },
};
/** Labels for muhurat keys from the generator. */
export const MUHURAT: Record<string, { mr: string; en: string }> = {
  sunrise: { mr: 'सूर्योदय', en: 'Sunrise' }, moonrise: { mr: 'चंद्रोदय', en: 'Moonrise' },
  madhyahna: { mr: 'मध्याह्न पूजा', en: 'Madhyahna puja' }, aparahna: { mr: 'अपराह्ण काळ', en: 'Aparahna' },
  purvahna: { mr: 'पूर्वाह्ण पूजा', en: 'Forenoon puja' }, pradosh: { mr: 'प्रदोष काळ', en: 'Pradosh kaal' },
  nishita: { mr: 'निशीथ काळ', en: 'Nishita kaal' }, abhyanga: { mr: 'अभ्यंगस्नान', en: 'Abhyanga snan' },
  ghatasthapana: { mr: 'घटस्थापना', en: 'Ghatasthapana' }, abhijit: { mr: 'अभिजित मुहूर्त', en: 'Abhijit muhurat' },
  vijay: { mr: 'विजय मुहूर्त', en: 'Vijay muhurat' }, punya: { mr: 'पुण्यकाळ', en: 'Punya kaal' },
  mahapunya: { mr: 'महापुण्यकाळ', en: 'Maha punya kaal' }, sankranti: { mr: 'संक्रमण क्षण', en: 'Sankranti moment' },
  parana: { mr: 'पारणे', en: 'Parana (breaking the fast)' }, 'harivasara-end': { mr: 'हरिवासर समाप्ती', en: 'Hari vasara ends' },
  rakhi: { mr: 'राखी बांधण्याची वेळ', en: 'Rakhi time' }, 'bhadra-end': { mr: 'भद्रा समाप्ती', en: 'Bhadra ends' },
  holika: { mr: 'होलिका दहन', en: 'Holika Dahan' },
  kutup: { mr: 'कुतुप मुहूर्त', en: 'Kutup muhurat' }, rohina: { mr: 'रौहिण मुहूर्त', en: 'Rohina muhurat' },
  'gauri-avahan': { mr: 'गौरी आवाहन (अनुराधा)', en: 'Gauri Avahan (Anuradha)' }, 'gauri-visarjan': { mr: 'गौरी विसर्जन (मूळ)', en: 'Gauri Visarjan (Mula)' }, 'holika-bhadra': { mr: 'होलिका दहन (प्रदोष, भद्रा असताना)', en: 'Holika Dahan (pradosh, during bhadra)' },
};
