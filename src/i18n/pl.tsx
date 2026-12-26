import { ReactNode } from 'react';
import type { Messages } from './en';

// Polski (standard Polish, written plainly so readers in the United States
// follow it easily). Must have exactly the same entries as en.tsx. Glossary terms
// keep the English word in parentheses, because bill titles and official
// summaries on Congress.gov use the English terms.

// Polish has three plural forms: 1 projekt, 2-4 projekty (but 12-14 projektów),
// and 5 or more projektów.
function plural(n: number, one: string, few: string, many: string) {
  if (n === 1) return one;
  const ten = n % 10;
  const hundred = n % 100;
  if (ten >= 2 && ten <= 4 && (hundred < 12 || hundred > 14)) return few;
  return many;
}

const pl: Messages = {
  locale: 'pl-PL',

  common: {
    loading: 'Wczytywanie',
    clearAll: 'Wyczyść wszystko',
    search: 'Szukaj',
    signIn: 'Zaloguj się',
    signOut: 'Wyloguj się',
    dashboard: 'Panel',
    cancel: 'Anuluj',
    go: 'OK',
    tryAgainError: 'Coś poszło nie tak. Spróbuj ponownie.',
    saveError: 'Nie udało się zapisać. Spróbuj ponownie.',
  },

  language: {
    label: 'Język',
    choose: 'Wybierz język',
  },

  header: {
    openMenu: 'Otwórz menu',
    homeLabel: 'Strona główna Policy Explained',
    searchPlaceholder: 'Szukaj projektów ustaw...',
    searchShort: 'Szukaj', // shorter hint for phones
    searchLabel: 'Szukaj projektów ustaw',
  },

  nav: {
    home: 'Strona główna',
    dashboard: 'Panel',
    legislation: 'Ustawodawstwo',
    news: "Wiadomości",
    issues: "Tematy",
    electedOfficials: 'Wybrani przedstawiciele',
    allOfficials: 'Wszyscy przedstawiciele',
    house: 'Izba Reprezentantów',
    senators: 'Senatorowie',
    president: 'Prezydent',
    vicePresident: 'Wiceprezydent',
    scotus: 'Sąd Najwyższy',
    educationalResources: 'Materiały edukacyjne',
    interactiveMap: 'Mapa interaktywna',
    about: 'O nas',
  },

  footer: {
    label: 'Stopka',
    patreon: 'Wesprzyj mnie na Patreonie',
    dataSource: 'Informacje o projektach ustaw pochodzą z oficjalnego API Congress.gov.',
    privacy: 'Prywatność',
  },

  chambers: {
    House: 'Izba',
    Senate: 'Senat',
    Joint: 'Wspólna',
  },
  statuses: {
    Introduced: 'Złożony',
    'In Committee': 'W komisji',
    'Passed House': 'Przyjęty przez Izbę',
    'Passed Senate': 'Przyjęty przez Senat',
    'Sent to President': 'Przekazany Prezydentowi',
    'Became Law': 'Stał się prawem',
    Vetoed: 'Zawetowany',
  },
  parties: {
    Democratic: 'Demokrata',
    Republican: 'Republikanin',
    Independent: 'Niezależny',
  },
  policyAreas: {
    'Agriculture and Food': 'Rolnictwo i żywność',
    Animals: 'Zwierzęta',
    'Armed Forces and National Security': 'Siły zbrojne i bezpieczeństwo narodowe',
    'Arts, Culture, Religion': 'Sztuka, kultura i religia',
    'Civil Rights and Liberties, Minority Issues': 'Prawa i wolności obywatelskie, mniejszości',
    Commerce: 'Handel',
    Congress: 'Kongres',
    'Crime and Law Enforcement': 'Przestępczość i egzekwowanie prawa',
    'Economics and Public Finance': 'Gospodarka i finanse publiczne',
    Education: 'Edukacja',
    'Emergency Management': 'Zarządzanie kryzysowe',
    Energy: 'Energia',
    'Environmental Protection': 'Ochrona środowiska',
    Families: 'Rodziny',
    'Finance and Financial Sector': 'Finanse i sektor finansowy',
    'Foreign Trade and International Finance': 'Handel zagraniczny i finanse międzynarodowe',
    'Government Operations and Politics': 'Działanie rządu i polityka',
    Health: 'Zdrowie',
    'Housing and Community Development': 'Mieszkalnictwo i rozwój społeczności',
    Immigration: 'Imigracja',
    'International Affairs': 'Sprawy międzynarodowe',
    'Labor and Employment': 'Praca i zatrudnienie',
    Law: 'Prawo',
    'Native Americans': 'Rdzenni Amerykanie',
    'Private Legislation': 'Ustawy dotyczące osób prywatnych',
    'Public Lands and Natural Resources': 'Grunty publiczne i zasoby naturalne',
    'Science, Technology, Communications': 'Nauka, technologia i komunikacja',
    'Social Sciences and History': 'Nauki społeczne i historia',
    'Social Welfare': 'Pomoc społeczna',
    'Sports and Recreation': 'Sport i rekreacja',
    Taxation: 'Podatki',
    'Transportation and Public Works': 'Transport i roboty publiczne',
    'Water Resources Development': 'Zasoby wodne',
  },
  // Only the names that are written differently in Polish.
  states: {
    California: 'Kalifornia',
    Colorado: 'Kolorado',
    Florida: 'Floryda',
    Hawaii: 'Hawaje',
    Louisiana: 'Luizjana',
    Mississippi: 'Missisipi',
    'New Mexico': 'Nowy Meksyk',
    'New York': 'Nowy Jork',
    'North Carolina': 'Karolina Północna',
    'North Dakota': 'Dakota Północna',
    Pennsylvania: 'Pensylwania',
    'South Carolina': 'Karolina Południowa',
    'South Dakota': 'Dakota Południowa',
    Texas: 'Teksas',
    Virginia: 'Wirginia',
    'West Virginia': 'Wirginia Zachodnia',
    'District of Columbia': 'Dystrykt Kolumbii',
    'Puerto Rico': 'Portoryko',
    'American Samoa': 'Samoa Amerykańskie',
    'Northern Mariana Islands': 'Mariany Północne',
    'Virgin Islands': 'Wyspy Dziewicze Stanów Zjednoczonych',
  },

  serverErrors: {
    "We couldn’t find that address. Try the full street address with city and state.":
      'Nie znaleźliśmy tego adresu. Wpisz pełny adres: ulicę, miasto i stan.',
    "We couldn’t reach the Census Bureau’s address lookup. Please try again in a minute.":
      'Nie udało się połączyć z wyszukiwarką adresów Census Bureau. Spróbuj ponownie za minutę.',
    'Please enter a full street address, city, and state.': 'Wpisz pełny adres: ulicę, miasto i stan.',
    'Please sign in.': 'Zaloguj się.',
    'You can track up to 500 items.': 'Możesz obserwować maksymalnie 500 pozycji.',
    'Something went wrong on our end.': 'Coś poszło nie tak po naszej stronie.',
    'Not found': 'Nie znaleziono',
    'Invalid item': 'Nieprawidłowa pozycja',
    'Invalid district': 'Nieprawidłowy okręg',
    'Invalid state': 'Nieprawidłowy stan',
    'Not allowed': 'Brak dostępu',
  },

  bills: {
    congress: (n: number) => `${n}. Kongres`,
    latestAction: 'Ostatnia czynność',
    latestActionOn: (date: string) => `Ostatnia czynność (${date})`,
  },

  home: {
    heroTitle: 'Kto reprezentuje Cię w Kongresie?',
    heroText:
      'Wpisz swój adres, aby poznać swojego reprezentanta i dwóch senatorów, a potem śledź projekty ustaw, nad którymi pracują, wyjaśnione prostym językiem na podstawie oficjalnych danych z Congress.gov.',
    sections: {
      legislation: {
        title: 'Ustawodawstwo',
        text: 'Przeszukuj projekty ustaw od {year} roku do dziś i sprawdzaj, na jakim etapie jest każdy z nich.',
        link: 'Przeglądaj projekty ustaw',
      },
      officials: {
        title: 'Wybrani przedstawiciele',
        text: 'Znajdź swoich senatorów i reprezentanta oraz zobacz, jakie projekty ustaw składają.',
        link: 'Poznaj swoich przedstawicieli',
      },
      learn: {
        title: 'Jak działa Kongres',
        text: 'Proste przewodniki o tym, jak projekt staje się prawem, o trzech władzach i najczęstszych pojęciach.',
        link: 'Zacznij naukę',
      },
    },
    latestTitle: 'Najnowsze z Kongresu',
    seeAll: 'Zobacz wszystkie projekty ustaw',
    loadingLatest: 'Wczytywanie najnowszych projektów ustaw',
    latestError: 'Nie możemy teraz wczytać najnowszych projektów ustaw. Spróbuj ponownie za kilka minut.',
    noBills: 'Nie ma jeszcze wczytanych projektów ustaw. Zajrzyj wkrótce.',
    followTitle: 'Śledź projekty ustaw, które są dla Ciebie ważne',
    followText: 'Załóż bezpłatne konto, aby obserwować projekty ustaw i przedstawicieli we własnym panelu.',
    followButton: 'Zaloguj się lub załóż konto',
  },

  reps: {
    placeholder: 'Twój adres, np. 123 Main St, Sacramento, CA',
    addressLabel: 'Twój adres domowy',
    button: 'Znajdź moich przedstawicieli',
    privacy:
      'Wpisz pełny adres z ulicą, miastem i stanem. Trafia on tylko do U.S. Census Bureau (amerykańskiego urzędu spisu ludności), aby ustalić Twój okręg, i nie przechowujemy go.',
    looking: 'Szukamy Twojego okręgu',
    zipHint:
      'Sam kod pocztowy (ZIP code) nie wystarczy, bo wiele kodów obejmuje więcej niż jeden okręg. Dodaj ulicę, miasto i stan, np. 123 Main St, Vacaville, CA.',
    searchFailed: 'Wyszukiwanie się nie udało. Spróbuj ponownie.',
    resultsFor: (place: string) => `Twoi przedstawiciele dla adresu ${place}`,
    noMembers: 'Znaleźliśmy Twój okręg, ale jego przedstawiciele nie są jeszcze wczytani. Zajrzyj wkrótce.',
    saved: (dashboardLink: ReactNode): ReactNode => (
      <>Gotowe. Twoi przedstawiciele są teraz widoczni w zakładce {dashboardLink}.</>
    ),
    saveButton: 'Zapisz w moim panelu',
    saveNote: 'Zapisujemy tylko Twój stan i okręg, a nie adres.',
    signInToSave: (signInLink: ReactNode): ReactNode => (
      <>{signInLink}, aby zapisać swoich przedstawicieli w panelu.</>
    ),
    district: (state: string, district: number) => `${state}, okręg ${district}`,
    atLarge: (state: string) => `${state} (jedyny okręg)`,
  },

  track: {
    signInToTrack: 'Zaloguj się, aby obserwować',
    tracking: 'Obserwujesz',
    track: 'Obserwuj',
  },

  legislation: {
    title: 'Ustawodawstwo',
    intro:
      'Szukaj projektów ustaw według słowa kluczowego lub numeru (np. „HR 1234”) i filtruj według izby, statusu, kadencji Kongresu, tematu, wnioskodawcy lub komisji.',
    searchLabel: 'Szukaj projektów ustaw',
    searchPlaceholder: 'Spróbuj health care, veterans lub HR 1234',
    englishSearchNote:
      'Projekty ustaw są po angielsku, więc wyszukiwanie działa z angielskimi słowami, np. „health” (zdrowie) lub „veterans” (weterani). Filtry poniżej działają po polsku.',
    chamber: 'Izba',
    bothChambers: 'Obie',
    status: 'Status',
    anyStatus: 'Każdy status',
    congress: 'Kongres',
    anyCongress: 'Każda kadencja',
    sortBy: 'Sortuj według',
    sortLatest: 'Ostatnia czynność',
    sortIntroduced: 'Ostatnio złożone',
    topic: 'Temat',
    anyTopic: 'Każdy temat',
    sponsor: 'Wnioskodawca',
    sponsorPlaceholder: 'Wpisz nazwisko',
    noSponsors: 'Nie znaleziono przedstawicieli',
    committee: 'Komisja',
    anyCommittee: 'Każda komisja',
    loadingBills: 'Wczytywanie projektów ustaw',
    loadError: 'Nie możemy teraz wczytać projektów ustaw. Spróbuj ponownie później.',
    noMatches: 'Żaden projekt ustawy nie pasuje do tych filtrów. Spróbuj z mniejszą liczbą filtrów lub innymi słowami.',
    noneYet: 'Nie znaleziono jeszcze projektów ustaw.',
    olderBills: (year: string, link: ReactNode): ReactNode => (
      <>Policy Explained zawiera projekty ustaw od {year} roku do dziś. Starszych projektów szukaj na stronie {link}.</>
    ),
    olderBillsLink: 'Congress.gov',
    stillLoading:
      ' Wnioskodawcy i komisje są wciąż dodawani do starszych projektów, więc w najbliższych dniach pojawi się więcej wyników.',
    count: (total: string, n: number, search: string) =>
      `${total} ${plural(n, 'projekt ustawy', 'projekty ustaw', 'projektów ustaw')}${search ? ` dla „${search}”` : ''}`,
  },

  bill: {
    loading: 'Wczytywanie projektu ustawy',
    notFound: 'Nie znaleźliśmy tego projektu ustawy albo nie udało się go teraz wczytać.',
    back: 'Wróć do wszystkich projektów ustaw',
    sponsor: 'Wnioskodawca',
    cosponsors: 'Współwnioskodawcy',
    introduced: 'Złożony',
    latestAction: 'Ostatnia czynność',
    plainEnglish: 'Prostymi słowami',
    plainNote: "Napisane przez AI na podstawie oficjalnego streszczenia poniżej, więc może pomijać szczegóły. Jeśli teksty się różnią, rozstrzyga oficjalne streszczenie.",
    plainLoading: "Piszemy wersję prostymi słowami…",
    sidesTitle: "Co mówi każda ze stron",
    sidesNote: "Podsumowane przez AI na podstawie oficjalnego sprawozdania komisji, słowami każdej ze stron. Policy Explained nie opowiada się po żadnej stronie.",
    sidesLink: "Przeczytaj sprawozdanie komisji",
    officialSummary: 'Oficjalne streszczenie',
    writtenByCrs: 'Przygotowane przez Congressional Research Service (biuro analiz Kongresu)',
    noSummary: 'Nie ma jeszcze oficjalnego streszczenia. Zwykle pojawia się ono kilka tygodni po złożeniu projektu.',
    readFull: 'Przeczytaj pełny tekst na Congress.gov (po angielsku)',
    translating: 'Tłumaczenie projektu ustawy na polski...',
    machineNote:
      'Tytuł, ostatnia czynność i streszczenie tego projektu zostały przetłumaczone automatycznie. Wersją oficjalną jest wersja angielska.',
    showEnglish: 'Pokaż po angielsku',
    showTranslation: 'Pokaż tłumaczenie',
    limitNote:
      'Osiągnęliśmy dzienny limit tłumaczeń automatycznych, więc ten projekt jest na razie po angielsku. Spróbuj ponownie później.',
    errorNote: 'Nie udało się teraz przetłumaczyć tego projektu, więc jest pokazany po angielsku. Spróbuj ponownie później.',
    summaryTooLong: 'To streszczenie jest za długie na tłumaczenie automatyczne, więc jest pokazane po angielsku.',
    sourcesTitle: 'Skąd pochodzą te informacje',
    sourceData: 'Dane o projekcie pochodzą z Congress.gov, oficjalnej strony z prawodawstwem federalnym, prowadzonej przez Bibliotekę Kongresu.',
    sourceSummary: 'Oficjalne streszczenie pisze Congressional Research Service (CRS), bezpartyjne biuro pracujące dla Kongresu.',
    aiNote: "Na stronach projektów ustaw Policy Explained używa sztucznej inteligencji (AI) do dwóch rzeczy: do pisania wersji oficjalnego streszczenia projektu ustawy prostymi słowami, zawsze pokazywanej razem z oficjalnym streszczeniem, oraz do tłumaczenia stron na inne języki. Oficjalny tekst w języku angielskim jest zawsze wersją oficjalną.",
    lastUpdated: (date: string) => `Congress.gov ostatnio zaktualizował ten projekt ${date}.`,
  },

  officials: {
    title: 'Wybrani przedstawiciele',
    intro: 'Sprawdź, kto reprezentuje Cię w Waszyngtonie, nad czym pracuje i czym zajmuje się każdy urząd.',
    findTitle: 'Znajdź swoich przedstawicieli',
    learnMore: 'Dowiedz się więcej',
    sections: {
      house: { title: 'Izba Reprezentantów', text: '435 członków z prawem głosu, po jednym z każdego okręgu.' },
      senate: { title: 'Senatorowie', text: 'Dwóch senatorów z każdego stanu.' },
      president: { title: 'Prezydent', text: 'Kieruje władzą wykonawczą i podpisuje lub wetuje projekty ustaw.' },
      vicePresident: { title: 'Wiceprezydent', text: 'Rozstrzyga remisowe głosowania w Senacie.' },
      scotus: { title: 'Sąd Najwyższy', text: 'Dziewięciu sędziów, którzy decydują, czy prawo jest zgodne z Konstytucją.' },
    },
  },

  members: {
    house: {
      title: 'Izba Reprezentantów',
      intro:
        'Izba ma 435 członków z prawem głosu, wybieranych co dwa lata, każdego z jednego okręgu. Znajdź swojego według stanu.',
    },
    senate: {
      title: 'Senatorowie',
      intro: 'Każdy stan ma dwóch senatorów wybieranych na sześć lat. Znajdź swoich według stanu.',
    },
    searchByName: 'Szukaj po nazwisku',
    state: 'Stan',
    allStates: 'Wszystkie stany',
    party: 'Partia',
    allParties: 'Wszystkie partie',
    loading: 'Wczytywanie przedstawicieli',
    loadError: 'Nie możemy teraz wczytać członków Kongresu. Spróbuj ponownie później.',
    noMatches: 'Żaden przedstawiciel nie pasuje do tych filtrów.',
    count: (n: number) => `${n} ${plural(n, 'przedstawiciel', 'przedstawicieli', 'przedstawicieli')}`,
    senatorFrom: (state: string) => `Senator (${state})`,
    repAtLarge: (state: string) => `Reprezentant (${state}, jedyny okręg)`,
    repForDistrict: (state: string, district: number) => `Reprezentant (${state}, okręg ${district})`,
  },

  member: {
    loading: 'Wczytywanie przedstawiciela',
    notFound: 'Nie znaleźliśmy tego członka Kongresu albo nie udało się teraz wczytać jego strony.',
    backToOfficials: 'Wróć do przedstawicieli',
    backToSenators: 'Wróć do wszystkich senatorów',
    backToHouse: 'Wróć do Izby',
    since: (year: string | number) => `W Kongresie od ${year} r.`,
    notServing: 'Nie pełni już funkcji',
    sponsored: 'Złożone projekty',
    cosponsored: 'Współzłożone projekty',
    phone: 'Telefon do biura w Waszyngtonie',
    office: 'Biuro w Waszyngtonie',
    website: 'Oficjalna strona',
    recentBills: 'Ostatnio złożone projekty ustaw',
    noRecent: 'Nie znaleziono ostatnich projektów.',
    showingRecent: 'Pokazujemy 10 najnowszych projektów.',
  },

  offices: {
    president: {
      title: 'Prezydent',
      paragraphs: [
        'Prezydent kieruje władzą wykonawczą, która wykonuje ustawy uchwalone przez Kongres. Kadencja trwa cztery lata i można ją sprawować dwa razy.',
        'Gdy Kongres przyjmie projekt ustawy, Prezydent może go podpisać, aby stał się prawem, albo go zawetować. Kongres może odrzucić weto większością dwóch trzecich głosów zarówno w Izbie, jak i w Senacie.',
        'Prezydent jest też zwierzchnikiem sił zbrojnych, podpisuje traktaty za zgodą Senatu i powołuje sędziów federalnych, sędziów Sądu Najwyższego oraz członków gabinetu.',
      ],
      linkLabel: 'Zobacz obecną administrację na WhiteHouse.gov',
    },
    vicePresident: {
      title: 'Wiceprezydent',
      paragraphs: [
        'Wiceprezydent jest wybierany razem z Prezydentem i jako pierwszy obejmuje urząd, jeśli Prezydent nie może dalej go sprawować.',
        'Wiceprezydent jest też przewodniczącym Senatu. Nie głosuje nad większością projektów, ale rozstrzyga głosowanie, gdy w Senacie jest remis 50 do 50.',
      ],
      linkLabel: 'Zobacz obecną administrację na WhiteHouse.gov',
    },
    scotus: {
      title: 'Sąd Najwyższy',
      paragraphs: [
        'Sąd Najwyższy to najwyższy sąd w kraju. Zasiada w nim dziewięciu sędziów: prezes (Chief Justice) i ośmiu sędziów.',
        'Sędziów powołuje Prezydent, a zatwierdza Senat. Mogą sprawować urząd dożywotnio.',
        'Sąd decyduje, czy ustawy i działania rządu są zgodne z Konstytucją. Jego orzeczenia obowiązują w całym kraju i mogą się zmienić tylko na mocy późniejszego orzeczenia lub poprawki do Konstytucji.',
      ],
      linkLabel: 'Zobacz obecnych sędziów na SupremeCourt.gov',
    },
  },

  dashboard: {
    title: 'Twój panel',
    signedOutText: 'Zaloguj się, aby prowadzić listę projektów ustaw i przedstawicieli, których chcesz obserwować.',
    signedInAs: (who: string) => `Zalogowano jako ${who}`,
    loadingTracked: 'Wczytywanie obserwowanych',
    myReps: 'Moi przedstawiciele',
    districtLoadError: 'Nie udało się wczytać zapisanych przedstawicieli. Odśwież stronę.',
    removeError: 'Nie udało się usunąć. Spróbuj ponownie.',
    changeAddress: 'Zmień adres',
    remove: 'Usuń',
    enterAddress: 'Wpisz swój adres i wybierz Zapisz, aby zobaczyć tutaj swoich przedstawicieli.',
    billsTracked: (n: number) => `Obserwowane projekty ustaw (${n})`,
    noBills: (legislationLink: ReactNode): ReactNode => (
      <>Nie obserwujesz jeszcze żadnych projektów ustaw. Otwórz projekt w zakładce {legislationLink} i wybierz Obserwuj.</>
    ),
    billLoadError: (id: string) => `Nie udało się wczytać szczegółów projektu ${id}.`,
    openIt: 'Otwórz',
    officialsTracked: (n: number) => `Obserwowani przedstawiciele (${n})`,
    noOfficials: (officialsLink: ReactNode): ReactNode => (
      <>Nie obserwujesz jeszcze żadnych przedstawicieli. Znajdź swoich w zakładce {officialsLink} i wybierz Obserwuj.</>
    ),
  },

  privacy: {
    title: 'Prywatność',
    updated: (date: string) => `Ostatnia aktualizacja: ${date}`,
    intro: 'Policy Explained przechowuje o tobie jak najmniej informacji. Ta strona wyjaśnia, co zapisuje serwis, co wysyła do innych usług i co możesz usunąć.',
    sections: [
      {
        title: 'Jeśli tylko przeglądasz',
        items: [
          'Nie potrzebujesz konta, by czytać projekty ustaw, znaleźć swoich przedstawicieli czy korzystać z poradników.',
          'Wybrany język jest zapisywany tylko w twojej przeglądarce, by następnym razem strona otworzyła się w tym języku.',
          'Serwis używa Google Analytics dla Firebase, by liczyć odwiedziny i sprawdzać, które strony są używane. Google zbiera m.in. odwiedzane strony, dane o urządzeniu i przeglądarce oraz przybliżoną lokalizację, a do odróżniania wizyt używa plików cookie.',
          'Czcionki ładują się z Google Fonts, a zdjęcia członków Kongresu z Congress.gov, więc te usługi otrzymują żądanie twojej przeglądarki.',
        ],
      },
      {
        title: 'Jeśli wyszukujesz swój adres',
        items: [
          'Nasz serwer wysyła twój adres do wyszukiwarki adresów U.S. Census Bureau, by znaleźć twój okręg. Census Bureau widzi adres, ale nie wie, kim jesteś.',
          'Policy Explained nie zapisuje adresu.',
        ],
      },
      {
        title: 'Jeśli zakładasz konto',
        items: [
          'Logowanie obsługuje Google Firebase, które przechowuje twój adres e-mail, a przy logowaniu przez Google także imię i nazwisko. Hasło trafia prosto do Firebase i Policy Explained nigdy go nie zapisuje.',
          'Policy Explained zapisuje identyfikator twojego konta razem z obserwowanymi projektami i politykami.',
          'Jeśli zapiszesz swój okręg na Panelu, zapisywany jest tylko stan i numer okręgu, nigdy twój adres.',
          'W każdej chwili możesz usunąć obserwowane pozycje i zapisany okręg ze swojego Panelu. Aby usunąć konto, wyślij prośbę przez stronę Zgłoś problem.',
        ],
      },
      {
        title: 'Jeśli zgłaszasz błąd',
        items: [
          'Twoje zgłoszenie, strona, której dotyczy, i twój język są przechowywane do czasu rozpatrzenia zgłoszenia, a potem usuwane.',
          'Twój e-mail jest zapisywany tylko wtedy, gdy go podasz, i służy wyłącznie do odpowiedzi.',
          'Aby ograniczyć spam, twoje połączenie jest zapisywane tylko jako zaszyfrowany kod, który zmienia się codziennie.',
        ],
      },
      {
        title: 'Tłumaczenia',
        items: [
          'Gdy strona jest tłumaczona, do usługi sztucznej inteligencji Cloudflare trafia tylko publiczny tekst projektu. Nic o tobie nie jest wysyłane.',
        ],
      },
      {
        title: 'Czego Policy Explained nie robi',
        items: [
          'Policy Explained nie sprzedaje twoich danych i nie wyświetla reklam.',
          'Serwis działa na Cloudflare, który obsługuje twoje połączenie, by dostarczać strony, jak każdy hosting.',
        ],
      },
    ],
  },

  login: {
    unavailable: 'Logowanie jest teraz niedostępne.',
    createTitle: 'Załóż konto',
    welcomeTitle: 'Witaj ponownie',
    createText: 'Z kontem możesz obserwować projekty ustaw i przedstawicieli w swoim panelu.',
    welcomeText: 'Zaloguj się, aby zobaczyć obserwowane projekty ustaw i przedstawicieli.',
    email: 'E-mail',
    password: 'Hasło',
    forgot: 'Nie pamiętasz hasła?',
    signUp: 'Załóż konto',
    signIn: 'Zaloguj się',
    or: 'lub',
    google: 'Kontynuuj z Google',
    haveAccount: 'Masz już konto?',
    noAccount: 'Nie masz jeszcze konta?',
    signInHere: 'Zaloguj się tutaj',
    signUpHere: 'Załóż je tutaj',
    typeEmailFirst: 'Wpisz swój e-mail powyżej, a potem ponownie wybierz „Nie pamiętasz hasła?”.',
    resetSent: (email: string) => `Jeśli istnieje konto dla ${email}, wysłaliśmy link do zresetowania hasła.`,
    errors: {
      wrongPassword: 'Ten e-mail i hasło nie pasują do żadnego konta.',
      emailInUse: 'Konto z tym adresem e-mail już istnieje. Spróbuj się zalogować.',
      weakPassword: 'Użyj hasła o długości co najmniej 6 znaków.',
      invalidEmail: 'Wpisz prawidłowy adres e-mail.',
      popupClosed: 'Okno Google zostało zamknięte przed zakończeniem logowania.',
      unauthorizedDomain: 'Logowanie nie jest jeszcze skonfigurowane dla tego adresu.',
      tooManyRequests: 'Zbyt wiele prób. Odczekaj kilka minut i spróbuj ponownie.',
    },
  },

  report: {
    button: 'Zgłoś błąd',
    prompt: 'Widzisz błąd na tej stronie?',
    title: 'Zgłoś błąd',
    intro: 'Napisz, co wygląda na błędne, i jeśli możesz, gdzie widziałeś poprawną informację. Każde zgłoszenie sprawdzamy w oficjalnym źródle.',
    messageLabel: 'Co wygląda na błędne?',
    emailLabel: 'Twój e-mail (opcjonalnie)',
    emailHelp: 'Tylko jeśli chcesz odpowiedzi. Nie jest używany do niczego innego.',
    send: 'Wyślij zgłoszenie',
    sending: 'Wysyłanie',
    thanks: 'Dziękujemy. Sprawdzimy to w oficjalnym źródle i poprawimy, jeśli jest błąd.',
    close: 'Zamknij',
    error: 'Nie udało się wysłać. Spróbuj ponownie za kilka minut.',
    tooShort: 'Opisz problem w kilku słowach.',
    tooMany: 'Z tego miejsca wysłano dziś zbyt wiele zgłoszeń. Spróbuj ponownie jutro.',
    badEmail: 'Ten adres e-mail wygląda na niepoprawny. Sprawdź go albo zostaw puste pole.',
    pageTitle: 'Zgłoś problem',
    pageIntro: 'Znalazłeś błąd, niedziałający link albo coś niezrozumiałego? Daj nam znać.',
    correctionsTitle: 'Jak poprawiamy błędy',
    correctionsText: 'Każde zgłoszenie sprawdzamy w oficjalnym źródle, a błędy w Policy Explained poprawiamy jak najszybciej. Dane o projektach pochodzą bezpośrednio z Congress.gov, więc błąd w nich zostanie poprawiony, gdy Congress.gov zaktualizuje swój zapis.',
    footer: 'Zgłoś problem',
    aboutLink: 'Znalazłeś błąd? Zgłoś problem',
  },

  comingSoon: {
    text: 'Ta sekcja pojawi się wkrótce.',
    meanwhile: (link: ReactNode): ReactNode => <>W międzyczasie możesz przejrzeć {link}.</>,
    currentLegislation: 'bieżące ustawodawstwo',
  },

  about: {
    title: 'O Policy Explained',
    mission: 'Dostęp do życia obywatelskiego dla wszystkich',
    missionText: 'Policy Explained sprawia, że prawo i polityka publiczna są łatwe do znalezienia i zrozumienia, aby każdy, kto chce, mógł czuć się poinformowany i gotowy do działania.',
    sections: [
      { title: 'Co możesz tu zrobić', text: 'Sprawdzić projekty ustaw, nad którymi pracuje Kongres, wpisać adres i dowiedzieć się, kto cię reprezentuje, śledzić projekty i polityków na własnym Panelu oraz poznać działanie Kongresu, w 19 językach.' },
      { title: 'Niezależny i bezpartyjny', text: 'Policy Explained to niezależny projekt. Nie ma powiązań z żadną partią, kandydatem, kampanią ani urzędem i nie mówi, co myśleć o projekcie ustawy. Nawet kolory omijają partyjną czerwień i błękit.' },
      { title: 'Skąd pochodzą informacje', text: 'Projekty ustaw i członkowie Kongresu pochodzą z Congress.gov, oficjalnej strony prowadzonej przez Bibliotekę Kongresu. Oficjalne streszczenia pisze Congressional Research Service. Wyszukiwanie po adresie korzysta z U.S. Census Bureau. Każda strona projektu ma link do oficjalnego zapisu. Przewodniki po tematach korzystają też z badań, a przy każdym podano, kto za nie zapłacił.' },
      { title: 'Jak używana jest sztuczna inteligencja', text: "AI pisze wersję oficjalnego streszczenia każdego projektu ustawy prostymi słowami i podsumowuje, co mówi każda ze stron w oficjalnych sprawozdaniach komisji. Te teksty są zawsze pokazywane obok oficjalnego tekstu i nigdy nie dodają opinii. AI tłumaczy też strony na inne języki. Tekst angielski jest zawsze wersją oficjalną, a każda przetłumaczona strona projektu ustawy zawiera link do wersji angielskiej. AI przygotowuje też szkice przewodników po tematach na podstawie podanych w nich źródeł, a przed publikacją sprawdza je człowiek." },
      { title: 'Jak finansowana jest strona', text: 'Policy Explained wspierają czytelnicy w serwisie Patreon. Na stronie nie ma reklam.' },
    ],
    patreon: 'Wesprzyj Policy Explained na Patreonie',
    learnMore: 'Zobacz, jak sprawdzić informację, i naszą listę wiarygodnych źródeł',
  },

  notFound: {
    title: 'Nie znaleziono strony',
    text: 'Nie znaleźliśmy tej strony.',
    home: 'Przejdź do strony głównej',
  },

  news: {
    title: "Wiadomości",
    intro: "Oficjalne informacje od Kongresu i agencji federalnych, od najnowszych: obrady izb, nowe ustawy, szacunki kosztów, raporty kontrolne i analizy. Każdy nagłówek otwiera się na oficjalnej stronie.",
    source: "Źródło",
    allSources: "Wszystkie źródła",
    loading: "Ładowanie wiadomości",
    error: "Nie udało się teraz załadować wiadomości. Spróbuj ponownie później.",
    empty: "Nie ma jeszcze nagłówków. Strona sprawdza każde źródło mniej więcej raz na godzinę.",
    more: "Pokaż więcej",
    englishNote: "Nagłówki są po angielsku, tak jak publikują je oficjalne źródła.",
    inTheNews: "W wiadomościach",
  },

  issues: {
    title: "Tematy",
    intro: "Ważne tematy z wiadomości, wyjaśnione na podstawie faktów. Każdy przewodnik mówi, co zrobiłyby projekty ustaw, co wykazały badania i kto za nie zapłacił oraz co mówi każda ze stron.",
    englishNote: "Przewodniki są na razie po angielsku. Asystentowi możesz zadawać pytania w swoim języku.",
    loading: "Ładowanie",
    error: "Nie udało się teraz załadować. Spróbuj ponownie później.",
    notFound: "Nie ma jeszcze przewodnika na ten temat.",
    all: "Wszystkie tematy",
    read: "Czytaj przewodnik",
    checked: (date: string) => `Źródła ostatnio sprawdzono: ${date}.`,
    onThisPage: "Na tej stronie",
    short: "W skrócie",
    today: "Jak jest dzisiaj",
    how: "Jak by to działało",
    bills: "Projekty ustaw w Kongresie",
    billsNote: "Otwórz projekt ustawy, aby zobaczyć oficjalne streszczenie i obecny etap prac.",
    moreBills: "Szukaj innych projektów ustaw na ten temat",
    findings: "Co wykazały badania",
    differ: "Dlaczego szacunki się różnią",
    sides: "Co mówi każda ze stron",
    sidesNote: "To argumenty każdej ze stron, a nie wyniki badań. Pełne teksty znajdziesz pod linkami.",
    supporters: "Zwolennicy",
    opponents: "Przeciwnicy",
    faq: "Częste pytania",
    studies: "Biblioteka źródeł",
    checksTitle: "Jak wybieramy badania",
    checksIntro: "Każde badanie traktujemy tak samo, bez względu na poglądy polityczne:",
    checks: [
      { term: "Pieniądze", text: "nie zapłaciła za nie żadna branża, duży prywatny darczyńca ani grupa nacisku." },
      { term: "Metoda", text: "pokazuje dane i sposób, w jaki uzyskano wynik." },
      { term: "Recenzja", text: "szukamy badań sprawdzonych przez ekspertów, którzy ich nie pisali. Trzy raporty rządowe w przewodniku o płacy minimalnej nie mówią, czy sprawdzili je eksperci z zewnątrz." },
      { term: "Rozbieżności", text: "jeśli inne dobre badania dały inny wynik, przewodnik o tym mówi." },
    ],
    studiesNote: "Przy każdym badaniu podajemy, kto za nie zapłacił i co wiemy o tym, kto je sprawdził. Liczby, które widzisz gdzie indziej, mogą pochodzić z badań, które pominęliśmy.",
    paidBy: "Kto zapłacił:",
    checkedBy: "Kto sprawdził:",
    goodToKnow: "Warto wiedzieć:",
    found: "Co wykazało:",
    otherSources: "Inne źródła na tej stronie",
  },
  assistant: {
    button: "Zadaj pytanie",
    title: "Zadaj pytanie",
    intro: "Zapytaj o projekt ustawy lub o to, jak działa Kongres. Każda odpowiedź zawiera linki do źródeł. Bez opinii i porad wyborczych.",
    placeholder: "Wpisz swoje pytanie",
    send: "Wyślij",
    close: "Zamknij",
    thinking: "Szukam…",
    sources: "Źródła",
    openHere: "Otwórz w tej witrynie",
    guide: "Przeczytaj cały przewodnik:",
    study: "Powiązane badanie:",
    decline: "Podaję tylko fakty ze źródłami, więc nie wyrażam opinii, nie przewiduję i nie doradzam, jak głosować. Mogę wyjaśnić, co zawiera projekt ustawy, na jakim jest etapie lub jak działa Kongres.",
    offTopic: "Mogę odpowiadać na pytania o projekty ustaw, Kongres i to, jak działa rząd Stanów Zjednoczonych.",
    notFound: "Nie ma tego w moich źródłach, więc nie będę zgadywać. Spróbuj wyszukać projekty ustaw albo zapytać inaczej.",
    billsOnly: "Nie udało mi się odpowiedzieć na podstawie oficjalnych źródeł, ale te projekty ustaw pasują do Twojego pytania:",
    resting: (time: string) => `Mam przerwę do ${time}, kiedy odnawia się darmowy dzienny limit. Nadal możesz wyszukiwać projekty ustaw.`,
    slowDown: "To dużo pytań naraz. Odczekaj minutę i spróbuj ponownie.",
    error: "Coś poszło nie tak. Spróbuj ponownie za minutę.",
    tooLong: "Pytanie może mieć najwyżej 500 znaków.",
    searchLink: "Szukaj projektów ustaw",
    checkNote: "Odpowiedzi mogą zawierać błędy, więc sprawdź źródła.",
  },
  learn: {
    title: 'Jak działa Kongres',
    intro: 'Krótkie, proste przewodniki o tym, jak i przez kogo tworzone są ustawy federalne.',
    onThisPage: 'Na tej stronie',
    nav: {
      check: 'Jak sprawdzić informację',
      sources: 'Wiarygodne źródła',
      steps: 'Jak projekt staje się prawem',
      branches: 'Trzy władze',
      types: 'Rodzaje projektów',
      statuses: 'Co oznacza każdy status',
      faq: 'Częste pytania',
      glossary: 'Słowniczek',
    },
    stepsTitle: 'Jak projekt staje się prawem',
    steps: [
      {
        title: 'Członek Kongresu składa projekt',
        text: 'Tylko członek Kongresu może złożyć projekt ustawy. Osoba, która go składa, to wnioskodawca (sponsor), a osoby oficjalnie go popierające to współwnioskodawcy (cosponsors). Projekty podnoszące podatki muszą zaczynać się w Izbie.',
      },
      {
        title: 'Komisja go rozpatruje',
        text: 'Projekt trafia do komisji właściwej dla danego tematu. Komisja może zorganizować wysłuchania, zmienić tekst na posiedzeniu zwanym markup i zagłosować za skierowaniem go pod obrady całej izby. Większość projektów zatrzymuje się na tym etapie.',
      },
      {
        title: 'Głosuje cała izba',
        text: 'Jeśli komisja skieruje projekt dalej, cała Izba lub cały Senat może o nim debatować, zmieniać go i głosować. W Senacie zakończenie debaty nad większością projektów wymaga 60 głosów.',
      },
      {
        title: 'Druga izba robi to samo',
        text: 'Projekt przyjęty przez jedną izbę trafia do drugiej, która może go przyjąć bez zmian, zmienić albo odłożyć.',
      },
      {
        title: 'Obie izby przyjmują ten sam tekst',
        text: 'Izba i Senat muszą przyjąć dokładnie te same słowa. Jeśli ich wersje się różnią, uzgadniają je, wymieniając poprawki lub w komisji uzgodnieniowej.',
      },
      {
        title: 'Decyduje Prezydent',
        text: 'Prezydent może podpisać projekt, aby stał się prawem, albo go zawetować. Kongres może odrzucić weto większością dwóch trzecich głosów w obu izbach. Jeśli Prezydent nic nie zrobi przez 10 dni (nie licząc niedziel), gdy Kongres obraduje, projekt staje się prawem bez podpisu. Jeśli w tym czasie Kongres zakończył sesję, projekt przepada. Nazywa się to wetem kieszonkowym (pocket veto).',
      },
    ],
    fullDetails: (link: ReactNode): ReactNode => <>Wszystkie szczegóły znajdziesz w {link}.</>,
    fullDetailsLink: 'przewodnikach Congress.gov o procesie ustawodawczym (po angielsku)',
    branchesTitle: 'Trzy władze',
    branchesIntro: 'Konstytucja dzieli władzę federalną na trzy części, aby każda z nich mogła kontrolować pozostałe.',
    who: 'Kto:',
    whatItDoes: 'Czym się zajmuje:',
    branches: [
      {
        name: 'Władza ustawodawcza',
        who: 'Kongres: Senat (100 senatorów, po 2 z każdego stanu, kadencja 6 lat) i Izba Reprezentantów (435 członków z prawem głosu wybieranych w okręgach, kadencja 2 lata, oraz 6 członków bez prawa głosu).',
        does: 'Pisze i uchwala ustawy, ustala budżet federalny, zatwierdza wiele nominacji Prezydenta (Senat) oraz może postawić w stan oskarżenia (impeachment) i usunąć z urzędu urzędników federalnych.',
      },
      {
        name: 'Władza wykonawcza',
        who: 'Prezydent, Wiceprezydent, gabinet i agencje federalne.',
        does: 'Wykonuje i egzekwuje prawo, dowodzi siłami zbrojnymi, podpisuje traktaty za zgodą Senatu i może podpisywać lub wetować projekty ustaw. Wiceprezydent przewodniczy też Senatowi i rozstrzyga remisy.',
      },
      {
        name: 'Władza sądownicza',
        who: 'Sąd Najwyższy (9 sędziów powoływanych dożywotnio) i niższe sądy federalne.',
        does: 'Rozstrzyga sprawy dotyczące prawa federalnego i Konstytucji oraz może uchylić ustawy lub działania niezgodne z Konstytucją.',
      },
    ],
    typesTitle: 'Jak czytać numer projektu',
    typesIntro:
      'Litery przed numerem mówią, gdzie projekt powstał i jakiego rodzaju to dokument. HR 1234 to projekt numer 1234 z Izby.',
    types: [
      { code: 'H.R. / S.', text: 'Projekt ustawy, który zaczyna się w Izbie (H.R.) lub w Senacie (S.). Jeśli obie izby go przyjmą, a Prezydent podpisze, staje się prawem.' },
      { code: 'H.J.Res. / S.J.Res.', text: 'Wspólna rezolucja. Działa jak projekt ustawy i może stać się prawem. W ten sposób Kongres proponuje też poprawki do Konstytucji, które trafiają do stanów zamiast do Prezydenta.' },
      { code: 'H.Con.Res. / S.Con.Res.', text: 'Rezolucja równoległa. Przyjmują ją obie izby, ale nie trafia do Prezydenta i nie ma mocy prawa. Służy np. do planu budżetu lub wspólnych zasad dla obu izb.' },
      { code: 'H.Res. / S.Res.', text: 'Zwykła rezolucja. Głosuje nad nią tylko jedna izba. Służy do zasad tej izby lub do wyrażenia opinii.' },
    ],
    statusesTitle: 'Co oznacza każdy status na tej stronie',
    statuses: [
      { name: 'Złożony', text: 'Projekt został zarejestrowany i czeka na dalsze kroki.' },
      { name: 'W komisji', text: 'Komisja rozpatruje projekt.' },
      { name: 'Przyjęty przez Izbę / Przyjęty przez Senat', text: 'Jedna izba przyjęła projekt, który musi teraz przejść przez drugą.' },
      { name: 'Przekazany Prezydentowi', text: 'Obie izby przyjęły ten sam tekst, który czeka na decyzję Prezydenta.' },
      { name: 'Stał się prawem', text: 'Projekt został podpisany albo stał się prawem bez podpisu lub po odrzuceniu weta.' },
      { name: 'Zawetowany', text: 'Prezydent odrzucił projekt. Kongres może jeszcze próbować odrzucić weto.' },
    ],
    statusesNote:
      'Status ustalamy na podstawie ostatniej oficjalnej czynności przy każdym projekcie, dlatego rozstrzygająca jest strona projektu na Congress.gov.',
    checkTitle: 'Jak sprawdzić informację',
    checkIntro: 'Zanim udostępnisz informację o projekcie ustawy, ustawie lub polityku, poświęć minutę, żeby ją sprawdzić. Zawodowi weryfikatorzy faktów nie oceniają źródła po wyglądzie. Otwierają nowe karty i sprawdzają, co mówią inne wiarygodne źródła. Nazywa się to czytaniem lateralnym.',
    checks: [
      { title: 'Zatrzymaj się', text: 'Jeśli jakaś informacja cię złości, przeraża lub ekscytuje, zwolnij. To właśnie pod wpływem silnych emocji fałszywe informacje są udostępniane bez sprawdzenia.' },
      { title: 'Sprawdź, kto za tym stoi', text: 'Wyszukaj w nowej karcie nazwę osoby, grupy lub strony i zobacz, co mówią o nich inni. Strona „O nas” samej witryny nie wystarczy.' },
      { title: 'Poszukaj weryfikacji', text: 'Wyszukaj informację razem ze słowami „fact check”. Ktoś mógł już ją sprawdzić.' },
      { title: 'Znajdź lepsze źródła', text: 'Sprawdź, czy kilka wiarygodnych mediów lub ekspertów podaje to samo.' },
      { title: 'Dotrzyj do oryginału', text: 'Przeczytaj sam projekt ustawy na Congress.gov, rzeczywisty zapis głosowania albo pełny cytat lub nagranie, a nie tylko czyjeś streszczenie.' },
      { title: 'Sprawdź dowody', text: 'Zapytaj, jakie dane potwierdzają tę informację. W sprawie kosztów i wyników szukaj oficjalnych liczb ze źródeł takich jak Congressional Budget Office lub Government Accountability Office.' },
      { title: 'Sprawdź datę i kontekst', text: 'Stare artykuły i zdjęcia często wracają, jakby były nowe.' },
      { title: 'Czytaj dalej niż nagłówek', text: 'Nagłówki pisze się po to, żeby przyciągnąć kliknięcia. Szczegóły często mówią coś innego.' },
      { title: 'Szukaj ponownie innymi słowami', text: 'Jeśli to, co znalazłeś, niczego nie rozstrzyga, wyszukaj ponownie, korzystając z tego, czego się właśnie dowiedziałeś.' },
    ],
    checkWarning: 'Wygląd ani adres strony nie są dowodem. Adres .gov mówi, że opublikował ją urząd państwowy, a nie że jest neutralna. Adres .org może mieć każdy, a strona .edu może być prywatną stroną jednej osoby, a nie uczelni.',
    methodsCredit: 'Te kroki pochodzą ze znanych metod sprawdzania informacji: SIFT Mike’a Caulfielda, Civic Online Reasoning od Digital Inquiry Group oraz News Literacy Project.',
    sourcesTitle: 'Wiarygodne źródła',
    sourcesIntro: 'Te strony prowadzi rząd federalny albo niezależne, bezpartyjne organizacje. To dobre miejsca, żeby samodzielnie sprawdzać fakty. Każdy link otwiera się w nowej karcie. Większość jest po angielsku.',
    govTitle: 'Oficjalne źródła rządowe',
    checkersTitle: 'Weryfikatorzy faktów i lekcje',
    sourcesNote: 'Żadne źródło nie jest doskonałe. Porównanie kilku to najlepszy sposób, by zobaczyć pełny obraz.',
    newTab: '(otwiera się w nowej karcie)',
    sources: {
      loc: { name: 'Library of Congress', text: 'Biblioteka narodowa USA, która prowadzi też Congress.gov i raporty CRS. Przeszukuj jej historyczne dokumenty, zdjęcia i mapy albo poproś bibliotekarza o pomoc.' },
      lawGuides: { name: 'Przewodniki badawcze Biblioteki Prawniczej Kongresu', text: 'Punkty wyjścia do badania prawa, od historii projektu ustawy po prawo poszczególnych stanów.' },
      congress: { name: 'Congress.gov', text: 'Oficjalna strona federalnych projektów ustaw. Przeczytaj pełny tekst, zobacz, kto go zgłosił, i śledź, na jakim jest etapie.' },
      crs: { name: 'CRS Reports', text: 'Proste wyjaśnienia spraw politycznych, pisane dla członków Kongresu przez Congressional Research Service.' },
      cbo: { name: 'Congressional Budget Office (CBO)', text: 'Bezpartyjne szacunki, ile kosztowałby projekt ustawy.' },
      gao: { name: 'Government Accountability Office (GAO)', text: 'Raporty o tym, czy programy rządowe działają i jak wydawane są pieniądze federalne.' },
      govinfo: { name: 'GovInfo', text: 'Oficjalne teksty ustaw federalnych, Congressional Record i Federal Register.' },
      scotus: { name: 'Orzeczenia Sądu Najwyższego', text: 'Pełne orzeczenia Sądu, jego własnymi słowami.' },
      factcheck: { name: 'FactCheck.org', text: 'Sprawdza wypowiedzi polityków obu partii. Prowadzony przez Annenberg Public Policy Center Uniwersytetu Pensylwanii.' },
      ap: { name: 'AP Fact Check', text: 'Associated Press sprawdza informacje, które krążą w wiadomościach.' },
      nlp: { name: 'News Literacy Project', text: 'Bezpłatne lekcje i quizy o rozpoznawaniu fałszywych informacji, dla osób w każdym wieku.' },
    },
    faqTitle: 'Częste pytania',
    faq: {
      whoQ: 'Kto reprezentuje mnie w Kongresie?',
      whoA: (home: ReactNode, officials: ReactNode): ReactNode => (
        <>
          Każdy stan ma dwóch senatorów i co najmniej jednego reprezentanta. Wpisz swój adres w polu Znajdź moich
          przedstawicieli na naszej {home} lub na stronie {officials}, aby zobaczyć swojego reprezentanta i dwóch senatorów.
        </>
      ),
      homePage: 'stronie głównej',
      officialsPage: 'Wybrani przedstawiciele',
      contactQ: 'Jak skontaktować się z moimi senatorami lub reprezentantem?',
      contactA: (link: ReactNode): ReactNode => (
        <>
          Strona każdego przedstawiciela w tym serwisie pokazuje telefon i stronę internetową, jeśli Congress.gov ma te
          informacje. Senat publikuje też {link}.
        </>
      ),
      contactLink: 'listę danych kontaktowych wszystkich senatorów (po angielsku)',
      whyQ: 'Dlaczego tak wiele projektów ustaw nigdy nie idzie dalej?',
      whyIntro: 'W każdej kadencji Kongresu składa się tysiące projektów, a prawem staje się tylko niewielka ich część.',
      whyReasons: [
        'Prawie wszystkie projekty trafiają do komisji, a komisje wybierają, które z nich doczekają się wysłuchań i głosowań. Dlatego większość zatrzymuje się na tym etapie.',
        'Niektóre odpowiadają na lokalny problem lub prośbę wyborców.',
        'Niektóre pokazują stanowisko przedstawiciela lub sygnalizują priorytet.',
        'Niektóre z czasem zbierają współwnioskodawców, często przez kilka kadencji Kongresu.',
        'Niektóre mają zostać później włączone do większego aktu, np. corocznej ustawy o obronności lub ustawy budżetowej.',
        'Niektóre to projekty bliźniacze: identyczna wersja w drugiej izbie, aby oba mogły iść naprzód razem.',
      ],
      sourceQ: 'Skąd pochodzą te informacje?',
      sourceA:
        'Dane o projektach i przedstawicielach pochodzą z oficjalnego API Congress.gov, prowadzonego przez Bibliotekę Kongresu. Nasza kopia aktualizuje się co godzinę, więc najnowsze czynności mogą pojawić się z niewielkim opóźnieniem.',
      sidesQ: 'Czy Policy Explained opowiada się po którejś stronie?',
      sidesA:
        'Nie. Celem jest wyjaśnienie, co mówią projekty ustaw i na jakim są etapie, a nie mówienie Ci, co masz o nich myśleć.',
      languageQ: 'Czy mogę czytać tę stronę w innym języku?',
      languageA:
        'Tak. Wybierz język z menu u góry dowolnej strony. Menu i przewodniki są przetłumaczone z wyprzedzeniem. Tytuły i streszczenia projektów ustaw są tłumaczone automatycznie, gdy ktoś otworzy je po raz pierwszy, dlatego zawsze rozstrzygający jest oficjalny tekst angielski na Congress.gov.',
    },
    glossaryTitle: 'Słowniczek',
    glossary: [
      { term: 'Poprawka (Amendment)', text: 'Proponowana zmiana tekstu projektu albo zmiana Konstytucji.' },
      { term: 'Środki budżetowe (Appropriations)', text: 'Ustawy, które ustalają, ile pieniędzy programy federalne mogą faktycznie wydać w danym roku.' },
      { term: 'Upoważnienie (Authorization)', text: 'Ustawa, która tworzy lub utrzymuje program i określa, ile może on otrzymać. Same pieniądze pochodzą ze środków budżetowych.' },
      { term: 'Zamknięcie debaty (Cloture)', text: 'Głosowanie w Senacie nad zakończeniem debaty. Przy większości projektów potrzeba 60 głosów.' },
      { term: 'Komisja (Committee)', text: 'Mniejsza grupa członków Kongresu, która zajmuje się projektami z jednej dziedziny, np. rolnictwa lub sił zbrojnych.' },
      { term: 'Kadencja Kongresu (Congress)', text: 'Każda kadencja Kongresu trwa dwa lata. Na przykład 119. Kongres trwa od stycznia 2025 do stycznia 2027 r. Projekty nieprzyjęte przed końcem kadencji trzeba złożyć ponownie.' },
      { term: 'Współwnioskodawca (Cosponsor)', text: 'Członek Kongresu, który oficjalnie popiera projekt złożony przez kogoś innego.' },
      { term: 'Obstrukcja (Filibuster)', text: 'Wykorzystywanie zasad przedłużonej debaty w Senacie, aby opóźnić lub zablokować głosowanie.' },
      { term: 'Markup', text: 'Posiedzenie komisji, na którym członkowie zmieniają tekst projektu przed głosowaniem.' },
      { term: 'Odrzucenie weta (Override)', text: 'Przyjęcie projektu mimo weta, co wymaga dwóch trzecich głosów w obu izbach.' },
      { term: 'Weto kieszonkowe (Pocket veto)', text: 'Sytuacja, w której projekt przepada, bo Prezydent go nie podpisał, a Kongres już zakończył sesję.' },
      { term: 'Prawo publiczne (Public law)', text: 'Projekt, który stał się prawem. Dostaje numer, np. P.L. 119-1.' },
      { term: 'Kworum (Quorum)', text: 'Najmniejsza liczba członków, którzy muszą być obecni, aby izba mogła obradować.' },
      { term: 'Uzgodnienie budżetowe (Reconciliation)', text: 'Procedura budżetowa, która pozwala Senatowi przyjąć niektóre projekty podatkowe i budżetowe zwykłą większością przy ograniczonej debacie.' },
      { term: 'Wnioskodawca (Sponsor)', text: 'Członek Kongresu, który składa projekt.' },
      { term: 'Weto (Veto)', text: 'Odrzucenie projektu przez Prezydenta.' },
    ],
  },
};

export default pl;
