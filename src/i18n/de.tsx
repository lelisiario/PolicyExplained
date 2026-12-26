import { ReactNode } from 'react';
import type { Messages } from './en';

// Deutsch (standard German, formal "Sie", written so German speakers in the
// United States follow it easily). Must have exactly the same entries as
// en.tsx. Glossary terms keep the English word in parentheses, because bill
// titles and official summaries on Congress.gov use the English terms.
// German words run long, so phone labels stay short where space is tight.

const de: Messages = {
  locale: 'de-DE',

  common: {
    loading: 'Wird geladen',
    clearAll: 'Alles löschen',
    search: 'Suchen',
    signIn: 'Anmelden',
    signOut: 'Abmelden',
    dashboard: 'Übersicht',
    cancel: 'Abbrechen',
    go: 'Los',
    tryAgainError: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.',
    saveError: 'Das konnte nicht gespeichert werden. Bitte versuchen Sie es erneut.',
  },

  language: {
    label: 'Sprache',
    choose: 'Sprache wählen',
  },

  header: {
    openMenu: 'Menü öffnen',
    homeLabel: 'Startseite von Policy Explained',
    searchPlaceholder: 'Gesetzentwürfe suchen...',
    searchShort: 'Suchen', // shorter hint for phones
    searchLabel: 'Gesetzentwürfe suchen',
  },

  nav: {
    home: 'Startseite',
    dashboard: 'Übersicht',
    legislation: 'Gesetzgebung',
    news: "Nachrichten",
    issues: "Themen",
    electedOfficials: 'Gewählte Amtsträger',
    allOfficials: 'Alle Amtsträger',
    house: 'Repräsentantenhaus',
    senators: 'Senatoren',
    president: 'Präsident',
    vicePresident: 'Vizepräsident',
    scotus: 'Oberster Gerichtshof',
    educationalResources: 'Lernmaterialien',
    interactiveMap: 'Interaktive Karte',
    about: 'Über uns',
  },

  footer: {
    label: 'Fußzeile',
    patreon: 'Unterstützen Sie mich auf Patreon',
    dataSource: 'Die Angaben zu Gesetzentwürfen stammen aus der offiziellen API von Congress.gov.',
    privacy: 'Datenschutz',
  },

  chambers: {
    House: 'Repräsentantenhaus',
    Senate: 'Senat',
    Joint: 'Beide Kammern',
  },
  statuses: {
    Introduced: 'Eingebracht',
    'In Committee': 'Im Ausschuss',
    'Passed House': 'Vom Repräsentantenhaus angenommen',
    'Passed Senate': 'Vom Senat angenommen',
    'Sent to President': 'An den Präsidenten übermittelt',
    'Became Law': 'Gesetz geworden',
    Vetoed: 'Veto eingelegt',
  },
  parties: {
    Democratic: 'Demokraten',
    Republican: 'Republikaner',
    Independent: 'Unabhängig',
  },
  policyAreas: {
    'Agriculture and Food': 'Landwirtschaft und Ernährung',
    Animals: 'Tiere',
    'Armed Forces and National Security': 'Streitkräfte und nationale Sicherheit',
    'Arts, Culture, Religion': 'Kunst, Kultur, Religion',
    'Civil Rights and Liberties, Minority Issues': 'Bürgerrechte, Freiheiten und Minderheiten',
    Commerce: 'Handel',
    Congress: 'Kongress',
    'Crime and Law Enforcement': 'Kriminalität und Strafverfolgung',
    'Economics and Public Finance': 'Wirtschaft und öffentliche Finanzen',
    Education: 'Bildung',
    'Emergency Management': 'Katastrophenschutz',
    Energy: 'Energie',
    'Environmental Protection': 'Umweltschutz',
    Families: 'Familien',
    'Finance and Financial Sector': 'Finanzen und Finanzsektor',
    'Foreign Trade and International Finance': 'Außenhandel und internationale Finanzen',
    'Government Operations and Politics': 'Regierungsarbeit und Politik',
    Health: 'Gesundheit',
    'Housing and Community Development': 'Wohnen und Gemeindeentwicklung',
    Immigration: 'Einwanderung',
    'International Affairs': 'Internationale Angelegenheiten',
    'Labor and Employment': 'Arbeit und Beschäftigung',
    Law: 'Recht',
    'Native Americans': 'Amerikanische Ureinwohner',
    'Private Legislation': 'Private Gesetzgebung',
    'Public Lands and Natural Resources': 'Öffentliches Land und natürliche Ressourcen',
    'Science, Technology, Communications': 'Wissenschaft, Technik, Kommunikation',
    'Social Sciences and History': 'Sozialwissenschaften und Geschichte',
    'Social Welfare': 'Sozialhilfe',
    'Sports and Recreation': 'Sport und Freizeit',
    Taxation: 'Steuern',
    'Transportation and Public Works': 'Verkehr und öffentliche Bauvorhaben',
    'Water Resources Development': 'Wasserwirtschaft',
  },
  // Only the names that are written differently in German.
  states: {
    California: 'Kalifornien',
    'American Samoa': 'Amerikanisch-Samoa',
    'Northern Mariana Islands': 'Nördliche Marianen',
    'Virgin Islands': 'Amerikanische Jungferninseln',
  },

  serverErrors: {
    "We couldn’t find that address. Try the full street address with city and state.":
      'Diese Adresse wurde nicht gefunden. Versuchen Sie die vollständige Adresse mit Straße, Stadt und Bundesstaat.',
    "We couldn’t reach the Census Bureau’s address lookup. Please try again in a minute.":
      'Die Adresssuche des Census Bureau ist gerade nicht erreichbar. Bitte versuchen Sie es in einer Minute erneut.',
    'Please enter a full street address, city, and state.': 'Bitte geben Sie Straße, Stadt und Bundesstaat vollständig ein.',
    'Please sign in.': 'Bitte melden Sie sich an.',
    'You can track up to 500 items.': 'Sie können bis zu 500 Einträge verfolgen.',
    'Something went wrong on our end.': 'Bei uns ist etwas schiefgelaufen.',
    'Not found': 'Nicht gefunden',
    'Invalid item': 'Ungültiger Eintrag',
    'Invalid district': 'Ungültiger Bezirk',
    'Invalid state': 'Ungültiger Bundesstaat',
    'Not allowed': 'Nicht erlaubt',
  },

  bills: {
    congress: (n: number) => `${n}. Kongress`,
    latestAction: 'Letzte Aktion',
    latestActionOn: (date: string) => `Letzte Aktion (${date})`,
  },

  home: {
    heroTitle: 'Wer vertritt Sie im Kongress?',
    heroText:
      'Geben Sie Ihre Adresse ein, um Ihren Abgeordneten und Ihre beiden Senatoren zu finden, und verfolgen Sie die Gesetzentwürfe, an denen sie arbeiten, verständlich erklärt und mit offiziellen Daten von Congress.gov.',
    sections: {
      legislation: {
        title: 'Gesetzgebung',
        text: 'Durchsuchen Sie Gesetzentwürfe von {year} bis heute und sehen Sie, wie weit jeder gekommen ist.',
        link: 'Gesetzentwürfe ansehen',
      },
      officials: {
        title: 'Gewählte Amtsträger',
        text: 'Finden Sie Ihre Senatoren und Ihren Abgeordneten und sehen Sie, welche Gesetzentwürfe sie eingebracht haben.',
        link: 'Ihre Amtsträger kennenlernen',
      },
      learn: {
        title: 'So funktioniert der Kongress',
        text: 'Einfache Anleitungen dazu, wie ein Gesetzentwurf zum Gesetz wird, zu den drei Staatsgewalten und zu häufigen Begriffen.',
        link: 'Jetzt lernen',
      },
    },
    latestTitle: 'Neues aus dem Kongress',
    seeAll: 'Alle Gesetzentwürfe ansehen',
    loadingLatest: 'Neueste Gesetzentwürfe werden geladen',
    latestError: 'Die neuesten Gesetzentwürfe können gerade nicht geladen werden. Bitte versuchen Sie es in ein paar Minuten erneut.',
    noBills: 'Es wurden noch keine Gesetzentwürfe geladen. Schauen Sie bald wieder vorbei.',
    followTitle: 'Verfolgen Sie die Gesetzentwürfe, die Ihnen wichtig sind',
    followText: 'Mit einem kostenlosen Konto verfolgen Sie Gesetzentwürfe und Amtsträger in Ihrer eigenen Übersicht.',
    followButton: 'Anmelden oder Konto erstellen',
  },

  reps: {
    placeholder: 'Ihre Adresse, z. B. 123 Main St, Sacramento, CA',
    addressLabel: 'Ihre Wohnadresse',
    button: 'Meine Abgeordneten finden',
    privacy:
      'Geben Sie Ihre vollständige Adresse mit Straße, Stadt und Bundesstaat ein. Wir senden sie nur an das U.S. Census Bureau, um Ihren Wahlbezirk zu finden, und speichern sie nicht.',
    looking: 'Ihr Wahlbezirk wird gesucht',
    zipHint:
      'Eine Postleitzahl (ZIP code) allein reicht nicht, weil viele Postleitzahlen mehr als einen Wahlbezirk abdecken. Bitte ergänzen Sie Straße, Stadt und Bundesstaat, z. B. 123 Main St, Vacaville, CA.',
    searchFailed: 'Die Suche hat nicht funktioniert. Bitte versuchen Sie es erneut.',
    resultsFor: (place: string) => `Ihre Abgeordneten für ${place}`,
    noMembers: 'Ihr Wahlbezirk wurde gefunden, aber seine Mitglieder sind noch nicht geladen. Bitte schauen Sie bald wieder vorbei.',
    saved: (dashboardLink: ReactNode): ReactNode => (
      <>Gespeichert. Ihre Abgeordneten erscheinen jetzt in Ihrer {dashboardLink}.</>
    ),
    saveButton: 'In meiner Übersicht speichern',
    saveNote: 'Gespeichert werden nur Ihr Bundesstaat und Ihr Wahlbezirk, nicht Ihre Adresse.',
    signInToSave: (signInLink: ReactNode): ReactNode => (
      <>{signInLink}, um Ihre Abgeordneten in Ihrer Übersicht zu speichern.</>
    ),
    district: (state: string, district: number) => `${state}, Bezirk ${district}`,
    atLarge: (state: string) => `${state} (ganzer Bundesstaat)`,
  },

  track: {
    signInToTrack: 'Zum Verfolgen anmelden',
    tracking: 'Wird verfolgt',
    track: 'Verfolgen',
  },

  legislation: {
    title: 'Gesetzgebung',
    intro:
      'Suchen Sie Gesetzentwürfe nach Stichwort oder Nummer (z. B. „HR 1234“) und filtern Sie nach Kammer, Stand, Kongress, Thema, Einbringer oder Ausschuss.',
    searchLabel: 'Gesetzentwürfe suchen',
    searchPlaceholder: 'Z. B. health care, veterans oder HR 1234',
    englishSearchNote:
      'Gesetzentwürfe sind auf Englisch verfasst, daher funktioniert die Suche mit englischen Wörtern wie „health“ (Gesundheit) oder „veterans“ (Veteranen). Die Filter unten funktionieren auf Deutsch.',
    chamber: 'Kammer',
    bothChambers: 'Beide',
    status: 'Stand',
    anyStatus: 'Alle',
    congress: 'Kongress',
    anyCongress: 'Alle Kongresse',
    sortBy: 'Sortieren nach',
    sortLatest: 'Letzte Aktion',
    sortIntroduced: 'Neu eingebracht',
    topic: 'Thema',
    anyTopic: 'Alle Themen',
    sponsor: 'Einbringer',
    sponsorPlaceholder: 'Namen eingeben',
    noSponsors: 'Keine passenden Mitglieder',
    committee: 'Ausschuss',
    anyCommittee: 'Alle Ausschüsse',
    loadingBills: 'Gesetzentwürfe werden geladen',
    loadError: 'Die Gesetzentwürfe können gerade nicht geladen werden. Bitte versuchen Sie es später erneut.',
    noMatches: 'Keine Gesetzentwürfe passen zu diesen Filtern. Versuchen Sie weniger Filter oder andere Wörter.',
    noneYet: 'Es wurden noch keine Gesetzentwürfe gefunden.',
    olderBills: (year: string, link: ReactNode): ReactNode => (
      <>Policy Explained enthält Gesetzentwürfe von {year} bis heute. Ältere Gesetzentwürfe finden Sie auf {link}.</>
    ),
    olderBillsLink: 'Congress.gov',
    stillLoading:
      ' Für ältere Gesetzentwürfe werden noch Einbringer und Ausschüsse ergänzt, daher erscheinen in den nächsten Tagen weitere Ergebnisse.',
    count: (total: string, n: number, search: string) =>
      `${total} ${n === 1 ? 'Gesetzentwurf' : 'Gesetzentwürfe'}${search ? ` für „${search}“` : ''}`,
  },

  bill: {
    loading: 'Gesetzentwurf wird geladen',
    notFound: 'Dieser Gesetzentwurf wurde nicht gefunden oder kann gerade nicht geladen werden.',
    back: 'Zurück zu allen Gesetzentwürfen',
    sponsor: 'Einbringer',
    cosponsors: 'Miteinbringer',
    introduced: 'Eingebracht',
    latestAction: 'Letzte Aktion',
    plainEnglish: 'Einfach erklärt',
    plainNote: "Von KI auf Grundlage der offiziellen Zusammenfassung unten geschrieben, daher können Details fehlen. Wenn beide voneinander abweichen, gilt die offizielle Zusammenfassung.",
    plainLoading: "Eine Fassung in einfachen Worten wird geschrieben…",
    sidesTitle: "Was jede Seite sagt",
    sidesNote: "Von KI aus dem offiziellen Ausschussbericht zusammengefasst, in den Worten der jeweiligen Seite. Policy Explained ergreift für keine Seite Partei.",
    sidesLink: "Ausschussbericht lesen",
    officialSummary: 'Offizielle Zusammenfassung',
    writtenByCrs: 'Verfasst vom Congressional Research Service (Forschungsdienst des Kongresses)',
    noSummary: 'Es gibt noch keine offizielle Zusammenfassung. Zusammenfassungen erscheinen meist einige Wochen nach der Einbringung.',
    readFull: 'Den vollständigen Text auf Congress.gov lesen (auf Englisch)',
    translating: 'Dieser Gesetzentwurf wird ins Deutsche übersetzt...',
    machineNote:
      'Titel, letzte Aktion und Zusammenfassung dieses Gesetzentwurfs wurden automatisch übersetzt. Maßgeblich ist die englische Fassung.',
    showEnglish: 'Auf Englisch anzeigen',
    showTranslation: 'Übersetzung anzeigen',
    limitNote:
      'Das heutige Limit für automatische Übersetzungen ist erreicht, daher wird dieser Gesetzentwurf vorerst auf Englisch angezeigt. Bitte versuchen Sie es später erneut.',
    errorNote: 'Dieser Gesetzentwurf konnte gerade nicht übersetzt werden und wird daher auf Englisch angezeigt. Bitte versuchen Sie es später erneut.',
    summaryTooLong: 'Diese Zusammenfassung ist für die automatische Übersetzung zu lang und wird daher auf Englisch angezeigt.',
    sourcesTitle: 'Woher diese Informationen stammen',
    sourceData: 'Die Angaben zum Gesetzentwurf stammen von Congress.gov, der offiziellen Website für Bundesgesetzgebung, betrieben von der Library of Congress.',
    sourceSummary: 'Die offizielle Zusammenfassung schreibt der Congressional Research Service (CRS), eine überparteiliche Stelle, die für den Kongress arbeitet.',
    aiNote: "Auf den Seiten zu Gesetzentwürfen nutzt Policy Explained KI für zwei Dinge: um eine Fassung der offiziellen Zusammenfassung eines Gesetzentwurfs in einfachen Worten zu schreiben, die immer zusammen mit der offiziellen Zusammenfassung angezeigt wird, und um Seiten in andere Sprachen zu übersetzen. Der englische offizielle Text ist immer die offizielle Fassung.",
    lastUpdated: (date: string) => `Congress.gov hat diesen Gesetzentwurf zuletzt am ${date} aktualisiert.`,
  },

  officials: {
    title: 'Gewählte Amtsträger',
    intro: 'Erfahren Sie, wer Sie in Washington vertritt, woran diese Personen arbeiten und wie jedes Amt funktioniert.',
    findTitle: 'Ihre Abgeordneten finden',
    learnMore: 'Mehr erfahren',
    sections: {
      house: { title: 'Repräsentantenhaus', text: '435 stimmberechtigte Mitglieder, eines pro Wahlbezirk.' },
      senate: { title: 'Senatoren', text: 'Zwei Senatoren pro Bundesstaat.' },
      president: { title: 'Amt des Präsidenten', text: 'Leitet die Exekutive und unterzeichnet Gesetzentwürfe oder legt ein Veto ein.' },
      vicePresident: { title: 'Amt des Vizepräsidenten', text: 'Gibt bei Stimmengleichheit im Senat die entscheidende Stimme ab.' },
      scotus: { title: 'Oberster Gerichtshof', text: 'Neun Richter, die entscheiden, ob Gesetze mit der Verfassung vereinbar sind.' },
    },
  },

  members: {
    house: {
      title: 'Repräsentantenhaus',
      intro: 'Das Repräsentantenhaus hat 435 stimmberechtigte Mitglieder, die alle zwei Jahre gewählt werden, jedes für einen Wahlbezirk. Finden Sie Ihr Mitglied nach Bundesstaat.',
    },
    senate: {
      title: 'Senatoren',
      intro: 'Jeder Bundesstaat hat zwei Senatoren, die für sechs Jahre gewählt werden. Finden Sie Ihre nach Bundesstaat.',
    },
    searchByName: 'Nach Namen suchen',
    state: 'Bundesstaat',
    allStates: 'Alle Bundesstaaten',
    party: 'Partei',
    allParties: 'Alle Parteien',
    loading: 'Mitglieder werden geladen',
    loadError: 'Die Kongressmitglieder können gerade nicht geladen werden. Bitte versuchen Sie es später erneut.',
    noMatches: 'Keine Mitglieder passen zu diesen Filtern.',
    count: (n: number) => `${n} ${n === 1 ? 'Mitglied' : 'Mitglieder'}`,
    senatorFrom: (state: string) => `Senator für ${state}`,
    repAtLarge: (state: string) => `Abgeordnete(r) für ${state} (ganzer Bundesstaat)`,
    repForDistrict: (state: string, district: number) => `Abgeordnete(r) für ${state}, Bezirk ${district}`,
  },

  member: {
    loading: 'Mitglied wird geladen',
    notFound: 'Dieses Kongressmitglied wurde nicht gefunden oder die Seite kann gerade nicht geladen werden.',
    backToOfficials: 'Zurück zu den Amtsträgern',
    backToSenators: 'Zurück zu allen Senatoren',
    backToHouse: 'Zurück zum Repräsentantenhaus',
    since: (year: string | number) => `Im Kongress seit ${year}`,
    notServing: 'Nicht mehr im Amt',
    sponsored: 'Eingebrachte Gesetzentwürfe',
    cosponsored: 'Mit eingebrachte Gesetzentwürfe',
    phone: 'Telefon (Büro in Washington)',
    office: 'Büro in Washington',
    website: 'Offizielle Website',
    recentBills: 'Zuletzt eingebrachte Gesetzentwürfe',
    noRecent: 'Keine aktuellen Gesetzentwürfe gefunden.',
    showingRecent: 'Die 10 neuesten Gesetzentwürfe werden angezeigt.',
  },

  offices: {
    president: {
      title: 'Amt des Präsidenten',
      paragraphs: [
        'Der Präsident leitet die Exekutive, die die vom Kongress beschlossenen Gesetze umsetzt. Der Präsident wird alle vier Jahre gewählt und kann zwei Amtszeiten dienen.',
        'Wenn der Kongress einen Gesetzentwurf verabschiedet, kann der Präsident ihn unterzeichnen, damit er Gesetz wird, oder ein Veto einlegen. Der Kongress kann ein Veto mit einer Zweidrittelmehrheit im Repräsentantenhaus und im Senat überstimmen.',
        'Der Präsident ist außerdem Oberbefehlshaber der Streitkräfte, schließt Verträge mit Zustimmung des Senats und ernennt Bundesrichter, Richter am Obersten Gerichtshof und Kabinettsmitglieder.',
      ],
      linkLabel: 'Die aktuelle Regierung auf WhiteHouse.gov ansehen',
    },
    vicePresident: {
      title: 'Amt des Vizepräsidenten',
      paragraphs: [
        'Der Vizepräsident wird zusammen mit dem Präsidenten gewählt und rückt als Erster nach, wenn der Präsident sein Amt nicht mehr ausüben kann.',
        'Der Vizepräsident ist zugleich Präsident des Senats. Er stimmt über die meisten Gesetzentwürfe nicht ab, gibt aber bei einem Patt von 50 zu 50 im Senat die entscheidende Stimme ab.',
      ],
      linkLabel: 'Die aktuelle Regierung auf WhiteHouse.gov ansehen',
    },
    scotus: {
      title: 'Oberster Gerichtshof',
      paragraphs: [
        'Der Oberste Gerichtshof (Supreme Court) ist das höchste Gericht des Landes. Er hat neun Richter: einen Vorsitzenden Richter (Chief Justice) und acht beisitzende Richter.',
        'Die Richter werden vom Präsidenten ernannt, vom Senat bestätigt und können auf Lebenszeit im Amt bleiben.',
        'Das Gericht entscheidet, ob Gesetze und Handlungen der Regierung mit der Verfassung vereinbar sind. Seine Urteile gelten im ganzen Land und können nur durch ein späteres Urteil oder einen Verfassungszusatz geändert werden.',
      ],
      linkLabel: 'Die aktuellen Richter auf SupremeCourt.gov ansehen',
    },
  },

  dashboard: {
    title: 'Ihre Übersicht',
    signedOutText: 'Melden Sie sich an, um eine Liste der Gesetzentwürfe und Amtsträger zu führen, die Sie verfolgen möchten.',
    signedInAs: (who: string) => `Angemeldet als ${who}`,
    loadingTracked: 'Ihre verfolgten Einträge werden geladen',
    myReps: 'Meine Abgeordneten',
    districtLoadError: 'Ihre gespeicherten Abgeordneten konnten nicht geladen werden. Bitte laden Sie die Seite neu.',
    removeError: 'Das konnte nicht entfernt werden. Bitte versuchen Sie es erneut.',
    changeAddress: 'Adresse ändern',
    remove: 'Entfernen',
    enterAddress: 'Geben Sie Ihre Adresse ein und wählen Sie Speichern, damit Ihre Abgeordneten hier bleiben.',
    billsTracked: (n: number) => `Verfolgte Gesetzentwürfe (${n})`,
    noBills: (legislationLink: ReactNode): ReactNode => (
      <>Sie verfolgen noch keine Gesetzentwürfe. Öffnen Sie einen Entwurf unter {legislationLink} und wählen Sie Verfolgen.</>
    ),
    billLoadError: (id: string) => `Die Angaben zu ${id} konnten nicht geladen werden.`,
    openIt: 'Öffnen',
    officialsTracked: (n: number) => `Verfolgte Amtsträger (${n})`,
    noOfficials: (officialsLink: ReactNode): ReactNode => (
      <>Sie verfolgen noch keine Amtsträger. Finden Sie Ihre unter {officialsLink} und wählen Sie Verfolgen.</>
    ),
  },

  privacy: {
    title: 'Datenschutz',
    updated: (date: string) => `Zuletzt aktualisiert: ${date}`,
    intro: 'Policy Explained speichert so wenig über Sie wie möglich. Diese Seite erklärt, was die Website speichert, was sie an andere Dienste sendet und was Sie löschen können.',
    sections: [
      {
        title: 'Wenn Sie nur lesen',
        items: [
          'Sie brauchen kein Konto, um Gesetzentwürfe zu lesen, Ihre Abgeordneten zu finden oder die Leitfäden zu nutzen.',
          'Ihre gewählte Sprache wird nur in Ihrem eigenen Browser gespeichert, damit die Website beim nächsten Mal in dieser Sprache öffnet.',
          'Die Website nutzt Google Analytics für Firebase, um Besuche zu zählen und zu sehen, welche Seiten genutzt werden. Google erfasst dabei etwa die aufgerufenen Seiten, Ihr Gerät und Ihren Browser sowie Ihre ungefähre Region und nutzt Cookies, um Besuche zu unterscheiden.',
          'Schriften werden von Google Fonts geladen und Fotos der Kongressmitglieder von Congress.gov, daher erhalten diese Dienste die Anfrage Ihres Browsers.',
        ],
      },
      {
        title: 'Wenn Sie Ihre Adresse suchen',
        items: [
          'Unser Server sendet Ihre Adresse an die Adresssuche des U.S. Census Bureau, um Ihren Wahlbezirk zu finden. Das Census Bureau sieht die Adresse, aber nicht, wer Sie sind.',
          'Policy Explained speichert die Adresse nicht.',
        ],
      },
      {
        title: 'Wenn Sie ein Konto anlegen',
        items: [
          'Die Anmeldung übernimmt Google Firebase. Dort werden Ihre E-Mail-Adresse und, bei Anmeldung mit Google, Ihr Name gespeichert. Ihr Passwort geht direkt an Firebase und wird von Policy Explained nie gespeichert.',
          'Policy Explained speichert Ihre Konto-ID zusammen mit den Gesetzentwürfen und Abgeordneten, denen Sie folgen.',
          'Wenn Sie Ihren Wahlbezirk in der Übersicht speichern, werden nur Bundesstaat und Bezirksnummer gespeichert, nie Ihre Adresse.',
          'Sie können verfolgte Einträge und Ihren gespeicherten Wahlbezirk jederzeit in Ihrer Übersicht entfernen. Um Ihr Konto zu löschen, senden Sie eine Anfrage über die Seite Problem melden.',
        ],
      },
      {
        title: 'Wenn Sie einen Fehler melden',
        items: [
          'Ihre Meldung, die betroffene Seite und Ihre Sprache werden gespeichert, bis die Meldung bearbeitet ist, und dann gelöscht.',
          'Ihre E-Mail-Adresse wird nur gespeichert, wenn Sie sie angeben, und nur für eine Antwort genutzt.',
          'Gegen Spam wird Ihre Verbindung nur als verschlüsselter Code gespeichert, der sich täglich ändert.',
        ],
      },
      {
        title: 'Übersetzungen',
        items: [
          'Wird eine Seite übersetzt, geht nur der öffentliche Text des Gesetzentwurfs an den KI-Dienst von Cloudflare. Nichts über Sie wird gesendet.',
        ],
      },
      {
        title: 'Was Policy Explained nicht tut',
        items: [
          'Policy Explained verkauft Ihre Daten nicht und zeigt keine Werbung.',
          'Die Website läuft bei Cloudflare, das wie jeder Webhoster Ihre Verbindung verarbeitet, um Seiten auszuliefern.',
        ],
      },
    ],
  },

  login: {
    unavailable: 'Die Anmeldung ist gerade nicht verfügbar.',
    createTitle: 'Konto erstellen',
    welcomeTitle: 'Willkommen zurück',
    createText: 'Mit einem Konto verfolgen Sie Gesetzentwürfe und Amtsträger in Ihrer Übersicht.',
    welcomeText: 'Melden Sie sich an, um Ihre verfolgten Gesetzentwürfe und Amtsträger zu sehen.',
    email: 'E-Mail',
    password: 'Passwort',
    forgot: 'Passwort vergessen?',
    signUp: 'Registrieren',
    signIn: 'Anmelden',
    or: 'oder',
    google: 'Weiter mit Google',
    haveAccount: 'Sie haben schon ein Konto?',
    noAccount: 'Noch kein Konto?',
    signInHere: 'Hier anmelden',
    signUpHere: 'Hier registrieren',
    typeEmailFirst: 'Geben Sie oben Ihre E-Mail-Adresse ein und wählen Sie dann erneut „Passwort vergessen?“.',
    resetSent: (email: string) => `Falls es ein Konto für ${email} gibt, haben wir einen Link zum Zurücksetzen des Passworts gesendet.`,
    errors: {
      wrongPassword: 'Diese E-Mail-Adresse und dieses Passwort passen zu keinem Konto.',
      emailInUse: 'Mit dieser E-Mail-Adresse gibt es bereits ein Konto. Versuchen Sie, sich anzumelden.',
      weakPassword: 'Verwenden Sie ein Passwort mit mindestens 6 Zeichen.',
      invalidEmail: 'Geben Sie eine gültige E-Mail-Adresse ein.',
      popupClosed: 'Das Google-Fenster wurde geschlossen, bevor die Anmeldung abgeschlossen war.',
      unauthorizedDomain: 'Die Anmeldung ist für diese Adresse noch nicht eingerichtet.',
      tooManyRequests: 'Zu viele Versuche. Warten Sie ein paar Minuten und versuchen Sie es erneut.',
    },
  },

  report: {
    button: 'Fehler melden',
    prompt: 'Stimmt etwas auf dieser Seite nicht?',
    title: 'Fehler melden',
    intro: 'Sagen Sie uns, was falsch aussieht, und wenn möglich, wo Sie die richtige Information gesehen haben. Jede Meldung wird mit der offiziellen Quelle abgeglichen.',
    messageLabel: 'Was sieht falsch aus?',
    emailLabel: 'Ihre E-Mail-Adresse (freiwillig)',
    emailHelp: 'Nur wenn Sie eine Antwort möchten. Sie wird für nichts anderes verwendet.',
    send: 'Meldung senden',
    sending: 'Wird gesendet',
    thanks: 'Danke. Wir prüfen es anhand der offiziellen Quelle und korrigieren es, falls es falsch ist.',
    close: 'Schließen',
    error: 'Das hat nicht geklappt. Bitte versuchen Sie es in ein paar Minuten noch einmal.',
    tooShort: 'Bitte beschreiben Sie das Problem in ein paar Worten.',
    tooMany: 'Von hier wurden heute zu viele Meldungen gesendet. Bitte versuchen Sie es morgen noch einmal.',
    badEmail: 'Diese E-Mail-Adresse sieht nicht richtig aus. Prüfen Sie sie oder lassen Sie das Feld leer.',
    pageTitle: 'Problem melden',
    pageIntro: 'Einen Fehler, einen kaputten Link oder etwas Unverständliches gefunden? Sagen Sie uns Bescheid.',
    correctionsTitle: 'So funktionieren Korrekturen',
    correctionsText: 'Jede Meldung wird mit der offiziellen Quelle abgeglichen, und Fehler auf Policy Explained werden so schnell wie möglich behoben. Die Angaben zu Gesetzentwürfen kommen direkt von Congress.gov, ein Fehler dort wird also korrigiert, sobald Congress.gov seinen Eintrag aktualisiert.',
    footer: 'Problem melden',
    aboutLink: 'Einen Fehler gefunden? Problem melden',
  },

  comingSoon: {
    text: 'Dieser Bereich kommt bald.',
    meanwhile: (link: ReactNode): ReactNode => <>In der Zwischenzeit können Sie sich die {link} ansehen.</>,
    currentLegislation: 'aktuelle Gesetzgebung',
  },

  about: {
    title: 'Über Policy Explained',
    mission: 'Politische Teilhabe für alle zugänglich machen',
    missionText: 'Policy Explained macht Gesetze und Politik leicht auffindbar und verständlich, damit sich alle, die möchten, informiert fühlen und mitreden können.',
    sections: [
      { title: 'Was Sie hier tun können', text: 'Gesetzentwürfe nachschlagen, an denen der Kongress arbeitet, mit Ihrer Adresse herausfinden, wer Sie vertritt, Entwürfe und Abgeordnete auf Ihrem Dashboard verfolgen und lernen, wie der Kongress funktioniert, in 19 Sprachen.' },
      { title: 'Unabhängig und überparteilich', text: 'Policy Explained ist ein unabhängiges Projekt. Es hat keine Verbindungen zu Parteien, Kandidaten, Kampagnen oder Behörden und sagt Ihnen nicht, was Sie von einem Gesetzentwurf halten sollen. Sogar die Farben meiden das Rot und Blau der Parteien.' },
      { title: 'Woher die Informationen stammen', text: 'Gesetzentwürfe und Kongressmitglieder stammen von Congress.gov, der offiziellen Website der Library of Congress. Die offiziellen Zusammenfassungen schreibt der Congressional Research Service. Die Adresssuche nutzt das U.S. Census Bureau. Jede Seite zu einem Entwurf verlinkt auf den offiziellen Eintrag. Die Themen-Leitfäden nutzen auch Studien, und bei jeder steht, wer sie bezahlt hat.' },
      { title: 'Wie KI genutzt wird', text: "KI schreibt eine Fassung der offiziellen Zusammenfassung jedes Gesetzentwurfs in einfachen Worten und fasst zusammen, was jede Seite in offiziellen Ausschussberichten sagt. Diese Texte stehen immer neben dem offiziellen Text und fügen nie Meinungen hinzu. KI übersetzt außerdem Seiten in andere Sprachen. Der englische Text ist immer die offizielle Fassung, und jede übersetzte Seite eines Gesetzentwurfs verlinkt auf das englische Original. KI entwirft auch die Themen-Leitfäden aus den dort verlinkten Quellen, und vor der Veröffentlichung prüft sie ein Mensch." },
      { title: 'Wie die Website finanziert wird', text: 'Policy Explained wird von Leserinnen und Lesern auf Patreon unterstützt. Auf der Website gibt es keine Werbung.' },
    ],
    patreon: 'Policy Explained auf Patreon unterstützen',
    learnMore: 'So prüfen Sie eine Behauptung, und unsere Liste vertrauenswürdiger Quellen',
  },

  notFound: {
    title: 'Seite nicht gefunden',
    text: 'Diese Seite wurde nicht gefunden.',
    home: 'Zur Startseite',
  },

  news: {
    title: "Nachrichten",
    intro: "Offizielle Meldungen des Kongresses und der Bundesbehörden, neueste zuerst: Plenarsitzungen, neue Gesetze, Kostenschätzungen, Prüfberichte und Analysen. Jede Schlagzeile öffnet sich auf der offiziellen Website.",
    source: "Quelle",
    allSources: "Alle Quellen",
    loading: "Nachrichten werden geladen",
    error: "Die Nachrichten konnten gerade nicht geladen werden. Bitte versuchen Sie es später noch einmal.",
    empty: "Noch keine Schlagzeilen. Die Website prüft jede Quelle etwa einmal pro Stunde.",
    more: "Mehr anzeigen",
    englishNote: "Schlagzeilen werden auf Englisch angezeigt, so wie die offiziellen Quellen sie veröffentlichen.",
    inTheNews: "In den Nachrichten",
  },

  issues: {
    title: "Themen",
    intro: "Große Themen aus den Nachrichten, mit Fakten erklärt. Jeder Leitfaden zeigt, was die Gesetzentwürfe bewirken würden, was Studien ergeben haben und wer sie bezahlt hat, und was beide Seiten sagen.",
    englishNote: "Die Leitfäden gibt es vorerst auf Englisch. Dem Assistenten können Sie Fragen in Ihrer Sprache stellen.",
    loading: "Wird geladen",
    error: "Das konnte gerade nicht geladen werden. Bitte versuchen Sie es später erneut.",
    notFound: "Zu diesem Thema gibt es noch keinen Leitfaden.",
    all: "Alle Themen",
    read: "Leitfaden lesen",
    checked: (date: string) => `Quellen zuletzt geprüft am ${date}.`,
    onThisPage: "Auf dieser Seite",
    short: "Kurz gesagt",
    today: "Wie es heute ist",
    how: "Wie es funktionieren würde",
    bills: "Gesetzentwürfe im Kongress",
    billsNote: "Öffnen Sie einen Gesetzentwurf, um die offizielle Zusammenfassung und den aktuellen Stand zu sehen.",
    moreBills: "Weitere Gesetzentwürfe zu diesem Thema suchen",
    findings: "Was die Studien ergeben haben",
    differ: "Warum die Schätzungen sich unterscheiden",
    sides: "Was beide Seiten sagen",
    sidesNote: "Das sind die eigenen Argumente jeder Seite, keine Studienergebnisse. Über die Links können Sie sie vollständig lesen.",
    supporters: "Dafür",
    opponents: "Dagegen",
    faq: "Häufige Fragen",
    studies: "Quellenbibliothek",
    checksTitle: "Wie wir Studien auswählen",
    checksIntro: "Wir behandeln jede Studie gleich, egal welche politische Richtung sie hat:",
    checks: [
      { term: "Geld", text: "keine Branche, kein privater Großspender und keine Interessengruppe hat sie bezahlt." },
      { term: "Methode", text: "sie zeigt ihre Daten und wie sie zu ihrem Ergebnis kam." },
      { term: "Überprüfung", text: "wir suchen Studien, die von Fachleuten geprüft wurden, die sie nicht geschrieben haben. Drei Regierungsberichte im Leitfaden zum Mindestlohn sagen nicht, ob externe Fachleute sie geprüft haben." },
      { term: "Abweichung", text: "wenn andere gute Studien zu einem anderen Ergebnis kamen, sagt der Leitfaden es Ihnen." },
    ],
    studiesNote: "Bei jeder Studie steht hier, wer sie bezahlt hat und was wir darüber wissen, wer sie geprüft hat. Zahlen, die Sie anderswo sehen, können aus Studien stammen, die wir weggelassen haben.",
    paidBy: "Bezahlt von:",
    checkedBy: "Geprüft von:",
    goodToKnow: "Gut zu wissen:",
    found: "Ergebnis:",
    otherSources: "Weitere Quellen auf dieser Seite",
  },
  assistant: {
    button: "Frage stellen",
    title: "Frage stellen",
    intro: "Fragen Sie zu einem Gesetzentwurf oder dazu, wie der Kongress arbeitet. Jede Antwort verlinkt ihre Quellen. Keine Meinungen und keine Wahlempfehlungen.",
    placeholder: "Ihre Frage eingeben",
    send: "Senden",
    close: "Schließen",
    thinking: "Wird gesucht…",
    sources: "Quellen",
    openHere: "Auf dieser Website öffnen",
    guide: "Den ganzen Leitfaden lesen:",
    study: "Passende Studie:",
    decline: "Ich gebe nur Fakten mit Quellen weiter, daher keine Meinungen, Prognosen oder Wahlempfehlungen. Ich kann erklären, was ein Gesetzentwurf vorsieht, wo er steht oder wie der Kongress arbeitet.",
    offTopic: "Ich kann Fragen zu Gesetzentwürfen, zum Kongress und zur Arbeitsweise der US-Regierung beantworten.",
    notFound: "Das habe ich in meinen Quellen nicht gefunden, daher rate ich nicht. Suchen Sie nach Gesetzentwürfen oder stellen Sie die Frage anders.",
    billsOnly: "Ich konnte das nicht anhand offizieller Quellen beantworten, aber diese Gesetzentwürfe passen zu Ihrer Frage:",
    resting: (time: string) => `Ich pausiere bis ${time}, wenn das kostenlose Tageskontingent erneuert wird. Gesetzentwürfe können Sie weiterhin suchen.`,
    slowDown: "Das sind viele Fragen auf einmal. Bitte warten Sie eine Minute und versuchen Sie es erneut.",
    error: "Etwas ist schiefgelaufen. Bitte versuchen Sie es in einer Minute erneut.",
    tooLong: "Bitte halten Sie Ihre Frage unter 500 Zeichen.",
    searchLink: "Gesetzentwürfe suchen",
    checkNote: "Antworten können Fehler enthalten, prüfen Sie daher die Quellen.",
  },
  learn: {
    title: 'So funktioniert der Kongress',
    intro: 'Kurze, verständliche Anleitungen dazu, wie Bundesgesetze entstehen und wer sie macht.',
    onThisPage: 'Auf dieser Seite',
    nav: {
      check: 'Behauptungen prüfen',
      sources: 'Vertrauenswürdige Quellen',
      steps: 'Wie ein Entwurf Gesetz wird',
      branches: 'Die drei Gewalten',
      types: 'Arten von Entwürfen',
      statuses: 'Was jeder Stand bedeutet',
      faq: 'Häufige Fragen',
      glossary: 'Glossar',
    },
    stepsTitle: 'Wie ein Gesetzentwurf zum Gesetz wird',
    steps: [
      {
        title: 'Ein Kongressmitglied bringt ihn ein',
        text: 'Nur ein Kongressmitglied kann einen Gesetzentwurf einbringen. Wer ihn einbringt, ist der Einbringer (sponsor), und wer ihn offiziell unterstützt, sind die Miteinbringer (cosponsors). Entwürfe, die Steuern erhöhen, müssen im Repräsentantenhaus beginnen.',
      },
      {
        title: 'Ein Ausschuss prüft ihn',
        text: 'Der Entwurf geht an den zuständigen Ausschuss. Dieser kann Anhörungen abhalten, den Text in einer Sitzung namens Markup ändern und darüber abstimmen, ihn an die ganze Kammer weiterzugeben. Die meisten Entwürfe bleiben in dieser Phase stecken.',
      },
      {
        title: 'Die ganze Kammer stimmt ab',
        text: 'Wenn der Ausschuss ihn weitergibt, kann das ganze Repräsentantenhaus oder der ganze Senat den Entwurf beraten, ändern und darüber abstimmen. Im Senat brauchen die meisten Entwürfe 60 Stimmen, um die Debatte zu beenden.',
      },
      {
        title: 'Die andere Kammer tut dasselbe',
        text: 'Ein Entwurf, den eine Kammer angenommen hat, geht an die andere Kammer. Diese kann ihn unverändert annehmen, ändern oder liegen lassen.',
      },
      {
        title: 'Beide Kammern beschließen denselben Text',
        text: 'Repräsentantenhaus und Senat müssen genau denselben Wortlaut annehmen. Wenn ihre Fassungen abweichen, gleichen sie sie durch hin und her geschickte Änderungen oder in einem Vermittlungsausschuss an.',
      },
      {
        title: 'Der Präsident entscheidet',
        text: 'Der Präsident kann den Entwurf unterzeichnen, damit er Gesetz wird, oder ein Veto einlegen. Der Kongress kann ein Veto mit einer Zweidrittelmehrheit in beiden Kammern überstimmen. Unternimmt der Präsident 10 Tage lang (ohne Sonntage) nichts, während der Kongress tagt, wird der Entwurf ohne Unterschrift Gesetz. Vertagt sich der Kongress in dieser Zeit, scheitert der Entwurf: Das nennt man Taschenveto (pocket veto).',
      },
    ],
    fullDetails: (link: ReactNode): ReactNode => <>Alle Einzelheiten finden Sie in der {link}.</>,
    fullDetailsLink: 'Anleitung zur Gesetzgebung auf Congress.gov (auf Englisch)',
    branchesTitle: 'Die drei Gewalten',
    branchesIntro: 'Die Verfassung teilt die Macht des Bundes auf drei Gewalten auf, damit jede die anderen kontrollieren kann.',
    who: 'Wer:',
    whatItDoes: 'Was sie tut:',
    branches: [
      {
        name: 'Legislative',
        who: 'Der Kongress: der Senat (100 Senatoren, 2 pro Bundesstaat, Amtszeit 6 Jahre) und das Repräsentantenhaus (435 stimmberechtigte Mitglieder nach Wahlbezirken, Amtszeit 2 Jahre, dazu 6 Mitglieder ohne Stimmrecht).',
        does: 'Schreibt und beschließt Gesetze, legt den Bundeshaushalt fest, bestätigt viele Ernennungen des Präsidenten (Senat) und kann Bundesbeamte durch ein Amtsenthebungsverfahren (impeachment) absetzen.',
      },
      {
        name: 'Exekutive',
        who: 'Der Präsident, der Vizepräsident, das Kabinett und die Bundesbehörden.',
        does: 'Setzt Gesetze um und durch, führt die Streitkräfte, schließt Verträge mit Zustimmung des Senats und kann Gesetzentwürfe unterzeichnen oder ein Veto einlegen. Der Vizepräsident leitet auch den Senat und gibt bei Stimmengleichheit die entscheidende Stimme ab.',
      },
      {
        name: 'Judikative',
        who: 'Der Oberste Gerichtshof (9 Richter auf Lebenszeit) und die unteren Bundesgerichte.',
        does: 'Entscheidet Fälle zum Bundesrecht und zur Verfassung und kann verfassungswidrige Gesetze oder Handlungen aufheben.',
      },
    ],
    typesTitle: 'So lesen Sie die Nummer eines Gesetzentwurfs',
    typesIntro:
      'Die Buchstaben vor der Nummer zeigen, wo der Entwurf beginnt und um welche Art Text es sich handelt. HR 1234 ist der Entwurf Nummer 1234 des Repräsentantenhauses.',
    types: [
      { code: 'H.R. / S.', text: 'Ein Gesetzentwurf, der im Repräsentantenhaus (H.R.) oder im Senat (S.) beginnt. Wenn beide Kammern ihn annehmen und der Präsident ihn unterzeichnet, wird er Gesetz.' },
      { code: 'H.J.Res. / S.J.Res.', text: 'Eine gemeinsame Resolution. Sie funktioniert wie ein Gesetzentwurf und kann Gesetz werden. So schlägt der Kongress auch Verfassungszusätze vor, die dann an die Bundesstaaten statt an den Präsidenten gehen.' },
      { code: 'H.Con.Res. / S.Con.Res.', text: 'Eine gleichlautende Resolution. Beide Kammern nehmen sie an, aber sie geht nicht an den Präsidenten und hat keine Gesetzeskraft. Sie dient für den Haushaltsrahmen oder gemeinsame Regeln beider Kammern.' },
      { code: 'H.Res. / S.Res.', text: 'Eine einfache Resolution. Nur eine Kammer stimmt darüber ab. Sie dient für die Regeln dieser Kammer oder um eine Meinung zu äußern.' },
    ],
    statusesTitle: 'Was jeder Stand auf dieser Website bedeutet',
    statuses: [
      { name: 'Eingebracht', text: 'Der Entwurf ist registriert und wartet darauf, voranzukommen.' },
      { name: 'Im Ausschuss', text: 'Ein Ausschuss prüft den Entwurf.' },
      { name: 'Vom Repräsentantenhaus / Senat angenommen', text: 'Eine Kammer hat den Entwurf angenommen, jetzt muss er die andere passieren.' },
      { name: 'An den Präsidenten übermittelt', text: 'Beide Kammern haben denselben Text angenommen, und er wartet auf die Entscheidung des Präsidenten.' },
      { name: 'Gesetz geworden', text: 'Der Entwurf wurde unterzeichnet oder ist ohne Unterschrift oder nach Überstimmung eines Vetos Gesetz geworden.' },
      { name: 'Veto eingelegt', text: 'Der Präsident hat den Entwurf abgelehnt. Der Kongress kann noch versuchen, das Veto zu überstimmen.' },
    ],
    statusesNote:
      'Wir bestimmen den Stand anhand der letzten offiziellen Aktion jedes Entwurfs, daher hat die Seite des Entwurfs auf Congress.gov das letzte Wort.',
    checkTitle: 'So prüfen Sie eine Behauptung',
    checkIntro: 'Bevor Sie eine Behauptung über einen Gesetzentwurf, ein Gesetz oder eine Person aus der Politik teilen, nehmen Sie sich eine Minute, um sie zu prüfen. Professionelle Faktenprüfer beurteilen eine Quelle nicht nach ihrem Aussehen. Sie öffnen neue Tabs und sehen nach, was andere vertrauenswürdige Quellen sagen. Das nennt man laterales Lesen.',
    checks: [
      { title: 'Innehalten', text: 'Wenn eine Behauptung Sie wütend, ängstlich oder begeistert macht, werden Sie langsamer. Gerade bei starken Gefühlen werden falsche Behauptungen ungeprüft geteilt.' },
      { title: 'Herausfinden, wer dahintersteht', text: 'Suchen Sie den Namen der Person, Gruppe oder Website in einem neuen Tab und sehen Sie nach, was andere über sie sagen. Die „Über uns“-Seite der Website selbst reicht nicht.' },
      { title: 'Nach einem Faktencheck suchen', text: 'Suchen Sie die Behauptung zusammen mit den Wörtern „fact check“ oder „Faktencheck“. Vielleicht hat sie schon jemand geprüft.' },
      { title: 'Bessere Berichterstattung finden', text: 'Prüfen Sie, ob mehrere zuverlässige Medien oder Fachleute dasselbe berichten.' },
      { title: 'Zum Original gehen', text: 'Lesen Sie den Gesetzentwurf selbst auf Congress.gov, das tatsächliche Abstimmungsprotokoll oder das vollständige Zitat oder Video, nicht nur die Zusammenfassung von jemandem.' },
      { title: 'Belege prüfen', text: 'Fragen Sie, welche Daten die Behauptung stützen. Für Kosten und Ergebnisse suchen Sie nach offiziellen Zahlen von Quellen wie dem Congressional Budget Office oder dem Government Accountability Office.' },
      { title: 'Datum und Zusammenhang prüfen', text: 'Alte Meldungen und Fotos tauchen oft wieder auf, als wären sie neu.' },
      { title: 'Über die Schlagzeile hinaus lesen', text: 'Schlagzeilen sollen Klicks bringen. Die Einzelheiten erzählen oft etwas anderes.' },
      { title: 'Mit neuen Suchbegriffen erneut suchen', text: 'Wenn das Gefundene die Frage nicht klärt, suchen Sie erneut mit dem, was Sie gerade erfahren haben.' },
    ],
    checkWarning: 'Das Aussehen oder die Adresse einer Website ist kein Beweis. Eine .gov-Adresse zeigt, dass eine Regierungsstelle sie veröffentlicht hat, nicht, dass sie neutral ist. Jeder kann eine .org-Adresse bekommen, und eine .edu-Seite kann die persönliche Seite einer einzelnen Person sein statt die der Hochschule.',
    methodsCredit: 'Diese Schritte stammen aus bekannten Methoden zur Prüfung von Informationen: SIFT von Mike Caulfield, Civic Online Reasoning der Digital Inquiry Group und dem News Literacy Project.',
    sourcesTitle: 'Vertrauenswürdige Quellen',
    sourcesIntro: 'Diese Websites werden von der Bundesregierung oder von unabhängigen, überparteilichen Organisationen betrieben. Dort können Sie Fakten selbst überprüfen. Jeder Link öffnet sich in einem neuen Tab. Die meisten sind auf Englisch.',
    govTitle: 'Offizielle Quellen der Regierung',
    checkersTitle: 'Faktenprüfer und Lernangebote',
    sourcesNote: 'Keine Quelle ist perfekt. Wer mehrere vergleicht, bekommt das vollständigste Bild.',
    newTab: '(öffnet sich in einem neuen Tab)',
    sources: {
      loc: { name: 'Library of Congress', text: 'Die Nationalbibliothek der USA, die auch Congress.gov und die CRS-Berichte betreibt. Durchsuchen Sie historische Dokumente, Fotos und Karten oder bitten Sie eine Bibliothekarin oder einen Bibliothekar um Hilfe.' },
      lawGuides: { name: 'Rechercheleitfäden der Law Library of Congress', text: 'Einstiegspunkte für die Recherche zu Gesetzen, von der Geschichte eines Gesetzentwurfs bis zu den Gesetzen der Bundesstaaten.' },
      congress: { name: 'Congress.gov', text: 'Die offizielle Website für Gesetzentwürfe des Bundes. Lesen Sie den vollständigen Text, sehen Sie, wer ihn eingebracht hat, und verfolgen Sie den Stand.' },
      crs: { name: 'CRS Reports', text: 'Leicht verständliche Hintergründe zu politischen Themen, geschrieben für Kongressmitglieder vom Congressional Research Service.' },
      cbo: { name: 'Congressional Budget Office (CBO)', text: 'Überparteiliche Schätzungen, was ein Gesetzentwurf kosten würde.' },
      gao: { name: 'Government Accountability Office (GAO)', text: 'Berichte darüber, ob Regierungsprogramme funktionieren und wie Bundesgelder ausgegeben werden.' },
      govinfo: { name: 'GovInfo', text: 'Offizielle Fassungen der Bundesgesetze, des Congressional Record und des Federal Register.' },
      scotus: { name: 'Urteile des Supreme Court', text: 'Die vollständigen Urteile des Gerichts in seinen eigenen Worten.' },
      factcheck: { name: 'FactCheck.org', text: 'Prüft Aussagen von Politikerinnen und Politikern beider Parteien. Betrieben vom Annenberg Public Policy Center der University of Pennsylvania.' },
      ap: { name: 'AP Fact Check', text: 'Die Associated Press prüft Behauptungen, die in den Nachrichten kursieren.' },
      nlp: { name: 'News Literacy Project', text: 'Kostenlose Lektionen und Quizze zum Erkennen falscher Informationen, für alle Altersgruppen.' },
    },
    faqTitle: 'Häufige Fragen',
    faq: {
      whoQ: 'Wer vertritt mich im Kongress?',
      whoA: (home: ReactNode, officials: ReactNode): ReactNode => (
        <>
          Jeder Bundesstaat hat zwei Senatoren und mindestens einen Abgeordneten. Geben Sie Ihre Adresse bei Meine
          Abgeordneten finden auf unserer {home} oder auf der Seite {officials} ein, um Ihren Abgeordneten und Ihre beiden
          Senatoren zu sehen.
        </>
      ),
      homePage: 'Startseite',
      officialsPage: 'Gewählte Amtsträger',
      contactQ: 'Wie kontaktiere ich meine Senatoren oder meinen Abgeordneten?',
      contactA: (link: ReactNode): ReactNode => (
        <>
          Die Seite jedes Amtsträgers auf dieser Website zeigt Telefonnummer und Website, wenn Congress.gov sie
          bereitstellt. Der Senat veröffentlicht außerdem eine {link}.
        </>
      ),
      contactLink: 'Kontaktliste aller Senatoren (auf Englisch)',
      whyQ: 'Warum kommen so viele Gesetzentwürfe nie voran?',
      whyIntro: 'In jedem Kongress werden Tausende Gesetzentwürfe eingebracht, aber nur ein kleiner Teil wird Gesetz.',
      whyReasons: [
        'Fast alle Entwürfe gehen an Ausschüsse, und die Ausschüsse wählen aus, welche Anhörungen und Abstimmungen bekommen. Deshalb bleiben die meisten dort stecken.',
        'Manche reagieren auf ein örtliches Problem oder eine Bitte aus dem Wahlbezirk.',
        'Manche zeigen die Position eines Mitglieds oder setzen ein Zeichen für eine Priorität.',
        'Manche sammeln mit der Zeit Miteinbringer, oft über mehrere Kongresse hinweg.',
        'Manche sollen später in ein größeres Gesetz aufgenommen werden, etwa das jährliche Verteidigungsgesetz oder ein Haushaltsgesetz.',
        'Manche sind Begleitentwürfe: eine gleiche Fassung in der anderen Kammer, damit beide zusammen vorankommen.',
      ],
      sourceQ: 'Woher stammen diese Angaben?',
      sourceA:
        'Die Daten zu Gesetzentwürfen und Mitgliedern stammen aus der offiziellen API von Congress.gov, die von der Library of Congress betrieben wird. Wir aktualisieren unsere Kopie stündlich, daher können neue Aktionen kurz brauchen, bis sie erscheinen.',
      sidesQ: 'Ergreift Policy Explained Partei?',
      sidesA: 'Nein. Ziel ist zu erklären, was Gesetzentwürfe sagen und wo sie stehen, nicht Ihnen zu sagen, was Sie denken sollen.',
      languageQ: 'Kann ich diese Website in einer anderen Sprache lesen?',
      languageA:
        'Ja. Wählen Sie oben auf jeder Seite eine Sprache aus dem Menü. Menüs und Anleitungen sind vorab übersetzt. Titel und Zusammenfassungen von Gesetzentwürfen werden beim ersten Öffnen automatisch übersetzt, daher hat der offizielle englische Text auf Congress.gov immer das letzte Wort.',
    },
    glossaryTitle: 'Glossar',
    glossary: [
      { term: 'Änderungsantrag (Amendment)', text: 'Eine vorgeschlagene Änderung am Text eines Gesetzentwurfs oder eine Änderung der Verfassung.' },
      { term: 'Haushaltsgesetz (Appropriations)', text: 'Gesetze, die festlegen, wie viel Geld Bundesprogramme jedes Jahr tatsächlich ausgeben dürfen.' },
      { term: 'Ermächtigung (Authorization)', text: 'Ein Gesetz, das ein Programm schafft oder fortführt und festlegt, wie viel es erhalten darf. Das Geld selbst kommt aus den Haushaltsgesetzen.' },
      { term: 'Debattenschluss (Cloture)', text: 'Eine Abstimmung im Senat, um die Debatte zu beenden. Bei den meisten Entwürfen braucht sie 60 Stimmen.' },
      { term: 'Ausschuss (Committee)', text: 'Eine kleinere Gruppe von Mitgliedern, die Gesetzentwürfe zu einem Thema prüft, etwa Landwirtschaft oder Streitkräfte.' },
      { term: 'Kongress mit Nummer (Congress)', text: 'Jeder Kongress dauert zwei Jahre. Der 119. Kongress läuft zum Beispiel von Januar 2025 bis Januar 2027. Entwürfe, die bis zum Ende eines Kongresses nicht verabschiedet sind, müssen neu eingebracht werden.' },
      { term: 'Miteinbringer (Cosponsor)', text: 'Ein Mitglied, das einen von jemand anderem eingebrachten Entwurf offiziell unterstützt.' },
      { term: 'Dauerrede (Filibuster)', text: 'Die Nutzung der Regeln für lange Debatten im Senat, um eine Abstimmung zu verzögern oder zu verhindern.' },
      { term: 'Markup', text: 'Die Ausschusssitzung, in der die Mitglieder den Text eines Entwurfs ändern, bevor sie darüber abstimmen.' },
      { term: 'Überstimmung (Override)', text: 'Die Annahme eines Entwurfs trotz Veto. Dafür braucht es zwei Drittel der Stimmen in beiden Kammern.' },
      { term: 'Taschenveto (Pocket veto)', text: 'Wenn ein Entwurf scheitert, weil der Präsident ihn nicht unterzeichnet und der Kongress sich inzwischen vertagt hat.' },
      { term: 'Öffentliches Gesetz (Public law)', text: 'Ein Entwurf, der Gesetz geworden ist. Er erhält eine Nummer wie P.L. 119-1.' },
      { term: 'Beschlussfähigkeit (Quorum)', text: 'Die Zahl der Mitglieder, die anwesend sein müssen, damit gearbeitet werden kann.' },
      { term: 'Haushaltsabgleich (Reconciliation)', text: 'Ein Haushaltsverfahren, mit dem der Senat bestimmte Steuer- und Ausgabengesetze mit einfacher Mehrheit und begrenzter Debatte annehmen kann.' },
      { term: 'Einbringer (Sponsor)', text: 'Das Mitglied, das einen Gesetzentwurf einbringt.' },
      { term: 'Veto', text: 'Die Ablehnung eines Gesetzentwurfs durch den Präsidenten.' },
    ],
  },
};

export default de;
