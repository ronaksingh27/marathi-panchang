// Original write-ups. The "why this date" paragraph is generated from computed data on each page.
export interface FestText {
  mr: { name: string; short: string; body: string[]; faq: [string, string][] };
  en: { name: string; short: string; body: string[]; faq: [string, string][] };
  related?: 'ekadashi' | 'purnima' | 'sankashti';
}

export const FEST: Record<string, FestText> = {
  'makar-sankranti': {
    mr: {
      name: 'मकर संक्रांत', short: 'सूर्याचा मकर राशीत प्रवेश; तिळगुळाचा सण.',
      body: [
        'सूर्य धनु राशीतून मकर राशीत प्रवेश करतो तो क्षण म्हणजे मकर संक्रमण. हा सण चंद्रावर नव्हे तर सूर्यावर ठरतो, म्हणून दरवर्षी तो जवळपास 14 किंवा 15 जानेवारीलाच येतो. या दिवसापासून उत्तरायणाचा पुण्यकाळ मानला जातो.',
        'महाराष्ट्रात संक्रांत म्हणजे तिळगुळाचा सण. "तिळगूळ घ्या, गोड गोड बोला" म्हणत एकमेकांना तिळगूळ दिला जातो. सुवासिनी हळदीकुंकू करतात, सुगडांत गाजर, बोरे, ऊस, हरभरा भरून वाण देतात. नवविवाहितांचे पहिले संक्रांत आणि लहान मुलांचे बोरन्हाण घरोघरी साजरे होते. आदल्या दिवशी भोगी आणि दुसऱ्या दिवशी किंक्रांत असते.',
        'पुण्यकाळात स्नान, दान आणि सूर्याला अर्घ्य देण्याची प्रथा आहे. संक्रमणाचा क्षण सूर्यास्तानंतर आल्यास पुण्यकाळ दुसऱ्या दिवशी सूर्योदयापासून धरतात.',
      ],
      faq: [
        ['2027 मध्ये मकर संक्रांत कोणत्या दिवशी आहे?', 'सूर्य 14 जानेवारी 2027 ला रात्री मकर राशीत जातो. हा क्षण सूर्यास्तानंतर असल्याने संक्रांतीचा पुण्यकाळ 15 जानेवारीला सूर्योदयापासून आहे.'],
        ['महापुण्यकाळ म्हणजे काय?', 'पुण्यकाळाच्या सुरुवातीच्या पाच घटिका (सुमारे दोन तास) म्हणजे महापुण्यकाळ. स्नान-दानासाठी हा भाग विशेष मानतात.'],
      ],
    },
    en: {
      name: 'Makar Sankranti', short: 'The Sun enters Makara (Capricorn); the festival of til-gul.',
      body: [
        'Makar Sankranti marks the moment the Sun moves from Dhanu into Makara in the sidereal zodiac. Because it follows the Sun rather than the Moon, it lands on 14 or 15 January almost every year, and it opens the auspicious half-year of Uttarayana.',
        'In Maharashtra it is the festival of til-gul. People hand each other sesame-and-jaggery sweets with the words "til-gul ghya, god god bola" (take til-gul, speak sweetly). Married women hold haldi-kunku gatherings and exchange vaan in small clay pots filled with carrots, ber, sugarcane and gram. A bride\'s first Sankranti and the bornhaan of small children are celebrated at home. Bhogi falls the day before and Kinkrant the day after.',
        'Bathing, giving and offering water to the Sun are done in the punya kaal. When the Sun enters Makara after sunset, the punya kaal moves to the next day from sunrise.',
      ],
      faq: [
        ['When is Makar Sankranti in 2027?', 'The Sun enters Makara on the night of 14 January 2027. Since that is after sunset, the punya kaal is on 15 January from sunrise.'],
        ['What is maha punya kaal?', 'The first five ghatis (about two hours) of the punya kaal. It is considered the best part for bathing and giving.'],
      ],
    },
  },
  'gudi-padwa': {
    mr: {
      name: 'गुढीपाडवा', short: 'चैत्र शुद्ध प्रतिपदा; मराठी नववर्ष आणि नवीन शके.',
      body: [
        'चैत्र शुद्ध प्रतिपदा हा मराठी नववर्षाचा पहिला दिवस. याच दिवशी नवीन शालिवाहन शके सुरू होते. साडेतीन मुहूर्तांपैकी एक पूर्ण मुहूर्त म्हणून गुढीपाडवा मानला जातो, त्यामुळे नवी खरेदी, गृहप्रवेश किंवा नवा व्यवसाय सुरू करण्यासाठी हा दिवस निवडला जातो.',
        'सकाळी अभ्यंगस्नान करून दारात किंवा गच्चीवर गुढी उभारतात. वेळूच्या काठीवर रेशमी वस्त्र, कडुलिंबाची डहाळी, आंब्याची पाने, फुलांचा हार आणि साखरेची माळ बांधून त्यावर तांब्या किंवा चांदीचा गडू उपडा ठेवतात. कडुलिंब, गूळ, चिंच आणि जिरे घालून केलेली चटणी खाण्याची प्रथा आहे. घरोघरी श्रीखंड-पुरी होते आणि अनेक शहरांत नववर्ष स्वागतयात्रा निघते.',
        'गुढी सूर्योदयानंतर उभारून सूर्यास्ताच्या आधी उतरवतात.',
      ],
      faq: [
        ['गुढीपाडवा 2027 कधी आहे?', 'या पानावरील तक्त्यात दिलेल्या तारखेला, त्या दिवशी सूर्योदयाला चैत्र शुद्ध प्रतिपदा असते.'],
        ['2027 च्या पाडव्याला कोणते शके सुरू होते?', 'शालिवाहन शके 1949 आणि प्लवंग नाम संवत्सर.'],
      ],
    },
    en: {
      name: 'Gudi Padwa', short: 'Chaitra Shukla Pratipada; the Marathi new year and the new Shaka year.',
      body: [
        'Gudi Padwa, Chaitra Shukla Pratipada, is the first day of the Marathi year and the day the new Shalivahana Shaka year begins. It is one of the three and a half most auspicious days of the year, so families choose it for purchases, moving into a new home or starting a business.',
        'After an early oil bath, people raise a gudi at the door or on the terrace: a bamboo staff dressed in silk cloth, neem twigs, mango leaves, a garland and a string of sugar candy, topped with an upturned copper or silver pot. A paste of neem leaves, jaggery, tamarind and cumin is eaten for health. Shrikhand-puri is the usual meal, and many towns hold new-year processions.',
        'The gudi is raised after sunrise and taken down before sunset.',
      ],
      faq: [
        ['When is Gudi Padwa in 2027?', 'On the date in the table on this page, when Chaitra Shukla Pratipada holds at sunrise.'],
        ['Which Shaka year begins at Gudi Padwa 2027?', 'Shalivahana Shaka 1949, the samvatsara named Plavanga.'],
      ],
    },
  },
  'ram-navami': {
    mr: {
      name: 'श्रीराम नवमी', short: 'चैत्र शुद्ध नवमी; दुपारच्या वेळी श्रीरामजन्म.',
      body: [
        'चैत्र शुद्ध नवमीला दुपारी, मध्याह्नाच्या वेळी श्रीरामांचा जन्म झाला अशी परंपरा आहे. म्हणून ज्या दिवशी नवमी मध्याह्न काळात असते, तोच रामनवमीचा दिवस ठरतो.',
        'महाराष्ट्रातील राममंदिरांत गुढीपाडव्यापासून नऊ दिवस रामजन्मोत्सव चालतो, रामायणावर कीर्तन-प्रवचन होते. नवमीला दुपारी बारा वाजता पाळणा हलवून "राम जन्मला ग सखी" अशी गीते म्हणतात, गुलाल-फुले उधळतात आणि सुंठवडा प्रसाद म्हणून वाटतात. नाशिकचे काळाराम मंदिर आणि अनेक गावांतील रथयात्रा प्रसिद्ध आहेत.',
        'अनेक घरांत या दिवशी उपवास करून रामनामाचा जप करतात.',
      ],
      faq: [
        ['रामनवमी पूजेची वेळ कोणती?', 'नवमी तिथी असताना मध्याह्न काळ. प्रत्येक शहराची वेळ तक्त्यात दिली आहे.'],
        ['मध्याह्न म्हणजे नेमके कोणते?', 'सूर्योदय ते सूर्यास्त या दिनमानाचे पाच भाग केल्यावर तिसरा भाग म्हणजे मध्याह्न.'],
      ],
    },
    en: {
      name: 'Ram Navami', short: 'Chaitra Shukla Navami; Shri Ram\'s birth at midday.',
      body: [
        'Tradition holds that Shri Ram was born at midday on Chaitra Shukla Navami. So Ram Navami is the day on which Navami covers the madhyahna, the middle part of the day.',
        'Ram temples in Maharashtra hold a nine-day janmotsav from Gudi Padwa, with kirtans and talks on the Ramayana. At noon on Navami a cradle is rocked, birth songs are sung, flowers and gulal are thrown, and sunthavada (dry ginger and sugar) is given as prasad. The Kalaram temple in Nashik and village chariot processions are well known.',
        'Many households fast on this day and chant Ram\'s name.',
      ],
      faq: [
        ['What is the Ram Navami puja time?', 'The madhyahna while Navami lasts. The table gives it for each city.'],
        ['What exactly is madhyahna?', 'Divide the day from sunrise to sunset into five equal parts; madhyahna is the third.'],
      ],
    },
  },
  'hanuman-jayanti': {
    mr: {
      name: 'हनुमान जयंती', short: 'चैत्र पौर्णिमा; सूर्योदयाला हनुमान जन्मोत्सव.',
      body: [
        'महाराष्ट्रात हनुमान जयंती चैत्र पौर्णिमेला साजरी होते. मारुतीरायांचा जन्म सूर्योदयाच्या वेळी झाला अशी श्रद्धा असल्याने मंदिरांत पहाटेपासून जन्मोत्सव सुरू होतो आणि सूर्योदयाला पाळणा होतो.',
        'गावोगावच्या मारुती मंदिरांत भजन, हनुमान चालीसा आणि मारुती स्तोत्राचे पठण होते. शेंदूर, तेल, रुईच्या पानांची माळ आणि नारळ अर्पण करतात. सुंठवडा आणि फुटाण्यांचा प्रसाद वाटतात. समर्थ रामदासांनी स्थापन केलेल्या अकरा मारुतींच्या मंदिरांना या दिवशी विशेष गर्दी असते.',
        'देशाच्या काही भागांत हनुमान जयंती वेगळ्या दिवशी (कार्तिकात) साजरी होते; हे पान महाराष्ट्राच्या परंपरेनुसार आहे.',
      ],
      faq: [
        ['हनुमान जयंती 2027 कधी आहे?', 'ज्या दिवशी सूर्योदयाला चैत्र पौर्णिमा असते त्या दिवशी; तारीख व सूर्योदय तक्त्यात आहेत.'],
        ['जन्मोत्सव कोणत्या वेळी करतात?', 'सूर्योदयाच्या वेळी. आपल्या शहराचा सूर्योदय तक्त्यात पहा.'],
      ],
    },
    en: {
      name: 'Hanuman Jayanti', short: 'Chaitra Purnima; Hanuman\'s birth celebrated at sunrise.',
      body: [
        'In Maharashtra, Hanuman Jayanti falls on Chaitra Purnima. Hanuman is believed to have been born at sunrise, so temples start the celebration before dawn and rock the cradle as the Sun rises.',
        'Maruti temples hold bhajans and recitations of the Hanuman Chalisa and Maruti Stotra. Devotees offer shendur, oil, garlands of rui leaves and coconuts, and receive sunthavada and roasted gram as prasad. The eleven Maruti temples founded by Samarth Ramdas draw large crowds.',
        'Some regions of India keep Hanuman Jayanti on another day (in Kartika); this page follows Maharashtra\'s custom.',
      ],
      faq: [
        ['When is Hanuman Jayanti 2027?', 'On the day Chaitra Purnima holds at sunrise; the date and sunrise are in the table.'],
        ['At what time is the birth celebrated?', 'At sunrise. See your city\'s sunrise in the table.'],
      ],
    },
  },
  'akshaya-tritiya': {
    mr: {
      name: 'अक्षय्य तृतीया', short: 'वैशाख शुद्ध तृतीया; साडेतीन मुहूर्तांपैकी एक.',
      body: [
        'वैशाख शुद्ध तृतीयेला केलेले दान, जप आणि शुभ कार्य "अक्षय्य" म्हणजे कधीही क्षय न पावणारे फळ देते अशी श्रद्धा आहे. साडेतीन मुहूर्तांपैकी हा एक पूर्ण मुहूर्त असल्याने सोने खरेदी, नवीन वस्तू, वास्तुशांती यांसाठी लोक हा दिवस निवडतात.',
        'महाराष्ट्रात या दिवशी पितरांसाठी उदकुंभ दान करतात: पाण्याने भरलेला माठ, त्यावर आंबे किंवा खरबूज ठेवून दान देतात. उन्हाळ्यात पाण्याचे दान विशेष मानले जाते. चैत्र गौरीचे हळदीकुंकू याच काळात संपते, आणि आंब्याचा नैवेद्य दाखवून आमरस खाण्यास सुरुवात करणारी घरेही आहेत.',
        'पूजा सकाळी पूर्वाह्ण काळात, तृतीया असताना करतात.',
      ],
      faq: [
        ['अक्षय्य तृतीयेचा पूजा मुहूर्त कोणता?', 'तृतीया तिथी असताना सकाळचा पूर्वाह्ण काळ (सूर्योदय ते दिनमानाचा मध्य).'],
        ['या दिवशी दिवसभर मुहूर्त असतो का?', 'परंपरेनुसार हा संपूर्ण शुभ दिवस मानतात; तरीही पूजेसाठी पूर्वाह्ण काळ उत्तम.'],
      ],
    },
    en: {
      name: 'Akshaya Tritiya', short: 'Vaishakha Shukla Tritiya; one of the most auspicious days.',
      body: [
        'Giving, prayer and new beginnings on Vaishakha Shukla Tritiya are believed to bring results that never diminish, which is what akshaya means. As one of the three and a half great muhurats of the year, it is a favourite day for buying gold, new purchases and house ceremonies.',
        'In Maharashtra families offer udakumbha daan for their ancestors: an earthen pot of water topped with mangoes or melon, given away in the heat of summer. The Chaitra Gauri haldi-kunku season ends around now, and some homes first offer mangoes to the gods and only then start eating aamras.',
        'The puja is done in the forenoon while Tritiya lasts.',
      ],
      faq: [
        ['What is the Akshaya Tritiya puja muhurat?', 'The forenoon (sunrise to mid-day) while Tritiya lasts.'],
        ['Is the whole day auspicious?', 'By tradition yes; the forenoon is still preferred for the puja.'],
      ],
    },
  },
  'ashadhi-ekadashi': {
    related: 'ekadashi',
    mr: {
      name: 'आषाढी एकादशी', short: 'आषाढ शुद्ध एकादशी (देवशयनी); पंढरपूरची वारी.',
      body: [
        'आषाढ शुद्ध एकादशी ही देवशयनी एकादशी. या दिवशी भगवान विष्णू योगनिद्रेत जातात आणि चातुर्मास सुरू होतो अशी श्रद्धा आहे. महाराष्ट्रात ही एकादशी म्हणजे पंढरपूरच्या विठ्ठलाची सर्वात मोठी यात्रा.',
        'आळंदीहून संत ज्ञानेश्वरांची आणि देहूहून संत तुकारामांची पालखी तीन आठवडे पायी चालत पंढरपूरला पोहोचते. लाखो वारकरी "ज्ञानोबा माऊली तुकाराम" म्हणत, टाळ-मृदंगाच्या गजरात चालतात. रिंगण, धावा आणि चंद्रभागेतील स्नान हे वारीचे क्षण. घरोघरी उपवास करून साबुदाणा, भगर, शेंगदाण्याचे पदार्थ केले जातात.',
        'उपवास दुसऱ्या दिवशी द्वादशीला पारण्याच्या वेळेत सोडतात.',
      ],
      faq: [
        ['आषाढी एकादशीचे पारणे कधी करावे?', 'दुसऱ्या दिवशी, हरिवासर संपल्यानंतर आणि द्वादशी असताना; प्रत्येक शहराची वेळ तक्त्यात आहे.'],
        ['एकादशी दोन दिवस असल्यास कोणता दिवस?', 'या संकेतस्थळावर स्मार्त पद्धतीने पहिला दिवस दाखवतो. वारकरी संप्रदाय काही वर्षी दुसरा दिवस पाळतो; आपल्या परंपरेनुसार ठरवा.'],
      ],
    },
    en: {
      name: 'Ashadhi Ekadashi', short: 'Ashadha Shukla Ekadashi (Devshayani); the Pandharpur wari.',
      body: [
        'Ashadha Shukla Ekadashi is Devshayani Ekadashi, when Vishnu is believed to enter his yogic sleep and the four months of Chaturmas begin. In Maharashtra it is above all the great pilgrimage to Vitthal at Pandharpur.',
        'The palkhis of Sant Dnyaneshwar from Alandi and Sant Tukaram from Dehu walk for about three weeks to reach Pandharpur. Lakhs of varkaris walk with them to the sound of taal and mridang, chanting "Dnyanoba Mauli Tukaram". The ringan, the dhava and the bath in the Chandrabhaga are high points. At home people fast and eat sabudana, bhagar and groundnut dishes.',
        'The fast is broken the next day, on Dwadashi, within the parana time.',
      ],
      faq: [
        ['When should the Ashadhi Ekadashi fast be broken?', 'The next day, after hari vasara ends and while Dwadashi lasts; the table gives each city\'s parana time.'],
        ['Which day if Ekadashi spans two days?', 'This site shows the first day (the smarta rule). The varkari tradition sometimes keeps the second day; follow your family\'s custom.'],
      ],
    },
  },
  'guru-purnima': {
    related: 'purnima',
    mr: {
      name: 'गुरुपौर्णिमा', short: 'आषाढ पौर्णिमा; व्यासपूजा आणि गुरुवंदन.',
      body: [
        'आषाढ पौर्णिमेला महर्षी व्यासांचे पूजन होते, म्हणून या दिवसाला व्यासपौर्णिमा असेही म्हणतात. ज्ञान देणाऱ्या प्रत्येक गुरूप्रति कृतज्ञता व्यक्त करण्याचा हा दिवस.',
        'महाराष्ट्रात शाळा-महाविद्यालयांत विद्यार्थी शिक्षकांना वंदन करतात. संगीत, नृत्य आणि कुस्ती यांसारख्या पारंपरिक शिष्य परंपरांमध्ये गुरूंचे पूजन होते. शिर्डीचे साईबाबा, शेगावचे गजानन महाराज, गोंदवलेकर महाराज यांच्या मठांत आणि दत्त मंदिरांत मोठे उत्सव भरतात. अनेक जण आपल्या आध्यात्मिक गुरूंच्या पादुकांचे पूजन करतात.',
        'वारी संपल्यानंतर येणारी ही पौर्णिमा चातुर्मासातील पहिली पौर्णिमा असते.',
      ],
      faq: [
        ['गुरुपौर्णिमा 2027 कधी आहे?', 'ज्या दिवशी सूर्योदयाला आषाढ पौर्णिमा असते; तारीख तक्त्यात आहे.'],
        ['पौर्णिमा तिथी किती वेळ आहे?', 'तिथीची सुरुवात आणि समाप्ती या पानावर प्रत्येक शहरासाठी दिली आहे.'],
      ],
    },
    en: {
      name: 'Guru Purnima', short: 'Ashadha Purnima; Vyasa puja and honouring teachers.',
      body: [
        'Ashadha Purnima honours the sage Vyasa, which is why it is also called Vyasa Purnima. It is a day to thank every teacher who has given us knowledge.',
        'In Maharashtra students greet their teachers in schools and colleges, and the classical lineages of music, dance and wrestling worship their gurus. Large festivals are held at the maths of Sai Baba of Shirdi, Gajanan Maharaj of Shegaon and Gondavalekar Maharaj, and at Datta temples. Many people worship the padukas of their spiritual teacher.',
        'Coming just after the wari, it is the first full moon of Chaturmas.',
      ],
      faq: [
        ['When is Guru Purnima 2027?', 'On the day Ashadha Purnima holds at sunrise; the date is in the table.'],
        ['How long does the Purnima tithi last?', 'Its start and end are given for each city on this page.'],
      ],
    },
  },
  'nag-panchami': {
    mr: {
      name: 'नागपंचमी', short: 'श्रावण शुद्ध पंचमी; नागदेवतेचे पूजन.',
      body: [
        'श्रावण शुद्ध पंचमीला नागदेवतेचे पूजन होते. पावसाळ्यात शेतात आणि घराजवळ दिसणाऱ्या सापांविषयी आदर व्यक्त करणारा हा शेतकरी समाजाचा सण आहे.',
        'घरात पाटावर किंवा भिंतीवर चंदन-हळदीने नागाचे चित्र काढून त्याला दूध, लाह्या, दुर्वा आणि फुले अर्पण करतात. या दिवशी जमीन नांगरत नाहीत, भाजी चिरत नाहीत आणि तवा वापरत नाहीत अशी प्रथा अनेक घरांत आहे; त्यामुळे उकडीचे पदार्थ, पुरणाचे दिंड किंवा पातोळ्या केल्या जातात. मुली झिम्मा-फुगडी खेळतात, झाडांना झोके बांधतात आणि नागपंचमीची गाणी म्हणतात.',
        'जिवंत सापांना दूध पाजणे सापांसाठी हानिकारक असल्याने आज बहुतेक घरे केवळ प्रतिमेचे पूजन करतात.',
      ],
      faq: [
        ['नागपंचमी 2027 कोणत्या दिवशी?', 'सूर्योदयाला श्रावण शुद्ध पंचमी असलेल्या दिवशी; तारीख तक्त्यात आहे.'],
        ['या दिवशी तळलेले पदार्थ का करत नाहीत?', 'तवा आणि चाकू न वापरण्याच्या परंपरेमुळे उकडीचे पदार्थ केले जातात.'],
      ],
    },
    en: {
      name: 'Nag Panchami', short: 'Shravana Shukla Panchami; worship of the serpent deity.',
      body: [
        'On Shravana Shukla Panchami the serpent deity is worshipped. It is a farming festival that shows respect for the snakes seen in fields and around homes in the rains.',
        'At home an image of a cobra is drawn with sandalwood or turmeric on a low stool or a wall, and offered milk, puffed rice, durva grass and flowers. Many families do not plough, chop vegetables or use the tava that day, so steamed dishes such as puranache dinde and patolya are made. Girls play zimma and fugdi, swings are tied to trees, and Nag Panchami songs are sung.',
        'Feeding milk to live snakes harms them, so most homes today worship only the image.',
      ],
      faq: [
        ['When is Nag Panchami 2027?', 'On the day Shravana Shukla Panchami holds at sunrise; the date is in the table.'],
        ['Why are fried foods avoided?', 'The custom of not using the tava or knife that day leads to steamed dishes.'],
      ],
    },
  },
  'raksha-bandhan': {
    related: 'purnima',
    mr: {
      name: 'रक्षाबंधन आणि नारळी पौर्णिमा', short: 'श्रावण पौर्णिमा; राखी आणि समुद्राला नारळ.',
      body: [
        'श्रावण पौर्णिमेला बहीण भावाच्या मनगटावर राखी बांधते आणि भाऊ तिच्या रक्षणाचे वचन देतो. महाराष्ट्राच्या किनारपट्टीवर हीच पौर्णिमा नारळी पौर्णिमा म्हणून साजरी होते: कोळी बांधव समुद्राची पूजा करून सोन्याचा मुलामा दिलेला नारळ अर्पण करतात आणि पावसाळ्यानंतर मासेमारीला सुरुवात करतात.',
        'घरोघरी नारळीभात आणि नारळाच्या वड्या होतात. याच दिवशी ब्राह्मण श्रावणी करून नवे जानवे धारण करतात.',
        'राखी भद्रा काळात बांधत नाहीत. पौर्णिमा असताना आणि भद्रा संपल्यानंतरची वेळ योग्य मानली जाते. पहिल्या दिवशी संपूर्ण दिवस भद्रा असेल आणि दुसऱ्या दिवशी सूर्योदयानंतर तीन मुहूर्तांहून अधिक पौर्णिमा असेल, तर राखी दुसऱ्या दिवशी सकाळी बांधतात.',
      ],
      faq: [
        ['2027 मध्ये राखी कधी बांधावी?', 'पौर्णिमा संपेपर्यंत, भद्रा टाळून; प्रत्येक शहराची नेमकी वेळ तक्त्यात आहे.'],
        ['भद्रा म्हणजे काय?', 'विष्टी करणाचा काळ. शुभ कार्यासाठी तो टाळला जातो.'],
        ['नारळी पौर्णिमा आणि रक्षाबंधन एकाच दिवशी का?', 'दोन्ही श्रावण पौर्णिमेला येतात; किनारपट्टीवर समुद्रपूजा आणि घरी राखी असे दोन्ही होते.'],
      ],
    },
    en: {
      name: 'Raksha Bandhan and Narali Purnima', short: 'Shravana Purnima; rakhi, and a coconut for the sea.',
      body: [
        'On Shravana Purnima a sister ties a rakhi on her brother\'s wrist and he promises to protect her. On Maharashtra\'s coast the same full moon is Narali Purnima: the Koli community worships the sea, offers it a gilded coconut, and starts fishing again after the monsoon.',
        'Homes make naralibhat (sweet coconut rice) and coconut burfi. Brahmin families perform Shravani and put on a new sacred thread the same day.',
        'Rakhi is not tied during bhadra. The right time is while Purnima lasts and after bhadra ends. If bhadra covers the whole first day and Purnima holds for more than three muhurtas after the next sunrise, the rakhi is tied the next morning.',
      ],
      faq: [
        ['When should rakhi be tied in 2027?', 'Before Purnima ends and outside bhadra; the table gives each city\'s exact time.'],
        ['What is bhadra?', 'The period of Vishti karana, avoided for auspicious work.'],
        ['Why are Narali Purnima and Raksha Bandhan on the same day?', 'Both fall on Shravana Purnima: the sea is worshipped on the coast and rakhi is tied at home.'],
      ],
    },
  },
  'krishna-janmashtami': {
    mr: {
      name: 'गोकुळाष्टमी (श्रीकृष्ण जन्माष्टमी)', short: 'श्रावण वद्य अष्टमी; मध्यरात्री कृष्णजन्म, दुसऱ्या दिवशी दहीहंडी.',
      body: [
        'श्रीकृष्णांचा जन्म अष्टमी तिथीला, रोहिणी नक्षत्रावर, मध्यरात्री झाला. अमांत पद्धतीत ही श्रावण वद्य अष्टमी येते. म्हणून ज्या रात्री निशीथ काळात अष्टमी असते तो दिवस निवडतात; सूर्योदयाला अष्टमी असलेल्या दिवशी मध्यरात्री रोहिणी नक्षत्र असेल तर त्या दिवसाला प्राधान्य देतात.',
        'दिवसभर उपवास करून रात्री बारा वाजता कृष्णजन्म, पाळणा आणि आरती होते. मंदिरांत रात्रभर भजन-कीर्तन चालते. दुसऱ्या दिवशी गोपाळकाला: पोहे, दही, लोणचे, लाह्या एकत्र करून काल्याचा प्रसाद वाटला जातो. मुंबई-ठाण्यात गोविंदा पथके मानवी मनोरे रचून दहीहंडी फोडतात.',
      ],
      faq: [
        ['गोकुळाष्टमीची पूजा कोणत्या वेळी?', 'निशीथ काळात (मध्यरात्रीचा सुमारे 45 मिनिटांचा काळ); वेळ तक्त्यात आहे.'],
        ['दहीहंडी कोणत्या दिवशी?', 'जन्माष्टमीच्या दुसऱ्या दिवशी, गोपाळकाल्याला.'],
      ],
    },
    en: {
      name: 'Gokulashtami (Krishna Janmashtami)', short: 'Shravana Krishna Ashtami; Krishna\'s midnight birth, Dahi Handi the next day.',
      body: [
        'Krishna was born at midnight on Ashtami in the Rohini nakshatra. In the amanta calendar this is Shravana Krishna Ashtami. The day chosen is the one whose midnight (nishita) falls in Ashtami; if the day with Ashtami at sunrise has Rohini at midnight, that day is preferred.',
        'People fast all day, and at midnight celebrate the birth with a cradle and aarti. Temples hold bhajans and kirtans through the night. The next day is Gopalkala, when a mix of poha, curd, pickle and puffed rice is shared as prasad, and in Mumbai and Thane govinda teams build human towers to break the dahi handi.',
      ],
      faq: [
        ['When is the Janmashtami puja?', 'In nishita kaal, the roughly 45 minutes around midnight; times are in the table.'],
        ['When is Dahi Handi?', 'The day after Janmashtami, on Gopalkala.'],
      ],
    },
  },
  'ganesh-chaturthi': {
    mr: {
      name: 'श्री गणेश चतुर्थी', short: 'भाद्रपद शुद्ध चतुर्थी; गणपती बाप्पांचे आगमन.',
      body: [
        'भाद्रपद शुद्ध चतुर्थीला गणेशाचा जन्म मध्याह्नाच्या वेळी झाला अशी परंपरा आहे. म्हणून चतुर्थी ज्या दिवशी मध्याह्न काळात असते त्या दिवशी गणपतीची प्राणप्रतिष्ठा करतात.',
        'महाराष्ट्राचा हा सर्वात मोठा सण. घरोघरी दीड, पाच, सात किंवा दहा दिवसांचा गणपती बसतो; उकडीचे मोदक, आरत्या आणि सजावट यांनी घर भरून जाते. लोकमान्य टिळकांनी सुरू केलेल्या सार्वजनिक गणेशोत्सवात मंडळे देखावे उभारतात. पुण्यातील मानाचे गणपती आणि मुंबईतील मोठी मंडळे पाहण्यासाठी गर्दी होते. तिसऱ्या दिवशी गौरी आगमन होते.',
        'या रात्री चंद्रदर्शन टाळावे अशी प्रथा आहे.',
      ],
      faq: [
        ['गणपती स्थापनेचा मुहूर्त कोणता?', 'चतुर्थी असताना मध्याह्न काळ; प्रत्येक शहराची वेळ तक्त्यात दिली आहे.'],
        ['या मुहूर्ताबाहेर स्थापना करता येते का?', 'मध्याह्न काळ सर्वोत्तम मानतात; चतुर्थी असेपर्यंत स्थापना करण्याची अनेक घरांत प्रथा आहे.'],
      ],
    },
    en: {
      name: 'Ganesh Chaturthi', short: 'Bhadrapada Shukla Chaturthi; Ganpati Bappa arrives.',
      body: [
        'Ganesha is said to have been born at midday on Bhadrapada Shukla Chaturthi, so the idol is installed on the day Chaturthi covers the madhyahna.',
        'It is Maharashtra\'s biggest festival. Homes keep Ganpati for one and a half, five, seven or ten days, with ukadiche modak, aartis and decorations. The public festival begun by Lokmanya Tilak fills streets with mandal pandals; crowds visit Pune\'s manache Ganpati and Mumbai\'s big mandals. Gauri arrives on the third day.',
        'By custom, people avoid looking at the Moon that night.',
      ],
      faq: [
        ['What is the Ganpati sthapana muhurat?', 'The madhyahna while Chaturthi lasts; the table gives it for each city.'],
        ['Can the idol be installed outside this window?', 'Madhyahna is considered best; many homes install any time while Chaturthi lasts.'],
      ],
    },
  },
  'anant-chaturdashi': {
    mr: {
      name: 'अनंत चतुर्दशी', short: 'भाद्रपद शुद्ध चतुर्दशी; गणेश विसर्जन आणि अनंत व्रत.',
      body: [
        'भाद्रपद शुद्ध चतुर्दशी हा दहा दिवसांच्या गणेशोत्सवाचा शेवटचा दिवस. सार्वजनिक मंडळांचे आणि दहा दिवसांच्या घरगुती गणपतींचे विसर्जन याच दिवशी होते.',
        'पुण्यात मानाच्या पाच गणपतींच्या पारंपरिक क्रमाने मिरवणूक निघते आणि ती दुसऱ्या दिवशी सकाळपर्यंत चालते. मुंबईत लालबागपासून गिरगाव चौपाटीपर्यंत लाखो लोक सहभागी होतात. "गणपती बाप्पा मोरया, पुढच्या वर्षी लवकर या" ही हाक सर्वत्र घुमते.',
        'याच दिवशी अनंत व्रत केले जाते: भगवान विष्णूंच्या अनंत रूपाची पूजा करून चौदा गाठींचा अनंतदोरा हातात बांधतात.',
      ],
      faq: [
        ['अनंत चतुर्दशी 2027 कधी?', 'सूर्योदयाला भाद्रपद शुद्ध चतुर्दशी असलेल्या दिवशी; तारीख तक्त्यात आहे.'],
        ['अनंतदोऱ्याला किती गाठी असतात?', 'चौदा गाठी, चतुर्दशी तिथीचे प्रतीक म्हणून.'],
      ],
    },
    en: {
      name: 'Anant Chaturdashi', short: 'Bhadrapada Shukla Chaturdashi; Ganesh visarjan and the Anant vrat.',
      body: [
        'Bhadrapada Shukla Chaturdashi is the last day of the ten-day Ganeshotsav, when public mandals and ten-day home Ganpatis are immersed.',
        'In Pune the procession follows the traditional order of the five manache Ganpati and runs into the next morning. In Mumbai lakhs walk from Lalbaug to Girgaon Chowpatty, and the call "Ganpati Bappa Morya, pudhchya varshi lavkar ya" is heard everywhere.',
        'The Anant vrat is kept the same day: Vishnu is worshipped in his endless form and a thread with fourteen knots is tied on the arm.',
      ],
      faq: [
        ['When is Anant Chaturdashi 2027?', 'On the day Bhadrapada Shukla Chaturdashi holds at sunrise; the date is in the table.'],
        ['How many knots are on the Anant thread?', 'Fourteen, for the fourteenth tithi.'],
      ],
    },
  },
  navratri: {
    mr: {
      name: 'घटस्थापना (शारदीय नवरात्र प्रारंभ)', short: 'आश्विन शुद्ध प्रतिपदा; नवरात्राची सुरुवात.',
      body: [
        'आश्विन शुद्ध प्रतिपदेला घटस्थापना करून शारदीय नवरात्राला सुरुवात होते. पुढील नऊ रात्री देवीच्या नऊ रूपांची उपासना केली जाते आणि दहाव्या दिवशी दसरा येतो.',
        'घरात मातीच्या थरावर धान्य पेरून त्यावर पाण्याने भरलेला कलश ठेवतात, त्याला आंब्याची पाने आणि नारळ लावतात. देवीसमोर नऊ दिवस अखंड नंदादीप तेवतो आणि रोज एक नवी माळ घातली जाते. तुळजापूरची भवानी, कोल्हापूरची अंबाबाई, माहूरची रेणुका आणि वणीची सप्तशृंगी या साडेतीन शक्तिपीठांवर मोठे उत्सव भरतात. रात्री भोंडला, गरबा आणि दांडिया रंगतात.',
        'घटस्थापना दिवसाच्या पहिल्या एक-तृतीयांश भागात, प्रतिपदा असताना करतात; ते शक्य नसल्यास अभिजित मुहूर्त वापरतात.',
      ],
      faq: [
        ['घटस्थापनेचा मुहूर्त कोणता?', 'प्रतिपदा असताना दिवसाचा पहिला एक-तृतीयांश भाग, किंवा अभिजित मुहूर्त; वेळा तक्त्यात आहेत.'],
        ['2027 मध्ये प्रतिपदा क्षय आहे का?', 'होय, प्रतिपदा 30 सप्टेंबरच्या सूर्योदयानंतर सुरू होऊन पुढील सूर्योदयापूर्वी संपते; म्हणून घटस्थापना 30 सप्टेंबरला प्रतिपदा सुरू झाल्यावर करतात.'],
      ],
    },
    en: {
      name: 'Ghatasthapana (Navratri begins)', short: 'Ashwin Shukla Pratipada; the start of Sharad Navratri.',
      body: [
        'Sharad Navratri begins with Ghatasthapana on Ashwin Shukla Pratipada. The nine nights that follow honour nine forms of the Goddess, and Dussehra comes on the tenth day.',
        'Grain is sown in a bed of earth and a water-filled kalash with mango leaves and a coconut is set on it. A lamp burns before the Goddess for nine days and a fresh garland is added each day. Big festivals are held at the three and a half Shakti Peethas of Maharashtra: Tulja Bhavani at Tuljapur, Ambabai at Kolhapur, Renuka at Mahur and Saptashrungi at Vani. Evenings bring bhondla, garba and dandiya.',
        'Ghatasthapana is done in the first third of the day while Pratipada lasts; if that is not possible, in Abhijit muhurat.',
      ],
      faq: [
        ['What is the Ghatasthapana muhurat?', 'The first third of the day while Pratipada lasts, or Abhijit muhurat; times are in the table.'],
        ['Is Pratipada kshaya in 2027?', 'Yes. Pratipada begins after sunrise on 30 September and ends before the next sunrise, so Ghatasthapana is done on 30 September once Pratipada has begun.'],
      ],
    },
  },
  dussehra: {
    mr: {
      name: 'दसरा (विजयादशमी)', short: 'आश्विन शुद्ध दशमी; सीमोल्लंघन आणि आपट्याची पाने.',
      body: [
        'आश्विन शुद्ध दशमी म्हणजे विजयादशमी, साडेतीन मुहूर्तांपैकी एक. रामाने रावणावर आणि देवीने महिषासुरावर मिळवलेल्या विजयाचा हा दिवस.',
        'महाराष्ट्रात दसऱ्याला शस्त्रे, अवजारे, वाहने आणि पुस्तकांची पूजा होते. संध्याकाळी गावाच्या सीमेपलीकडे जाऊन शमीची पूजा करतात आणि आपट्याची पाने "सोने" म्हणून एकमेकांना देत "सोनं घ्या, सोन्यासारखे राहा" म्हणतात. नवीन खरेदी, सोने आणि वाहनखरेदी यांसाठी हा दिवस निवडला जातो. नागपुरात दीक्षाभूमीवर धम्मचक्र प्रवर्तन दिनही याच काळात साजरा होतो.',
        'दसरा ज्या दिवशी अपराह्ण काळात दशमी असते त्या दिवशी येतो; पूजेसाठी विजय मुहूर्त उत्तम मानतात.',
      ],
      faq: [
        ['दसऱ्याचा विजय मुहूर्त कोणता?', 'दिनमानाचा अकरावा मुहूर्त; प्रत्येक शहराची वेळ तक्त्यात आहे.'],
        ['आपट्याची पाने का देतात?', 'ती सोन्याचे प्रतीक मानली जातात आणि समृद्धीची शुभेच्छा म्हणून दिली जातात.'],
      ],
    },
    en: {
      name: 'Dussehra (Vijayadashami)', short: 'Ashwin Shukla Dashami; seemollanghan and apta leaves.',
      body: [
        'Ashwin Shukla Dashami is Vijayadashami, one of the three and a half great muhurats. It marks Ram\'s victory over Ravan and the Goddess\'s victory over Mahishasur.',
        'In Maharashtra tools, weapons, vehicles and books are worshipped. In the evening people cross the village boundary, worship the shami tree, and give each other apta leaves as "gold", saying "sona ghya, sonyasarkhe raha". It is a popular day for buying gold and vehicles. In Nagpur, Dhammachakra Pravartan Din is observed at Deekshabhoomi around the same time.',
        'Dussehra is the day on which Dashami covers the aparahna; Vijay muhurat is considered best for the puja.',
      ],
      faq: [
        ['What is the Vijay muhurat on Dussehra?', 'The eleventh muhurta of the day; the table gives it for each city.'],
        ['Why are apta leaves exchanged?', 'They stand for gold and are given as a wish for prosperity.'],
      ],
    },
  },
  'kojagiri-purnima': {
    related: 'purnima',
    mr: {
      name: 'कोजागिरी पौर्णिमा', short: 'आश्विन पौर्णिमा; चांदण्यात दूध आणि जागरण.',
      body: [
        'आश्विन पौर्णिमेच्या रात्री देवी लक्ष्मी "को जागर्ति?" म्हणजे "कोण जागे आहे?" असे विचारत फिरते अशी कथा आहे. म्हणून ही कोजागिरी. ज्या रात्री मध्यरात्री पौर्णिमा असते ती रात्र कोजागिरीची.',
        'महाराष्ट्रात या रात्री अंगणात किंवा गच्चीवर जमून चंद्राला नैवेद्य दाखवतात आणि केशर, वेलची, सुकामेवा घालून आटवलेले मसाला दूध चांदण्यात ठेवून पितात. घरातील पहिल्या अपत्याचे औक्षण करण्याची प्रथा आहे. गाणी, भेंड्या आणि गप्पांनी मध्यरात्रीपर्यंत जागरण होते.',
        'वर्षातील सर्वात तेजस्वी चांदणे असलेली रात्र म्हणूनही ती ओळखली जाते.',
      ],
      faq: [
        ['कोजागिरीची पूजा कोणत्या वेळी?', 'मध्यरात्रीचा निशीथ काळ, पौर्णिमा असताना; चंद्रोदयाची वेळही तक्त्यात आहे.'],
        ['ज्येष्ठ अपत्याचे औक्षण का?', 'ही पारंपरिक प्रथा आहे; घरातील पहिल्या मुलाला ओवाळून शुभेच्छा दिल्या जातात.'],
      ],
    },
    en: {
      name: 'Kojagiri Purnima', short: 'Ashwin Purnima; milk in the moonlight and staying awake.',
      body: [
        'On the night of Ashwin Purnima, the story goes, Lakshmi wanders asking "ko jagarti?", who is awake? Hence Kojagiri. It is kept on the night when Purnima holds at midnight.',
        'In Maharashtra families gather in courtyards and on terraces, offer naivedya to the Moon, and drink milk simmered with saffron, cardamom and dry fruit after leaving it in the moonlight. The eldest child of the house is honoured with an aukshan (aarti). Songs, antakshari and talk keep everyone up until midnight.',
        'It is also known as the night of the year\'s brightest moonlight.',
      ],
      faq: [
        ['When is the Kojagiri puja?', 'In nishita kaal at midnight while Purnima lasts; moonrise is also in the table.'],
        ['Why is the eldest child honoured?', 'It is a family custom: the first child is given an aarti and blessings.'],
      ],
    },
  },
  dhanteras: {
    mr: {
      name: 'धनत्रयोदशी', short: 'आश्विन वद्य त्रयोदशी; दिवाळीची सुरुवात, धन्वंतरी पूजन.',
      body: [
        'अमांत पद्धतीत आश्विन वद्य त्रयोदशी म्हणजे धनत्रयोदशी, दिवाळीचा पहिला मोठा दिवस. (आदल्या दिवशी वसुबारसेला गायी-वासराची पूजा होते.) आयुर्वेदाचे देव धन्वंतरी यांची जयंती याच दिवशी असते.',
        'संध्याकाळी प्रदोष काळात लक्ष्मी-कुबेर पूजन होते आणि घराबाहेर दक्षिणेकडे तोंड करून यमदीपदान केले जाते. धणे आणि गूळ यांचा नैवेद्य दाखवतात. सोने, चांदी किंवा नवी भांडी खरेदी करण्याची प्रथा आहे. व्यापारी या दिवशी नव्या वह्यांची तयारी करतात. घराघरांवर आकाशकंदील आणि पणत्या लागतात.',
      ],
      faq: [
        ['धनत्रयोदशीची पूजा कोणत्या वेळी?', 'सूर्यास्तानंतरचा प्रदोष काळ, त्रयोदशी असताना; वेळ तक्त्यात आहे.'],
        ['यमदीपदान म्हणजे काय?', 'घराबाहेर दक्षिणेकडे एक दिवा लावण्याची प्रथा.'],
      ],
    },
    en: {
      name: 'Dhanteras (Dhanatrayodashi)', short: 'Ashwin Krishna Trayodashi; Diwali begins, Dhanvantari puja.',
      body: [
        'In the amanta calendar Dhanteras is Ashwin Krishna Trayodashi, the first big day of Diwali (Vasubaras, the worship of cow and calf, is the day before). It is also the birth anniversary of Dhanvantari, the god of Ayurveda.',
        'In the evening, during pradosh, Lakshmi and Kuber are worshipped and a lamp facing south is lit outside the house for Yama (Yamadeepdaan). Coriander seed and jaggery are offered. People buy gold, silver or new vessels, traders prepare their new account books, and akash kandils and diyas go up on every house.',
      ],
      faq: [
        ['What is the Dhanteras puja time?', 'Pradosh kaal after sunset while Trayodashi lasts; times are in the table.'],
        ['What is Yamadeepdaan?', 'Lighting one lamp outside the house, facing south.'],
      ],
    },
  },
  'narak-chaturdashi': {
    mr: {
      name: 'नरक चतुर्दशी', short: 'आश्विन वद्य चतुर्दशी; पहाटेचे अभ्यंगस्नान.',
      body: [
        'श्रीकृष्णांनी नरकासुराचा वध केला त्या विजयाची आठवण म्हणून नरक चतुर्दशी साजरी होते. महाराष्ट्रात ही "पहिली आंघोळ", दिवाळीची खरी सुरुवात.',
        'पहाटे सूर्योदयापूर्वी, चंद्र उगवल्यानंतर, अंगाला तेल आणि सुगंधी उटणे लावून अभ्यंगस्नान करतात. स्नानानंतर पायाखाली कारेटे फोडण्याची प्रथा आहे, जे नरकासुराच्या वधाचे प्रतीक मानले जाते. घरासमोर रांगोळी, पणत्या आणि फटाके; आणि फराळाचे ताट: चकली, करंजी, लाडू, शंकरपाळी, चिवडा.',
        'अभ्यंगस्नान चतुर्दशी असताना अरुणोदय काळात (सूर्योदयापूर्वी सुमारे दीड तास) करतात.',
      ],
      faq: [
        ['अभ्यंगस्नानाची वेळ कोणती?', 'सूर्योदयापूर्वीचा अरुणोदय काळ, चतुर्दशी असताना; प्रत्येक शहराची वेळ तक्त्यात आहे.'],
        ['कारेटे का फोडतात?', 'कडू कारेटे नरकासुराचे प्रतीक मानून पायाने फोडले जाते.'],
      ],
    },
    en: {
      name: 'Narak Chaturdashi', short: 'Ashwin Krishna Chaturdashi; the dawn abhyanga snan.',
      body: [
        'Narak Chaturdashi recalls Krishna\'s victory over the demon Narakasur. In Maharashtra it is the "first bath" of Diwali and the real start of the festival.',
        'Before sunrise, after the Moon has risen, people massage oil and fragrant utane into the skin and take an abhyanga snan. Afterwards a bitter karate fruit is crushed underfoot as a symbol of Narakasur\'s end. Then come rangoli, diyas, crackers and the faral plate: chakli, karanji, ladoo, shankarpali and chivda.',
        'The bath is taken in arunodaya (about an hour and a half before sunrise) while Chaturdashi lasts.',
      ],
      faq: [
        ['When is the abhyanga snan?', 'In arunodaya before sunrise while Chaturdashi lasts; the table gives each city\'s time.'],
        ['Why is the karate crushed?', 'The bitter fruit stands for Narakasur and is crushed underfoot.'],
      ],
    },
  },
  'lakshmi-pujan': {
    mr: {
      name: 'लक्ष्मीपूजन', short: 'आश्विन अमावास्या; प्रदोष काळात लक्ष्मी-कुबेर पूजन.',
      body: [
        'आश्विन अमावास्येच्या संध्याकाळी लक्ष्मीपूजन होते. ज्या दिवशी प्रदोष काळात अमावास्या असते, तो दिवस लक्ष्मीपूजनाचा.',
        'घर स्वच्छ करून दारात रांगोळी, तोरण आणि पणत्या लावतात. पाटावर लक्ष्मीची मूर्ती किंवा प्रतिमा, नाणी, दागिने आणि हिशोबाच्या वह्या ठेवून पूजा करतात. धणे, गूळ, बत्तासे, लाह्या आणि फराळाचा नैवेद्य दाखवतात. नव्या झाडूला लक्ष्मीचे रूप मानून तिचीही पूजा होते. व्यापारी या दिवशी वहीपूजन करून नव्या वर्षाचे हिशोब सुरू करतात.',
        'पूजेनंतर घरभर दिवे लावून आणि फटाके उडवून आनंद साजरा केला जातो.',
      ],
      faq: [
        ['लक्ष्मीपूजनाचा मुहूर्त कोणता?', 'सूर्यास्तानंतरचा प्रदोष काळ, अमावास्या असताना; प्रत्येक शहराची वेळ तक्त्यात आहे.'],
        ['झाडूची पूजा का करतात?', 'घरातील स्वच्छता आणि समृद्धीचे प्रतीक म्हणून नव्या झाडूला लक्ष्मीचे रूप मानतात.'],
      ],
    },
    en: {
      name: 'Lakshmi Pujan', short: 'Ashwin Amavasya; Lakshmi and Kuber worshipped in pradosh.',
      body: [
        'Lakshmi Pujan is done on the evening of Ashwin Amavasya, on the day Amavasya covers the pradosh period.',
        'The house is cleaned and decorated with rangoli, torans and diyas. An image of Lakshmi is placed on a low stool with coins, jewellery and account books, and offered coriander seed, jaggery, battase, puffed rice and faral. A new broom, seen as a form of Lakshmi, is also worshipped. Traders perform vahi pujan and open the new year\'s books.',
        'After the puja the whole house is lit with lamps and the night fills with crackers.',
      ],
      faq: [
        ['What is the Lakshmi Pujan muhurat?', 'Pradosh kaal after sunset while Amavasya lasts; the table gives each city\'s time.'],
        ['Why is a broom worshipped?', 'A new broom stands for a clean, prosperous home and is treated as a form of Lakshmi.'],
      ],
    },
  },
  'diwali-padwa': {
    mr: {
      name: 'दिवाळी पाडवा (बलिप्रतिपदा)', short: 'कार्तिक शुद्ध प्रतिपदा; पाडवा आणि नवे व्यापारी वर्ष.',
      body: [
        'कार्तिक शुद्ध प्रतिपदा म्हणजे बलिप्रतिपदा, साडेतीन मुहूर्तांतील अर्धा मुहूर्त. दानशूर बळीराजाच्या स्मृतीत "इडा पिडा टळो, बळीचे राज्य येवो" असे म्हटले जाते.',
        'महाराष्ट्रात हा पती-पत्नीचा सण: पत्नी पतीला ओवाळते आणि पती तिला भेट देतो. अनेक घरांत अंगणात शेणाचा बळीराजा करून त्याची पूजा होते. व्यापाऱ्यांचे नवे वर्ष याच दिवशी सुरू होते आणि नव्या वह्यांवर स्वस्तिक काढून मुहूर्ताचे व्यवहार होतात. खरेदी आणि शुभ कार्यासाठी हा दिवस निवडला जातो.',
      ],
      faq: [
        ['दिवाळी पाडवा 2027 कधी?', 'सूर्योदयाला कार्तिक शुद्ध प्रतिपदा असलेल्या दिवशी; तारीख तक्त्यात आहे.'],
        ['पाडव्याला अर्धा मुहूर्त का म्हणतात?', 'साडेतीन मुहूर्तांपैकी गुढीपाडवा, अक्षय्य तृतीया आणि दसरा पूर्ण मुहूर्त; बलिप्रतिपदा अर्धा मुहूर्त मानली जाते.'],
      ],
    },
    en: {
      name: 'Diwali Padwa (Bali Pratipada)', short: 'Kartika Shukla Pratipada; Padwa and the traders\' new year.',
      body: [
        'Kartika Shukla Pratipada is Bali Pratipada, the "half" of the three and a half great muhurats. It remembers the generous king Bali with the wish "ida pida talo, Baliche rajya yevo" (may troubles pass and Bali\'s rule return).',
        'In Maharashtra it is a day for husband and wife: the wife performs an aarti for her husband and he gives her a gift. Some homes make and worship a figure of Bali in the courtyard. The traders\' year begins, new books are marked with a swastik and the first deals are made. It is a popular day for purchases and new beginnings.',
      ],
      faq: [
        ['When is Diwali Padwa 2027?', 'On the day Kartika Shukla Pratipada holds at sunrise; the date is in the table.'],
        ['Why is Padwa called a half muhurat?', 'Of the three and a half great muhurats, Gudi Padwa, Akshaya Tritiya and Dussehra are full; Bali Pratipada counts as the half.'],
      ],
    },
  },
  bhaubeej: {
    mr: {
      name: 'भाऊबीज', short: 'कार्तिक शुद्ध द्वितीया; बहीण भावाला ओवाळते.',
      body: [
        'कार्तिक शुद्ध द्वितीयेला यमराज आपल्या बहिणीकडे, यमुनेकडे, भोजनाला गेले अशी कथा आहे. म्हणून याला यमद्वितीया असेही म्हणतात. दिवाळीचा हा शेवटचा दिवस.',
        'बहीण भावाला पाटावर बसवून, समोर रांगोळी काढून, ओवाळते आणि भाऊ ओवाळणी घालतो. ज्यांना भाऊ नाही त्या मुली चंद्राला भाऊ मानून ओवाळतात. माहेरी जमलेल्या भावंडांचा हा भेटीगाठीचा दिवस; जेवणात बासुंदी-पुरी किंवा श्रीखंडासारखे गोड पदार्थ असतात.',
        'भाऊबीज ज्या दिवशी अपराह्ण काळात द्वितीया असते त्या दिवशी करतात.',
      ],
      faq: [
        ['भाऊबीजेला ओवाळण्याची वेळ कोणती?', 'द्वितीया असताना अपराह्ण काळ; प्रत्येक शहराची वेळ तक्त्यात आहे.'],
        ['भाऊ नसल्यास काय करतात?', 'अनेक मुली चंद्राला भाऊ मानून ओवाळतात.'],
      ],
    },
    en: {
      name: 'Bhaubeej', short: 'Kartika Shukla Dwitiya; sisters perform aarti for brothers.',
      body: [
        'On Kartika Shukla Dwitiya, the story goes, Yama went to eat at his sister Yamuna\'s home, which is why the day is also called Yama Dwitiya. It is the last day of Diwali.',
        'A sister seats her brother on a low stool before a rangoli and performs an aarti, and he gives her a gift (ovalani). Girls without a brother perform the aarti to the Moon. Siblings gather at the parental home, and the meal has something sweet like basundi-puri or shrikhand.',
        'Bhaubeej is kept on the day Dwitiya covers the aparahna.',
      ],
      faq: [
        ['When is the Bhaubeej aarti?', 'In aparahna while Dwitiya lasts; the table gives each city\'s time.'],
        ['What if there is no brother?', 'Many girls perform the aarti to the Moon.'],
      ],
    },
  },
  'tulsi-vivah': {
    mr: {
      name: 'तुळशी विवाह', short: 'कार्तिक शुद्ध द्वादशीपासून; तुळस आणि बाळकृष्णाचा विवाह.',
      body: [
        'कार्तिकी एकादशीला देव जागे झाल्यानंतर द्वादशीपासून पौर्णिमेपर्यंत तुळशी विवाह केले जातात. तुळशी विवाहानंतरच महाराष्ट्रात लग्नसराई सुरू होते.',
        'अंगणातील तुळशी वृंदावन रंगवून सजवतात, ऊस उभे करून मांडव घालतात. तुळशीला हिरवी साडी, बांगड्या आणि मंगळसूत्र घालून नवरीसारखे सजवतात आणि बाळकृष्ण किंवा शाळिग्रामाशी तिचा विवाह लावतात. संध्याकाळी गोरज मुहूर्तावर मंगलाष्टके म्हणून अक्षता टाकतात. चिंचा, आवळे, बोरे आणि ऊस यांचा प्रसाद वाटतात.',
      ],
      faq: [
        ['तुळशी विवाह कोणत्या वेळी करतात?', 'संध्याकाळी, सूर्यास्तानंतरच्या प्रदोष (गोरज) काळात; वेळ तक्त्यात आहे.'],
        ['तुळशी विवाह किती दिवस करता येतो?', 'कार्तिक शुद्ध द्वादशीपासून कार्तिक पौर्णिमेपर्यंत कोणत्याही दिवशी.'],
      ],
    },
    en: {
      name: 'Tulsi Vivah', short: 'From Kartika Shukla Dwadashi; the wedding of Tulsi and Bal Krishna.',
      body: [
        'After Vishnu wakes on Kartiki Ekadashi, Tulsi weddings are held from Dwadashi to Purnima. Maharashtra\'s wedding season begins only after Tulsi Vivah.',
        'The tulsi vrindavan in the courtyard is painted and decorated, and sugarcane stalks make a wedding canopy. The tulsi plant is dressed as a bride with a green sari, bangles and mangalsutra, and married to Bal Krishna or a shaligram. In the evening, at godhuli time, mangalashtakas are sung and rice is showered. Tamarind, amla, ber and sugarcane are shared as prasad.',
      ],
      faq: [
        ['At what time is Tulsi Vivah done?', 'In the evening, in pradosh (godhuli) after sunset; times are in the table.'],
        ['On which days can Tulsi Vivah be held?', 'Any day from Kartika Shukla Dwadashi to Kartika Purnima.'],
      ],
    },
  },
  'kartiki-ekadashi': {
    related: 'ekadashi',
    mr: {
      name: 'कार्तिकी एकादशी', short: 'कार्तिक शुद्ध एकादशी (प्रबोधिनी); देव जागे होतात, पंढरपूर यात्रा.',
      body: [
        'कार्तिक शुद्ध एकादशी ही प्रबोधिनी किंवा देवउठनी एकादशी. आषाढीला निद्रिस्त झालेले भगवान विष्णू या दिवशी जागे होतात आणि चातुर्मास संपतो.',
        'आषाढीप्रमाणेच कार्तिकीलाही पंढरपुरात मोठी यात्रा भरते आणि लाखो वारकरी विठ्ठल-रुक्मिणीच्या दर्शनाला येतात. आळंदीत याच काळात संत ज्ञानेश्वरांचा संजीवन समाधी सोहळा होतो. घरोघरी उपवास करतात, आणि दुसऱ्या दिवसापासून तुळशी विवाहांना सुरुवात होते.',
        'उपवास दुसऱ्या दिवशी द्वादशीला पारण्याच्या वेळेत सोडतात.',
      ],
      faq: [
        ['कार्तिकी एकादशीचे पारणे कधी?', 'दुसऱ्या दिवशी हरिवासर संपल्यानंतर, द्वादशी असताना; वेळा तक्त्यात आहेत.'],
        ['चातुर्मास कधी संपतो?', 'कार्तिकी एकादशीला, देव जागे झाल्यावर.'],
      ],
    },
    en: {
      name: 'Kartiki Ekadashi', short: 'Kartika Shukla Ekadashi (Prabodhini); Vishnu wakes, the Pandharpur yatra.',
      body: [
        'Kartika Shukla Ekadashi is Prabodhini or Dev Uthani Ekadashi. Vishnu, asleep since Ashadhi, wakes on this day and Chaturmas ends.',
        'As at Ashadhi, a great yatra gathers at Pandharpur and lakhs of varkaris come for darshan of Vitthal and Rukmini. Alandi holds the sanjeevan samadhi festival of Sant Dnyaneshwar in the same days. Families fast, and Tulsi weddings begin from the next day.',
        'The fast is broken the next day, on Dwadashi, within the parana time.',
      ],
      faq: [
        ['When is the Kartiki Ekadashi parana?', 'The next day after hari vasara ends, while Dwadashi lasts; times are in the table.'],
        ['When does Chaturmas end?', 'On Kartiki Ekadashi, when Vishnu wakes.'],
      ],
    },
  },
  'maha-shivratri': {
    mr: {
      name: 'महाशिवरात्री', short: 'माघ वद्य चतुर्दशी; रात्रीची शिवपूजा.',
      body: [
        'अमांत पद्धतीत माघ वद्य चतुर्दशीची रात्र ही महाशिवरात्री. ज्या रात्री मध्यरात्रीच्या निशीथ काळात चतुर्दशी असते ती रात्र निवडली जाते, कारण शिवाची उपासना रात्री, विशेषतः मध्यरात्री, करावी असा संकेत आहे.',
        'दिवसभर उपवास करून शिवमंदिरांत अभिषेक करतात: बेलपत्र, दूध, पाणी, भस्म आणि धोत्र्याची फुले वाहतात. रात्री चार प्रहरांची पूजा आणि "ॐ नमः शिवाय" चा जप होतो. महाराष्ट्रातील भीमाशंकर, त्र्यंबकेश्वर, घृष्णेश्वर, औंढा नागनाथ आणि परळी वैजनाथ या ज्योतिर्लिंगांवर मोठ्या यात्रा भरतात.',
      ],
      faq: [
        ['महाशिवरात्रीची निशीथ पूजा कोणत्या वेळी?', 'मध्यरात्रीचा निशीथ काळ, चतुर्दशी असताना; वेळ तक्त्यात आहे.'],
        ['महाराष्ट्रात किती ज्योतिर्लिंगे आहेत?', 'भीमाशंकर, त्र्यंबकेश्वर, घृष्णेश्वर, औंढा नागनाथ आणि परळी वैजनाथ अशी पाच मानली जातात.'],
      ],
    },
    en: {
      name: 'Maha Shivratri', short: 'Magha Krishna Chaturdashi; the night worship of Shiva.',
      body: [
        'In the amanta calendar Maha Shivratri is the night of Magha Krishna Chaturdashi. The night chosen is the one whose midnight (nishita) falls in Chaturdashi, since Shiva is worshipped at night, above all at midnight.',
        'People fast all day and offer abhishek at Shiva temples with bel leaves, milk, water, bhasma and dhotra flowers. Through the night there is worship in four prahars and chanting of "Om Namah Shivaya". Maharashtra\'s jyotirlingas at Bhimashankar, Trimbakeshwar, Grishneshwar, Aundha Nagnath and Parli Vaijnath draw large yatras.',
      ],
      faq: [
        ['When is the nishita puja on Maha Shivratri?', 'Nishita kaal at midnight while Chaturdashi lasts; times are in the table.'],
        ['How many jyotirlingas are in Maharashtra?', 'Five are commonly counted: Bhimashankar, Trimbakeshwar, Grishneshwar, Aundha Nagnath and Parli Vaijnath.'],
      ],
    },
  },
  holi: {
    related: 'purnima',
    mr: {
      name: 'होळी (होलिका दहन)', short: 'फाल्गुन पौर्णिमा; होळी पेटवणे, दुसऱ्या दिवशी धूलिवंदन.',
      body: [
        'फाल्गुन पौर्णिमेच्या रात्री होलिका दहन होते. प्रल्हादाला अग्नीत घेऊन बसलेली होलिका जळाली आणि भक्त प्रल्हाद वाचला, या कथेतून वाईटावर चांगल्याच्या विजयाचा हा सण आहे.',
        'महाराष्ट्रात गल्लोगल्ली लाकडे आणि गोवऱ्या रचून होळी उभी करतात, तिची पूजा करून पुरणपोळीचा नैवेद्य दाखवतात आणि नारळ अर्पण करतात. कोकणात शिमगा हा मोठा उत्सव असतो: पालख्या, खेळे आणि गावदेवीची मिरवणूक. दुसऱ्या दिवशी धूलिवंदन आणि पाच दिवसांनी रंगपंचमीला रंग खेळले जातात.',
        'होलिका दहन प्रदोष काळात, पौर्णिमा असताना आणि भद्रा संपल्यानंतर करावे असा नियम आहे. 2027 मध्ये भद्रा मध्यरात्रीनंतरपर्यंत असल्याने अनेक पंचांगे प्रदोष काळातच दहन देतात.',
      ],
      faq: [
        ['2027 मध्ये होलिका दहनाची वेळ कोणती?', 'प्रदोष काळ, पौर्णिमा असताना. या वर्षी भद्रा पहाटेपर्यंत असल्याने प्रदोष काळ दिला आहे आणि भद्रा समाप्तीची वेळही दाखवली आहे.'],
        ['रंग कधी खेळतात?', 'महाराष्ट्रात धूलिवंदनाला (दुसऱ्या दिवशी) आणि मुख्यतः रंगपंचमीला.'],
      ],
    },
    en: {
      name: 'Holi (Holika Dahan)', short: 'Phalguna Purnima; the bonfire, then Dhulivandan the next day.',
      body: [
        'Holika Dahan is lit on the night of Phalguna Purnima. Holika sat in the fire holding Prahlad; she burned and the devoted Prahlad was saved, so the festival marks good overcoming evil.',
        'In Maharashtra every lane builds a pyre of wood and cow-dung cakes, worships it, offers puranpoli and a coconut, and lights it. In Konkan, Shimga is a major festival with palkhis, folk performances and processions of the village goddess. Colours are played on Dhulivandan the next day and above all on Rangpanchami five days later.',
        'The rule is to light the fire in pradosh while Purnima lasts and after bhadra ends. In 2027 bhadra lasts past midnight, so many panchangs give the pradosh window itself.',
      ],
      faq: [
        ['What is the Holika Dahan time in 2027?', 'Pradosh while Purnima lasts. Bhadra runs until early morning this year, so the pradosh window is given along with the time bhadra ends.'],
        ['When are colours played?', 'In Maharashtra on Dhulivandan (the next day) and mainly on Rangpanchami.'],
      ],
    },
  },
  'vat-purnima': {
    related: 'purnima',
    mr: {
      name: 'वटपौर्णिमा', short: 'ज्येष्ठ पौर्णिमा; सुवासिनींचे वडाचे पूजन.',
      body: [
        'ज्येष्ठ पौर्णिमेला सावित्रीने यमराजाकडून सत्यवानाचे प्राण परत मिळवले, या कथेच्या स्मरणार्थ वटपौर्णिमा साजरी होते. महाराष्ट्रात सुवासिनी पतीच्या दीर्घायुष्यासाठी हे व्रत करतात.',
        'सकाळी नटूनथटून, हिरवा चुडा आणि नथ घालून स्त्रिया वडाच्या झाडाखाली जमतात. वडाला हळदीकुंकू, फुले, फळे आणि पाच प्रकारची फळे अर्पण करून सुताचा धागा झाडाभोवती सात वेळा गुंडाळतात आणि सावित्री-सत्यवानाची कथा ऐकतात. आंबे, फणस आणि जांभळांचे वाण दिले जाते. अनेक जणी दिवसभर उपवास करतात; शहरांत वडाची फांदी घरी आणून पूजा करण्याऐवजी आता प्रत्यक्ष झाडाजवळ पूजा करण्याचा आग्रह धरला जातो, कारण फांद्या तोडल्याने झाडांचे नुकसान होते.',
        'पूजा सकाळच्या पूर्वाह्ण काळात, पौर्णिमा असताना करतात.',
      ],
      faq: [
        ['वटपौर्णिमेची पूजा कोणत्या वेळी करावी?', 'सकाळी पूर्वाह्ण काळात, पौर्णिमा असताना; प्रत्येक शहराची वेळ तक्त्यात आहे.'],
        ['वडाभोवती धागा किती वेळा गुंडाळतात?', 'परंपरेनुसार सात वेळा, प्रदक्षिणा घालत.'],
      ],
    },
    en: {
      name: 'Vat Purnima', short: 'Jyeshtha Purnima; married women worship the banyan.',
      body: [
        'Vat Purnima falls on Jyeshtha Purnima and recalls Savitri winning back Satyavan\'s life from Yama. In Maharashtra married women keep this vrat for their husbands\' long life.',
        'Dressed in their best, with green bangles and a nath, women gather under a banyan tree. They offer haldi-kunku, flowers and five kinds of fruit, wind a cotton thread around the trunk seven times and listen to the story of Savitri and Satyavan. Mangoes, jackfruit and jamun are exchanged as vaan. Many fast through the day. Cities now encourage worship at a living tree rather than breaking off branches to take home, which harms the trees.',
        'The puja is done in the forenoon while Purnima lasts.',
      ],
      faq: [
        ['When should the Vat Purnima puja be done?', 'In the forenoon while Purnima lasts; the table gives each city\'s time.'],
        ['How many times is the thread wound round the banyan?', 'Seven times, walking around the tree.'],
      ],
    },
  },
  hartalika: {
    mr: {
      name: 'हरतालिका', short: 'भाद्रपद शुद्ध तृतीया; गणपतीच्या आदल्या दिवशी पार्वतीचे व्रत.',
      body: [
        'पार्वतीने शंकर पती म्हणून मिळावेत यासाठी कठोर तप केले. तिच्या सख्यांनी तिला वनात नेले, म्हणून "हरित (नेलेली) + आलिका (सखी)" यावरून हरतालिका हे नाव पडले अशी कथा आहे. गणेश चतुर्थीच्या आदल्या दिवशी, भाद्रपद शुद्ध तृतीयेला हे व्रत येते.',
        'महाराष्ट्रात कुमारिका चांगला पती मिळावा म्हणून आणि सुवासिनी सौभाग्यासाठी हे व्रत करतात. वाळूचे किंवा मातीचे शिवलिंग आणि पार्वती-सखींच्या मूर्ती करून पत्री, फुले आणि सोळा प्रकारच्या पानांनी पूजा करतात. अनेक जणी निर्जळ उपवास करतात आणि रात्री जागरण करून भजन-गाणी म्हणतात. दुसऱ्या दिवशी उत्तरपूजा करून व्रत सोडले जाते आणि त्याच दिवशी गणपतीचे आगमन होते.',
      ],
      faq: [
        ['हरतालिकेची पूजा कोणत्या वेळी?', 'सकाळी पूर्वाह्ण काळात, तृतीया असताना; वेळ तक्त्यात आहे.'],
        ['हरतालिकेचा उपवास कधी सोडतात?', 'दुसऱ्या दिवशी सकाळी उत्तरपूजा झाल्यावर.'],
      ],
    },
    en: {
      name: 'Hartalika', short: 'Bhadrapada Shukla Tritiya; Parvati\'s vrat, the day before Ganpati.',
      body: [
        'Parvati did hard penance to win Shiva as her husband, and her friends led her away into the forest; the name joins harita (taken away) and alika (friend). The vrat falls on Bhadrapada Shukla Tritiya, the day before Ganesh Chaturthi.',
        'In Maharashtra unmarried girls keep it for a good husband and married women for a long married life. A Shiva linga and figures of Parvati and her friends are made of sand or clay and worshipped with patri, flowers and sixteen kinds of leaves. Many fast without water and stay up singing at night. The next morning, after the closing puja, the fast is broken, and Ganpati arrives the same day.',
      ],
      faq: [
        ['When is the Hartalika puja?', 'In the forenoon while Tritiya lasts; the time is in the table.'],
        ['When is the Hartalika fast broken?', 'The next morning after the closing puja.'],
      ],
    },
  },
  'gauri-avahan': {
    mr: {
      name: 'गौरी आवाहन (ज्येष्ठा गौरी)', short: 'अनुराधा नक्षत्रावर गौरींचे आगमन; ज्येष्ठेवर पूजन, मूळावर विसर्जन.',
      body: [
        'गणेशोत्सवात भाद्रपद शुद्ध पक्षात अनुराधा नक्षत्र असलेल्या दिवशी गौरी (ज्येष्ठा-कनिष्ठा, महालक्ष्मी) घरी येतात. दुसऱ्या दिवशी ज्येष्ठा नक्षत्रावर पूजन आणि तिसऱ्या दिवशी मूळ नक्षत्रावर विसर्जन होते. म्हणून गौरींच्या तारखा तिथीवर नव्हे तर नक्षत्रावर ठरतात.',
        'दारापासून घरापर्यंत गौरींची पावले काढून, "गौरी आली, कोणत्या पावली?" असे विचारत त्यांना घरात आणतात. मुखवटे, साड्या आणि दागिन्यांनी सजवलेल्या गौरी गणपतीजवळ बसवल्या जातात. पूजनाच्या दिवशी सोळा भाज्या, पुरणपोळी, करंज्या आणि फराळाचा नैवेद्य असतो, आणि हळदीकुंकवाला सुवासिनी येतात. विदर्भ-मराठवाड्यात महालक्ष्मी म्हणून हाच उत्सव मोठ्या थाटात होतो.',
      ],
      faq: [
        ['गौरी आवाहनाचा मुहूर्त कोणता?', 'दिवसा अनुराधा नक्षत्र असतानाचा काळ; वेळ तक्त्यात आहे.'],
        ['गौरी विसर्जन कधी?', 'मूळ नक्षत्र असलेल्या दिवशी; त्याचे स्वतंत्र पान आहे.'],
      ],
    },
    en: {
      name: 'Gauri Avahan (Jyeshtha Gauri)', short: 'Gauri arrives on Anuradha; puja on Jyeshtha, farewell on Mula.',
      body: [
        'During Ganeshotsav, the Gauris (Jyeshtha and Kanishtha, or Mahalakshmi) arrive on the day of Bhadrapada Shukla paksha that has Anuradha nakshatra. They are worshipped the next day on Jyeshtha and bid farewell on the third day on Mula, so their dates follow the nakshatra, not the tithi.',
        'Footprints of the Gauris are drawn from the door into the house, and they are led in with the question "Gauri aali, konatya pavali?" Decorated masks, saris and jewellery make up the figures, seated beside Ganpati. The puja day brings a meal of sixteen vegetables, puranpoli and karanji, and married women come for haldi-kunku. In Vidarbha and Marathwada the same festival is a grand Mahalakshmi celebration.',
      ],
      faq: [
        ['What is the Gauri Avahan muhurat?', 'The daytime while Anuradha nakshatra lasts; the time is in the table.'],
        ['When is Gauri Visarjan?', 'On the day with Mula nakshatra; it has its own page.'],
      ],
    },
  },
  'gauri-visarjan': {
    mr: {
      name: 'गौरी विसर्जन', short: 'मूळ नक्षत्रावर गौरींना निरोप.',
      body: [
        'गौरी आवाहनानंतर तिसऱ्या दिवशी, मूळ नक्षत्र असताना गौरींचे विसर्जन होते. अनेक घरांत याच दिवशी पाच दिवसांच्या गणपतीचेही विसर्जन केले जाते.',
        'विसर्जनापूर्वी गौरींची उत्तरपूजा, आरती आणि दही-भाताचा किंवा खिरीचा नैवेद्य असतो. सुवासिनी गौरींच्या ओटीत तांदूळ, नारळ आणि हळदीकुंकू घालतात. मुखवटे जपून ठेवले जातात आणि गौरींच्या जागी ठेवलेले धान्य किंवा पत्री विहिरीत, नदीत किंवा आता कृत्रिम तलावात विसर्जित केली जाते. "पुढच्या वर्षी लवकर या" अशा शब्दांत गौरींना निरोप दिला जातो.',
      ],
      faq: [
        ['गौरी विसर्जनाची वेळ कोणती?', 'दिवसा मूळ नक्षत्र असतानाचा काळ; वेळ तक्त्यात आहे.'],
        ['गौरी किती दिवस असतात?', 'साधारण तीन दिवस: आवाहन, पूजन आणि विसर्जन.'],
      ],
    },
    en: {
      name: 'Gauri Visarjan', short: 'Farewell to the Gauris on Mula nakshatra.',
      body: [
        'On the third day after Gauri Avahan, while Mula nakshatra lasts, the Gauris are bid farewell. Many homes immerse their five-day Ganpati the same day.',
        'Before the farewell there is a closing puja, an aarti and an offering of curd-rice or kheer. Married women fill the Gauris\' laps with rice, a coconut and haldi-kunku. The masks are put away carefully, and the grain or patri kept in the Gauris\' place is immersed in a well, river or, increasingly, an artificial tank. The Gauris are sent off with "come back soon next year".',
      ],
      faq: [
        ['When is the Gauri Visarjan?', 'In the daytime while Mula nakshatra lasts; the time is in the table.'],
        ['How many days do the Gauris stay?', 'Usually three: arrival, puja and farewell.'],
      ],
    },
  },
  'datta-jayanti': {
    related: 'purnima',
    mr: {
      name: 'दत्त जयंती', short: 'मार्गशीर्ष पौर्णिमा; प्रदोष काळी श्री दत्तात्रेय जन्मोत्सव.',
      body: [
        'मार्गशीर्ष पौर्णिमेला सायंकाळी, प्रदोष काळात भगवान दत्तात्रेयांचा जन्म झाला अशी परंपरा आहे. ब्रह्मा, विष्णू आणि महेश यांचे एकत्रित रूप मानले जाणारे दत्त महाराष्ट्रात विशेष पूजले जातात.',
        'दत्त मंदिरांत आठवडाभर आधीपासून गुरुचरित्र पारायण चालते. जयंतीच्या दिवशी संध्याकाळी पाळणा, भजन आणि सुंठवडा प्रसाद होतो. माहूर, नरसोबाची वाडी, औदुंबर, गाणगापूर (कर्नाटक सीमेवर) आणि अक्कलकोट येथे मोठी यात्रा भरते. अनेक घरांत "दिगंबरा दिगंबरा श्रीपाद वल्लभ दिगंबरा" या जपाने दिवस साजरा होतो.',
      ],
      faq: [
        ['दत्त जन्माची वेळ कोणती?', 'सूर्यास्तानंतरचा प्रदोष काळ, पौर्णिमा असताना; वेळ तक्त्यात आहे.'],
        ['गुरुचरित्र पारायण कधी सुरू करतात?', 'अनेक ठिकाणी जयंतीच्या आठवडाभर आधी सुरू करून जयंतीला समाप्ती करतात.'],
      ],
    },
    en: {
      name: 'Datta Jayanti', short: 'Margashirsha Purnima; Shri Dattatreya\'s birth at pradosh.',
      body: [
        'Tradition holds that Dattatreya was born in the evening, in pradosh, on Margashirsha Purnima. Seen as the combined form of Brahma, Vishnu and Shiva, Datta is especially revered in Maharashtra.',
        'Datta temples hold readings of the Gurucharitra through the week before. On the day, the evening brings a cradle ceremony, bhajans and sunthavada prasad. Large yatras gather at Mahur, Narsobachi Wadi, Audumbar, Ganagapur (just across the Karnataka border) and Akkalkot, and many homes chant "Digambara Digambara Shripad Vallabh Digambara".',
      ],
      faq: [
        ['When is Datta\'s birth celebrated?', 'In pradosh after sunset while Purnima lasts; the time is in the table.'],
        ['When does the Gurucharitra reading begin?', 'In many places a week before, ending on Datta Jayanti.'],
      ],
    },
  },
  rangpanchami: {
    mr: {
      name: 'रंगपंचमी', short: 'फाल्गुन वद्य पंचमी; महाराष्ट्रातील रंगांचा दिवस.',
      body: [
        'होळीनंतर पाच दिवसांनी, फाल्गुन वद्य पंचमीला रंगपंचमी येते. उत्तर भारतात होळीच्या दुसऱ्या दिवशी रंग खेळले जातात, तर महाराष्ट्र आणि मध्य प्रदेशात मुख्य रंगोत्सव रंगपंचमीला होतो.',
        'सकाळपासून गल्लोगल्ली रंग, पिचकाऱ्या आणि गाणी असतात. इंदूर आणि नाशिकमधील रंगपंचमी विशेष प्रसिद्ध आहे; नाशिकच्या जुन्या भागात "रहाड" म्हणजे रंगाने भरलेल्या मोठ्या कुंडांत उड्या मारण्याची परंपरा आहे. घरी पुरणपोळी किंवा श्रीखंड-पुरी होते. नैसर्गिक रंग आणि कमी पाणी वापरण्याचा आग्रह आता वाढत आहे.',
      ],
      faq: [
        ['2027 मध्ये रंगपंचमी कधी?', 'सूर्योदयाला फाल्गुन वद्य पंचमी असलेल्या दिवशी; तारीख तक्त्यात आहे.'],
        ['महाराष्ट्रात रंग होळीच्या दुसऱ्या दिवशी का नाही?', 'धूलिवंदनाला थोडे रंग खेळतात, पण परंपरेनुसार मुख्य रंगोत्सव रंगपंचमीला होतो.'],
      ],
    },
    en: {
      name: 'Rangpanchami', short: 'Phalguna Krishna Panchami; Maharashtra\'s day of colours.',
      body: [
        'Rangpanchami falls five days after Holi, on Phalguna Krishna Panchami. North India plays colours the day after Holi, but in Maharashtra and Madhya Pradesh the main festival of colours is Rangpanchami.',
        'From morning the lanes fill with colour, pichkaris and songs. Indore and Nashik are famous for it; in old Nashik people jump into rahads, large tanks of coloured water. At home there is puranpoli or shrikhand-puri. Natural colours and saving water are increasingly encouraged.',
      ],
      faq: [
        ['When is Rangpanchami 2027?', 'On the day Phalguna Krishna Panchami holds at sunrise; the date is in the table.'],
        ['Why aren\'t colours played the day after Holi in Maharashtra?', 'Some are, on Dhulivandan, but by tradition the main festival of colours is Rangpanchami.'],
      ],
    },
  },
  'shivjayanti-tithi': {
    mr: {
      name: 'शिवजयंती (तिथीनुसार)', short: 'फाल्गुन वद्य तृतीया; छत्रपती शिवाजी महाराजांची जयंती तिथीनुसार.',
      body: [
        'छत्रपती शिवाजी महाराजांची जयंती महाराष्ट्रात दोन प्रकारे साजरी होते. राज्य सरकार इंग्रजी तारखेनुसार 19 फेब्रुवारीला शासकीय सुट्टी देते, तर अनेक संस्था आणि मंडळे पारंपरिक पंचांगानुसार फाल्गुन वद्य तृतीयेला जयंती साजरी करतात. या पानावर तिथीनुसार येणारी तारीख दिली आहे.',
        'या दिवशी गडकिल्ल्यांवर आणि शिवनेरीवर कार्यक्रम होतात, मिरवणुका निघतात, पोवाडे गायले जातात आणि घरोघरी महाराजांच्या प्रतिमेचे पूजन होते. शाळा आणि मंडळे व्याख्याने, नाटके आणि स्पर्धा भरवतात.',
      ],
      faq: [
        ['शिवजयंती दोन दिवशी का साजरी होते?', 'शासकीय जयंती 19 फेब्रुवारीला असते; तिथीनुसार जयंती फाल्गुन वद्य तृतीयेला येते. दोन्ही परंपरा पाळल्या जातात.'],
        ['2027 मध्ये तिथीनुसार शिवजयंती कधी?', 'सूर्योदयाला फाल्गुन वद्य तृतीया असलेल्या दिवशी; तारीख तक्त्यात आहे.'],
      ],
    },
    en: {
      name: 'Shivjayanti (by tithi)', short: 'Phalguna Krishna Tritiya; Chhatrapati Shivaji Maharaj\'s birth anniversary by tithi.',
      body: [
        'Chhatrapati Shivaji Maharaj\'s birth anniversary is marked in Maharashtra in two ways. The state government\'s holiday is on 19 February by the English calendar, while many organisations and mandals celebrate on Phalguna Krishna Tritiya by the traditional panchang. This page gives the date by tithi.',
        'Forts and Shivneri hold events, processions go out, powadas are sung and homes worship the Maharaj\'s portrait. Schools and mandals hold talks, plays and competitions.',
      ],
      faq: [
        ['Why is Shivjayanti celebrated on two days?', 'The government date is 19 February; the tithi date falls on Phalguna Krishna Tritiya. Both traditions are followed.'],
        ['When is Shivjayanti by tithi in 2027?', 'On the day Phalguna Krishna Tritiya holds at sunrise; the date is in the table.'],
      ],
    },
  },
};

export const FEST_ORDER = Object.keys(FEST);
