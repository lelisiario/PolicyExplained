import { ReactNode } from 'react';
import type { Messages } from './en';

// Tagalog (as read by Filipino Americans). Must have exactly the same entries as
// en.tsx. Everyday Tagalog mixes in common English words (like "bill", "email",
// "Dashboard"), so those stay in English where a Filipino reader would expect them.
// Glossary terms keep the English word in parentheses, because bill titles and
// official summaries on Congress.gov use the English terms.

const tl: Messages = {
  locale: 'fil-PH',

  common: {
    loading: 'Naglo-load',
    clearAll: 'Burahin lahat',
    search: 'Maghanap',
    signIn: 'Mag-sign in',
    signOut: 'Mag-sign out',
    dashboard: 'Dashboard',
    cancel: 'Kanselahin',
    go: 'Tuloy',
    tryAgainError: 'May nangyaring mali. Pakisubukang muli.',
    saveError: 'Hindi ito na-save. Pakisubukang muli.',
  },

  language: {
    label: 'Wika',
    choose: 'Pumili ng wika',
  },

  header: {
    openMenu: 'Buksan ang menu',
    homeLabel: 'Home page ng Policy Explained',
    searchPlaceholder: 'Maghanap ng panukalang batas...',
    searchShort: 'Maghanap', // shorter hint for phones
    searchLabel: 'Maghanap ng panukalang batas',
  },

  nav: {
    home: 'Home',
    dashboard: 'Dashboard',
    legislation: 'Mga Panukalang Batas',
    news: "Balita",
    issues: "Mga Isyu",
    electedOfficials: 'Mga Halal na Opisyal',
    allOfficials: 'Lahat ng opisyal',
    house: 'Kapulungan ng mga Kinatawan',
    senators: 'Mga Senador',
    president: 'Pangulo',
    vicePresident: 'Pangalawang Pangulo',
    scotus: 'Korte Suprema',
    educationalResources: 'Mga Gabay sa Pag-aaral',
    interactiveMap: 'Interactive na Mapa',
    about: 'Tungkol',
  },

  footer: {
    label: 'Footer',
    patreon: 'Suportahan kami sa Patreon',
    dataSource: 'Ang impormasyon tungkol sa mga panukalang batas ay mula sa opisyal na API ng Congress.gov.',
    privacy: 'Privacy',
  },

  chambers: {
    House: 'Kapulungan',
    Senate: 'Senado',
    Joint: 'Magkasanib',
  },
  statuses: {
    Introduced: 'Naihain',
    'In Committee': 'Nasa komite',
    'Passed House': 'Pumasa sa Kapulungan',
    'Passed Senate': 'Pumasa sa Senado',
    'Sent to President': 'Ipinadala sa Pangulo',
    'Became Law': 'Naging batas',
    Vetoed: 'Na-veto',
  },
  parties: {
    Democratic: 'Demokratiko',
    Republican: 'Republikano',
    Independent: 'Independiyente',
  },
  policyAreas: {
    'Agriculture and Food': 'Agrikultura at pagkain',
    Animals: 'Mga hayop',
    'Armed Forces and National Security': 'Sandatahang lakas at pambansang seguridad',
    'Arts, Culture, Religion': 'Sining, kultura at relihiyon',
    'Civil Rights and Liberties, Minority Issues': 'Karapatang sibil, kalayaan at mga minorya',
    Commerce: 'Komersiyo',
    Congress: 'Kongreso',
    'Crime and Law Enforcement': 'Krimen at pagpapatupad ng batas',
    'Economics and Public Finance': 'Ekonomiya at pampublikong pananalapi',
    Education: 'Edukasyon',
    'Emergency Management': 'Pamamahala sa emerhensiya',
    Energy: 'Enerhiya',
    'Environmental Protection': 'Pangangalaga sa kapaligiran',
    Families: 'Mga pamilya',
    'Finance and Financial Sector': 'Pananalapi at sektor ng pananalapi',
    'Foreign Trade and International Finance': 'Kalakalang panlabas at pandaigdigang pananalapi',
    'Government Operations and Politics': 'Operasyon ng pamahalaan at pulitika',
    Health: 'Kalusugan',
    'Housing and Community Development': 'Pabahay at pagpapaunlad ng komunidad',
    Immigration: 'Imigrasyon',
    'International Affairs': 'Ugnayang panlabas',
    'Labor and Employment': 'Paggawa at trabaho',
    Law: 'Batas',
    'Native Americans': 'Mga katutubong Amerikano',
    'Private Legislation': 'Pribadong batas',
    'Public Lands and Natural Resources': 'Pampublikong lupain at likas na yaman',
    'Science, Technology, Communications': 'Agham, teknolohiya at komunikasyon',
    'Social Sciences and History': 'Agham panlipunan at kasaysayan',
    'Social Welfare': 'Kapakanang panlipunan',
    'Sports and Recreation': 'Palakasan at libangan',
    Taxation: 'Pagbubuwis',
    'Transportation and Public Works': 'Transportasyon at pampublikong gawain',
    'Water Resources Development': 'Pagpapaunlad ng yamang-tubig',
  },
  // Tagalog keeps state names as they are, apart from these.
  states: {
    'District of Columbia': 'Distrito ng Columbia',
    'Northern Mariana Islands': 'Hilagang Kapuluang Mariana',
    'Virgin Islands': 'U.S. Virgin Islands',
  },

  serverErrors: {
    "We couldn't find that address. Try the full street address with city and state.":
      'Hindi namin mahanap ang address na iyan. Subukan ang buong street address, kasama ang lungsod at estado.',
    "We couldn't reach the Census Bureau's address lookup. Please try again in a minute.":
      'Hindi namin maabot ang address lookup ng Census Bureau. Pakisubukang muli pagkalipas ng isang minuto.',
    'Please enter a full street address, city, and state.': 'Pakilagay ang buong street address, lungsod at estado.',
    'Please sign in.': 'Paki-sign in.',
    'You can track up to 500 items.': 'Hanggang 500 item lang ang puwede mong i-track.',
    'Something went wrong on our end.': 'May nangyaring mali sa aming panig.',
    'Not found': 'Hindi nahanap',
    'Invalid item': 'Hindi wastong item',
    'Invalid district': 'Hindi wastong distrito',
    'Invalid state': 'Hindi wastong estado',
    'Not allowed': 'Hindi pinapayagan',
  },

  bills: {
    congress: (n: number) => `Ika-${n} na Kongreso`,
    latestAction: 'Pinakabagong aksiyon',
    latestActionOn: (date: string) => `Pinakabagong aksiyon (${date})`,
  },

  home: {
    heroTitle: 'Sino ang kumakatawan sa iyo sa Kongreso?',
    heroText:
      'Ilagay ang iyong address para makilala ang iyong kinatawan at dalawang senador, at sundan ang mga panukalang batas na pinagtatrabahuhan nila, sa simpleng salita at gamit ang opisyal na datos mula sa Congress.gov.',
    sections: {
      legislation: {
        title: 'Mga Panukalang Batas',
        text: 'Maghanap ng mga panukalang batas mula {year} hanggang ngayon at tingnan kung nasaan na ang bawat isa.',
        link: 'Tingnan ang mga panukalang batas',
      },
      officials: {
        title: 'Mga Halal na Opisyal',
        text: 'Hanapin ang iyong mga senador at kinatawan at tingnan ang mga panukalang batas na inihahain nila.',
        link: 'Kilalanin ang iyong mga kinatawan',
      },
      learn: {
        title: 'Paano gumagana ang Kongreso',
        text: 'Mga gabay sa simpleng salita tungkol sa kung paano nagiging batas ang isang panukala, ang tatlong sangay ng pamahalaan at mga karaniwang termino.',
        link: 'Magsimulang matuto',
      },
    },
    latestTitle: 'Pinakabago sa Kongreso',
    seeAll: 'Tingnan lahat ng panukalang batas',
    loadingLatest: 'Nilo-load ang pinakabagong mga panukalang batas',
    latestError: 'Hindi ma-load ang pinakabagong mga panukalang batas ngayon. Pakisubukang muli pagkalipas ng ilang minuto.',
    noBills: 'Wala pang naka-load na panukalang batas. Bumalik ulit mamaya.',
    followTitle: 'Sundan ang mga panukalang batas na mahalaga sa iyo',
    followText: 'Gumawa ng libreng account para ma-track ang mga panukalang batas at opisyal sa sarili mong Dashboard.',
    followButton: 'Mag-sign in o gumawa ng account',
  },

  reps: {
    placeholder: 'Ang iyong address, tulad ng 123 Main St, Sacramento, CA',
    addressLabel: 'Ang address ng iyong tirahan',
    button: 'Hanapin ang Aking mga Kinatawan',
    privacy:
      'Ilagay ang buong street address, kasama ang lungsod at estado. Ipinapadala lang ito sa U.S. Census Bureau para mahanap ang iyong distrito, at hindi namin ito itinatago.',
    looking: 'Hinahanap ang iyong distrito',
    zipHint:
      'Hindi sapat ang ZIP code lang, dahil maraming ZIP code ang sakop ng higit sa isang distrito. Idagdag ang street, lungsod at estado, tulad ng 123 Main St, Vacaville, CA.',
    searchFailed: 'Hindi gumana ang paghahanap. Pakisubukang muli.',
    resultsFor: (place: string) => `Ang iyong mga kinatawan para sa ${place}`,
    noMembers: 'Nahanap namin ang iyong distrito, pero hindi pa naka-load ang mga miyembro nito. Bumalik ulit mamaya.',
    saved: (dashboardLink: ReactNode): ReactNode => (
      <>Tapos na. Makikita na ang iyong mga kinatawan sa iyong {dashboardLink}.</>
    ),
    saveButton: 'I-save sa aking Dashboard',
    saveNote: 'Ang estado at distrito mo lang ang naise-save, hindi ang iyong address.',
    signInToSave: (signInLink: ReactNode): ReactNode => (
      <>{signInLink} para i-save ang iyong mga kinatawan sa iyong Dashboard.</>
    ),
    district: (state: string, district: number) => `${state}, Distrito ${district}`,
    atLarge: (state: string) => `${state} (iisang distrito para sa buong estado)`,
  },

  track: {
    signInToTrack: 'Mag-sign in para i-track',
    tracking: 'Tina-track',
    track: 'I-track',
  },

  legislation: {
    title: 'Mga Panukalang Batas',
    intro:
      'Maghanap ng panukalang batas ayon sa keyword o numero (tulad ng "HR 1234") at i-filter ayon sa kapulungan, katayuan, Kongreso, paksa, may-akda o komite.',
    searchLabel: 'Maghanap ng panukalang batas',
    searchPlaceholder: 'Subukan ang health care, veterans o HR 1234',
    englishSearchNote:
      'Nakasulat sa Ingles ang mga panukalang batas, kaya mga salitang Ingles ang gamitin sa paghahanap, tulad ng "health" (kalusugan) o "veterans" (mga beterano). Gumagana sa Tagalog ang mga filter sa ibaba.',
    chamber: 'Kapulungan',
    bothChambers: 'Pareho',
    status: 'Katayuan',
    anyStatus: 'Anumang katayuan',
    congress: 'Kongreso',
    anyCongress: 'Anumang Kongreso',
    sortBy: 'Ayusin ayon sa',
    sortLatest: 'Pinakabagong aksiyon',
    sortIntroduced: 'Kamakailang naihain',
    topic: 'Paksa',
    anyTopic: 'Anumang paksa',
    sponsor: 'May-akda',
    sponsorPlaceholder: 'Mag-type ng pangalan',
    noSponsors: 'Walang nahanap na mambabatas',
    committee: 'Komite',
    anyCommittee: 'Anumang komite',
    loadingBills: 'Nilo-load ang mga panukalang batas',
    loadError: 'Hindi ma-load ang mga panukalang batas ngayon. Pakisubukang muli mamaya.',
    noMatches: 'Walang panukalang batas na tugma sa mga filter na iyan. Subukang bawasan ang mga filter o gumamit ng ibang salita.',
    noneYet: 'Wala pang nahanap na panukalang batas.',
    olderBills: (year: string, link: ReactNode): ReactNode => (
      <>May mga panukalang batas ang Policy Explained mula {year} hanggang ngayon. Para sa mas lumang panukalang batas, maghanap sa {link}.</>
    ),
    olderBillsLink: 'Congress.gov',
    stillLoading:
      ' Idinadagdag pa ang datos ng may-akda at komite sa mas lumang mga panukalang batas, kaya mas marami pang resulta ang lalabas sa mga susunod na araw.',
    count: (total: string, n: number, search: string) =>
      `${total} panukalang batas${search ? ` para sa "${search}"` : ''}`,
  },

  bill: {
    loading: 'Nilo-load ang panukalang batas',
    notFound: 'Hindi namin mahanap ang panukalang batas na iyan, o hindi ito ma-load ngayon.',
    back: 'Bumalik sa lahat ng panukalang batas',
    sponsor: 'May-akda',
    cosponsors: 'Mga kapwa may-akda',
    introduced: 'Naihain noong',
    latestAction: 'Pinakabagong aksiyon',
    plainEnglish: 'Sa simpleng salita',
    plainNote: "Isinulat ng AI mula sa opisyal na buod sa ibaba, kaya maaaring may mga detalyeng wala rito. Kapag magkaiba, ang opisyal na buod ang tama.",
    plainLoading: "Isinusulat ang bersyon sa simpleng salita…",
    sidesTitle: "Ano ang sinasabi ng bawat panig",
    sidesNote: "Ibinuod ng AI mula sa opisyal na ulat ng komite, ayon sa sariling pananalita ng bawat panig. Walang kinakampihan ang Policy Explained.",
    sidesLink: "Basahin ang ulat ng komite",
    officialSummary: 'Opisyal na buod',
    writtenByCrs: 'Isinulat ng Congressional Research Service (tanggapan ng pananaliksik ng Kongreso)',
    noSummary: 'Wala pang opisyal na buod. Karaniwang inilalabas ang mga buod ilang linggo matapos maihain ang panukalang batas.',
    readFull: 'Basahin ang buong panukalang batas sa Congress.gov (sa Ingles)',
    translating: 'Isinasalin sa Tagalog ang panukalang batas na ito...',
    machineNote:
      'Awtomatikong isinalin ang pamagat, pinakabagong aksiyon at buod ng panukalang batas na ito. Ang bersiyong Ingles ang opisyal.',
    showEnglish: 'Ipakita sa Ingles',
    showTranslation: 'Ipakita ang salin',
    limitNote:
      'Naabot na namin ang limit ng awtomatikong pagsasalin para sa araw na ito, kaya nasa Ingles muna ang panukalang batas na ito. Pakisubukang muli mamaya.',
    errorNote: 'Hindi maisalin ang panukalang batas na ito ngayon, kaya nasa Ingles ito. Pakisubukang muli mamaya.',
    summaryTooLong: 'Masyadong mahaba ang buod na ito para sa awtomatikong pagsasalin, kaya nasa Ingles ito.',
    sourcesTitle: 'Saan galing ang impormasyong ito',
    sourceData: 'Ang mga detalye ng panukalang batas ay galing sa Congress.gov, ang opisyal na website para sa pederal na batas, na pinapatakbo ng Library of Congress.',
    sourceSummary: 'Ang opisyal na buod ay isinusulat ng Congressional Research Service (CRS), isang tanggapang walang kinikilingang partido na nagtatrabaho para sa Kongreso.',
    aiNote: "Sa mga pahina ng panukalang batas, gumagamit ang Policy Explained ng AI sa dalawang bagay: pagsulat ng bersyon sa simpleng salita ng opisyal na buod ng isang panukalang batas, na laging ipinapakita kasama ng opisyal na buod, at pagsasalin ng mga pahina sa ibang wika. Ang opisyal na teksto sa Ingles ang laging opisyal na bersyon.",
    lastUpdated: (date: string) => `Huling in-update ng Congress.gov ang panukalang batas na ito noong ${date}.`,
  },

  officials: {
    title: 'Mga Halal na Opisyal',
    intro: 'Alamin kung sino ang kumakatawan sa iyo sa Washington, ano ang ginagawa nila at paano gumagana ang bawat posisyon.',
    findTitle: 'Hanapin ang iyong mga kinatawan',
    learnMore: 'Alamin pa',
    sections: {
      house: { title: 'Kapulungan ng mga Kinatawan', text: '435 miyembrong may boto, isa sa bawat distrito.' },
      senate: { title: 'Mga Senador', text: 'Dalawang senador sa bawat estado.' },
      president: { title: 'Pangulo', text: 'Namumuno sa sangay na tagapagpaganap at pumipirma o nagbe-veto ng mga panukalang batas.' },
      vicePresident: { title: 'Pangalawang Pangulo', text: 'Bumoboto para putulin ang tabla sa Senado.' },
      scotus: { title: 'Korte Suprema', text: 'Siyam na mahistrado na nagpapasya kung sumusunod sa Konstitusyon ang mga batas.' },
    },
  },

  members: {
    house: {
      title: 'Kapulungan ng mga Kinatawan',
      intro:
        'May 435 miyembrong may boto ang Kapulungan, inihahalal tuwing dalawang taon, at bawat isa ay kumakatawan sa isang distrito. Hanapin ang sa iyo ayon sa estado.',
    },
    senate: {
      title: 'Mga Senador',
      intro: 'May dalawang senador ang bawat estado, inihahalal para sa anim na taong termino. Hanapin ang sa iyo ayon sa estado.',
    },
    searchByName: 'Maghanap ayon sa pangalan',
    state: 'Estado',
    allStates: 'Lahat ng estado',
    party: 'Partido',
    allParties: 'Lahat ng partido',
    loading: 'Nilo-load ang mga mambabatas',
    loadError: 'Hindi ma-load ang mga miyembro ng Kongreso ngayon. Pakisubukang muli mamaya.',
    noMatches: 'Walang mambabatas na tugma sa mga filter na iyan.',
    count: (n: number) => `${n} mambabatas`,
    senatorFrom: (state: string) => `Senador mula sa ${state}`,
    repAtLarge: (state: string) => `Kinatawan para sa ${state} (iisang distrito)`,
    repForDistrict: (state: string, district: number) => `Kinatawan para sa ${state}, Distrito ${district}`,
  },

  member: {
    loading: 'Nilo-load ang mambabatas',
    notFound: 'Hindi namin mahanap ang miyembro ng Kongreso na iyan, o hindi ma-load ang kanilang page ngayon.',
    backToOfficials: 'Bumalik sa Mga Halal na Opisyal',
    backToSenators: 'Bumalik sa lahat ng senador',
    backToHouse: 'Bumalik sa Kapulungan',
    since: (year: string | number) => `Nasa Kongreso mula ${year}`,
    notServing: 'Hindi na nanunungkulan',
    sponsored: 'Mga inihaing panukalang batas',
    cosponsored: 'Mga panukalang batas bilang kapwa may-akda',
    phone: 'Telepono ng opisina sa DC',
    office: 'Opisina sa DC',
    website: 'Opisyal na website',
    recentBills: 'Mga kamakailang inihaing panukalang batas',
    noRecent: 'Walang nahanap na kamakailang panukalang batas.',
    showingRecent: 'Ipinapakita ang 10 pinakabago.',
  },

  offices: {
    president: {
      title: 'Pangulo',
      paragraphs: [
        'Ang Pangulo ang namumuno sa sangay na tagapagpaganap, na nagpapatupad ng mga batas na ipinapasa ng Kongreso. Inihahalal ang Pangulo tuwing apat na taon at puwedeng manungkulan nang dalawang termino.',
        'Kapag nagpasa ang Kongreso ng panukalang batas, puwede itong pirmahan ng Pangulo para maging batas o i-veto ito. Puwedeng baligtarin ng Kongreso ang veto sa pamamagitan ng dalawang-katlong boto sa Kapulungan at sa Senado.',
        'Ang Pangulo rin ang punong komandante ng sandatahang lakas, pumipirma ng mga kasunduan kapag sang-ayon ang Senado, at nagnonomina ng mga pederal na hukom, mga mahistrado ng Korte Suprema at mga miyembro ng gabinete.',
      ],
      linkLabel: 'Tingnan ang kasalukuyang administrasyon sa WhiteHouse.gov',
    },
    vicePresident: {
      title: 'Pangalawang Pangulo',
      paragraphs: [
        'Inihahalal ang Pangalawang Pangulo kasama ng Pangulo at siya ang unang hahalili kung hindi na makapaglingkod ang Pangulo.',
        'Ang Pangalawang Pangulo rin ang Pangulo ng Senado. Hindi siya bumoboto sa karamihan ng panukalang batas, pero siya ang bumoboto para putulin ang tabla kapag 50-50 ang Senado.',
      ],
      linkLabel: 'Tingnan ang kasalukuyang administrasyon sa WhiteHouse.gov',
    },
    scotus: {
      title: 'Korte Suprema',
      paragraphs: [
        'Ang Korte Suprema ang pinakamataas na hukuman sa bansa. May siyam itong mahistrado: isang Punong Mahistrado (Chief Justice) at walong Kasamang Mahistrado.',
        'Ang mga mahistrado ay nominado ng Pangulo at kinukumpirma ng Senado, at puwede silang manungkulan habambuhay.',
        'Nagpapasya ang Korte kung sumusunod sa Konstitusyon ang mga batas at aksiyon ng pamahalaan. Saklaw ng mga desisyon nito ang buong bansa at mababago lang ng isang desisyon sa hinaharap o ng isang susog sa Konstitusyon.',
      ],
      linkLabel: 'Tingnan ang kasalukuyang mga mahistrado sa SupremeCourt.gov',
    },
  },

  dashboard: {
    title: 'Ang Iyong Dashboard',
    signedOutText: 'Mag-sign in para magkaroon ng listahan ng mga panukalang batas at halal na opisyal na gusto mong sundan.',
    signedInAs: (who: string) => `Naka-sign in bilang ${who}`,
    loadingTracked: 'Nilo-load ang mga tina-track mo',
    myReps: 'Ang Aking mga Kinatawan',
    districtLoadError: 'Hindi ma-load ang mga naka-save mong kinatawan. Paki-refresh ang page.',
    removeError: 'Hindi ito naalis. Pakisubukang muli.',
    changeAddress: 'Palitan ang address',
    remove: 'Alisin',
    enterAddress: 'Ilagay ang iyong address at piliin ang I-save para makita rito ang iyong mga kinatawan.',
    billsTracked: (n: number) => `Mga panukalang batas na tina-track mo (${n})`,
    noBills: (legislationLink: ReactNode): ReactNode => (
      <>Wala ka pang tina-track na panukalang batas. Magbukas ng panukalang batas sa {legislationLink} at piliin ang I-track.</>
    ),
    billLoadError: (id: string) => `Hindi ma-load ang detalye ng ${id}.`,
    openIt: 'Buksan',
    officialsTracked: (n: number) => `Mga opisyal na tina-track mo (${n})`,
    noOfficials: (officialsLink: ReactNode): ReactNode => (
      <>Wala ka pang tina-track na opisyal. Hanapin ang sa iyo sa {officialsLink} at piliin ang I-track.</>
    ),
  },

  privacy: {
    title: 'Privacy',
    updated: (date: string) => `Huling na-update: ${date}`,
    intro: 'Kaunti lang hangga’t maaari ang impormasyong itinatago ng Policy Explained tungkol sa iyo. Ipinapaliwanag ng pahinang ito kung ano ang iniimbak ng site, ano ang ipinapadala nito sa ibang serbisyo, at ano ang maaari mong burahin.',
    sections: [
      {
        title: 'Kung nagba-browse ka lang',
        items: [
          'Hindi mo kailangan ng account para magbasa ng mga panukalang batas, hanapin ang iyong mga kinatawan o gamitin ang mga gabay.',
          'Ang wikang pinili mo ay naka-save lang sa sarili mong browser, para bumukas ang site sa wikang iyon sa susunod.',
          'Gumagamit ang site ng Google Analytics para sa Firebase para bilangin ang mga pagbisita at makita kung aling mga pahina ang ginagamit. Kinokolekta ng Google ang impormasyon gaya ng mga pahinang tinitingnan mo, ang iyong device at browser at ang iyong pangkalahatang lugar, at gumagamit ito ng cookies para paghiwalayin ang mga pagbisita.',
          'Ang mga font ay galing sa Google Fonts at ang mga larawan ng mga miyembro ng Kongreso ay galing sa Congress.gov, kaya natatanggap ng mga serbisyong iyon ang request ng iyong browser.',
        ],
      },
      {
        title: 'Kung hahanapin mo ang iyong address',
        items: [
          'Ipinapadala ng aming server ang iyong address sa address lookup ng U.S. Census Bureau para hanapin ang iyong distrito. Nakikita ng Census Bureau ang address, pero hindi kung sino ka.',
          'Hindi iniimbak ng Policy Explained ang address.',
        ],
      },
      {
        title: 'Kung gagawa ka ng account',
        items: [
          'Ang pag-sign in ay hinahawakan ng Google Firebase, na nagtatago ng iyong email address, at ng iyong pangalan kung mag-sign in ka gamit ang Google. Ang iyong password ay diretsong napupunta sa Firebase at hindi kailanman iniimbak ng Policy Explained.',
          'Iniimbak ng Policy Explained ang ID ng iyong account kasama ang mga panukala at opisyal na sinusundan mo.',
          'Kung ise-save mo ang iyong distrito sa Dashboard, ang estado at numero ng distrito lang ang itinatago, hindi kailanman ang iyong address.',
          'Maaari mong alisin ang mga sinusundan mo at ang naka-save na distrito sa iyong Dashboard anumang oras. Para burahin ang iyong account, magpadala ng request sa pahinang Mag-ulat ng problema.',
        ],
      },
      {
        title: 'Kung mag-uulat ka ng mali',
        items: [
          'Ang iyong ulat, ang pahinang tinutukoy nito at ang iyong wika ay itinatago hanggang maasikaso ang ulat, saka binubura.',
          'Itinatago lang ang iyong email kung ilalagay mo ito, at ginagamit lang ito para sumagot sa iyo.',
          'Para limitahan ang spam, ang iyong koneksyon ay itinatago lang bilang isang ginulong code na nagbabago araw-araw.',
        ],
      },
      {
        title: 'Mga pagsasalin',
        items: [
          'Kapag isinalin ang isang pahina, ang pampublikong teksto lang ng panukalang batas ang ipinapadala sa AI service ng Cloudflare. Walang ipinapadalang tungkol sa iyo.',
        ],
      },
      {
        title: 'Ang hindi ginagawa ng Policy Explained',
        items: [
          'Hindi ibinebenta ng Policy Explained ang iyong impormasyon, at walang mga ad.',
          'Tumatakbo ang site sa Cloudflare, na humahawak sa iyong koneksyon para ipakita ang mga pahina, gaya ng anumang web host.',
        ],
      },
    ],
  },

  login: {
    unavailable: 'Hindi pa puwedeng mag-sign in ngayon.',
    createTitle: 'Gumawa ng account',
    welcomeTitle: 'Maligayang pagbabalik',
    createText: 'Kapag may account ka, puwede mong i-track ang mga panukalang batas at opisyal sa iyong Dashboard.',
    welcomeText: 'Mag-sign in para makita ang mga panukalang batas at opisyal na tina-track mo.',
    email: 'Email',
    password: 'Password',
    forgot: 'Nakalimutan ang password?',
    signUp: 'Gumawa ng account',
    signIn: 'Mag-sign in',
    or: 'o',
    google: 'Magpatuloy gamit ang Google',
    haveAccount: 'May account ka na?',
    noAccount: 'Wala ka pang account?',
    signInHere: 'Mag-sign in dito',
    signUpHere: 'Gumawa rito',
    typeEmailFirst: 'Ilagay ang iyong email sa itaas, tapos piliin ulit ang "Nakalimutan ang password?".',
    resetSent: (email: string) => `Kung may account para sa ${email}, nagpadala kami ng link para ma-reset ang password.`,
    errors: {
      wrongPassword: 'Hindi tugma ang email at password na iyan sa anumang account.',
      emailInUse: 'May account na gamit ang email na iyan. Subukang mag-sign in.',
      weakPassword: 'Gumamit ng password na may hindi bababa sa 6 na character.',
      invalidEmail: 'Pakilagay ang wastong email.',
      popupClosed: 'Nagsara ang window ng Google bago natapos ang pag-sign in.',
      unauthorizedDomain: 'Hindi pa naka-set up ang pag-sign in para sa address na ito.',
      tooManyRequests: 'Masyadong maraming subok. Maghintay ng ilang minuto at subukang muli.',
    },
  },

  report: {
    button: 'Mag-ulat ng mali',
    prompt: 'May nakita kang mali sa pahinang ito?',
    title: 'Mag-ulat ng mali',
    intro: 'Sabihin sa amin kung ano ang mukhang mali at, kung kaya mo, kung saan mo nakita ang tamang impormasyon. Sinusuri ang bawat ulat laban sa opisyal na sanggunian.',
    messageLabel: 'Ano ang mukhang mali?',
    emailLabel: 'Iyong email (opsyonal)',
    emailHelp: 'Kung gusto mo lang ng sagot. Hindi ito ginagamit sa iba pang bagay.',
    send: 'Ipadala ang ulat',
    sending: 'Ipinapadala',
    thanks: 'Salamat. Susuriin namin ito laban sa opisyal na sanggunian at aayusin kung mali.',
    close: 'Isara',
    error: 'Hindi naipadala. Pakisubukang muli pagkalipas ng ilang minuto.',
    tooShort: 'Pakilarawan ang problema sa ilang salita.',
    tooMany: 'Masyadong maraming ulat ang naipadala mula rito ngayong araw. Pakisubukang muli bukas.',
    badEmail: 'Mukhang hindi tama ang email na iyan. Suriin ito o iwanang blangko.',
    pageTitle: 'Mag-ulat ng problema',
    pageIntro: 'May nakitang mali, sirang link o bagay na mahirap intindihin? Ipaalam sa amin.',
    correctionsTitle: 'Paano ginagawa ang pagwawasto',
    correctionsText: 'Sinusuri ang bawat ulat laban sa opisyal na sanggunian, at inaayos agad ang mga mali sa Policy Explained. Direktang galing sa Congress.gov ang mga detalye ng panukalang batas, kaya naitatama ang mali roon kapag in-update ng Congress.gov ang rekord nito.',
    footer: 'Mag-ulat ng problema',
    aboutLink: 'May nakitang mali? Iulat ito',
  },

  comingSoon: {
    text: 'Malapit nang ilabas ang seksiyong ito.',
    meanwhile: (link: ReactNode): ReactNode => <>Habang hinihintay, puwede mong tingnan ang {link}.</>,
    currentLegislation: 'kasalukuyang mga panukalang batas',
  },

  about: {
    title: 'Tungkol sa Policy Explained',
    mission: 'Pagbubukas ng pakikilahok sa pamahalaan para sa lahat',
    missionText: 'Ginagawang madaling hanapin at unawain ng Policy Explained ang mga batas at patakaran, para ang sinumang may gusto ay makaramdam na may sapat na kaalaman at lakas ng loob na makilahok.',
    sections: [
      { title: 'Ano ang magagawa mo rito', text: 'Tingnan ang mga panukalang batas na pinag-uusapan ng Kongreso, alamin kung sino ang kumakatawan sa iyo gamit ang iyong address, sundan ang mga panukala at opisyal sa sarili mong Dashboard, at alamin kung paano gumagana ang Kongreso, sa 19 na wika.' },
      { title: 'Malaya at walang kinikilingang partido', text: 'Ang Policy Explained ay isang malayang proyekto. Wala itong kaugnayan sa anumang partido, kandidato, kampanya o ahensya ng gobyerno, at hindi nito sinasabi kung ano ang dapat mong isipin tungkol sa isang panukalang batas. Kahit ang mga kulay ay umiiwas sa pula at asul ng mga partido.' },
      { title: 'Saan galing ang impormasyon', text: 'Ang mga panukalang batas at miyembro ng Kongreso ay galing sa Congress.gov, ang opisyal na site na pinapatakbo ng Library of Congress. Ang mga opisyal na buod ay isinusulat ng Congressional Research Service. Ginagamit ng paghahanap sa address ang U.S. Census Bureau. Bawat pahina ng panukala ay may link sa opisyal na rekord nito. Gumagamit din ng mga pag-aaral ang mga gabay sa isyu, at ipinapakita ng bawat isa kung sino ang nagbayad.' },
      { title: 'Paano ginagamit ang AI', text: "Sumusulat ang AI ng bersyon sa simpleng salita ng opisyal na buod ng bawat panukalang batas at ibinubuod nito ang sinasabi ng bawat panig sa mga opisyal na ulat ng komite. Laging ipinapakita ang mga ito sa tabi ng opisyal na teksto, at hindi kailanman nagdaragdag ng opinyon. Isinasalin din ng AI ang mga pahina sa ibang wika. Ang teksto sa Ingles ang laging opisyal na bersyon, at bawat isinaling pahina ng panukalang batas ay may link pabalik sa Ingles. Gumagawa rin ang AI ng burador ng mga gabay sa isyu mula sa mga sangguniang naka-link sa mga ito, at sinusuri ng isang tao ang mga ito bago ilathala." },
      { title: 'Paano pinopondohan ang site', text: 'Sinusuportahan ang Policy Explained ng mga mambabasa sa Patreon. Walang mga ad sa site.' },
    ],
    patreon: 'Suportahan ang Policy Explained sa Patreon',
    learnMore: 'Alamin kung paano suriin ang isang pahayag at ang aming listahan ng mapagkakatiwalaang sanggunian',
  },

  notFound: {
    title: 'Hindi nahanap ang page',
    text: 'Hindi namin mahanap ang page na iyan.',
    home: 'Pumunta sa home page',
  },

  news: {
    title: "Balita",
    intro: "Mga opisyal na update mula sa Kongreso at mga ahensya ng pederal na pamahalaan, pinakabago muna: mga gawain sa sahig ng Kongreso, mga bagong batas, mga tantiya ng gastos, mga ulat ng tagapagbantay at pananaliksik. Bawat headline ay bumubukas sa opisyal na website.",
    source: "Pinagmulan",
    allSources: "Lahat ng pinagmulan",
    loading: "Nilo-load ang balita",
    error: "Hindi ma-load ang balita sa ngayon. Pakisubukan ulit mamaya.",
    empty: "Wala pang headline. Sinusuri ng site ang bawat pinagmulan mga isang beses bawat oras.",
    more: "Magpakita pa",
    englishNote: "Nasa Ingles ang mga headline, kung paano ito inilathala ng mga opisyal na pinagmulan.",
    inTheNews: "Sa balita",
  },

  issues: {
    title: "Mga Isyu",
    intro: "Malalaking paksa sa balita, ipinaliwanag gamit ang katotohanan. Sinasabi ng bawat gabay kung ano ang gagawin ng mga panukalang batas, ano ang natuklasan ng mga pag-aaral at sino ang nagbayad sa mga ito, at ano ang sinasabi ng bawat panig.",
    englishNote: "Nasa Ingles pa lang ang mga gabay sa ngayon. Puwede kang magtanong sa assistant sa iyong wika.",
    loading: "Naglo-load",
    error: "Hindi ito ma-load ngayon. Pakisubukang muli mamaya.",
    notFound: "Wala pang gabay para sa isyung iyan.",
    all: "Lahat ng isyu",
    read: "Basahin ang gabay",
    checked: (date: string) => `Huling sinuri ang mga sanggunian noong ${date}.`,
    onThisPage: "Sa pahinang ito",
    short: "Ang maikling bersyon",
    today: "Ano ang kalagayan ngayon",
    how: "Paano ito gagana",
    bills: "Mga panukalang batas sa Kongreso",
    billsNote: "Buksan ang isang panukalang batas para makita ang opisyal na buod at kung nasaan na ito ngayon.",
    moreBills: "Maghanap ng iba pang panukalang batas tungkol sa isyung ito",
    findings: "Ano ang natuklasan ng mga pag-aaral",
    differ: "Bakit magkakaiba ang mga pagtataya",
    sides: "Ano ang sinasabi ng bawat panig",
    sidesNote: "Mga sariling argumento ito ng bawat panig, hindi mga natuklasan. Sundan ang mga link para mabasa nang buo.",
    supporters: "Mga sumusuporta",
    opponents: "Mga tutol",
    faq: "Mga karaniwang tanong",
    studies: "Aklatan ng mga sanggunian",
    checksTitle: "Paano kami pumipili ng mga pag-aaral",
    checksIntro: "Pareho ang pagtrato namin sa bawat pag-aaral, anuman ang pulitika nito:",
    checks: [
      { term: "Pera", text: "walang industriya, malaking pribadong donor o grupong may isinusulong na adhikain ang nagbayad dito." },
      { term: "Paraan", text: "ipinapakita nito ang datos at kung paano nakuha ang sagot." },
      { term: "Pagsusuri", text: "naghahanap kami ng mga pag-aaral na sinuri ng mga ekspertong hindi sumulat ng mga ito. Tatlong ulat ng gobyerno sa gabay tungkol sa minimum na sahod ang hindi nagsasabi kung sinuri ang mga ito ng mga eksperto mula sa labas." },
      { term: "Pagkakaiba", text: "kung iba ang naging resulta ng ibang mahusay na pag-aaral, sasabihin ito sa iyo ng gabay." },
    ],
    studiesNote: "Para sa bawat pag-aaral dito, ipinapakita namin kung sino ang nagbayad at kung ano ang alam namin tungkol sa sumuri nito. Ang mga numerong nakikita mo sa iba ay maaaring galing sa mga pag-aaral na hindi namin isinama.",
    paidBy: "Binayaran ng:",
    checkedBy: "Sinuri ng:",
    goodToKnow: "Magandang malaman:",
    found: "Ano ang natuklasan:",
    otherSources: "Iba pang sanggunian sa pahinang ito",
  },
  assistant: {
    button: "Magtanong",
    title: "Magtanong",
    intro: "Magtanong tungkol sa isang panukalang batas o kung paano gumagana ang Kongreso. May link sa sanggunian ang bawat sagot. Walang opinyon o payo sa pagboto.",
    placeholder: "I-type ang iyong tanong",
    send: "Ipadala",
    close: "Isara",
    thinking: "Hinahanap…",
    sources: "Mga sanggunian",
    openHere: "Buksan sa site na ito",
    guide: "Basahin ang buong gabay:",
    study: "Kaugnay na pag-aaral:",
    decline: "Mga katotohanang may sanggunian lang ang ibinabahagi ko, kaya hindi ako nagbibigay ng opinyon, hula, o payo sa pagboto. Maipapaliwanag ko kung ano ang sinasabi ng isang panukalang batas, nasaan na ito, o kung paano gumagana ang Kongreso.",
    offTopic: "Masasagot ko ang mga tanong tungkol sa mga panukalang batas, sa Kongreso, at sa kung paano gumagana ang pamahalaan ng Estados Unidos.",
    notFound: "Hindi ko iyon nakita sa aking mga sanggunian, kaya hindi ako manghuhula. Subukang maghanap ng mga panukalang batas o magtanong sa ibang paraan.",
    billsOnly: "Hindi ko ito masagot mula sa mga opisyal na sanggunian, pero tugma sa tanong mo ang mga panukalang batas na ito:",
    resting: (time: string) => `Nagpapahinga ako hanggang ${time}, kapag nag-reset ang libreng pang-araw-araw na limitasyon. Puwede ka pa ring maghanap ng mga panukalang batas.`,
    slowDown: "Napakaraming tanong nang sabay-sabay. Maghintay ng isang minuto at subukan ulit.",
    error: "May nangyaring mali. Subukan ulit pagkalipas ng isang minuto.",
    tooLong: "Panatilihing wala pang 500 character ang iyong tanong.",
    searchLink: "Maghanap ng mga panukalang batas",
    checkNote: "Maaaring may mali ang mga sagot, kaya tingnan ang mga sanggunian.",
  },
  learn: {
    title: 'Paano gumagana ang Kongreso',
    intro: 'Maiikling gabay sa simpleng salita tungkol sa kung paano ginagawa ang mga pederal na batas at kung sino ang gumagawa nito.',
    onThisPage: 'Sa page na ito',
    nav: {
      check: 'Paano suriin ang isang pahayag',
      sources: 'Mapagkakatiwalaang sanggunian',
      steps: 'Paano nagiging batas ang panukala',
      branches: 'Ang tatlong sangay',
      types: 'Mga uri ng panukala',
      statuses: 'Ano ang ibig sabihin ng bawat katayuan',
      faq: 'Mga madalas itanong',
      glossary: 'Glosaryo',
    },
    stepsTitle: 'Paano nagiging batas ang panukala',
    steps: [
      {
        title: 'Inihahain ng isang mambabatas ang panukala',
        text: 'Miyembro lang ng Kongreso ang puwedeng maghain ng panukalang batas. Ang naghain ay ang may-akda (sponsor), at ang mga pormal na sumusuporta ay mga kapwa may-akda (cosponsors). Ang mga panukalang nagtataas ng buwis ay dapat magsimula sa Kapulungan.',
      },
      {
        title: 'Sinusuri ito ng isang komite',
        text: 'Napupunta ang panukala sa komiteng humahawak sa paksa nito. Puwedeng magsagawa ang komite ng mga pagdinig, baguhin ang teksto sa isang pulong na tinatawag na markup, at bumoto kung ipapadala ito sa buong kapulungan. Karamihan ng panukala ay hindi na lumalampas sa yugtong ito.',
      },
      {
        title: 'Bumoboto ang buong kapulungan',
        text: 'Kapag inaprubahan ng komite, puwedeng pagdebatehan, baguhin at pagbotohan ng buong Kapulungan o Senado ang panukala. Sa Senado, kailangan ng 60 boto para tapusin ang debate sa karamihan ng panukala.',
      },
      {
        title: 'Ganoon din ang ginagawa ng kabilang kapulungan',
        text: 'Ang panukalang pumasa sa isang kapulungan ay napupunta sa kabila, na puwedeng ipasa ito nang walang pagbabago, baguhin ito o isantabi ito.',
      },
      {
        title: 'Iisang teksto ang ipinapasa ng dalawang kapulungan',
        text: 'Dapat ipasa ng Kapulungan at Senado ang eksaktong parehong mga salita. Kapag magkaiba ang kanilang bersiyon, nagkakasundo sila sa pamamagitan ng pagpapalitan ng mga pagbabago o sa isang conference committee.',
      },
      {
        title: 'Nagpapasya ang Pangulo',
        text: 'Puwedeng pirmahan ng Pangulo ang panukala para maging batas o i-veto ito. Puwedeng baligtarin ng Kongreso ang veto sa dalawang-katlong boto ng dalawang kapulungan. Kung walang gagawin ang Pangulo sa loob ng 10 araw (hindi kasama ang Linggo) habang may sesyon ang Kongreso, nagiging batas ang panukala kahit walang pirma. Kung natapos ang sesyon ng Kongreso sa panahong iyon, namamatay ang panukala, na tinatawag na pocket veto.',
      },
    ],
    fullDetails: (link: ReactNode): ReactNode => <>Para sa buong detalye, tingnan ang {link}.</>,
    fullDetailsLink: 'mga gabay sa proseso ng paggawa ng batas sa Congress.gov (sa Ingles)',
    branchesTitle: 'Ang tatlong sangay ng pamahalaan',
    branchesIntro: 'Hinahati ng Konstitusyon ang pederal na kapangyarihan sa tatlong bahagi, para mabantayan ng bawat sangay ang iba.',
    who: 'Sino:',
    whatItDoes: 'Ano ang ginagawa:',
    branches: [
      {
        name: 'Sangay na tagapagbatas',
        who: 'Ang Kongreso: ang Senado (100 senador, 2 bawat estado, 6 na taong termino) at ang Kapulungan ng mga Kinatawan (435 miyembrong may boto na inihahalal ayon sa distrito, 2 taong termino, at 6 na miyembrong walang boto).',
        does: 'Sumusulat at nagpapasa ng mga batas, nagtatakda ng pederal na badyet, kinukumpirma ang maraming nominado ng Pangulo (ang Senado), at puwedeng mag-impeach at magtanggal ng mga pederal na opisyal.',
      },
      {
        name: 'Sangay na tagapagpaganap',
        who: 'Ang Pangulo, Pangalawang Pangulo, gabinete at mga pederal na ahensiya.',
        does: 'Nagpapatupad ng mga batas, namumuno sa sandatahang lakas, pumipirma ng mga kasunduan kapag sang-ayon ang Senado, at puwedeng pumirma o mag-veto ng mga panukalang batas. Ang Pangalawang Pangulo rin ang namumuno sa Senado at bumoboto para putulin ang tabla.',
      },
      {
        name: 'Sangay na panghukuman',
        who: 'Ang Korte Suprema (9 na mahistradong itinalaga habambuhay) at ang mas mababang mga pederal na hukuman.',
        does: 'Nagpapasya sa mga kasong may kinalaman sa pederal na batas at sa Konstitusyon, at puwedeng ipawalang-bisa ang mga batas o aksiyong lumalabag sa Konstitusyon.',
      },
    ],
    typesTitle: 'Paano basahin ang numero ng panukala',
    typesIntro:
      'Ipinapakita ng mga titik bago ang numero kung saan nagsimula ang panukala at kung anong uri ito. Ang HR 1234 ay ang ika-1234 na panukalang batas ng Kapulungan.',
    types: [
      { code: 'H.R. / S.', text: 'Panukalang batas na nagsimula sa Kapulungan (H.R.) o sa Senado (S.). Kapag ipinasa ng dalawang kapulungan at pinirmahan ng Pangulo, nagiging batas ito.' },
      { code: 'H.J.Res. / S.J.Res.', text: 'Joint resolution (magkasanib na resolusyon). Gumagana ito tulad ng panukalang batas at puwedeng maging batas. Ito rin ang paraan ng Kongreso sa pagmumungkahi ng mga susog sa Konstitusyon, na ipinapadala sa mga estado sa halip na sa Pangulo.' },
      { code: 'H.Con.Res. / S.Con.Res.', text: 'Concurrent resolution. Ipinapasa ito ng dalawang kapulungan pero hindi ipinapadala sa Pangulo at hindi batas. Ginagamit ito sa mga bagay tulad ng plano ng badyet o mga patakarang pareho sa dalawang kapulungan.' },
      { code: 'H.Res. / S.Res.', text: 'Simple resolution. Isang kapulungan lang ang bumoboto. Ginagamit ito para sa mga patakaran ng kapulungang iyon o para magpahayag ng opinyon.' },
    ],
    statusesTitle: 'Ano ang ibig sabihin ng bawat katayuan sa site na ito',
    statuses: [
      { name: 'Naihain', text: 'Naitala na ang panukala at naghihintay ng susunod na hakbang.' },
      { name: 'Nasa komite', text: 'Sinusuri ng isang komite ang panukala.' },
      { name: 'Pumasa sa Kapulungan / Pumasa sa Senado', text: 'Ipinasa ito ng isang kapulungan, at kailangan pa ng kabila.' },
      { name: 'Ipinadala sa Pangulo', text: 'Ipinasa ng dalawang kapulungan ang parehong teksto, at hinihintay na ang Pangulo.' },
      { name: 'Naging batas', text: 'Napirmahan ito, o naging batas nang walang pirma o matapos baligtarin ang veto.' },
      { name: 'Na-veto', text: 'Tinanggihan ito ng Pangulo. Puwede pang subukan ng Kongreso na baligtarin ang veto.' },
    ],
    statusesNote:
      'Tinutukoy namin ang katayuan batay sa pinakabagong opisyal na aksiyon sa bawat panukala, kaya ang page ng panukala sa Congress.gov ang may huling salita.',
    checkTitle: 'Paano suriin ang isang pahayag',
    checkIntro: 'Bago ka magbahagi ng pahayag tungkol sa isang panukalang batas, batas o politiko, maglaan ng isang minuto para suriin ito. Hindi hinuhusgahan ng mga propesyonal na fact-checker ang isang sanggunian batay sa itsura nito. Nagbubukas sila ng mga bagong tab at tinitingnan kung ano ang sinasabi ng ibang mapagkakatiwalaang sanggunian. Tinatawag itong lateral reading.',
    checks: [
      { title: 'Huminto sandali', text: 'Kung ang isang pahayag ay nagpapagalit, nagpapatakot o nagpapasabik sa iyo, dahan-dahan muna. Sa ganitong matinding damdamin naibabahagi ang maling pahayag nang hindi sinusuri.' },
      { title: 'Alamin kung sino ang nasa likod nito', text: 'Hanapin sa bagong tab ang pangalan ng tao, grupo o website at tingnan kung ano ang sinasabi ng iba tungkol sa kanila. Hindi sapat ang sariling “About” na pahina ng site.' },
      { title: 'Maghanap ng fact-check', text: 'Hanapin ang pahayag kasama ang mga salitang “fact check.” Baka may nakasuri na nito.' },
      { title: 'Maghanap ng mas mahusay na ulat', text: 'Tingnan kung ilang maaasahang news outlet o eksperto ang nag-uulat ng parehong bagay.' },
      { title: 'Pumunta sa orihinal', text: 'Basahin mismo ang panukalang batas sa Congress.gov, ang tunay na tala ng botohan, o ang buong sipi o video, hindi lang ang buod ng ibang tao.' },
      { title: 'Suriin ang ebidensya', text: 'Itanong kung anong datos ang sumusuporta sa pahayag. Para sa gastos at resulta, maghanap ng opisyal na bilang mula sa mga sanggunian tulad ng Congressional Budget Office o Government Accountability Office.' },
      { title: 'Suriin ang petsa at konteksto', text: 'Madalas bumabalik ang mga lumang balita at larawan na parang bago.' },
      { title: 'Magbasa nang lampas sa headline', text: 'Isinusulat ang mga headline para makakuha ng click. Madalas iba ang sinasabi ng mga detalye.' },
      { title: 'Maghanap muli gamit ang ibang salita', text: 'Kung hindi pa malinaw ang nahanap mo, maghanap muli gamit ang kakatutunan mo lang.' },
    ],
    checkWarning: 'Hindi patunay ang itsura o address ng isang website. Ipinapakita ng .gov na address na isang tanggapan ng gobyerno ang naglathala nito, hindi na ito ay walang kinikilingan. Kahit sino ay makakakuha ng .org na address, at ang isang .edu na pahina ay maaaring personal na pahina ng isang tao sa halip na ng paaralan.',
    methodsCredit: 'Galing ang mga hakbang na ito sa kilalang paraan ng pagsusuri ng impormasyon: SIFT ni Mike Caulfield, Civic Online Reasoning ng Digital Inquiry Group, at ang News Literacy Project.',
    sourcesTitle: 'Mapagkakatiwalaang sanggunian',
    sourcesIntro: 'Pinapatakbo ang mga site na ito ng pederal na gobyerno o ng mga independiyente at walang kinikilingang organisasyon. Magagandang lugar ang mga ito para ikaw mismo ang sumuri ng mga katotohanan. Bawat link ay bubukas sa bagong tab. Karamihan ay nasa Ingles.',
    govTitle: 'Opisyal na sanggunian ng gobyerno',
    checkersTitle: 'Mga fact-checker at aralin',
    sourcesNote: 'Walang perpektong sanggunian. Ang paghahambing ng ilan ang pinakamahusay na paraan para makita ang buong larawan.',
    newTab: '(bubukas sa bagong tab)',
    sources: {
      loc: { name: 'Library of Congress', text: 'Ang pambansang aklatan ng U.S., na nagpapatakbo rin ng Congress.gov at ng mga ulat ng CRS. Maghanap sa mga makasaysayang dokumento, larawan at mapa nito, o humingi ng tulong sa isang librarian.' },
      lawGuides: { name: 'Mga gabay sa pananaliksik ng Law Library of Congress', text: 'Panimulang gabay sa pananaliksik tungkol sa mga batas, mula sa kasaysayan ng isang panukalang batas hanggang sa mga batas ng estado.' },
      congress: { name: 'Congress.gov', text: 'Ang opisyal na site ng mga pederal na panukalang batas. Basahin ang buong teksto, tingnan kung sino ang nagsulong nito, at subaybayan kung nasaan na ito.' },
      crs: { name: 'CRS Reports', text: 'Malinaw na paliwanag sa mga isyu ng patakaran, isinulat para sa mga miyembro ng Kongreso ng Congressional Research Service.' },
      cbo: { name: 'Congressional Budget Office (CBO)', text: 'Walang kinikilingang tantiya kung magkano ang magagastos ng isang panukalang batas.' },
      gao: { name: 'Government Accountability Office (GAO)', text: 'Mga ulat kung gumagana ang mga programa ng gobyerno at kung paano ginagastos ang pederal na pera.' },
      govinfo: { name: 'GovInfo', text: 'Opisyal na kopya ng mga pederal na batas, ng Congressional Record at ng Federal Register.' },
      scotus: { name: 'Mga desisyon ng Korte Suprema', text: 'Ang buong desisyon ng Korte, sa sarili nitong mga salita.' },
      factcheck: { name: 'FactCheck.org', text: 'Sinusuri ang mga pahayag ng mga politiko mula sa parehong partido. Pinapatakbo ng Annenberg Public Policy Center ng University of Pennsylvania.' },
      ap: { name: 'AP Fact Check', text: 'Sinusuri ng Associated Press ang mga pahayag na kumakalat sa balita.' },
      nlp: { name: 'News Literacy Project', text: 'Libreng aralin at pagsusulit para makilala ang maling impormasyon, para sa lahat ng edad.' },
    },
    faqTitle: 'Mga madalas itanong',
    faq: {
      whoQ: 'Sino ang kumakatawan sa akin sa Kongreso?',
      whoA: (home: ReactNode, officials: ReactNode): ReactNode => (
        <>
          Bawat estado ay may dalawang senador at hindi bababa sa isang kinatawan. Ilagay ang iyong address sa Hanapin ang
          Aking mga Kinatawan sa aming {home} o sa page na {officials} para makita ang iyong kinatawan at dalawang senador.
        </>
      ),
      homePage: 'home page',
      officialsPage: 'Mga Halal na Opisyal',
      contactQ: 'Paano ko makokontak ang aking mga senador o kinatawan?',
      contactA: (link: ReactNode): ReactNode => (
        <>
          Ipinapakita ng page ng bawat opisyal dito ang kanilang telepono at website kapag mayroon nito ang Congress.gov.
          May {link} din ang Senado.
        </>
      ),
      contactLink: 'listahan ng contact ng lahat ng senador (sa Ingles)',
      whyQ: 'Bakit maraming panukalang batas ang hindi umuusad?',
      whyIntro: 'Libu-libong panukalang batas ang inihahain sa bawat Kongreso, at kaunti lang ang nagiging batas.',
      whyReasons: [
        'Halos lahat ng panukala ay napupunta sa komite, at ang komite ang pumipili kung alin ang dirinigin at pagbobotohan, kaya karamihan ay doon na natitigil.',
        'Ang ilan ay tumutugon sa isang lokal na problema o sa hiling ng mga botante.',
        'Ang ilan ay nagpapakita ng paninindigan ng isang mambabatas o nagtatala ng isang prayoridad.',
        'Ang ilan ay unti-unting nagkakaroon ng mga kapwa may-akda, kadalasan sa loob ng ilang Kongreso.',
        'Ang ilan ay ginawa para isama sa mas malaking panukala sa ibang pagkakataon, tulad ng taunang panukala sa depensa o panukala sa badyet.',
        'Ang ilan ay kapares na panukala: kaparehong bersiyon sa kabilang kapulungan, para sabay na umusad ang dalawa.',
      ],
      sourceQ: 'Saan nagmumula ang impormasyong ito?',
      sourceA:
        'Ang datos tungkol sa mga panukalang batas at mambabatas ay mula sa opisyal na API ng Congress.gov, na pinapatakbo ng Library of Congress. Ina-update ang aming kopya kada oras, kaya maaaring medyo matagalan bago lumabas ang pinakabagong mga aksiyon.',
      sidesQ: 'May kinikilingan bang panig ang Policy Explained?',
      sidesA:
        'Wala. Ang layunin ay ipaliwanag kung ano ang sinasabi ng mga panukalang batas at kung nasaan na ang mga ito, hindi sabihin sa iyo kung ano ang dapat mong isipin tungkol sa mga ito.',
      languageQ: 'Puwede ko bang basahin ang site na ito sa ibang wika?',
      languageA:
        'Oo. Pumili ng wika sa menu sa itaas ng anumang page. Nakasalin na nang maaga ang mga menu at gabay. Awtomatikong isinasalin ang mga pamagat at buod ng panukalang batas sa unang pagkakataong may magbukas nito, kaya ang opisyal na tekstong Ingles sa Congress.gov pa rin ang may huling salita.',
    },
    glossaryTitle: 'Glosaryo',
    glossary: [
      { term: 'Susog (Amendment)', text: 'Isang mungkahing pagbabago sa teksto ng panukala, o pagbabago sa Konstitusyon.' },
      { term: 'Paglalaan (Appropriations)', text: 'Mga panukalang nagtatakda kung magkano talaga ang puwedeng gastusin ng mga pederal na programa bawat taon.' },
      { term: 'Awtorisasyon (Authorization)', text: 'Batas na lumilikha o nagpapatuloy ng isang programa at nagsasabi kung magkano ang puwede nitong matanggap. Ang aktuwal na pera ay mula sa paglalaan.' },
      { term: 'Pagtatapos ng debate (Cloture)', text: 'Botohan sa Senado para tapusin ang debate. Kailangan ng 60 boto sa karamihan ng panukala.' },
      { term: 'Komite (Committee)', text: 'Mas maliit na grupo ng mga mambabatas na nag-aaral ng mga panukala tungkol sa isang paksa, tulad ng agrikultura o sandatahang lakas.' },
      { term: 'Kongreso (Congress)', text: 'Bawat Kongreso ay tumatagal nang dalawang taon. Halimbawa, ang Ika-119 na Kongreso ay mula Enero 2025 hanggang Enero 2027. Ang mga panukalang hindi naipasa bago matapos ang isang Kongreso ay kailangang ihain muli.' },
      { term: 'Kapwa may-akda (Cosponsor)', text: 'Mambabatas na pormal na sumusuporta sa panukalang inihain ng iba.' },
      { term: 'Filibuster', text: 'Paggamit sa mga patakaran ng Senado sa mahabang debate para ipagpaliban o harangan ang isang botohan.' },
      { term: 'Markup', text: 'Pulong ng komite kung saan binabago ng mga mambabatas ang teksto ng panukala bago ito pagbotohan.' },
      { term: 'Pagbaligtad sa veto (Override)', text: 'Pagpapasa ng panukala sa kabila ng veto, na nangangailangan ng dalawang-katlong boto sa dalawang kapulungan.' },
      { term: 'Pocket veto', text: 'Kapag namatay ang panukala dahil hindi ito pinirmahan ng Pangulo at tapos na ang sesyon ng Kongreso.' },
      { term: 'Pampublikong batas (Public law)', text: 'Panukalang naging batas na. Binibigyan ito ng numerong tulad ng P.L. 119-1.' },
      { term: 'Korum (Quorum)', text: 'Ang pinakamababang bilang ng mambabatas na dapat naroroon para makapagtrabaho.' },
      { term: 'Reconciliation', text: 'Isang proseso sa badyet na nagpapahintulot na maipasa sa Senado ang ilang panukala sa buwis at paggastos sa simpleng mayorya at may limitadong debate.' },
      { term: 'May-akda (Sponsor)', text: 'Ang mambabatas na naghain ng panukala.' },
      { term: 'Veto', text: 'Ang pagtanggi ng Pangulo sa isang panukala.' },
    ],
  },
};

export default tl;
