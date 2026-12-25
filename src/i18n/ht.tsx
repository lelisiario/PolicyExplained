import { ReactNode } from 'react';
import type { Messages } from './en';

// Kreyòl ayisyen (standard Haitian Creole spelling, as Haitians in the United
// States read it). Must have exactly the same entries as en.tsx. Glossary terms
// keep the English word in parentheses, because bill titles and official
// summaries on Congress.gov use the English terms.

const ht: Messages = {
  locale: 'ht-HT',

  common: {
    loading: 'N ap chaje',
    clearAll: 'Efase tout',
    search: 'Chèche',
    signIn: 'Konekte',
    signOut: 'Dekonekte',
    dashboard: 'Tablo de bò',
    cancel: 'Anile',
    go: 'Ale',
    tryAgainError: 'Gen yon bagay ki pa mache. Tanpri eseye ankò.',
    saveError: 'Nou pa t ka anrejistre sa. Tanpri eseye ankò.',
  },

  language: {
    label: 'Lang',
    choose: 'Chwazi yon lang',
  },

  header: {
    openMenu: 'Louvri meni an',
    homeLabel: 'Paj akèy Policy Explained',
    searchPlaceholder: 'Chèche pwojè lwa...',
    searchShort: 'Chèche', // shorter hint for phones
    searchLabel: 'Chèche pwojè lwa',
  },

  nav: {
    home: 'Akèy',
    dashboard: 'Tablo de bò',
    legislation: 'Lejislasyon',
    news: "Nouvèl",
    electedOfficials: 'Ofisyèl eli yo',
    allOfficials: 'Tout ofisyèl yo',
    house: 'Chanm Reprezantan',
    senators: 'Senatè yo',
    president: 'Prezidan',
    vicePresident: 'Vis-prezidan',
    scotus: 'Lakou Siprèm',
    educationalResources: 'Resous pou aprann',
    interactiveMap: 'Kat entèaktif',
    about: 'Konsènan nou',
  },

  footer: {
    label: 'Anba paj la',
    patreon: 'Sipòte m sou Patreon',
    dataSource: 'Enfòmasyon sou pwojè lwa yo soti nan API ofisyèl Congress.gov.',
    privacy: 'Vi prive',
  },

  chambers: {
    House: 'Chanm',
    Senate: 'Sena',
    Joint: 'Toude chanm',
  },
  statuses: {
    Introduced: 'Prezante',
    'In Committee': 'Nan komisyon',
    'Passed House': 'Chanm nan vote l',
    'Passed Senate': 'Sena a vote l',
    'Sent to President': 'Voye bay Prezidan an',
    'Became Law': 'Tounen lwa',
    Vetoed: 'Veto',
  },
  parties: {
    Democratic: 'Demokrat',
    Republican: 'Repibliken',
    Independent: 'Endepandan',
  },
  policyAreas: {
    'Agriculture and Food': 'Agrikilti ak manje',
    Animals: 'Bèt',
    'Armed Forces and National Security': 'Fòs ame ak sekirite nasyonal',
    'Arts, Culture, Religion': 'Atizay, kilti ak relijyon',
    'Civil Rights and Liberties, Minority Issues': 'Dwa sivil, libète ak minorite',
    Commerce: 'Komès',
    Congress: 'Kongrè',
    'Crime and Law Enforcement': 'Krim ak lapolis',
    'Economics and Public Finance': 'Ekonomi ak finans piblik',
    Education: 'Edikasyon',
    'Emergency Management': 'Jesyon ijans',
    Energy: 'Enèji',
    'Environmental Protection': 'Pwoteksyon anviwònman',
    Families: 'Fanmi',
    'Finance and Financial Sector': 'Finans ak sektè finansye',
    'Foreign Trade and International Finance': 'Komès etranje ak finans entènasyonal',
    'Government Operations and Politics': 'Fonksyònman gouvènman ak politik',
    Health: 'Sante',
    'Housing and Community Development': 'Lojman ak devlopman kominote',
    Immigration: 'Imigrasyon',
    'International Affairs': 'Zafè entènasyonal',
    'Labor and Employment': 'Travay ak djòb',
    Law: 'Dwa',
    'Native Americans': 'Ameriken natif natal',
    'Private Legislation': 'Lwa pou moun prive',
    'Public Lands and Natural Resources': 'Tè piblik ak resous natirèl',
    'Science, Technology, Communications': 'Syans, teknoloji ak kominikasyon',
    'Social Sciences and History': 'Syans sosyal ak istwa',
    'Social Welfare': 'Asistans sosyal',
    'Sports and Recreation': 'Espò ak lwazi',
    Taxation: 'Taks',
    'Transportation and Public Works': 'Transpò ak travay piblik',
    'Water Resources Development': 'Resous dlo',
  },
  // Only the names that are written differently in Haitian Creole.
  states: {
    California: 'Kalifòni',
    Florida: 'Florid',
    Georgia: 'Jòji',
    Hawaii: 'Awayi',
    Louisiana: 'Lwizyàn',
    Massachusetts: 'Masachousèt',
    'New Mexico': 'Nouvo Meksik',
    'New York': 'Nouyòk',
    'North Carolina': 'Kawolin di Nò',
    'North Dakota': 'Dakota di Nò',
    Pennsylvania: 'Pennsilvani',
    'South Carolina': 'Kawolin di Sid',
    'South Dakota': 'Dakota di Sid',
    Virginia: 'Vijini',
    'West Virginia': 'Vijini Oksidantal',
    'District of Columbia': 'Distri Kolonbi',
    'Puerto Rico': 'Pòtoriko',
    'American Samoa': 'Samoa Ameriken',
    'Northern Mariana Islands': 'Zile Mariàn di Nò',
    'Virgin Islands': 'Zile Vyèj Ameriken',
  },

  serverErrors: {
    "We couldn’t find that address. Try the full street address with city and state.":
      'Nou pa jwenn adrès sa a. Eseye tout adrès la, ak lari a, vil la ak eta a.',
    "We couldn’t reach the Census Bureau’s address lookup. Please try again in a minute.":
      'Nou pa t ka kontakte sèvis adrès Biwo Resansman an. Tanpri eseye ankò nan yon minit.',
    'Please enter a full street address, city, and state.': 'Tanpri mete tout adrès la: lari, vil ak eta.',
    'Please sign in.': 'Tanpri konekte.',
    'You can track up to 500 items.': 'Ou ka swiv jiska 500 bagay.',
    'Something went wrong on our end.': 'Gen yon bagay ki pa mache bò kote pa nou.',
    'Not found': 'Nou pa jwenn li',
    'Invalid item': 'Eleman sa a pa valab',
    'Invalid district': 'Distri sa a pa valab',
    'Invalid state': 'Eta sa a pa valab',
    'Not allowed': 'Sa pa otorize',
  },

  bills: {
    congress: (n: number) => `${n}yèm Kongrè`,
    latestAction: 'Dènye aksyon',
    latestActionOn: (date: string) => `Dènye aksyon (${date})`,
  },

  home: {
    heroTitle: 'Kiyès ki reprezante w nan Kongrè a?',
    heroText:
      'Mete adrès ou pou w konnen reprezantan w ak de senatè w yo, epi swiv pwojè lwa y ap travay sou yo, eksplike nan yon lang klè, ak done ofisyèl Congress.gov.',
    sections: {
      legislation: {
        title: 'Lejislasyon',
        text: 'Chèche pwojè lwa depi {year} rive jodi a epi gade kote chak pwojè rive.',
        link: 'Gade pwojè lwa yo',
      },
      officials: {
        title: 'Ofisyèl eli yo',
        text: 'Jwenn senatè w yo ak reprezantan w, epi gade pwojè lwa yo prezante.',
        link: 'Konnen ofisyèl ou yo',
      },
      learn: {
        title: 'Kijan Kongrè a mache',
        text: 'Gid ki senp sou kijan yon pwojè tounen lwa, twa pouvwa yo, ak mo moun itilize souvan.',
        link: 'Kòmanse aprann',
      },
    },
    latestTitle: 'Dènye aktivite nan Kongrè a',
    seeAll: 'Gade tout pwojè lwa yo',
    loadingLatest: 'N ap chaje pwojè lwa ki pi nouvo yo',
    latestError: 'Nou pa ka chaje pwojè lwa ki pi nouvo yo kounye a. Tanpri eseye ankò nan kèk minit.',
    noBills: 'Pa gen pwojè lwa ki chaje ankò. Tounen pita.',
    followTitle: 'Swiv pwojè lwa ki enpòtan pou ou',
    followText: 'Kreye yon kont gratis pou w swiv pwojè lwa ak ofisyèl eli sou pwòp Tablo de bò ou.',
    followButton: 'Konekte oswa kreye yon kont',
  },

  reps: {
    placeholder: 'Adrès lakay ou, pa egzanp 123 Main St, Sacramento, CA',
    addressLabel: 'Adrès lakay ou',
    button: 'Jwenn reprezantan mwen yo',
    privacy:
      'Mete tout adrès ou: lari, vil ak eta. Nou voye l bay Biwo Resansman Etazini (U.S. Census Bureau) sèlman pou jwenn distri w, epi nou pa kenbe l.',
    looking: 'N ap chèche distri w',
    zipHint:
      'Kòd postal la (ZIP code) pou kont li pa ase, paske anpil kòd postal kouvri plis pase yon distri. Tanpri ajoute lari a, vil la ak eta a, pa egzanp 123 Main St, Vacaville, CA.',
    searchFailed: 'Rechèch la pa mache. Tanpri eseye ankò.',
    resultsFor: (place: string) => `Reprezantan ou yo pou ${place}`,
    noMembers: 'Nou jwenn distri w, men manm li yo poko chaje. Tanpri tounen byento.',
    saved: (dashboardLink: ReactNode): ReactNode => (
      <>Li anrejistre. Reprezantan ou yo parèt kounye a sou {dashboardLink} ou.</>
    ),
    saveButton: 'Anrejistre sou Tablo de bò mwen',
    saveNote: 'Sa anrejistre eta w ak distri w sèlman, pa adrès lakay ou.',
    signInToSave: (signInLink: ReactNode): ReactNode => (
      <>{signInLink} pou w anrejistre reprezantan ou yo sou Tablo de bò ou.</>
    ),
    district: (state: string, district: number) => `${state}, Distri ${district}`,
    atLarge: (state: string) => `${state} (tout eta a)`,
  },

  track: {
    signInToTrack: 'Konekte pou w swiv',
    tracking: 'W ap swiv',
    track: 'Swiv',
  },

  legislation: {
    title: 'Lejislasyon',
    intro:
      'Chèche pwojè lwa ak yon mo kle oswa yon nimewo (tankou "HR 1234"), epi chwazi chanm, eta pwojè a, Kongrè, sijè, otè oswa komisyon.',
    searchLabel: 'Chèche pwojè lwa',
    searchPlaceholder: 'Pa egzanp health care, veterans oswa HR 1234',
    englishSearchNote:
      'Pwojè lwa yo ekri an anglè, kidonk rechèch la mache ak mo anglè, tankou "health" (sante) oswa "veterans" (ansyen militè). Filt ki anba yo mache an kreyòl.',
    chamber: 'Chanm',
    bothChambers: 'Toude',
    status: 'Kote li ye',
    anyStatus: 'Nenpòt',
    congress: 'Kongrè',
    anyCongress: 'Nenpòt Kongrè',
    sortBy: 'Klase pa',
    sortLatest: 'Dènye aksyon',
    sortIntroduced: 'Prezante dènyèman',
    topic: 'Sijè',
    anyTopic: 'Nenpòt sijè',
    sponsor: 'Otè',
    sponsorPlaceholder: 'Tape yon non',
    noSponsors: 'Pa gen manm ki koresponn',
    committee: 'Komisyon',
    anyCommittee: 'Nenpòt komisyon',
    loadingBills: 'N ap chaje pwojè lwa yo',
    loadError: 'Nou pa ka chaje pwojè lwa yo kounye a. Tanpri eseye ankò pita.',
    noMatches: 'Pa gen pwojè lwa ki koresponn ak filt sa yo. Eseye mwens filt oswa lòt mo.',
    noneYet: 'Nou poko jwenn pwojè lwa.',
    olderBills: (year: string, link: ReactNode): ReactNode => (
      <>Policy Explained gen pwojè lwa depi {year} rive jodi a. Pou pwojè lwa ki pi ansyen, chèche sou {link}.</>
    ),
    olderBillsLink: 'Congress.gov',
    stillLoading:
      ' N ap toujou ajoute otè ak komisyon pou pwojè lwa ki pi ansyen yo, kidonk plis rezilta ap parèt nan kèk jou k ap vini yo.',
    count: (total: string, _n: number, search: string) =>
      `${total} pwojè lwa${search ? ` pou "${search}"` : ''}`,
  },

  bill: {
    loading: 'N ap chaje pwojè lwa a',
    notFound: 'Nou pa jwenn pwojè lwa sa a, oswa li pa ka chaje kounye a.',
    back: 'Retounen nan tout pwojè lwa yo',
    sponsor: 'Otè',
    cosponsors: 'Kootè',
    introduced: 'Prezante',
    latestAction: 'Dènye aksyon',
    plainEnglish: 'Nan yon lang klè',
    plainNote: "Entèlijans atifisyèl ekri sa a apati rezime ofisyèl ki anba a, kidonk li ka kite kèk detay deyò. Si yo pa dakò, se rezime ofisyèl la ki gen rezon.",
    plainLoading: "N ap ekri yon vèsyon ak mo senp…",
    sidesTitle: "Sa chak bò di",
    sidesNote: "Entèlijans atifisyèl rezime sa a apati rapò ofisyèl komite a, ak pwòp mo chak bò. Policy Explained pa pran pou okenn bò.",
    sidesLink: "Li rapò komite a",
    officialSummary: 'Rezime ofisyèl',
    writtenByCrs: 'Ekri pa Congressional Research Service (sèvis rechèch Kongrè a)',
    noSummary: 'Poko gen rezime ofisyèl. Anjeneral, rezime yo parèt kèk semèn apre yo fin prezante yon pwojè lwa.',
    readFull: 'Li tout pwojè lwa a sou Congress.gov (an anglè)',
    translating: 'N ap tradui pwojè lwa sa a an kreyòl...',
    machineNote:
      'Tit la, dènye aksyon an ak rezime pwojè lwa sa a tradui otomatikman. Vèsyon ofisyèl la se vèsyon anglè a.',
    showEnglish: 'Gade l an anglè',
    showTranslation: 'Gade tradiksyon an',
    limitNote:
      'Nou rive nan limit tradiksyon otomatik pou jodi a, kidonk pwojè lwa sa a parèt an anglè pou kounye a. Tanpri eseye ankò pita.',
    errorNote: 'Nou pa t ka tradui pwojè lwa sa a kounye a, kidonk li parèt an anglè. Tanpri eseye ankò pita.',
    summaryTooLong: 'Rezime sa a twò long pou tradiksyon otomatik, kidonk li parèt an anglè.',
    sourcesTitle: 'Ki kote enfòmasyon sa yo soti',
    sourceData: 'Enfòmasyon sou pwojè lwa a soti nan Congress.gov, sit ofisyèl lejislasyon federal la, ke Bibliyotèk Kongrè a jere.',
    sourceSummary: 'Se Congressional Research Service (CRS) ki ekri rezime ofisyèl la, yon biwo ki pa pran pati pou okenn pati politik e ki travay pou Kongrè a.',
    aiNote: "Policy Explained sèvi ak entèlijans atifisyèl pou de bagay: pou ekri yon vèsyon ak mo senp rezime ofisyèl yon pwojè lwa, ki toujou parèt ansanm ak rezime ofisyèl la, epi pou tradui paj yo nan lòt lang. Tèks ofisyèl an angle a toujou vèsyon ofisyèl la.",
    lastUpdated: (date: string) => `Dènye fwa Congress.gov mete pwojè sa a ajou se ${date}.`,
  },

  officials: {
    title: 'Ofisyèl eli yo',
    intro: 'Jwenn kiyès ki reprezante w Washington, sou kisa y ap travay, ak kijan chak pòs mache.',
    findTitle: 'Jwenn reprezantan ou yo',
    learnMore: 'Aprann plis',
    sections: {
      house: { title: 'Chanm Reprezantan', text: '435 manm ki vote, youn pou chak distri.' },
      senate: { title: 'Senatè yo', text: 'De senatè pou chak eta.' },
      president: { title: 'Biwo Prezidan an', text: 'Dirije pouvwa egzekitif la epi siyen oswa mete veto sou pwojè lwa.' },
      vicePresident: { title: 'Biwo Vis-prezidan an', text: 'Bay vòt ki deside a lè Sena a egal.' },
      scotus: { title: 'Lakou Siprèm', text: 'Nèf jij ki deside si lwa yo respekte Konstitisyon an.' },
    },
  },

  members: {
    house: {
      title: 'Chanm Reprezantan',
      intro: 'Chanm nan gen 435 manm ki vote. Yo eli chak de zan, chak moun pou yon distri. Jwenn pa w la pa eta.',
    },
    senate: {
      title: 'Senatè yo',
      intro: 'Chak eta gen de senatè, ki eli pou sis an. Jwenn pa w yo pa eta.',
    },
    searchByName: 'Chèche pa non',
    state: 'Eta',
    allStates: 'Tout eta yo',
    party: 'Pati',
    allParties: 'Tout pati yo',
    loading: 'N ap chaje manm yo',
    loadError: 'Nou pa ka chaje manm Kongrè yo kounye a. Tanpri eseye ankò pita.',
    noMatches: 'Pa gen manm ki koresponn ak filt sa yo.',
    count: (n: number) => `${n} manm`,
    senatorFrom: (state: string) => `Senatè pou ${state}`,
    repAtLarge: (state: string) => `Reprezantan pou ${state} (tout eta a)`,
    repForDistrict: (state: string, district: number) => `Reprezantan pou ${state}, Distri ${district}`,
  },

  member: {
    loading: 'N ap chaje manm nan',
    notFound: 'Nou pa jwenn manm Kongrè sa a, oswa paj li pa ka chaje kounye a.',
    backToOfficials: 'Retounen nan ofisyèl eli yo',
    backToSenators: 'Retounen nan tout senatè yo',
    backToHouse: 'Retounen nan Chanm nan',
    since: (year: string | number) => `Nan Kongrè a depi ${year}`,
    notServing: 'Li pa nan pòs la ankò',
    sponsored: 'Pwojè lwa li prezante',
    cosponsored: 'Pwojè lwa li sipòte kòm kootè',
    phone: 'Telefòn biwo Washington',
    office: 'Biwo Washington',
    website: 'Sit ofisyèl',
    recentBills: 'Dènye pwojè lwa li prezante',
    noRecent: 'Nou pa jwenn pwojè lwa resan.',
    showingRecent: 'N ap montre 10 pwojè lwa ki pi resan yo.',
  },

  offices: {
    president: {
      title: 'Biwo Prezidan an',
      paragraphs: [
        'Prezidan an dirije pouvwa egzekitif la, ki aplike lwa Kongrè a vote yo. Yo eli Prezidan an chak kat an, epi li ka fè de manda.',
        'Lè Kongrè a vote yon pwojè lwa, Prezidan an ka siyen l pou l tounen lwa, oswa li ka mete veto sou li. Kongrè a ka anile yon veto ak de tyè vòt nan Chanm nan ak nan Sena a.',
        'Prezidan an se chèf fòs ame yo tou. Li siyen trete ak dakò Sena a, epi li nonmen jij federal, jij Lakou Siprèm ak manm kabinè a.',
      ],
      linkLabel: 'Gade administrasyon kounye a sou WhiteHouse.gov',
    },
    vicePresident: {
      title: 'Biwo Vis-prezidan an',
      paragraphs: [
        'Yo eli Vis-prezidan an sou menm tikè ak Prezidan an, epi se li menm ki pran plas Prezidan an an premye si Prezidan an pa ka kontinye travay.',
        'Vis-prezidan an se prezidan Sena a tou. Li pa vote sou pifò pwojè lwa, men li bay vòt ki deside a lè Sena a egal 50 kont 50.',
      ],
      linkLabel: 'Gade administrasyon kounye a sou WhiteHouse.gov',
    },
    scotus: {
      title: 'Lakou Siprèm',
      paragraphs: [
        'Lakou Siprèm se tribinal ki pi wo nan peyi a. Li gen nèf jij: yon Jij an chèf (Chief Justice) ak uit jij asosye.',
        'Prezidan an nonmen jij yo, Sena a konfime yo, epi yo ka rete nan pòs la pou tout lavi yo.',
        'Lakou a deside si lwa yo ak aksyon gouvènman an respekte Konstitisyon an. Desizyon li yo aplike nan tout peyi a, epi se sèlman yon lòt desizyon pita oswa yon amannman Konstitisyon an ki ka chanje yo.',
      ],
      linkLabel: 'Gade jij yo kounye a sou SupremeCourt.gov',
    },
  },

  dashboard: {
    title: 'Tablo de bò ou',
    signedOutText: 'Konekte pou w kenbe yon lis pwojè lwa ak ofisyèl eli ou vle swiv.',
    signedInAs: (who: string) => `Konekte kòm ${who}`,
    loadingTracked: 'N ap chaje sa w ap swiv yo',
    myReps: 'Reprezantan mwen yo',
    districtLoadError: 'Nou pa t ka chaje reprezantan ou anrejistre yo. Tanpri rechaje paj la.',
    removeError: 'Nou pa t ka retire sa. Tanpri eseye ankò.',
    changeAddress: 'Chanje adrès',
    remove: 'Retire',
    enterAddress: 'Mete adrès ou epi chwazi Anrejistre pou reprezantan ou yo rete isit la.',
    billsTracked: (n: number) => `Pwojè lwa w ap swiv (${n})`,
    noBills: (legislationLink: ReactNode): ReactNode => (
      <>Ou poko swiv okenn pwojè lwa. Louvri yon pwojè nan {legislationLink} epi chwazi Swiv.</>
    ),
    billLoadError: (id: string) => `Nou pa t ka chaje detay pwojè lwa ${id}.`,
    openIt: 'Louvri l',
    officialsTracked: (n: number) => `Ofisyèl w ap swiv (${n})`,
    noOfficials: (officialsLink: ReactNode): ReactNode => (
      <>Ou poko swiv okenn ofisyèl. Jwenn pa w yo nan {officialsLink} epi chwazi Swiv.</>
    ),
  },

  privacy: {
    title: 'Vi prive',
    updated: (date: string) => `Dènye mizajou: ${date}`,
    intro: 'Policy Explained kenbe pi piti enfòmasyon posib sou ou. Paj sa a esplike sa sit la kenbe, sa li voye bay lòt sèvis, ak sa ou ka efase.',
    sections: [
      {
        title: 'Si ou jis ap gade',
        items: [
          'Ou pa bezwen yon kont pou li pwojè lwa, jwenn reprezantan ou yo oswa itilize gid yo.',
          'Lang ou chwazi a anrejistre sèlman nan pwòp navigatè ou, pou sit la louvri nan lang sa a pwochen fwa.',
          'Sit la itilize Google Analytics pou Firebase pou konte vizit yo e wè ki paj moun itilize. Google ranmase enfòmasyon tankou paj ou gade, aparèy ak navigatè ou, ak zòn kote ou ye apeprè, e li itilize cookies pou separe vizit yo.',
          'Polis ekriti yo soti nan Google Fonts e foto manm Kongrè yo soti nan Congress.gov, kidonk sèvis sa yo resevwa demann navigatè ou.',
        ],
      },
      {
        title: 'Si ou chèche adrès ou',
        items: [
          'Sèvè nou an voye adrès ou bay sèvis rechèch adrès Biwo Resansman Etazini pou jwenn distri ou. Biwo Resansman an wè adrès la, men li pa konnen kiyès ou ye.',
          'Policy Explained pa kenbe adrès la.',
        ],
      },
      {
        title: 'Si ou kreye yon kont',
        items: [
          'Se Google Firebase ki jere koneksyon an. Li kenbe imèl ou, ak non ou si ou konekte ak Google. Modpas ou ale dirèkteman nan Firebase e Policy Explained pa janm kenbe l.',
          'Policy Explained kenbe nimewo idantifikasyon kont ou ansanm ak pwojè lwa ak ofisyèl ou swiv yo.',
          'Si ou anrejistre distri ou sou Tablo de bò ou, se sèlman eta a ak nimewo distri a ki kenbe, pa janm adrès ou.',
          'Ou ka retire sa ou swiv ak distri ou anrejistre sou Tablo de bò ou nenpòt ki lè. Pou efase kont ou, voye yon demann sou paj Rapòte yon pwoblèm nan.',
        ],
      },
      {
        title: 'Si ou rapòte yon erè',
        items: [
          'Rapò ou, paj li konsène a ak lang ou kenbe jiskaske nou regle rapò a, epi nou efase yo.',
          'Imèl ou kenbe sèlman si ou mete l, e nou sèvi ak li sèlman pou reponn ou.',
          'Pou limite spam, koneksyon ou kenbe sèlman kòm yon kòd melanje ki chanje chak jou.',
        ],
      },
      {
        title: 'Tradiksyon',
        items: [
          'Lè yon paj tradui, se sèlman tèks piblik pwojè lwa a ki voye bay sèvis entèlijans atifisyèl Cloudflare. Nou pa voye anyen sou ou.',
        ],
      },
      {
        title: 'Sa Policy Explained pa fè',
        items: [
          'Policy Explained pa vann enfòmasyon ou, e pa gen piblisite.',
          'Sit la mache sou Cloudflare, ki jere koneksyon ou pou montre paj yo, tankou nenpòt sèvis ebèjman.',
        ],
      },
    ],
  },

  login: {
    unavailable: 'Ou pa ka konekte kounye a.',
    createTitle: 'Kreye yon kont',
    welcomeTitle: 'Byenveni ankò',
    createText: 'Avèk yon kont, ou ka swiv pwojè lwa ak ofisyèl eli sou Tablo de bò ou.',
    welcomeText: 'Konekte pou w wè pwojè lwa ak ofisyèl w ap swiv yo.',
    email: 'Imèl',
    password: 'Modpas',
    forgot: 'Ou bliye modpas ou?',
    signUp: 'Kreye yon kont',
    signIn: 'Konekte',
    or: 'oswa',
    google: 'Kontinye ak Google',
    haveAccount: 'Ou gen yon kont deja?',
    noAccount: 'Ou poko gen kont?',
    signInHere: 'Konekte isit la',
    signUpHere: 'Kreye youn isit la',
    typeEmailFirst: 'Tape imèl ou anlè a, epi chwazi "Ou bliye modpas ou?" ankò.',
    resetSent: (email: string) => `Si gen yon kont pou ${email}, nou voye yon lyen pou w chanje modpas la.`,
    errors: {
      wrongPassword: 'Imèl ak modpas sa yo pa koresponn ak okenn kont.',
      emailInUse: 'Gen yon kont deja ak imèl sa a. Eseye konekte.',
      weakPassword: 'Sèvi ak yon modpas ki gen omwen 6 karaktè.',
      invalidEmail: 'Tape yon imèl ki valab.',
      popupClosed: 'Fenèt Google la fèmen anvan koneksyon an fini.',
      unauthorizedDomain: 'Koneksyon an poko pare pou adrès sit sa a.',
      tooManyRequests: 'Twòp esè. Tann kèk minit epi eseye ankò.',
    },
  },

  report: {
    button: 'Rapòte yon erè',
    prompt: 'Ou wè yon bagay ki pa kòrèk sou paj sa a?',
    title: 'Rapòte yon erè',
    intro: 'Di nou sa ki sanble pa kòrèk e, si ou kapab, ki kote ou te wè bon enfòmasyon an. Nou verifye chak rapò ak sous ofisyèl la.',
    messageLabel: 'Kisa ki sanble pa kòrèk?',
    emailLabel: 'Imèl ou (si ou vle)',
    emailHelp: 'Sèlman si ou ta renmen yon repons. Nou pa sèvi ak li pou lòt bagay.',
    send: 'Voye rapò a',
    sending: 'N ap voye l',
    thanks: 'Mèsi. N ap verifye l ak sous ofisyèl la e n ap korije l si li pa kòrèk.',
    close: 'Fèmen',
    error: 'Li pa t ale. Tanpri eseye ankò nan kèk minit.',
    tooShort: 'Tanpri eksplike pwoblèm nan an kèk mo.',
    tooMany: 'Twòp rapò soti isit la jodi a. Tanpri eseye ankò demen.',
    badEmail: 'Adrès imèl sa a pa sanble kòrèk. Tcheke l, oswa kite l vid.',
    pageTitle: 'Rapòte yon pwoblèm',
    pageIntro: 'Ou jwenn yon erè, yon lyen ki pa mache oswa yon bagay ki difisil pou konprann? Fè nou konnen.',
    correctionsTitle: 'Kijan nou fè koreksyon',
    correctionsText: 'Nou verifye chak rapò ak sous ofisyèl la, e nou korije erè sou Policy Explained pi vit posib. Enfòmasyon sou pwojè lwa yo soti dirèkteman nan Congress.gov, kidonk yon erè la a ap korije lè Congress.gov mete dosye a ajou.',
    footer: 'Rapòte yon pwoblèm',
    aboutLink: 'Ou jwenn yon erè? Rapòte l',
  },

  comingSoon: {
    text: 'Pati sa a ap vini byento.',
    meanwhile: (link: ReactNode): ReactNode => <>Pandan w ap tann, ou ka gade {link}.</>,
    currentLegislation: 'lejislasyon kounye a',
  },

  about: {
    title: 'Konsènan Policy Explained',
    mission: 'Louvri aksè sivik pou tout moun',
    missionText: 'Policy Explained fè lwa ak politik piblik fasil pou jwenn e pou konprann, pou nenpòt moun ki vle ka santi yo enfòme e gen kouraj pou patisipe.',
    sections: [
      { title: 'Sa ou ka fè isit la', text: 'Gade pwojè lwa Kongrè a ap travay sou yo, chèche konnen kiyès ki reprezante ou lè ou antre adrès ou, swiv pwojè lwa ak ofisyèl sou pwòp Tablo ou, epi aprann kijan Kongrè a mache, nan 19 lang.' },
      { title: 'Endepandan e san pati pri', text: 'Policy Explained se yon pwojè endepandan. Li pa gen okenn lyen ak okenn pati politik, kandida, kanpay oswa ajans gouvènman, e li pa di ou sa pou ou panse sou yon pwojè lwa. Menm koulè yo evite wouj ak ble pati yo.' },
      { title: 'Ki kote enfòmasyon yo soti', text: 'Pwojè lwa ak manm Kongrè yo soti nan Congress.gov, sit ofisyèl Bibliyotèk Kongrè a jere. Se Congressional Research Service ki ekri rezime ofisyèl yo. Rechèch pa adrès la itilize Biwo Resansman Etazini. Chak paj pwojè lwa gen yon lyen pou dosye ofisyèl li.' },
      { title: 'Kijan nou itilize entèlijans atifisyèl', text: "Entèlijans atifisyèl ekri yon vèsyon ak mo senp rezime ofisyèl chak pwojè lwa, epi li rezime sa chak bò di nan rapò ofisyèl komite yo. Yo toujou parèt bò kote tèks ofisyèl la, epi yo pa janm ajoute opinyon. Li tradui paj yo nan lòt lang tou. Tèks angle a toujou vèsyon ofisyèl la, epi chak paj pwojè lwa ki tradui gen yon lyen pou retounen nan vèsyon angle a." },
      { title: 'Kijan sit la jwenn lajan', text: 'Se lektè sou Patreon ki soutni Policy Explained. Pa gen piblisite sou sit la.' },
    ],
    patreon: 'Soutni Policy Explained sou Patreon',
    learnMore: 'Gade kijan pou verifye yon deklarasyon ak lis sous serye nou yo',
  },

  notFound: {
    title: 'Nou pa jwenn paj la',
    text: 'Nou pa t ka jwenn paj sa a.',
    home: 'Ale nan paj akèy la',
  },

  news: {
    title: "Nouvèl",
    intro: "Nouvèl ofisyèl Kongrè a ak ajans federal yo, sa ki pi resan an anvan: aktivite nan sal la, nouvo lwa, estimasyon pri, rapò kontwòl ak rechèch. Chak tit ouvri sou sit ofisyèl la.",
    source: "Sous",
    allSources: "Tout sous yo",
    loading: "N ap chaje nouvèl yo",
    error: "Nouvèl yo pa ka chaje kounye a. Tanpri eseye ankò pita.",
    empty: "Poko gen tit. Sit la tcheke chak sous apeprè yon fwa chak èdtan.",
    more: "Montre plis",
    englishNote: "Tit yo parèt an angle, jan sous ofisyèl yo pibliye yo.",
    inTheNews: "Nan nouvèl yo",
  },

  assistant: {
    button: "Poze yon kesyon",
    title: "Poze yon kesyon",
    intro: "Poze kesyon sou yon pwojè lwa oswa sou fason Kongrè a mache. Chak repons gen lyen pou sous ofisyèl li yo. Pa gen opinyon ni konsèy pou vote.",
    placeholder: "Ekri kesyon ou",
    send: "Voye",
    close: "Fèmen",
    thinking: "M ap chèche…",
    sources: "Sous",
    openHere: "Louvri sou sit sa a",
    decline: "Mwen bay sèlman fè ki gen sous, kidonk mwen pa bay opinyon, prediksyon ni konsèy pou vote. Mwen ka eksplike sa yon pwojè lwa di, ki kote li ye, oswa kijan Kongrè a mache.",
    offTopic: "Mwen ka reponn kesyon sou pwojè lwa, Kongrè a ak fason gouvènman Etazini an mache.",
    notFound: "Mwen pa jwenn sa nan sous mwen yo, kidonk mwen p ap devine. Eseye chèche pwojè lwa oswa poze kesyon an yon lòt jan.",
    billsOnly: "Mwen pa t ka reponn sa ak sous ofisyèl, men pwojè lwa sa yo koresponn ak kesyon ou an:",
    resting: (time: string) => `M ap repoze jiska ${time}, lè limit gratis chak jou a rekòmanse. Ou ka toujou chèche pwojè lwa.`,
    slowDown: "Sa se twòp kesyon an menm tan. Tanpri tann yon minit epi eseye ankò.",
    error: "Gen yon bagay ki pa mache. Tanpri eseye ankò nan yon minit.",
    tooLong: "Tanpri kenbe kesyon ou anba 500 karaktè.",
    searchLink: "Chèche pwojè lwa",
    checkNote: "Repons yo ka gen erè, kidonk verifye sous yo.",
  },
  learn: {
    title: 'Kijan Kongrè a mache',
    intro: 'Ti gid ki klè sou kijan yo fè lwa federal, ak kiyès ki fè yo.',
    onThisPage: 'Sou paj sa a',
    nav: {
      check: 'Kijan pou verifye yon deklarasyon',
      sources: 'Sous ou ka fè konfyans',
      steps: 'Kijan yon pwojè tounen lwa',
      branches: 'Twa pouvwa yo',
      types: 'Kalite pwojè lwa',
      statuses: 'Sa chak eta vle di',
      faq: 'Kesyon moun poze souvan',
      glossary: 'Glosè',
    },
    stepsTitle: 'Kijan yon pwojè tounen lwa',
    steps: [
      {
        title: 'Yon manm Kongrè prezante pwojè a',
        text: 'Se sèlman yon manm Kongrè ki ka prezante yon pwojè lwa. Moun ki prezante l la se otè a (sponsor), epi moun ki sipòte l ofisyèlman yo se kootè yo (cosponsors). Pwojè ki ogmante taks dwe kòmanse nan Chanm nan.',
      },
      {
        title: 'Yon komisyon egzamine l',
        text: 'Yo voye pwojè a bay komisyon ki okipe sijè a. Komisyon an ka fè odyans, chanje tèks la nan yon reyinyon yo rele markup, epi vote pou voye l bay tout chanm nan. Pifò pwojè lwa rete nan etap sa a.',
      },
      {
        title: 'Tout chanm nan vote',
        text: 'Si komisyon an voye l, tout Chanm nan oswa tout Sena a ka diskite pwojè a, chanje l epi vote sou li. Nan Sena a, pifò pwojè bezwen 60 vòt pou fini diskisyon an.',
      },
      {
        title: 'Lòt chanm nan fè menm bagay la',
        text: 'Yon pwojè yon chanm vote ale nan lòt chanm nan, ki ka vote l jan li ye a, chanje l, oswa kite l la.',
      },
      {
        title: 'Toude chanm yo vote menm tèks la',
        text: 'Chanm nan ak Sena a dwe vote egzakteman menm mo yo. Si vèsyon yo pa menm, yo mete yo dakò lè yo voye chanjman ale vini oswa nan yon komisyon konferans.',
      },
      {
        title: 'Prezidan an deside',
        text: 'Prezidan an ka siyen pwojè a pou l tounen lwa, oswa li ka mete veto sou li. Kongrè a ka anile yon veto ak de tyè vòt nan toude chanm yo. Si Prezidan an pa fè anyen pandan 10 jou (san konte dimanch) pandan Kongrè a nan sesyon, pwojè a tounen lwa san siyati. Si Kongrè a fèmen sesyon an pandan tan sa a, pwojè a mouri: yo rele sa yon veto pòch (pocket veto).',
      },
    ],
    fullDetails: (link: ReactNode): ReactNode => <>Pou tout detay yo, gade {link}.</>,
    fullDetailsLink: 'gid Congress.gov sou kijan yo fè lwa (an anglè)',
    branchesTitle: 'Twa pouvwa gouvènman an',
    branchesIntro: 'Konstitisyon an separe pouvwa federal la an twa, pou chak pouvwa ka kontwole de lòt yo.',
    who: 'Kiyès:',
    whatItDoes: 'Sa li fè:',
    branches: [
      {
        name: 'Pouvwa lejislatif',
        who: 'Kongrè a: Sena a (100 senatè, 2 pou chak eta, manda 6 an) ak Chanm Reprezantan (435 manm ki vote, eli pa distri, manda 2 an, plis 6 manm ki pa vote).',
        does: 'Ekri epi vote lwa, fikse bidjè federal la, konfime anpil moun Prezidan an nonmen (Sena a), epi li ka fè pwosedi destitisyon (impeachment) pou retire ofisyèl federal.',
      },
      {
        name: 'Pouvwa egzekitif',
        who: 'Prezidan an, Vis-prezidan an, kabinè a ak ajans federal yo.',
        does: 'Aplike epi fè respekte lwa yo, dirije fòs ame yo, siyen trete ak dakò Sena a, epi li ka siyen pwojè lwa oswa mete veto sou yo. Vis-prezidan an prezide Sena a tou epi li bay vòt ki deside a lè gen egalite.',
      },
      {
        name: 'Pouvwa jidisyè',
        who: 'Lakou Siprèm (9 jij nonmen pou tout lavi yo) ak tribinal federal ki pi ba yo.',
        does: 'Deside ka sou lwa federal ak Konstitisyon an, epi li ka anile lwa oswa aksyon ki kont Konstitisyon an.',
      },
    ],
    typesTitle: 'Kijan pou w li nimewo yon pwojè lwa',
    typesIntro:
      'Lèt ki devan nimewo a di ki kote pwojè a kòmanse ak ki kalite tèks li ye. HR 1234 se pwojè nimewo 1234 Chanm nan.',
    types: [
      { code: 'H.R. / S.', text: 'Yon pwojè lwa ki kòmanse nan Chanm nan (H.R.) oswa nan Sena a (S.). Si toude chanm yo vote l epi Prezidan an siyen l, li tounen lwa.' },
      { code: 'H.J.Res. / S.J.Res.', text: 'Yon rezolisyon konjwen. Li mache tankou yon pwojè lwa epi li ka tounen lwa. Se konsa tou Kongrè a pwopoze amannman Konstitisyon an, ki ale bay eta yo olye Prezidan an.' },
      { code: 'H.Con.Res. / S.Con.Res.', text: 'Yon rezolisyon konkiran. Toude chanm yo vote l, men li pa ale bay Prezidan an epi li pa gen fòs lwa. Yo sèvi avè l pou plan bidjè a oswa pou règ toude chanm yo pataje.' },
      { code: 'H.Res. / S.Res.', text: 'Yon rezolisyon senp. Se yon sèl chanm ki vote l. Li sèvi pou règ chanm sa a oswa pou eksprime yon opinyon.' },
    ],
    statusesTitle: 'Sa chak eta vle di sou sit sa a',
    statuses: [
      { name: 'Prezante', text: 'Yo anrejistre pwojè a epi l ap tann pou l avanse.' },
      { name: 'Nan komisyon', text: 'Yon komisyon ap egzamine pwojè a.' },
      { name: 'Chanm nan vote l / Sena a vote l', text: 'Yon chanm vote pwojè a, epi kounye a li dwe pase nan lòt chanm nan.' },
      { name: 'Voye bay Prezidan an', text: 'Toude chanm yo vote menm tèks la, epi l ap tann desizyon Prezidan an.' },
      { name: 'Tounen lwa', text: 'Yo siyen pwojè a, oswa li tounen lwa san siyati oswa apre yo anile yon veto.' },
      { name: 'Veto', text: 'Prezidan an rejte pwojè a. Kongrè a ka toujou eseye anile veto a.' },
    ],
    statusesNote:
      'Nou chwazi eta a dapre dènye aksyon ofisyèl chak pwojè lwa, kidonk se paj pwojè a sou Congress.gov ki gen dènye mo a.',
    checkTitle: 'Kijan pou verifye yon deklarasyon',
    checkIntro: 'Anvan ou pataje yon deklarasyon sou yon pwojè lwa, yon lwa oswa yon politisyen, pran yon minit pou verifye l. Moun ki verifye fè pou travay yo pa jije yon sous selon jan li parèt. Yo louvri nouvo onglè epi yo gade sa lòt sous serye di. Yo rele sa lekti lateral.',
    checks: [
      { title: 'Fè yon poz', text: 'Si yon deklarasyon fè ou fache, fè ou pè oswa fè ou eksite, ralanti. Se lè moun gen gwo emosyon yo pataje fo deklarasyon san yo pa verifye yo.' },
      { title: 'Chèche konnen ki moun ki dèyè l', text: 'Chèche non moun nan, gwoup la oswa sit la nan yon nouvo onglè epi gade sa lòt moun di sou yo. Paj “Konsènan nou” sit la menm pa ase.' },
      { title: 'Chèche yon verifikasyon', text: 'Chèche deklarasyon an ansanm ak mo “fact check” yo. Petèt yon moun deja verifye l.' },
      { title: 'Jwenn pi bon kouvèti', text: 'Gade si plizyè medya oswa ekspè serye rapòte menm bagay la.' },
      { title: 'Ale nan sous orijinal la', text: 'Li pwojè lwa a li menm sou Congress.gov, vrè dosye vòt la, oswa tout sitasyon an oswa tout videyo a, pa sèlman rezime yon lòt moun fè.' },
      { title: 'Verifye prèv yo', text: 'Mande ki done ki sipòte deklarasyon an. Pou kou ak rezilta, chèche chif ofisyèl nan sous tankou Congressional Budget Office oswa Government Accountability Office.' },
      { title: 'Verifye dat la ak kontèks la', text: 'Vye istwa ak vye foto souvan retounen sikile tankou si yo te nouvo.' },
      { title: 'Li pi lwen pase tit la', text: 'Yo ekri tit yo pou fè moun klike. Detay yo souvan rakonte yon lòt istwa.' },
      { title: 'Chèche ankò ak lòt mo', text: 'Si sa ou jwenn nan pa rezoud kesyon an, chèche ankò ak sa ou fèk aprann nan.' },
    ],
    checkWarning: 'Jan yon sit parèt oswa adrès li pa yon prèv. Yon adrès .gov montre se yon biwo gouvènman ki pibliye l, li pa montre li net. Nenpòt moun ka jwenn yon adrès .org, epi yon paj .edu ka paj pèsonèl yon sèl moun olye paj lekòl la.',
    methodsCredit: 'Etap sa yo soti nan metòd moun konnen pou verifye enfòmasyon: SIFT Mike Caulfield, Civic Online Reasoning Digital Inquiry Group, ak News Literacy Project.',
    sourcesTitle: 'Sous ou ka fè konfyans',
    sourcesIntro: 'Se gouvènman federal la oswa òganizasyon endepandan ki pa patizan ki jere sit sa yo. Se bon kote pou verifye fè yo pou kont ou. Chak lyen louvri nan yon nouvo onglè. Pifò ladan yo an angle.',
    govTitle: 'Sous ofisyèl gouvènman an',
    checkersTitle: 'Verifikatè fè ak leson',
    sourcesNote: 'Pa gen okenn sous ki pafè. Konpare plizyè se pi bon fason pou wè tout tablo a.',
    newTab: '(louvri nan yon nouvo onglè)',
    sources: {
      loc: { name: 'Library of Congress', text: 'Bibliyotèk nasyonal Etazini, ki jere Congress.gov ak rapò CRS yo tou. Chèche nan dokiman istorik, foto ak kat li yo, oswa mande yon bibliyotekè pou ede ou.' },
      lawGuides: { name: 'Gid rechèch Bibliyotèk Jiridik Kongrè a', text: 'Pwen depa pou fè rechèch sou lwa, depi istwa yon pwojè lwa rive nan lwa eta yo.' },
      congress: { name: 'Congress.gov', text: 'Sit ofisyèl pwojè lwa federal yo. Li tout tèks la, gade ki moun ki prezante l, epi swiv ki kote li ye.' },
      crs: { name: 'CRS Reports', text: 'Esplikasyon senp sou kesyon politik, Sèvis Rechèch Kongrè a ekri pou manm Kongrè a.' },
      cbo: { name: 'Congressional Budget Office (CBO)', text: 'Estimasyon ki pa patizan sou konbyen yon pwojè lwa ta koute.' },
      gao: { name: 'Government Accountability Office (GAO)', text: 'Rapò sou si pwogram gouvènman yo mache ak kijan yo depanse lajan federal la.' },
      govinfo: { name: 'GovInfo', text: 'Kopi ofisyèl lwa federal yo, Congressional Record ak Federal Register.' },
      scotus: { name: 'Desizyon Lakou Siprèm', text: 'Tout desizyon Lakou a, ak pwòp mo li.' },
      factcheck: { name: 'FactCheck.org', text: 'Li verifye deklarasyon politisyen nan tou de pati yo. Se Annenberg Public Policy Center Inivèsite Pennsylvania ki jere l.' },
      ap: { name: 'AP Fact Check', text: 'Associated Press verifye deklarasyon ki sikile nan nouvèl yo.' },
      nlp: { name: 'News Literacy Project', text: 'Leson ak egzamen gratis pou rekonèt fo enfòmasyon, pou tout laj.' },
    },
    faqTitle: 'Kesyon moun poze souvan',
    faq: {
      whoQ: 'Kiyès ki reprezante m nan Kongrè a?',
      whoA: (home: ReactNode, officials: ReactNode): ReactNode => (
        <>
          Chak eta gen de senatè ak omwen yon reprezantan. Mete adrès ou nan Jwenn reprezantan mwen yo sou {home}{' '}
          nou an oswa sou paj {officials} la pou w wè reprezantan w ak de senatè w yo.
        </>
      ),
      homePage: 'paj akèy',
      officialsPage: 'Ofisyèl eli yo',
      contactQ: 'Kijan pou m kontakte senatè m yo oswa reprezantan m?',
      contactA: (link: ReactNode): ReactNode => (
        <>
          Paj chak ofisyèl sou sit sa a montre telefòn li ak sit entènèt li lè Congress.gov genyen enfòmasyon sa yo.
          Sena a pibliye tou yon {link}.
        </>
      ),
      contactLink: 'lis ki gen kontak tout senatè yo (an anglè)',
      whyQ: 'Poukisa anpil pwojè lwa pa janm avanse?',
      whyIntro: 'Yo prezante plizyè milye pwojè lwa nan chak Kongrè, epi se sèlman yon ti pati ki tounen lwa.',
      whyReasons: [
        'Prèske tout pwojè ale nan komisyon, epi se komisyon yo ki chwazi ki pwojè ki gen odyans ak vòt. Se poutèt sa pifò rete nan etap sa a.',
        'Gen kèk ki reponn yon pwoblèm lokal oswa yon demann moun nan distri a.',
        'Gen kèk ki montre pozisyon yon manm oswa ki make yon priyorite.',
        'Gen kèk ki ranmase kootè sou tan, souvan pandan plizyè Kongrè.',
        'Gen kèk yo fè pou yo mete yo pita nan yon pi gwo lwa, tankou lwa defans chak ane a oswa yon lwa depans.',
        'Gen kèk ki se pwojè marasa: yon vèsyon menm jan an nan lòt chanm nan, pou toude ka avanse ansanm.',
      ],
      sourceQ: 'Ki kote enfòmasyon sa yo soti?',
      sourceA:
        'Done sou pwojè lwa ak manm yo soti nan API ofisyèl Congress.gov, ke Bibliyotèk Kongrè a jere. Nou mete kopi pa nou ajou chak èdtan, kidonk dènye aksyon yo ka pran ti tan pou yo parèt.',
      sidesQ: 'Èske Policy Explained pran pozisyon pou yon bò?',
      sidesA: 'Non. Objektif la se eksplike sa pwojè lwa yo di ak kote yo ye, pa di w sa pou w panse.',
      languageQ: 'Èske m ka li sit sa a nan yon lòt lang?',
      languageA:
        'Wi. Chwazi yon lang nan meni anlè nenpòt paj. Meni yo ak gid yo tradui davans. Tit ak rezime pwojè lwa yo tradui otomatikman premye fwa yon moun louvri yo, se poutèt sa tèks ofisyèl an anglè sou Congress.gov la toujou gen dènye mo a.',
    },
    glossaryTitle: 'Glosè',
    glossary: [
      { term: 'Amannman (Amendment)', text: 'Yon chanjman yo pwopoze nan tèks yon pwojè lwa, oswa yon chanjman nan Konstitisyon an.' },
      { term: 'Lwa depans (Appropriations)', text: 'Lwa ki fikse konbyen lajan pwogram federal yo ka depanse toutbon chak ane.' },
      { term: 'Otorizasyon (Authorization)', text: 'Yon lwa ki kreye oswa kontinye yon pwogram epi ki di konbyen li ka resevwa. Lajan an li menm soti nan lwa depans yo.' },
      { term: 'Fèmen diskisyon (Cloture)', text: 'Yon vòt nan Sena a pou fini diskisyon an. Pou pifò pwojè, li bezwen 60 vòt.' },
      { term: 'Komisyon (Committee)', text: 'Yon ti gwoup manm ki etidye pwojè lwa sou yon sijè, tankou agrikilti oswa fòs ame yo.' },
      { term: 'Kongrè ak nimewo (Congress)', text: 'Chak Kongrè dire de zan. Pa egzanp, 119yèm Kongrè a soti janvye 2025 rive janvye 2027. Pwojè ki pa pase anvan yon Kongrè fini dwe prezante ankò.' },
      { term: 'Kootè (Cosponsor)', text: 'Yon manm ki sipòte ofisyèlman yon pwojè yon lòt moun prezante.' },
      { term: 'Obstriksyon (Filibuster)', text: 'Lè yo sèvi ak règ diskisyon long Sena a pou retade oswa bloke yon vòt.' },
      { term: 'Markup', text: 'Reyinyon komisyon kote manm yo chanje tèks yon pwojè anvan yo vote sou li.' },
      { term: 'Anile yon veto (Override)', text: 'Vote yon pwojè malgre yon veto. Sa mande de tyè vòt nan toude chanm yo.' },
      { term: 'Veto pòch (Pocket veto)', text: 'Lè yon pwojè mouri paske Prezidan an pa siyen l epi Kongrè a gentan fèmen sesyon an.' },
      { term: 'Lwa piblik (Public law)', text: 'Yon pwojè ki tounen lwa. Li resevwa yon nimewo tankou P.L. 119-1.' },
      { term: 'Kowòm (Quorum)', text: 'Kantite manm ki dwe la pou yo ka fè travay yo.' },
      { term: 'Rekonsilyasyon (Reconciliation)', text: 'Yon pwosedi bidjè ki pèmèt Sena a vote kèk pwojè sou taks ak depans ak majorite senp, ak yon diskisyon ki limite.' },
      { term: 'Otè (Sponsor)', text: 'Manm ki prezante yon pwojè lwa.' },
      { term: 'Veto', text: 'Lè Prezidan an rejte yon pwojè lwa.' },
    ],
  },
};

export default ht;
