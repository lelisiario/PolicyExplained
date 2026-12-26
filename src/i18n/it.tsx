import { ReactNode } from 'react';
import type { Messages } from './en';

// Italiano (standard Italian, written plainly so readers in the United States
// follow it easily). Must have exactly the same entries as en.tsx. Glossary terms
// keep the English word in parentheses, because bill titles and official
// summaries on Congress.gov use the English terms.

const it: Messages = {
  locale: 'it-IT',

  common: {
    loading: 'Caricamento',
    clearAll: 'Cancella tutto',
    search: 'Cerca',
    signIn: 'Accedi',
    signOut: 'Esci',
    dashboard: 'Pannello',
    cancel: 'Annulla',
    go: 'Vai',
    tryAgainError: 'Si è verificato un errore. Riprova.',
    saveError: 'Il salvataggio non è riuscito. Riprova.',
  },

  language: {
    label: 'Lingua',
    choose: 'Scegli una lingua',
  },

  header: {
    openMenu: 'Apri il menu',
    homeLabel: 'Pagina iniziale di Policy Explained',
    searchPlaceholder: 'Cerca proposte di legge...',
    searchShort: 'Cerca', // shorter hint for phones
    searchLabel: 'Cerca proposte di legge',
  },

  nav: {
    home: 'Home',
    dashboard: 'Pannello',
    legislation: 'Legislazione',
    news: "Notizie",
    issues: "Temi",
    electedOfficials: 'Eletti',
    allOfficials: 'Tutti gli eletti',
    house: 'Camera dei Rappresentanti',
    senators: 'Senatori',
    president: 'Presidente',
    vicePresident: 'Vicepresidente',
    scotus: 'Corte Suprema',
    educationalResources: 'Risorse educative',
    interactiveMap: 'Mappa interattiva',
    about: 'Chi siamo',
  },

  footer: {
    label: 'Piè di pagina',
    patreon: 'Sostienimi su Patreon',
    dataSource: "Le informazioni sulle proposte di legge provengono dall'API ufficiale di Congress.gov.",
    privacy: 'Privacy',
  },

  chambers: {
    House: 'Camera',
    Senate: 'Senato',
    Joint: 'Congiunta',
  },
  statuses: {
    Introduced: 'Presentata',
    'In Committee': 'In commissione',
    'Passed House': 'Approvata dalla Camera',
    'Passed Senate': 'Approvata dal Senato',
    'Sent to President': 'Inviata al Presidente',
    'Became Law': 'Diventata legge',
    Vetoed: 'Veto',
  },
  parties: {
    Democratic: 'Democratico',
    Republican: 'Repubblicano',
    Independent: 'Indipendente',
  },
  policyAreas: {
    'Agriculture and Food': 'Agricoltura e alimentazione',
    Animals: 'Animali',
    'Armed Forces and National Security': 'Forze armate e sicurezza nazionale',
    'Arts, Culture, Religion': 'Arte, cultura e religione',
    'Civil Rights and Liberties, Minority Issues': 'Diritti civili, libertà e minoranze',
    Commerce: 'Commercio',
    Congress: 'Congresso',
    'Crime and Law Enforcement': 'Criminalità e applicazione della legge',
    'Economics and Public Finance': 'Economia e finanza pubblica',
    Education: 'Istruzione',
    'Emergency Management': 'Gestione delle emergenze',
    Energy: 'Energia',
    'Environmental Protection': "Tutela dell'ambiente",
    Families: 'Famiglie',
    'Finance and Financial Sector': 'Finanza e settore finanziario',
    'Foreign Trade and International Finance': 'Commercio estero e finanza internazionale',
    'Government Operations and Politics': 'Funzionamento del governo e politica',
    Health: 'Salute',
    'Housing and Community Development': 'Casa e sviluppo delle comunità',
    Immigration: 'Immigrazione',
    'International Affairs': 'Affari internazionali',
    'Labor and Employment': 'Lavoro e occupazione',
    Law: 'Diritto',
    'Native Americans': 'Nativi americani',
    'Private Legislation': 'Leggi a beneficio di privati',
    'Public Lands and Natural Resources': 'Terre pubbliche e risorse naturali',
    'Science, Technology, Communications': 'Scienza, tecnologia e comunicazioni',
    'Social Sciences and History': 'Scienze sociali e storia',
    'Social Welfare': 'Assistenza sociale',
    'Sports and Recreation': 'Sport e tempo libero',
    Taxation: 'Fisco',
    'Transportation and Public Works': 'Trasporti e opere pubbliche',
    'Water Resources Development': 'Risorse idriche',
  },
  // Only the names that are written differently in Italian.
  states: {
    'New Mexico': 'Nuovo Messico',
    'North Carolina': 'Carolina del Nord',
    'North Dakota': 'Dakota del Nord',
    'South Carolina': 'Carolina del Sud',
    'South Dakota': 'Dakota del Sud',
    'West Virginia': 'Virginia Occidentale',
    'District of Columbia': 'Distretto di Columbia',
    'Puerto Rico': 'Porto Rico',
    'American Samoa': 'Samoa Americane',
    'Northern Mariana Islands': 'Isole Marianne Settentrionali',
    'Virgin Islands': 'Isole Vergini americane',
  },

  serverErrors: {
    "We couldn’t find that address. Try the full street address with city and state.":
      "Non abbiamo trovato questo indirizzo. Prova con l'indirizzo completo: via, città e Stato.",
    "We couldn’t reach the Census Bureau’s address lookup. Please try again in a minute.":
      "Non siamo riusciti a contattare il servizio indirizzi del Census Bureau. Riprova tra un minuto.",
    'Please enter a full street address, city, and state.': "Inserisci l'indirizzo completo: via, città e Stato.",
    'Please sign in.': 'Accedi per continuare.',
    'You can track up to 500 items.': 'Puoi seguire fino a 500 elementi.',
    'Something went wrong on our end.': 'Si è verificato un errore da parte nostra.',
    'Not found': 'Non trovato',
    'Invalid item': 'Elemento non valido',
    'Invalid district': 'Distretto non valido',
    'Invalid state': 'Stato non valido',
    'Not allowed': 'Non consentito',
  },

  bills: {
    congress: (n: number) => `${n}º Congresso`,
    latestAction: 'Ultima azione',
    latestActionOn: (date: string) => `Ultima azione (${date})`,
  },

  home: {
    heroTitle: 'Chi ti rappresenta al Congresso?',
    heroText:
      'Inserisci il tuo indirizzo per scoprire il tuo rappresentante e i tuoi due senatori, poi segui le proposte di legge su cui lavorano, spiegate in modo semplice con i dati ufficiali di Congress.gov.',
    sections: {
      legislation: {
        title: 'Legislazione',
        text: 'Cerca le proposte di legge dal {year} a oggi e guarda a che punto è ciascuna.',
        link: 'Sfoglia le proposte di legge',
      },
      officials: {
        title: 'Eletti',
        text: 'Trova i tuoi senatori e il tuo rappresentante e guarda le proposte di legge che presentano.',
        link: 'Scopri chi ti rappresenta',
      },
      learn: {
        title: 'Come funziona il Congresso',
        text: 'Guide semplici su come una proposta diventa legge, sui tre poteri e sui termini più comuni.',
        link: 'Inizia a imparare',
      },
    },
    latestTitle: 'Le ultime dal Congresso',
    seeAll: 'Vedi tutte le proposte di legge',
    loadingLatest: 'Caricamento delle proposte di legge più recenti',
    latestError: 'Non riusciamo a caricare le proposte più recenti in questo momento. Riprova tra qualche minuto.',
    noBills: 'Non ci sono ancora proposte di legge caricate. Torna presto.',
    followTitle: 'Segui le proposte di legge che ti interessano',
    followText: 'Crea un account gratuito per seguire proposte di legge ed eletti nel tuo pannello personale.',
    followButton: 'Accedi o crea un account',
  },

  reps: {
    placeholder: 'Il tuo indirizzo, ad esempio 123 Main St, Sacramento, CA',
    addressLabel: 'Il tuo indirizzo di casa',
    button: 'Trova i miei rappresentanti',
    privacy:
      "Inserisci l'indirizzo completo con via, città e Stato. Viene inviato solo allo U.S. Census Bureau (l'ufficio del censimento degli Stati Uniti) per trovare il tuo distretto, e non lo conserviamo.",
    looking: 'Ricerca del tuo distretto',
    zipHint:
      "Il solo codice postale (ZIP code) non basta, perché molti codici postali coprono più distretti. Aggiungi via, città e Stato, ad esempio 123 Main St, Vacaville, CA.",
    searchFailed: 'La ricerca non è riuscita. Riprova.',
    resultsFor: (place: string) => `I tuoi rappresentanti per ${place}`,
    noMembers: 'Abbiamo trovato il tuo distretto, ma i suoi eletti non sono ancora caricati. Torna presto.',
    saved: (dashboardLink: ReactNode): ReactNode => (
      <>Fatto. I tuoi rappresentanti ora compaiono nel tuo {dashboardLink}.</>
    ),
    saveButton: 'Salva nel mio pannello',
    saveNote: 'Vengono salvati solo il tuo Stato e il tuo distretto, non il tuo indirizzo.',
    signInToSave: (signInLink: ReactNode): ReactNode => (
      <>{signInLink} per salvare i tuoi rappresentanti nel tuo pannello.</>
    ),
    district: (state: string, district: number) => `${state}, distretto ${district}`,
    atLarge: (state: string) => `${state} (distretto unico)`,
  },

  track: {
    signInToTrack: 'Accedi per seguire',
    tracking: 'Seguito',
    track: 'Segui',
  },

  legislation: {
    title: 'Legislazione',
    intro:
      'Cerca le proposte di legge per parola chiave o per numero (come "HR 1234") e filtra per camera, stato, Congresso, tema, proponente o commissione.',
    searchLabel: 'Cerca proposte di legge',
    searchPlaceholder: 'Prova health care, veterans o HR 1234',
    englishSearchNote:
      'Le proposte di legge sono in inglese, quindi la ricerca funziona con parole inglesi, come "health" (salute) o "veterans" (veterani). I filtri qui sotto funzionano in italiano.',
    chamber: 'Camera',
    bothChambers: 'Entrambe',
    status: 'Stato',
    anyStatus: 'Qualsiasi stato',
    congress: 'Congresso',
    anyCongress: 'Qualsiasi Congresso',
    sortBy: 'Ordina per',
    sortLatest: 'Ultima azione',
    sortIntroduced: 'Presentate di recente',
    topic: 'Tema',
    anyTopic: 'Qualsiasi tema',
    sponsor: 'Proponente',
    sponsorPlaceholder: 'Scrivi un nome',
    noSponsors: 'Nessun eletto trovato',
    committee: 'Commissione',
    anyCommittee: 'Qualsiasi commissione',
    loadingBills: 'Caricamento delle proposte di legge',
    loadError: 'Non riusciamo a caricare le proposte di legge in questo momento. Riprova più tardi.',
    noMatches: 'Nessuna proposta di legge corrisponde a questi filtri. Prova con meno filtri o con altre parole.',
    noneYet: 'Ancora nessuna proposta di legge trovata.',
    olderBills: (year: string, link: ReactNode): ReactNode => (
      <>Policy Explained contiene le proposte di legge dal {year} a oggi. Per quelle più vecchie, cerca su {link}.</>
    ),
    olderBillsLink: 'Congress.gov',
    stillLoading:
      ' Proponenti e commissioni vengono ancora aggiunti alle proposte più vecchie, quindi nei prossimi giorni compariranno altri risultati.',
    count: (total: string, n: number, search: string) =>
      `${total} ${n === 1 ? 'proposta di legge' : 'proposte di legge'}${search ? ` per "${search}"` : ''}`,
  },

  bill: {
    loading: 'Caricamento della proposta di legge',
    notFound: 'Non abbiamo trovato questa proposta di legge, oppure non è stato possibile caricarla in questo momento.',
    back: 'Torna a tutte le proposte di legge',
    sponsor: 'Proponente',
    cosponsors: 'Co-proponenti',
    introduced: 'Presentata',
    latestAction: 'Ultima azione',
    plainEnglish: 'In parole semplici',
    plainNote: "Scritto dall’IA a partire dal riassunto ufficiale qui sotto, quindi può tralasciare alcuni dettagli. Se i due testi non coincidono, vale il riassunto ufficiale.",
    plainLoading: "Scrittura di una versione in parole semplici…",
    sidesTitle: "Cosa dice ciascuna parte",
    sidesNote: "Riassunto dall’IA a partire dalla relazione ufficiale della commissione, con le parole di ciascuna parte. Policy Explained non si schiera.",
    sidesLink: "Leggi la relazione della commissione",
    officialSummary: 'Sintesi ufficiale',
    writtenByCrs: 'Scritta dal Congressional Research Service (il servizio studi del Congresso)',
    noSummary: 'Non c\'è ancora una sintesi ufficiale. Di solito le sintesi arrivano qualche settimana dopo la presentazione.',
    readFull: 'Leggi il testo completo su Congress.gov (in inglese)',
    translating: 'Traduzione della proposta di legge in italiano...',
    machineNote:
      "Il titolo, l'ultima azione e la sintesi di questa proposta sono stati tradotti automaticamente. La versione ufficiale è quella in inglese.",
    showEnglish: 'Mostra in inglese',
    showTranslation: 'Mostra la traduzione',
    limitNote:
      'Abbiamo raggiunto il limite giornaliero di traduzioni automatiche, quindi per ora questa proposta è in inglese. Riprova più tardi.',
    errorNote: 'Non è stato possibile tradurre questa proposta in questo momento, quindi è mostrata in inglese. Riprova più tardi.',
    summaryTooLong: 'Questa sintesi è troppo lunga per la traduzione automatica, quindi è mostrata in inglese.',
    sourcesTitle: 'Da dove vengono queste informazioni',
    sourceData: 'I dati sul disegno di legge vengono da Congress.gov, il sito ufficiale della legislazione federale, gestito dalla Biblioteca del Congresso.',
    sourceSummary: 'Il riassunto ufficiale è scritto dal Congressional Research Service (CRS), un ufficio apartitico che lavora per il Congresso.',
    aiNote: "Nelle pagine dei disegni di legge, Policy Explained usa l’intelligenza artificiale (IA) per due cose: scrivere una versione in parole semplici del riassunto ufficiale di un disegno di legge, sempre mostrata insieme al riassunto ufficiale, e tradurre le pagine in altre lingue. Il testo ufficiale in inglese è sempre la versione ufficiale.",
    lastUpdated: (date: string) => `Congress.gov ha aggiornato questo disegno di legge l’ultima volta il ${date}.`,
  },

  officials: {
    title: 'Eletti',
    intro: 'Scopri chi ti rappresenta a Washington, su cosa lavora e a cosa serve ogni carica.',
    findTitle: 'Trova i tuoi rappresentanti',
    learnMore: 'Scopri di più',
    sections: {
      house: { title: 'Camera dei Rappresentanti', text: '435 membri con diritto di voto, uno per distretto.' },
      senate: { title: 'Senatori', text: 'Due senatori per ogni Stato.' },
      president: { title: 'Presidenza', text: 'Guida il potere esecutivo e firma le proposte di legge o pone il veto.' },
      vicePresident: { title: 'Vicepresidenza', text: 'Decide le votazioni in parità al Senato.' },
      scotus: { title: 'Corte Suprema', text: 'Nove giudici che decidono se le leggi rispettano la Costituzione.' },
    },
  },

  members: {
    house: {
      title: 'Camera dei Rappresentanti',
      intro:
        'La Camera ha 435 membri con diritto di voto, eletti ogni due anni, ciascuno per un distretto. Trova il tuo per Stato.',
    },
    senate: {
      title: 'Senatori',
      intro: 'Ogni Stato ha due senatori, eletti per sei anni. Trova i tuoi per Stato.',
    },
    searchByName: 'Cerca per nome',
    state: 'Stato',
    allStates: 'Tutti gli Stati',
    party: 'Partito',
    allParties: 'Tutti i partiti',
    loading: 'Caricamento degli eletti',
    loadError: 'Non riusciamo a caricare i membri del Congresso in questo momento. Riprova più tardi.',
    noMatches: 'Nessun eletto corrisponde a questi filtri.',
    count: (n: number) => `${n} ${n === 1 ? 'eletto' : 'eletti'}`,
    senatorFrom: (state: string) => `Senatore o senatrice (${state})`,
    repAtLarge: (state: string) => `Rappresentante (${state}, distretto unico)`,
    repForDistrict: (state: string, district: number) => `Rappresentante (${state}, distretto ${district})`,
  },

  member: {
    loading: "Caricamento dell'eletto",
    notFound: 'Non abbiamo trovato questo membro del Congresso, oppure non è stato possibile caricare la sua pagina in questo momento.',
    backToOfficials: 'Torna agli eletti',
    backToSenators: 'Torna a tutti i senatori',
    backToHouse: 'Torna alla Camera',
    since: (year: string | number) => `Al Congresso dal ${year}`,
    notServing: 'Non più in carica',
    sponsored: 'Proposte presentate',
    cosponsored: 'Proposte sostenute',
    phone: 'Telefono dell\'ufficio a Washington',
    office: 'Ufficio a Washington',
    website: 'Sito ufficiale',
    recentBills: 'Proposte di legge presentate di recente',
    noRecent: 'Nessuna proposta recente trovata.',
    showingRecent: 'Sono mostrate le 10 proposte più recenti.',
  },

  offices: {
    president: {
      title: 'Presidenza',
      paragraphs: [
        'Il Presidente guida il potere esecutivo, che applica le leggi approvate dal Congresso. Resta in carica quattro anni e può svolgere due mandati.',
        'Quando il Congresso approva una proposta di legge, il Presidente può firmarla perché diventi legge oppure porre il veto. Il Congresso può superare un veto con i due terzi dei voti sia alla Camera sia al Senato.',
        'Il Presidente è anche il comandante in capo delle forze armate, firma i trattati con il consenso del Senato e nomina i giudici federali, i giudici della Corte Suprema e i membri del governo.',
      ],
      linkLabel: "Vedi l'amministrazione attuale su WhiteHouse.gov",
    },
    vicePresident: {
      title: 'Vicepresidenza',
      paragraphs: [
        'Il Vicepresidente viene eletto insieme al Presidente ed è il primo a succedergli se il Presidente non può più svolgere il suo incarico.',
        'Il Vicepresidente è anche presidente del Senato. Non vota sulla maggior parte delle proposte, ma decide il voto quando il Senato è in parità, 50 a 50.',
      ],
      linkLabel: "Vedi l'amministrazione attuale su WhiteHouse.gov",
    },
    scotus: {
      title: 'Corte Suprema',
      paragraphs: [
        'La Corte Suprema è il tribunale più alto del Paese. Ha nove giudici: un presidente (Chief Justice) e otto giudici associati.',
        'I giudici sono nominati dal Presidente e confermati dal Senato, e possono restare in carica a vita.',
        'La Corte decide se le leggi e le azioni del governo rispettano la Costituzione. Le sue decisioni valgono in tutto il Paese e possono cambiare solo con una sentenza successiva o con un emendamento alla Costituzione.',
      ],
      linkLabel: 'Vedi i giudici attuali su SupremeCourt.gov',
    },
  },

  dashboard: {
    title: 'Il tuo pannello',
    signedOutText: 'Accedi per tenere un elenco delle proposte di legge e degli eletti che vuoi seguire.',
    signedInAs: (who: string) => `Accesso effettuato come ${who}`,
    loadingTracked: 'Caricamento di ciò che segui',
    myReps: 'I miei rappresentanti',
    districtLoadError: 'Non riusciamo a caricare i rappresentanti salvati. Aggiorna la pagina.',
    removeError: 'La rimozione non è riuscita. Riprova.',
    changeAddress: 'Cambia indirizzo',
    remove: 'Rimuovi',
    enterAddress: 'Inserisci il tuo indirizzo e scegli Salva per vedere qui i tuoi rappresentanti.',
    billsTracked: (n: number) => `Proposte di legge seguite (${n})`,
    noBills: (legislationLink: ReactNode): ReactNode => (
      <>Non segui ancora nessuna proposta di legge. Apri una proposta in {legislationLink} e scegli Segui.</>
    ),
    billLoadError: (id: string) => `Non riusciamo a caricare i dettagli della proposta ${id}.`,
    openIt: 'Apri',
    officialsTracked: (n: number) => `Eletti seguiti (${n})`,
    noOfficials: (officialsLink: ReactNode): ReactNode => (
      <>Non segui ancora nessun eletto. Trova i tuoi in {officialsLink} e scegli Segui.</>
    ),
  },

  privacy: {
    title: 'Privacy',
    updated: (date: string) => `Ultimo aggiornamento: ${date}`,
    intro: 'Policy Explained conserva meno informazioni possibili su di te. Questa pagina spiega cosa salva il sito, cosa invia ad altri servizi e cosa puoi cancellare.',
    sections: [
      {
        title: 'Se navighi soltanto',
        items: [
          'Non serve un account per leggere i disegni di legge, trovare i tuoi rappresentanti o usare le guide.',
          'La lingua che scegli viene salvata solo nel tuo browser, così il sito si apre in quella lingua la volta successiva.',
          'Il sito usa Google Analytics per Firebase per contare le visite e vedere quali pagine vengono usate. Google raccoglie dati come le pagine che visiti, il dispositivo e il browser e la zona approssimativa, e usa i cookie per distinguere le visite.',
          'I caratteri vengono caricati da Google Fonts e le foto dei membri del Congresso da Congress.gov, quindi questi servizi ricevono la richiesta del tuo browser.',
        ],
      },
      {
        title: 'Se cerchi il tuo indirizzo',
        items: [
          'Il nostro server invia il tuo indirizzo al servizio di ricerca indirizzi dello U.S. Census Bureau per trovare il tuo distretto. Il Census Bureau vede l’indirizzo, ma non sa chi sei.',
          'Policy Explained non salva l’indirizzo.',
        ],
      },
      {
        title: 'Se crei un account',
        items: [
          'L’accesso è gestito da Google Firebase, che conserva il tuo indirizzo email, e il tuo nome se accedi con Google. La password va direttamente a Firebase e Policy Explained non la salva mai.',
          'Policy Explained salva l’ID del tuo account insieme ai disegni di legge e ai funzionari che segui.',
          'Se salvi il tuo distretto nel Pannello, vengono conservati solo lo stato e il numero del distretto, mai il tuo indirizzo.',
          'Puoi togliere gli elementi seguiti e il distretto salvato dal Pannello in qualsiasi momento. Per cancellare l’account, invia una richiesta dalla pagina Segnala un problema.',
        ],
      },
      {
        title: 'Se segnali un errore',
        items: [
          'La segnalazione, la pagina a cui si riferisce e la tua lingua vengono conservate finché la segnalazione non viene gestita, poi vengono cancellate.',
          'La tua email viene conservata solo se la inserisci, e serve solo a risponderti.',
          'Per limitare lo spam, la tua connessione viene conservata solo come un codice cifrato che cambia ogni giorno.',
        ],
      },
      {
        title: 'Traduzioni',
        items: [
          'Quando una pagina viene tradotta, al servizio di intelligenza artificiale di Cloudflare viene inviato solo il testo pubblico del disegno di legge. Nulla che ti riguardi viene inviato.',
        ],
      },
      {
        title: 'Cosa Policy Explained non fa',
        items: [
          'Policy Explained non vende le tue informazioni e non ha pubblicità.',
          'Il sito funziona su Cloudflare, che gestisce la tua connessione per mostrare le pagine, come qualsiasi servizio di hosting.',
        ],
      },
    ],
  },

  login: {
    unavailable: "L'accesso non è disponibile in questo momento.",
    createTitle: 'Crea un account',
    welcomeTitle: 'Bentornato',
    createText: 'Con un account puoi seguire proposte di legge ed eletti nel tuo pannello.',
    welcomeText: 'Accedi per vedere le proposte di legge e gli eletti che segui.',
    email: 'Email',
    password: 'Password',
    forgot: 'Password dimenticata?',
    signUp: 'Crea un account',
    signIn: 'Accedi',
    or: 'oppure',
    google: 'Continua con Google',
    haveAccount: 'Hai già un account?',
    noAccount: 'Non hai ancora un account?',
    signInHere: 'Accedi qui',
    signUpHere: 'Creane uno qui',
    typeEmailFirst: 'Scrivi la tua email qui sopra, poi scegli di nuovo "Password dimenticata?".',
    resetSent: (email: string) => `Se esiste un account per ${email}, ti abbiamo inviato un link per reimpostare la password.`,
    errors: {
      wrongPassword: 'Questa email e questa password non corrispondono a nessun account.',
      emailInUse: 'Esiste già un account con questa email. Prova ad accedere.',
      weakPassword: 'Usa una password di almeno 6 caratteri.',
      invalidEmail: 'Inserisci un indirizzo email valido.',
      popupClosed: "La finestra di Google è stata chiusa prima di completare l'accesso.",
      unauthorizedDomain: "L'accesso non è ancora configurato per questo indirizzo.",
      tooManyRequests: 'Troppi tentativi. Aspetta qualche minuto e riprova.',
    },
  },

  report: {
    button: 'Segnala un errore',
    prompt: 'Hai notato qualcosa di sbagliato in questa pagina?',
    title: 'Segnala un errore',
    intro: 'Dicci cosa sembra sbagliato e, se puoi, dove hai visto l’informazione corretta. Ogni segnalazione viene verificata con la fonte ufficiale.',
    messageLabel: 'Cosa sembra sbagliato?',
    emailLabel: 'La tua email (facoltativa)',
    emailHelp: 'Solo se vuoi una risposta. Non viene usata per nient’altro.',
    send: 'Invia segnalazione',
    sending: 'Invio in corso',
    thanks: 'Grazie. La verificheremo con la fonte ufficiale e la correggeremo se è sbagliata.',
    close: 'Chiudi',
    error: 'Invio non riuscito. Riprova tra qualche minuto.',
    tooShort: 'Descrivi il problema in poche parole.',
    tooMany: 'Oggi sono state inviate troppe segnalazioni da qui. Riprova domani.',
    badEmail: 'Questo indirizzo email non sembra corretto. Controllalo o lascialo vuoto.',
    pageTitle: 'Segnala un problema',
    pageIntro: 'Hai trovato un errore, un link che non funziona o qualcosa di difficile da capire? Faccelo sapere.',
    correctionsTitle: 'Come funzionano le correzioni',
    correctionsText: 'Ogni segnalazione viene verificata con la fonte ufficiale e gli errori su Policy Explained vengono corretti il prima possibile. I dati sui disegni di legge vengono direttamente da Congress.gov, quindi un errore lì viene corretto quando Congress.gov aggiorna il suo archivio.',
    footer: 'Segnala un problema',
    aboutLink: 'Hai trovato un errore? Segnalalo',
  },

  comingSoon: {
    text: 'Questa sezione arriverà presto.',
    meanwhile: (link: ReactNode): ReactNode => <>Nel frattempo puoi consultare la {link}.</>,
    currentLegislation: 'legislazione in corso',
  },

  about: {
    title: 'Informazioni su Policy Explained',
    mission: 'Ampliare l’accesso civico per tutti',
    missionText: 'Policy Explained rende leggi e politiche pubbliche facili da trovare e da capire, così che chiunque lo desideri possa sentirsi informato e in grado di partecipare.',
    sections: [
      { title: 'Cosa puoi fare qui', text: 'Consultare i disegni di legge su cui lavora il Congresso, scoprire chi ti rappresenta inserendo il tuo indirizzo, seguire disegni di legge e funzionari nella tua Dashboard e imparare come funziona il Congresso, in 19 lingue.' },
      { title: 'Indipendente e apartitico', text: 'Policy Explained è un progetto indipendente. Non ha legami con partiti politici, candidati, campagne o enti governativi, e non ti dice cosa pensare di un disegno di legge. Anche i colori evitano il rosso e il blu dei partiti.' },
      { title: 'Da dove vengono le informazioni', text: 'I disegni di legge e i membri del Congresso vengono da Congress.gov, il sito ufficiale gestito dalla Biblioteca del Congresso. I riassunti ufficiali sono scritti dal Congressional Research Service. La ricerca per indirizzo usa lo U.S. Census Bureau. Ogni pagina di un disegno di legge rimanda al suo documento ufficiale. Le guide sui temi usano anche studi, e per ognuno è indicato chi lo ha pagato.' },
      { title: 'Come viene usata l’intelligenza artificiale', text: "L’IA scrive una versione in parole semplici del riassunto ufficiale di ogni disegno di legge e riassume ciò che dice ciascuna parte nelle relazioni ufficiali delle commissioni. Questi testi compaiono sempre accanto al testo ufficiale e non aggiungono mai opinioni. L’IA traduce anche le pagine in altre lingue. Il testo inglese è sempre la versione ufficiale, e ogni pagina tradotta di un disegno di legge rimanda all’inglese. L’IA prepara anche le bozze delle guide sui temi a partire dalle fonti collegate, e una persona le controlla prima della pubblicazione." },
      { title: 'Come si finanzia il sito', text: 'Policy Explained è sostenuto dai lettori su Patreon. Sul sito non ci sono pubblicità.' },
    ],
    patreon: 'Sostieni Policy Explained su Patreon',
    learnMore: 'Scopri come verificare un’affermazione e la nostra lista di fonti affidabili',
  },

  notFound: {
    title: 'Pagina non trovata',
    text: 'Non abbiamo trovato questa pagina.',
    home: 'Vai alla pagina iniziale',
  },

  news: {
    title: "Notizie",
    intro: "Aggiornamenti ufficiali dal Congresso e dalle agenzie federali, dai più recenti: attività in aula, nuove leggi, stime dei costi, rapporti di controllo e ricerche. Ogni titolo si apre sul sito ufficiale.",
    source: "Fonte",
    allSources: "Tutte le fonti",
    loading: "Caricamento delle notizie",
    error: "Al momento non è stato possibile caricare le notizie. Riprova più tardi.",
    empty: "Non ci sono ancora titoli. Il sito controlla ogni fonte circa una volta all’ora.",
    more: "Mostra altro",
    englishNote: "I titoli sono in inglese, come li pubblicano le fonti ufficiali.",
    inTheNews: "Nelle notizie",
  },

  issues: {
    title: "Temi",
    intro: "I grandi temi di attualità, spiegati con i fatti. Ogni guida racconta cosa farebbero le proposte di legge, cosa hanno trovato gli studi e chi li ha pagati, e cosa dice ciascuna parte.",
    englishNote: "Per ora le guide sono in inglese. Puoi fare domande all’assistente nella tua lingua.",
    loading: "Caricamento",
    error: "Impossibile caricare in questo momento. Riprova più tardi.",
    notFound: "Non c’è ancora una guida su questo tema.",
    all: "Tutti i temi",
    read: "Leggi la guida",
    checked: (date: string) => `Fonti controllate l’ultima volta il ${date}.`,
    onThisPage: "In questa pagina",
    short: "In breve",
    today: "Com’è la situazione oggi",
    how: "Come funzionerebbe",
    bills: "Proposte di legge al Congresso",
    billsNote: "Apri una proposta di legge per vedere il riassunto ufficiale e a che punto è.",
    moreBills: "Cerca altre proposte di legge su questo tema",
    findings: "Cosa hanno trovato gli studi",
    differ: "Perché le stime sono diverse",
    sides: "Cosa dice ciascuna parte",
    sidesNote: "Questi sono gli argomenti di ciascuna parte, non risultati. Segui i link per leggerli per intero.",
    supporters: "A favore",
    opponents: "Contro",
    faq: "Domande frequenti",
    studies: "Biblioteca delle fonti",
    checksTitle: "Come scegliamo gli studi",
    checksIntro: "Trattiamo tutti gli studi allo stesso modo, qualunque sia il loro orientamento politico:",
    checks: [
      { term: "Denaro", text: "nessuna industria, grande donatore privato o gruppo di pressione lo ha pagato." },
      { term: "Metodo", text: "mostra i suoi dati e come è arrivato alla risposta." },
      { term: "Revisione", text: "cerchiamo studi controllati da esperti che non li hanno scritti. Tre rapporti governativi nella guida sul salario minimo non dicono se esperti esterni li hanno controllati." },
      { term: "Disaccordo", text: "se altri buoni studi sono arrivati a un risultato diverso, la guida lo dice." },
    ],
    studiesNote: "Per ogni studio indichiamo chi lo ha pagato e che cosa sappiamo su chi lo ha controllato. I numeri che vedi altrove possono venire da studi che abbiamo escluso.",
    paidBy: "Pagato da:",
    checkedBy: "Controllato da:",
    goodToKnow: "Da sapere:",
    found: "Cosa ha trovato:",
    otherSources: "Altre fonti di questa pagina",
  },
  assistant: {
    button: "Fai una domanda",
    title: "Fai una domanda",
    intro: "Chiedi di una proposta di legge o di come funziona il Congresso. Ogni risposta indica le sue fonti. Niente opinioni né consigli di voto.",
    placeholder: "Scrivi la tua domanda",
    send: "Invia",
    close: "Chiudi",
    thinking: "Sto cercando…",
    sources: "Fonti",
    openHere: "Apri su questo sito",
    guide: "Leggi la guida completa:",
    study: "Studio collegato:",
    decline: "Condivido solo fatti con fonti, quindi non do opinioni, previsioni o consigli di voto. Posso spiegare cosa dice una proposta di legge, a che punto è o come funziona il Congresso.",
    offTopic: "Posso rispondere a domande sulle proposte di legge, sul Congresso e su come funziona il governo degli Stati Uniti.",
    notFound: "Non l’ho trovato nelle mie fonti, quindi non tiro a indovinare. Prova a cercare tra le proposte di legge o a chiedere in un altro modo.",
    billsOnly: "Non ho trovato una risposta nelle fonti ufficiali, ma queste proposte di legge corrispondono alla tua domanda:",
    resting: (time: string) => `Sono in pausa fino alle ${time}, quando si rinnova l’uso gratuito giornaliero. Puoi comunque cercare le proposte di legge.`,
    slowDown: "Sono tante domande tutte insieme. Aspetta un minuto e riprova.",
    error: "Qualcosa non ha funzionato. Riprova tra un minuto.",
    tooLong: "Scrivi una domanda di meno di 500 caratteri.",
    searchLink: "Cerca proposte di legge",
    checkNote: "Le risposte possono contenere errori, quindi controlla le fonti.",
  },
  learn: {
    title: 'Come funziona il Congresso',
    intro: 'Guide brevi e semplici su come vengono fatte le leggi federali, e da chi.',
    onThisPage: 'In questa pagina',
    nav: {
      check: 'Come verificare un’affermazione',
      sources: 'Fonti affidabili',
      steps: 'Come una proposta diventa legge',
      branches: 'I tre poteri',
      types: 'Tipi di proposte',
      statuses: 'Cosa significa ogni stato',
      faq: 'Domande frequenti',
      glossary: 'Glossario',
    },
    stepsTitle: 'Come una proposta diventa legge',
    steps: [
      {
        title: 'Un eletto presenta la proposta',
        text: 'Solo un membro del Congresso può presentare una proposta di legge. Chi la presenta è il proponente (sponsor), e chi la sostiene ufficialmente è un co-proponente (cosponsor). Le proposte che aumentano le tasse devono partire dalla Camera.',
      },
      {
        title: 'Una commissione la esamina',
        text: "La proposta va alla commissione competente per l'argomento. La commissione può tenere audizioni, modificare il testo in una riunione chiamata markup e votare per mandarla in aula. La maggior parte delle proposte si ferma qui.",
      },
      {
        title: "L'intera camera vota",
        text: 'Se la commissione la manda in aula, la Camera o il Senato al completo può discutere la proposta, modificarla e votarla. Al Senato servono 60 voti per chiudere il dibattito sulla maggior parte delle proposte.',
      },
      {
        title: "L'altra camera fa lo stesso",
        text: "Una proposta approvata da una camera passa all'altra, che può approvarla così com'è, modificarla o lasciarla da parte.",
      },
      {
        title: 'Entrambe le camere approvano lo stesso testo',
        text: 'Camera e Senato devono approvare esattamente le stesse parole. Se le loro versioni sono diverse, si accordano scambiandosi modifiche o in una commissione di conciliazione.',
      },
      {
        title: 'Decide il Presidente',
        text: 'Il Presidente può firmare la proposta perché diventi legge, oppure porre il veto. Il Congresso può superare il veto con i due terzi dei voti in entrambe le camere. Se il Presidente non fa nulla per 10 giorni (domeniche escluse) mentre il Congresso è riunito, la proposta diventa legge senza firma. Se il Congresso ha chiuso la sessione in quel periodo, la proposta decade: è il cosiddetto veto tascabile (pocket veto).',
      },
    ],
    fullDetails: (link: ReactNode): ReactNode => <>Per tutti i dettagli, consulta le {link}.</>,
    fullDetailsLink: 'guide di Congress.gov sul procedimento legislativo (in inglese)',
    branchesTitle: 'I tre poteri dello Stato',
    branchesIntro: 'La Costituzione divide il potere federale in tre parti, così ogni potere può controllare gli altri due.',
    who: 'Chi:',
    whatItDoes: 'Cosa fa:',
    branches: [
      {
        name: 'Potere legislativo',
        who: 'Il Congresso: il Senato (100 senatori, 2 per Stato, mandati di 6 anni) e la Camera dei Rappresentanti (435 membri con diritto di voto, eletti per distretto, mandati di 2 anni, più 6 membri senza diritto di voto).',
        does: 'Scrive e approva le leggi, stabilisce il bilancio federale, conferma molte nomine del Presidente (il Senato) e può avviare la messa in stato d\'accusa (impeachment) e rimuovere funzionari federali.',
      },
      {
        name: 'Potere esecutivo',
        who: 'Il Presidente, il Vicepresidente, il governo e le agenzie federali.',
        does: 'Applica e fa rispettare le leggi, guida le forze armate, firma i trattati con il consenso del Senato e può firmare le proposte di legge o porre il veto. Il Vicepresidente presiede anche il Senato e decide le votazioni in parità.',
      },
      {
        name: 'Potere giudiziario',
        who: 'La Corte Suprema (9 giudici nominati a vita) e i tribunali federali inferiori.',
        does: 'Decide le cause sulla legge federale e sulla Costituzione e può annullare leggi o azioni contrarie alla Costituzione.',
      },
    ],
    typesTitle: 'Come leggere il numero di una proposta',
    typesIntro:
      'Le lettere prima del numero dicono dove è nata la proposta e di che tipo di testo si tratta. HR 1234 è la proposta numero 1234 della Camera.',
    types: [
      { code: 'H.R. / S.', text: 'Una proposta di legge che parte dalla Camera (H.R.) o dal Senato (S.). Se entrambe le camere la approvano e il Presidente la firma, diventa legge.' },
      { code: 'H.J.Res. / S.J.Res.', text: 'Una risoluzione congiunta. Funziona come una proposta di legge e può diventare legge. È anche il modo in cui il Congresso propone emendamenti alla Costituzione, che vengono inviati agli Stati invece che al Presidente.' },
      { code: 'H.Con.Res. / S.Con.Res.', text: 'Una risoluzione concorrente. La approvano entrambe le camere, ma non va al Presidente e non ha forza di legge. Si usa ad esempio per il piano di bilancio o per regole comuni alle due camere.' },
      { code: 'H.Res. / S.Res.', text: 'Una risoluzione semplice. La vota una sola camera. Si usa per le regole di quella camera o per esprimere un\'opinione.' },
    ],
    statusesTitle: 'Cosa significa ogni stato su questo sito',
    statuses: [
      { name: 'Presentata', text: 'La proposta è stata registrata e aspetta di andare avanti.' },
      { name: 'In commissione', text: 'Una commissione sta esaminando la proposta.' },
      { name: 'Approvata dalla Camera / Approvata dal Senato', text: "Una camera ha approvato la proposta, che ora deve passare dall'altra." },
      { name: 'Inviata al Presidente', text: 'Entrambe le camere hanno approvato lo stesso testo, che attende la decisione del Presidente.' },
      { name: 'Diventata legge', text: 'La proposta è stata firmata, oppure è diventata legge senza firma o dopo il superamento di un veto.' },
      { name: 'Veto', text: 'Il Presidente ha respinto la proposta. Il Congresso può ancora provare a superare il veto.' },
    ],
    statusesNote:
      "Stabiliamo lo stato in base all'ultima azione ufficiale di ogni proposta, quindi fa fede la pagina della proposta su Congress.gov.",
    checkTitle: 'Come verificare un’affermazione',
    checkIntro: 'Prima di condividere un’affermazione su un disegno di legge, una legge o un politico, prenditi un minuto per verificarla. I fact-checker professionisti non giudicano una fonte dal suo aspetto. Aprono nuove schede e vedono cosa dicono altre fonti affidabili. Si chiama lettura laterale.',
    checks: [
      { title: 'Fermati un attimo', text: 'Se un’affermazione ti fa arrabbiare, ti spaventa o ti entusiasma, rallenta. È con le emozioni forti che le affermazioni false vengono condivise senza controllarle.' },
      { title: 'Scopri chi c’è dietro', text: 'Cerca in una nuova scheda il nome della persona, del gruppo o del sito e guarda cosa ne dicono gli altri. La pagina “Chi siamo” del sito stesso non basta.' },
      { title: 'Cerca un fact-check', text: 'Cerca l’affermazione insieme alle parole “fact check”. Qualcuno potrebbe averla già verificata.' },
      { title: 'Cerca una copertura migliore', text: 'Controlla se diverse testate o esperti affidabili riportano la stessa cosa.' },
      { title: 'Vai all’originale', text: 'Leggi il disegno di legge su Congress.gov, il registro effettivo del voto, o la citazione o il video completi, non solo il riassunto di qualcun altro.' },
      { title: 'Controlla le prove', text: 'Chiediti quali dati sostengono l’affermazione. Per costi e risultati, cerca numeri ufficiali da fonti come il Congressional Budget Office o il Government Accountability Office.' },
      { title: 'Controlla la data e il contesto', text: 'Vecchie notizie e foto spesso tornano a circolare come se fossero nuove.' },
      { title: 'Leggi oltre il titolo', text: 'I titoli sono scritti per attirare clic. I dettagli spesso raccontano un’altra storia.' },
      { title: 'Cerca di nuovo con altre parole', text: 'Se quello che hai trovato non chiarisce, cerca di nuovo usando ciò che hai appena imparato.' },
    ],
    checkWarning: 'L’aspetto o l’indirizzo di un sito non sono una prova. Un indirizzo .gov indica che lo ha pubblicato un ufficio governativo, non che sia neutrale. Chiunque può avere un indirizzo .org, e una pagina .edu può essere la pagina personale di qualcuno e non dell’università.',
    methodsCredit: 'Questi passaggi vengono da metodi noti per verificare le informazioni: SIFT di Mike Caulfield, Civic Online Reasoning del Digital Inquiry Group e il News Literacy Project.',
    sourcesTitle: 'Fonti affidabili',
    sourcesIntro: 'Questi siti sono gestiti dal governo federale o da organizzazioni indipendenti e apartitiche. Sono buoni posti per verificare i fatti da soli. Ogni link si apre in una nuova scheda. Quasi tutti sono in inglese.',
    govTitle: 'Fonti ufficiali del governo',
    checkersTitle: 'Fact-checker e lezioni',
    sourcesNote: 'Nessuna fonte è perfetta. Confrontarne alcune è il modo migliore per avere il quadro completo.',
    newTab: '(si apre in una nuova scheda)',
    sources: {
      loc: { name: 'Library of Congress', text: 'La biblioteca nazionale degli Stati Uniti, che gestisce anche Congress.gov e i rapporti del CRS. Cerca tra documenti storici, foto e mappe, o chiedi aiuto a un bibliotecario.' },
      lawGuides: { name: 'Guide di ricerca della Law Library of Congress', text: 'Punti di partenza per fare ricerche sulle leggi, dal ricostruire la storia di un disegno di legge al trovare le leggi statali.' },
      congress: { name: 'Congress.gov', text: 'Il sito ufficiale dei disegni di legge federali. Leggi il testo completo, guarda chi li ha proposti e segui a che punto sono.' },
      crs: { name: 'CRS Reports', text: 'Spiegazioni semplici sui temi politici, scritte per i membri del Congresso dal Congressional Research Service.' },
      cbo: { name: 'Congressional Budget Office (CBO)', text: 'Stime apartitiche di quanto costerebbe un disegno di legge.' },
      gao: { name: 'Government Accountability Office (GAO)', text: 'Rapporti su se i programmi del governo funzionano e su come vengono spesi i soldi federali.' },
      govinfo: { name: 'GovInfo', text: 'Copie ufficiali delle leggi federali, del Congressional Record e del Federal Register.' },
      scotus: { name: 'Sentenze della Corte Suprema', text: 'Le sentenze complete della Corte, con le sue stesse parole.' },
      factcheck: { name: 'FactCheck.org', text: 'Verifica le affermazioni dei politici di entrambi i partiti. Gestito dall’Annenberg Public Policy Center dell’Università della Pennsylvania.' },
      ap: { name: 'AP Fact Check', text: 'L’Associated Press verifica le affermazioni che circolano nelle notizie.' },
      nlp: { name: 'News Literacy Project', text: 'Lezioni e quiz gratuiti per riconoscere le informazioni false, per tutte le età.' },
    },
    faqTitle: 'Domande frequenti',
    faq: {
      whoQ: 'Chi mi rappresenta al Congresso?',
      whoA: (home: ReactNode, officials: ReactNode): ReactNode => (
        <>
          Ogni Stato ha due senatori e almeno un rappresentante. Inserisci il tuo indirizzo in Trova i miei
          rappresentanti nella nostra {home} o nella pagina {officials} per vedere il tuo rappresentante e i tuoi due senatori.
        </>
      ),
      homePage: 'pagina iniziale',
      officialsPage: 'Eletti',
      contactQ: 'Come posso contattare i miei senatori o il mio rappresentante?',
      contactA: (link: ReactNode): ReactNode => (
        <>
          La pagina di ogni eletto su questo sito mostra il suo telefono e il suo sito web quando Congress.gov ha
          queste informazioni. Il Senato pubblica anche un {link}.
        </>
      ),
      contactLink: 'elenco dei contatti di tutti i senatori (in inglese)',
      whyQ: 'Perché tante proposte di legge non vanno mai avanti?',
      whyIntro: 'In ogni Congresso vengono presentate migliaia di proposte, e solo una piccola parte diventa legge.',
      whyReasons: [
        'Quasi tutte le proposte vanno in commissione, e le commissioni scelgono quali avranno audizioni e votazioni. Per questo la maggior parte si ferma lì.',
        'Alcune rispondono a un problema locale o a una richiesta degli elettori.',
        "Alcune mostrano la posizione di un eletto o segnalano una priorità.",
        'Alcune raccolgono co-proponenti nel tempo, spesso nel corso di più Congressi.',
        'Alcune sono pensate per essere inserite più tardi in un testo più ampio, come la legge annuale sulla difesa o una legge di spesa.',
        "Alcune sono proposte gemelle: una versione uguale nell'altra camera, perché le due possano avanzare insieme.",
      ],
      sourceQ: 'Da dove vengono queste informazioni?',
      sourceA:
        "I dati sulle proposte e sugli eletti vengono dall'API ufficiale di Congress.gov, gestita dalla Biblioteca del Congresso. La nostra copia si aggiorna ogni ora, quindi le azioni più recenti possono impiegare un po' a comparire.",
      sidesQ: 'Policy Explained prende posizione?',
      sidesA:
        'No. Lo scopo è spiegare cosa dicono le proposte di legge e a che punto sono, non dirti cosa pensarne.',
      languageQ: 'Posso leggere questo sito in un\'altra lingua?',
      languageA:
        "Sì. Scegli una lingua dal menu in alto in qualsiasi pagina. I menu e le guide sono tradotti in anticipo. I titoli e le sintesi delle proposte di legge vengono tradotti automaticamente la prima volta che qualcuno li apre, per questo fa sempre fede il testo ufficiale in inglese su Congress.gov.",
    },
    glossaryTitle: 'Glossario',
    glossary: [
      { term: 'Emendamento (Amendment)', text: 'Una modifica proposta al testo di una proposta di legge, oppure una modifica della Costituzione.' },
      { term: 'Stanziamenti (Appropriations)', text: 'Le leggi che stabiliscono quanto denaro i programmi federali possono davvero spendere ogni anno.' },
      { term: 'Autorizzazione (Authorization)', text: 'Una legge che crea o mantiene un programma e dice quanto può ricevere. Il denaro vero e proprio arriva dagli stanziamenti.' },
      { term: 'Chiusura del dibattito (Cloture)', text: 'Un voto del Senato per chiudere il dibattito. Per la maggior parte delle proposte servono 60 voti.' },
      { term: 'Commissione (Committee)', text: "Un gruppo più piccolo di eletti che studia le proposte su un argomento, come l'agricoltura o le forze armate." },
      { term: 'Congresso numerato (Congress)', text: 'Ogni Congresso dura due anni. Ad esempio, il 119º Congresso va da gennaio 2025 a gennaio 2027. Le proposte non approvate entro la fine di un Congresso devono essere presentate di nuovo.' },
      { term: 'Co-proponente (Cosponsor)', text: "Un eletto che sostiene ufficialmente una proposta presentata da un'altra persona." },
      { term: 'Ostruzionismo (Filibuster)', text: 'L\'uso delle regole del Senato sul dibattito prolungato per ritardare o bloccare un voto.' },
      { term: 'Markup', text: 'La riunione della commissione in cui gli eletti modificano il testo di una proposta prima di votarla.' },
      { term: 'Superamento del veto (Override)', text: 'Approvare una proposta nonostante il veto, il che richiede i due terzi dei voti in entrambe le camere.' },
      { term: 'Veto tascabile (Pocket veto)', text: 'Quando una proposta decade perché il Presidente non la firma e il Congresso ha già chiuso la sessione.' },
      { term: 'Legge pubblica (Public law)', text: 'Una proposta diventata legge. Riceve un numero come P.L. 119-1.' },
      { term: 'Quorum', text: 'Il numero minimo di eletti che devono essere presenti per lavorare.' },
      { term: 'Riconciliazione (Reconciliation)', text: 'Una procedura di bilancio che permette al Senato di approvare alcune proposte su tasse e spesa a maggioranza semplice, con un dibattito limitato.' },
      { term: 'Proponente (Sponsor)', text: "L'eletto che presenta una proposta." },
      { term: 'Veto', text: 'Il rifiuto di una proposta da parte del Presidente.' },
    ],
  },
};

export default it;
