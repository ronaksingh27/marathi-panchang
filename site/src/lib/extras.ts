import type { Lang } from './names';
import { EKADASHI } from './names';
import { FEST } from '../content/festivals';

/** Sanskrit subhashitas (ancient, public domain) with our own Marathi and English meanings. */
export const SUBHASHITA: { sa: string[]; mr: string; en: string }[] = [
  { sa: ['उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः ।', 'न हि सुप्तस्य सिंहस्य प्रविशन्ति मुखे मृगाः ॥'], mr: 'कामे प्रयत्नाने पूर्ण होतात, केवळ इच्छेने नाहीत. झोपलेल्या सिंहाच्या तोंडात हरीण आपोआप येत नाही.', en: 'Work gets done by effort, not by wishing. Deer do not walk into the mouth of a sleeping lion.' },
  { sa: ['विद्या ददाति विनयं विनयाद्याति पात्रताम् ।', 'पात्रत्वाद्धनमाप्नोति धनाद्धर्मं ततः सुखम् ॥'], mr: 'विद्या नम्रता देते, नम्रतेने योग्यता येते, योग्यतेने धन, धनाने धर्म आणि त्यातून सुख.', en: 'Learning brings humility, humility brings worth, worth brings wealth, wealth brings right action, and from that comes happiness.' },
  { sa: ['सत्यं ब्रूयात् प्रियं ब्रूयात् न ब्रूयात् सत्यमप्रियम् ।', 'प्रियं च नानृतं ब्रूयात् एष धर्मः सनातनः ॥'], mr: 'खरे बोलावे, गोड बोलावे; कटू सत्य टोचून बोलू नये आणि गोड वाटणारे खोटेही बोलू नये.', en: 'Speak the truth, speak it kindly; do not wound with a harsh truth, and do not tell a pleasing lie.' },
  { sa: ['अयं निजः परो वेति गणना लघुचेतसाम् ।', 'उदारचरितानां तु वसुधैव कुटुम्बकम् ॥'], mr: '"हा आपला, तो परका" असा हिशेब संकुचित मनाचे करतात; उदार माणसांसाठी सारे जग एक कुटुंब आहे.', en: '"This one is mine, that one a stranger" is how small minds count. To the generous, the whole world is one family.' },
  { sa: ['परोपकाराय फलन्ति वृक्षाः परोपकाराय वहन्ति नद्यः ।', 'परोपकाराय दुहन्ति गावः परोपकारार्थमिदं शरीरम् ॥'], mr: 'झाडे इतरांसाठी फळतात, नद्या इतरांसाठी वाहतात, गायी इतरांसाठी दूध देतात; हे शरीरही दुसऱ्यांच्या उपयोगी पडावे.', en: 'Trees bear fruit for others, rivers flow for others, cows give milk for others; this body too is for serving others.' },
  { sa: ['आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः ।', 'नास्त्युद्यमसमो बन्धुः कृत्वा यं नावसीदति ॥'], mr: 'आळस हा माणसाच्या शरीरातच राहणारा मोठा शत्रू; परिश्रमासारखा मित्र नाही, जो केल्याने माणूस कधी खचत नाही.', en: 'Laziness is the great enemy living in our own body; there is no friend like hard work, which never lets us sink.' },
  { sa: ['काकः कृष्णः पिकः कृष्णः को भेदः पिककाकयोः ।', 'वसन्तकाले सम्प्राप्ते काकः काकः पिकः पिकः ॥'], mr: 'कावळा काळा, कोकिळाही काळी; फरक कसा ओळखायचा? वसंत आला की कावळा कावळा ठरतो आणि कोकिळा कोकिळा.', en: 'The crow is black, the cuckoo is black; how to tell them apart? When spring comes, the crow is a crow and the cuckoo a cuckoo.' },
  { sa: ['जलबिन्दुनिपातेन क्रमशः पूर्यते घटः ।', 'स हेतुः सर्वविद्यानां धर्मस्य च धनस्य च ॥'], mr: 'थेंबाथेंबाने घडा भरतो; विद्या, धर्म आणि धन मिळवण्याचेही हेच सूत्र आहे.', en: 'A pot fills drop by drop; the same is true of learning, virtue and wealth.' },
  { sa: ['सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः ।', 'सर्वे भद्राणि पश्यन्तु मा कश्चिद् दुःखभाग्भवेत् ॥'], mr: 'सर्व सुखी होवोत, सर्व निरोगी राहोत, सर्वांना चांगले दिसो, कोणाच्याही वाट्याला दुःख न येवो.', en: 'May all be happy, may all be free of illness, may all see what is good, may no one suffer.' },
  { sa: ['प्रियवाक्यप्रदानेन सर्वे तुष्यन्ति जन्तवः ।', 'तस्मात्तदेव वक्तव्यं वचने का दरिद्रता ॥'], mr: 'गोड शब्दांनी सर्व प्राणी संतुष्ट होतात; मग गोडच बोलावे, शब्दांची कसली कंजुषी?', en: 'Kind words please every creature, so speak kindly; why be miserly with words?' },
  { sa: ['न चोरहार्यं न च राजहार्यं न भ्रातृभाज्यं न च भारकारि ।', 'व्यये कृते वर्धत एव नित्यं विद्याधनं सर्वधनप्रधानम् ॥'], mr: 'चोर चोरू शकत नाही, राजा हिरावू शकत नाही, भावांत वाटणी होत नाही, ओझे होत नाही; खर्च केल्याने वाढते, असे विद्याधन सर्वश्रेष्ठ.', en: 'Thieves cannot steal it, kings cannot seize it, brothers cannot divide it, it is no burden, and it grows as you spend it: learning is the greatest wealth.' },
  { sa: ['पुस्तकस्था तु या विद्या परहस्तगतं धनम् ।', 'कार्यकाले समुत्पन्ने न सा विद्या न तद्धनम् ॥'], mr: 'पुस्तकातच राहिलेली विद्या आणि दुसऱ्याच्या हाती गेलेले धन, गरजेच्या वेळी कामी येत नाहीत.', en: 'Knowledge left in books and money in another\'s hands are of no use when the moment comes.' },
];

export function subhashitaFor(iso: string) {
  const n = Math.floor(Date.parse(iso + 'T00:00:00Z') / 864e5);
  return SUBHASHITA[n % SUBHASHITA.length];
}

/** Monthly observances from the tithi at sunrise (no predictions, only what the day is). */
export function vratFor(tithiAtSunrise: number, l: Lang): string | null {
  // The other monthly vrats (Ekadashi, Pradosh, Vinayaki, Sankashti, Shivratri, Purnima, Amavasya) come from their own rules.
  const m: Record<number, [string, string]> = { 7: ['दुर्गाष्टमी', 'Durgashtami'], 22: ['कालाष्टमी', 'Kalashtami'] };
  const v = m[tithiAtSunrise]; return v ? (l === 'mr' ? v[0] : v[1]) : null;
}

/** Display name and link for a festival slug used in day data. */
export function festLabel(slug: string, l: Lang): { name: string; path: string | null } {
  if (slug.startsWith('ekadashi:')) {
    const n = slug.slice(9); return { name: `${EKADASHI[n]?.[l] ?? n} ${l === 'mr' ? 'एकादशी' : 'Ekadashi'}`, path: '/ekadashi-2027/' };
  }
  if (slug === 'sankashti') return { name: l === 'mr' ? 'संकष्टी चतुर्थी' : 'Sankashti Chaturthi', path: '/sankashti-2027/' };
  const M: Record<string, [string, string, string]> = {
    pradosh: ['प्रदोष', 'Pradosh', '/vrat-2027/'], vinayaki: ['विनायक चतुर्थी', 'Vinayaka Chaturthi', '/vrat-2027/'],
    'masik-shivratri': ['मासिक शिवरात्री', 'Masik Shivratri', '/vrat-2027/'], shraddha: ['श्राद्ध (पितृपक्ष)', 'Shraddha (Pitru Paksha)', '/pitru-paksha-2027/'],
    'shravan-somvar': ['श्रावणी सोमवार', 'Shravan Somvar', '/vrat-2027/'], mangalagaur: ['मंगळागौर', 'Mangalagaur', '/vrat-2027/'],
  };
  if (M[slug]) return { name: l === 'mr' ? M[slug][0] : M[slug][1], path: M[slug][2] };
  if (slug === 'purnima') return { name: l === 'mr' ? 'पौर्णिमा' : 'Purnima', path: '/purnima-amavasya-2027/' };
  if (slug === 'amavasya') return { name: l === 'mr' ? 'अमावास्या' : 'Amavasya', path: '/purnima-amavasya-2027/' };
  const f = FEST[slug]; if (f) return { name: f[l].name, path: `/festivals/${slug}-2027/` };
  return { name: slug, path: null };
}
/** Major festivals first, then lists. */
export function sortFest(f: string[]) {
  const rank = (s: string) => (FEST[s] ? 0 : s.startsWith('ekadashi') ? 1 : s === 'sankashti' ? 2 : s === 'purnima' || s === 'amavasya' ? 4 : 3);
  return [...new Set(f)].sort((a, b) => rank(a) - rank(b));
}
