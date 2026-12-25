import { ReactNode } from 'react';
import type { Messages } from './en';

// Español (neutral, as used in the United States). Must have exactly the same
// entries as en.tsx. Glossary terms keep the English word in parentheses,
// because bill titles and official summaries on Congress.gov use the English terms.

const es: Messages = {
  locale: 'es-US',

  common: {
    loading: 'Cargando',
    clearAll: 'Borrar todo',
    search: 'Buscar',
    signIn: 'Iniciar sesión',
    signOut: 'Cerrar sesión',
    dashboard: 'Panel',
    cancel: 'Cancelar',
    go: 'Ir',
    tryAgainError: 'Algo salió mal. Inténtalo de nuevo.',
    saveError: 'No se pudo guardar. Inténtalo de nuevo.',
  },

  language: {
    label: 'Idioma',
    choose: 'Elegir idioma',
  },

  header: {
    openMenu: 'Abrir menú',
    homeLabel: 'Página de inicio de Policy Explained',
    searchPlaceholder: 'Buscar proyectos de ley...',
    searchShort: 'Buscar', // shorter hint for phones
    searchLabel: 'Buscar proyectos de ley',
  },

  nav: {
    home: 'Inicio',
    dashboard: 'Panel',
    legislation: 'Legislación',
    news: "Noticias",
    electedOfficials: 'Funcionarios electos',
    allOfficials: 'Todos los funcionarios',
    house: 'Cámara de Representantes',
    senators: 'Senadores',
    president: 'Presidente',
    vicePresident: 'Vicepresidente',
    scotus: 'Corte Suprema',
    educationalResources: 'Recursos educativos',
    interactiveMap: 'Mapa interactivo',
    about: 'Acerca de',
  },

  footer: {
    label: 'Pie de página',
    patreon: 'Apóyanos en Patreon',
    dataSource: 'La información de los proyectos de ley proviene de la API oficial de Congress.gov.',
    privacy: 'Privacidad',
  },

  chambers: {
    House: 'Cámara',
    Senate: 'Senado',
    Joint: 'Conjunta',
  },
  statuses: {
    Introduced: 'Presentado',
    'In Committee': 'En comité',
    'Passed House': 'Aprobado en la Cámara',
    'Passed Senate': 'Aprobado en el Senado',
    'Sent to President': 'Enviado al Presidente',
    'Became Law': 'Se convirtió en ley',
    Vetoed: 'Vetado',
  },
  parties: {
    Democratic: 'Demócrata',
    Republican: 'Republicano',
    Independent: 'Independiente',
  },
  policyAreas: {
    'Agriculture and Food': 'Agricultura y alimentos',
    Animals: 'Animales',
    'Armed Forces and National Security': 'Fuerzas Armadas y seguridad nacional',
    'Arts, Culture, Religion': 'Artes, cultura y religión',
    'Civil Rights and Liberties, Minority Issues': 'Derechos civiles, libertades y minorías',
    Commerce: 'Comercio',
    Congress: 'Congreso',
    'Crime and Law Enforcement': 'Delitos y aplicación de la ley',
    'Economics and Public Finance': 'Economía y finanzas públicas',
    Education: 'Educación',
    'Emergency Management': 'Manejo de emergencias',
    Energy: 'Energía',
    'Environmental Protection': 'Protección ambiental',
    Families: 'Familias',
    'Finance and Financial Sector': 'Finanzas y sector financiero',
    'Foreign Trade and International Finance': 'Comercio exterior y finanzas internacionales',
    'Government Operations and Politics': 'Operaciones del gobierno y política',
    Health: 'Salud',
    'Housing and Community Development': 'Vivienda y desarrollo comunitario',
    Immigration: 'Inmigración',
    'International Affairs': 'Asuntos internacionales',
    'Labor and Employment': 'Trabajo y empleo',
    Law: 'Derecho',
    'Native Americans': 'Pueblos indígenas de EE. UU.',
    'Private Legislation': 'Legislación privada',
    'Public Lands and Natural Resources': 'Tierras públicas y recursos naturales',
    'Science, Technology, Communications': 'Ciencia, tecnología y comunicaciones',
    'Social Sciences and History': 'Ciencias sociales e historia',
    'Social Welfare': 'Asistencia social',
    'Sports and Recreation': 'Deportes y recreación',
    Taxation: 'Impuestos',
    'Transportation and Public Works': 'Transporte y obras públicas',
    'Water Resources Development': 'Recursos hídricos',
  },
  // Only the names that are written differently in Spanish.
  states: {
    Hawaii: 'Hawái',
    Louisiana: 'Luisiana',
    Michigan: 'Míchigan',
    Minnesota: 'Minesota',
    Mississippi: 'Misisipi',
    Missouri: 'Misuri',
    'New Hampshire': 'Nuevo Hampshire',
    'New Jersey': 'Nueva Jersey',
    'New Mexico': 'Nuevo México',
    'New York': 'Nueva York',
    'North Carolina': 'Carolina del Norte',
    'North Dakota': 'Dakota del Norte',
    Oregon: 'Oregón',
    Pennsylvania: 'Pensilvania',
    'South Carolina': 'Carolina del Sur',
    'South Dakota': 'Dakota del Sur',
    'West Virginia': 'Virginia Occidental',
    'District of Columbia': 'Distrito de Columbia',
    'American Samoa': 'Samoa Americana',
    'Northern Mariana Islands': 'Islas Marianas del Norte',
    'Virgin Islands': 'Islas Vírgenes de EE. UU.',
  },

  serverErrors: {
    "We couldn't find that address. Try the full street address with city and state.":
      'No encontramos esa dirección. Prueba con la dirección completa, con calle, ciudad y estado.',
    "We couldn't reach the Census Bureau's address lookup. Please try again in a minute.":
      'No pudimos acceder a la búsqueda de direcciones de la Oficina del Censo. Inténtalo de nuevo en un minuto.',
    'Please enter a full street address, city, and state.': 'Escribe la dirección completa: calle, ciudad y estado.',
    'Please sign in.': 'Inicia sesión.',
    'You can track up to 500 items.': 'Puedes seguir hasta 500 elementos.',
    'Something went wrong on our end.': 'Algo salió mal de nuestro lado.',
    'Not found': 'No encontrado',
    'Invalid item': 'Elemento no válido',
    'Invalid district': 'Distrito no válido',
    'Invalid state': 'Estado no válido',
    'Not allowed': 'No permitido',
  },

  bills: {
    congress: (n: number) => `${n}.º Congreso`,
    latestAction: 'Última acción',
    latestActionOn: (date: string) => `Última acción (${date})`,
  },

  home: {
    heroTitle: '¿Quién te representa en el Congreso?',
    heroText:
      'Escribe tu dirección para conocer a tu representante y a tus dos senadores, y sigue los proyectos de ley en los que trabajan, en lenguaje sencillo y con datos oficiales de Congress.gov.',
    sections: {
      legislation: {
        title: 'Legislación',
        text: 'Busca proyectos de ley desde {year} hasta hoy y ve en qué etapa está cada uno.',
        link: 'Ver proyectos de ley',
      },
      officials: {
        title: 'Funcionarios electos',
        text: 'Encuentra a tus senadores y a tu representante y ve los proyectos de ley que presentan.',
        link: 'Conoce a tus representantes',
      },
      learn: {
        title: 'Cómo funciona el Congreso',
        text: 'Guías en lenguaje sencillo sobre cómo un proyecto se convierte en ley, los tres poderes y términos comunes.',
        link: 'Empezar a aprender',
      },
    },
    latestTitle: 'Lo más reciente en el Congreso',
    seeAll: 'Ver todos los proyectos',
    loadingLatest: 'Cargando los proyectos de ley más recientes',
    latestError: 'No se pudieron cargar los proyectos más recientes en este momento. Inténtalo de nuevo en unos minutos.',
    noBills: 'Todavía no hay proyectos de ley cargados. Vuelve pronto.',
    followTitle: 'Sigue los proyectos de ley que te importan',
    followText: 'Crea una cuenta gratis para seguir proyectos y funcionarios en tu propio Panel.',
    followButton: 'Iniciar sesión o crear cuenta',
  },

  reps: {
    placeholder: 'Tu dirección, como 123 Main St, Sacramento, CA',
    addressLabel: 'Tu dirección residencial',
    button: 'Encontrar a mis representantes',
    privacy:
      'Escribe la dirección completa, con calle, ciudad y estado. Solo se envía a la Oficina del Censo de EE. UU. (U.S. Census Bureau) para encontrar tu distrito, y no la guardamos.',
    looking: 'Buscando tu distrito',
    zipHint:
      'El código postal (ZIP code) solo no basta, porque muchos códigos postales abarcan más de un distrito. Agrega la calle, la ciudad y el estado, como 123 Main St, Vacaville, CA.',
    searchFailed: 'La búsqueda no funcionó. Inténtalo de nuevo.',
    resultsFor: (place: string) => `Tus representantes en ${place}`,
    noMembers: 'Encontramos tu distrito, pero sus miembros todavía no se han cargado. Vuelve pronto.',
    saved: (dashboardLink: ReactNode): ReactNode => (
      <>Listo. Tus representantes ahora aparecen en tu {dashboardLink}.</>
    ),
    saveButton: 'Guardar en mi Panel',
    saveNote: 'Esto guarda tu estado y distrito, no tu dirección.',
    signInToSave: (signInLink: ReactNode): ReactNode => (
      <>{signInLink} para guardar a tus representantes en tu Panel.</>
    ),
    district: (state: string, district: number) => `${state}, distrito ${district}`,
    atLarge: (state: string) => `${state} (distrito único)`,
  },

  track: {
    signInToTrack: 'Inicia sesión para seguir',
    tracking: 'Siguiendo',
    track: 'Seguir',
  },

  legislation: {
    title: 'Legislación',
    intro:
      'Busca proyectos de ley por palabra clave o número (como "HR 1234") y filtra por cámara, estado del proyecto, Congreso, tema, autor o comité.',
    searchLabel: 'Buscar proyectos de ley',
    searchPlaceholder: 'Prueba health care, veterans o HR 1234',
    englishSearchNote:
      'Los proyectos de ley están en inglés, así que la búsqueda funciona con palabras en inglés, como "health" (salud) o "veterans" (veteranos). Los filtros de abajo funcionan en español.',
    chamber: 'Cámara',
    bothChambers: 'Ambas',
    status: 'Estado del proyecto',
    anyStatus: 'Cualquier estado',
    congress: 'Congreso',
    anyCongress: 'Cualquier Congreso',
    sortBy: 'Ordenar por',
    sortLatest: 'Última acción',
    sortIntroduced: 'Presentados recientemente',
    topic: 'Tema',
    anyTopic: 'Cualquier tema',
    sponsor: 'Autor',
    sponsorPlaceholder: 'Escribe un nombre',
    noSponsors: 'No se encontró ningún legislador',
    committee: 'Comité',
    anyCommittee: 'Cualquier comité',
    loadingBills: 'Cargando proyectos de ley',
    loadError: 'No se pudieron cargar los proyectos de ley en este momento. Inténtalo de nuevo más tarde.',
    noMatches: 'Ningún proyecto de ley coincide con esos filtros. Prueba con menos filtros u otras palabras.',
    noneYet: 'Todavía no se encontraron proyectos de ley.',
    olderBills: (year: string, link: ReactNode): ReactNode => (
      <>Policy Explained tiene proyectos de ley desde {year} hasta hoy. Para proyectos más antiguos, busca en {link}.</>
    ),
    olderBillsLink: 'Congress.gov',
    stillLoading:
      ' Los datos de autor y comité todavía se están agregando a los proyectos más antiguos, así que aparecerán más resultados en los próximos días.',
    count: (total: string, n: number, search: string) =>
      `${total} ${n === 1 ? 'proyecto de ley' : 'proyectos de ley'}${search ? ` para "${search}"` : ''}`,
  },

  bill: {
    loading: 'Cargando proyecto de ley',
    notFound: 'No encontramos ese proyecto de ley, o no se pudo cargar en este momento.',
    back: 'Volver a todos los proyectos',
    sponsor: 'Autor',
    cosponsors: 'Coautores',
    introduced: 'Presentado el',
    latestAction: 'Última acción',
    plainEnglish: 'En lenguaje sencillo',
    plainNote: "Escrito por IA a partir del resumen oficial de abajo, así que puede omitir detalles. Si hay diferencias, vale el resumen oficial.",
    plainLoading: "Escribiendo una versión en palabras sencillas…",
    sidesTitle: "Lo que dice cada parte",
    sidesNote: "Resumido por IA a partir del informe oficial del comité, en los términos de cada parte. Policy Explained no toma partido.",
    sidesLink: "Leer el informe del comité",
    officialSummary: 'Resumen oficial',
    writtenByCrs: 'Escrito por el Congressional Research Service (servicio de investigación del Congreso)',
    noSummary: 'Todavía no hay resumen oficial. Los resúmenes suelen publicarse unas semanas después de que se presenta el proyecto.',
    readFull: 'Leer el proyecto completo en Congress.gov (en inglés)',
    translating: 'Traduciendo este proyecto de ley al español...',
    machineNote:
      'El título, la última acción y el resumen de este proyecto se tradujeron automáticamente. La versión oficial es la que está en inglés.',
    showEnglish: 'Ver en inglés',
    showTranslation: 'Ver la traducción',
    limitNote:
      'Llegamos al límite diario de traducciones automáticas, así que este proyecto aparece en inglés por ahora. Inténtalo de nuevo más tarde.',
    errorNote: 'No se pudo traducir este proyecto en este momento, así que aparece en inglés. Inténtalo de nuevo más tarde.',
    summaryTooLong: 'Este resumen es demasiado largo para la traducción automática, así que aparece en inglés.',
    sourcesTitle: 'De dónde viene esta información',
    sourceData: 'Los datos del proyecto vienen de Congress.gov, el sitio web oficial de la legislación federal, administrado por la Biblioteca del Congreso.',
    sourceSummary: 'El resumen oficial lo escribe el Servicio de Investigación del Congreso (CRS), una oficina apartidista que trabaja para el Congreso.',
    aiNote: "Policy Explained usa inteligencia artificial (IA) para dos cosas: escribir una versión en palabras sencillas del resumen oficial de un proyecto de ley, que siempre se muestra junto al resumen oficial, y traducir las páginas a otros idiomas. El texto oficial en inglés es siempre la versión oficial.",
    lastUpdated: (date: string) => `Congress.gov actualizó este proyecto por última vez el ${date}.`,
  },

  officials: {
    title: 'Funcionarios electos',
    intro: 'Descubre quién te representa en Washington, en qué trabaja y cómo funciona cada cargo.',
    findTitle: 'Encuentra a tus representantes',
    learnMore: 'Más información',
    sections: {
      house: { title: 'Cámara de Representantes', text: '435 miembros con derecho a voto, uno por distrito.' },
      senate: { title: 'Senadores', text: 'Dos senadores por estado.' },
      president: { title: 'Presidencia', text: 'Dirige el Poder Ejecutivo y firma o veta proyectos de ley.' },
      vicePresident: { title: 'Vicepresidencia', text: 'Desempata las votaciones en el Senado.' },
      scotus: { title: 'Corte Suprema', text: 'Nueve jueces que deciden si las leyes respetan la Constitución.' },
    },
  },

  members: {
    house: {
      title: 'Cámara de Representantes',
      intro:
        'La Cámara tiene 435 miembros con derecho a voto, elegidos cada dos años, y cada uno representa un distrito. Encuentra el tuyo por estado.',
    },
    senate: {
      title: 'Senadores',
      intro: 'Cada estado tiene dos senadores, elegidos para mandatos de seis años. Encuentra los tuyos por estado.',
    },
    searchByName: 'Buscar por nombre',
    state: 'Estado',
    allStates: 'Todos los estados',
    party: 'Partido',
    allParties: 'Todos los partidos',
    loading: 'Cargando legisladores',
    loadError: 'No se pudieron cargar los miembros del Congreso en este momento. Inténtalo de nuevo más tarde.',
    noMatches: 'Ningún legislador coincide con esos filtros.',
    count: (n: number) => `${n} ${n === 1 ? 'legislador' : 'legisladores'}`,
    senatorFrom: (state: string) => `Senador(a) por ${state}`,
    repAtLarge: (state: string) => `Representante por ${state} (distrito único)`,
    repForDistrict: (state: string, district: number) => `Representante por ${state}, distrito ${district}`,
  },

  member: {
    loading: 'Cargando legislador',
    notFound: 'No encontramos a ese miembro del Congreso, o su página no se pudo cargar en este momento.',
    backToOfficials: 'Volver a funcionarios electos',
    backToSenators: 'Volver a todos los senadores',
    backToHouse: 'Volver a la Cámara',
    since: (year: string | number) => `En el Congreso desde ${year}`,
    notServing: 'Ya no ocupa el cargo',
    sponsored: 'Proyectos presentados',
    cosponsored: 'Proyectos como coautor',
    phone: 'Teléfono de la oficina en DC',
    office: 'Oficina en DC',
    website: 'Sitio web oficial',
    recentBills: 'Proyectos de ley presentados recientemente',
    noRecent: 'No se encontraron proyectos recientes.',
    showingRecent: 'Se muestran los 10 proyectos más recientes.',
  },

  offices: {
    president: {
      title: 'Presidencia',
      paragraphs: [
        'El Presidente dirige el Poder Ejecutivo, que pone en práctica las leyes que aprueba el Congreso. El Presidente se elige cada cuatro años y puede cumplir dos mandatos.',
        'Cuando el Congreso aprueba un proyecto de ley, el Presidente puede firmarlo para convertirlo en ley o vetarlo. El Congreso puede anular un veto con dos tercios de los votos en la Cámara y en el Senado.',
        'El Presidente también es el comandante en jefe de las Fuerzas Armadas, firma tratados con la aprobación del Senado y nombra a jueces federales, jueces de la Corte Suprema y miembros del gabinete.',
      ],
      linkLabel: 'Ve el gobierno actual en WhiteHouse.gov',
    },
    vicePresident: {
      title: 'Vicepresidencia',
      paragraphs: [
        'El Vicepresidente se elige en la misma fórmula que el Presidente y es el primero en la línea de sucesión si el Presidente ya no puede ejercer el cargo.',
        'El Vicepresidente también es el Presidente del Senado. No vota en la mayoría de los proyectos, pero emite el voto de desempate cuando el Senado queda empatado 50 a 50.',
      ],
      linkLabel: 'Ve el gobierno actual en WhiteHouse.gov',
    },
    scotus: {
      title: 'Corte Suprema',
      paragraphs: [
        'La Corte Suprema es el tribunal más alto del país. Tiene nueve jueces: un Presidente de la Corte (Chief Justice) y ocho jueces asociados.',
        'Los jueces son nombrados por el Presidente y confirmados por el Senado, y pueden ocupar el cargo de por vida.',
        'La Corte decide si las leyes y las acciones del gobierno respetan la Constitución. Sus decisiones aplican a todo el país y solo pueden cambiar por una decisión posterior o por una enmienda constitucional.',
      ],
      linkLabel: 'Ve a los jueces actuales en SupremeCourt.gov',
    },
  },

  dashboard: {
    title: 'Tu Panel',
    signedOutText: 'Inicia sesión para tener una lista de los proyectos de ley y los funcionarios electos que quieres seguir.',
    signedInAs: (who: string) => `Sesión iniciada como ${who}`,
    loadingTracked: 'Cargando lo que sigues',
    myReps: 'Mis representantes',
    districtLoadError: 'No se pudieron cargar tus representantes guardados. Actualiza la página.',
    removeError: 'No se pudo quitar. Inténtalo de nuevo.',
    changeAddress: 'Cambiar dirección',
    remove: 'Quitar',
    enterAddress: 'Escribe tu dirección y elige Guardar para tener a tus representantes aquí.',
    billsTracked: (n: number) => `Proyectos de ley que sigues (${n})`,
    noBills: (legislationLink: ReactNode): ReactNode => (
      <>Todavía no sigues ningún proyecto de ley. Abre un proyecto en {legislationLink} y elige Seguir.</>
    ),
    billLoadError: (id: string) => `No se pudieron cargar los detalles del proyecto ${id}.`,
    openIt: 'Abrir',
    officialsTracked: (n: number) => `Funcionarios que sigues (${n})`,
    noOfficials: (officialsLink: ReactNode): ReactNode => (
      <>Todavía no sigues a ningún funcionario. Encuentra a los tuyos en {officialsLink} y elige Seguir.</>
    ),
  },

  privacy: {
    title: 'Privacidad',
    updated: (date: string) => `Última actualización: ${date}`,
    intro: 'Policy Explained guarda la menor cantidad posible de información sobre usted. Esta página explica qué guarda el sitio, qué envía a otros servicios y qué puede borrar usted.',
    sections: [
      {
        title: 'Si solo navega',
        items: [
          'No necesita una cuenta para leer proyectos de ley, encontrar a sus representantes o usar las guías.',
          'El idioma que elija se guarda solo en su propio navegador, para que el sitio se abra en ese idioma la próxima vez.',
          'El sitio usa Google Analytics para Firebase para contar visitas y ver qué páginas se usan. Google recopila datos como las páginas que usted ve, su dispositivo y navegador y su zona aproximada, y usa cookies para distinguir las visitas.',
          'Las fuentes tipográficas se cargan desde Google Fonts y las fotos de los miembros del Congreso desde Congress.gov, así que esos servicios reciben la solicitud de su navegador.',
        ],
      },
      {
        title: 'Si busca su dirección',
        items: [
          'Nuestro servidor envía su dirección al buscador de direcciones de la Oficina del Censo de EE. UU. para encontrar su distrito. La Oficina del Censo ve la dirección, pero no sabe quién es usted.',
          'Policy Explained no guarda la dirección.',
        ],
      },
      {
        title: 'Si crea una cuenta',
        items: [
          'El inicio de sesión lo maneja Google Firebase, que guarda su correo electrónico, y su nombre si entra con Google. Su contraseña va directamente a Firebase y Policy Explained nunca la guarda.',
          'Policy Explained guarda el identificador de su cuenta junto con los proyectos y funcionarios que sigue.',
          'Si guarda su distrito en su Panel, solo se guardan el estado y el número de distrito, nunca su dirección.',
          'Puede quitar los elementos que sigue y su distrito guardado desde su Panel en cualquier momento. Para borrar su cuenta, envíe una solicitud en la página Reportar un problema.',
        ],
      },
      {
        title: 'Si reporta un error',
        items: [
          'Su reporte, la página a la que se refiere y su idioma se guardan hasta que se atiende el reporte, y luego se borran.',
          'Su correo se guarda solo si lo escribe, y solo se usa para responderle.',
          'Para limitar el spam, su conexión se guarda solo como un código cifrado que cambia cada día.',
        ],
      },
      {
        title: 'Traducciones',
        items: [
          'Cuando se traduce una página, solo se envía el texto público del proyecto de ley al servicio de inteligencia artificial de Cloudflare. No se envía nada sobre usted.',
        ],
      },
      {
        title: 'Lo que Policy Explained no hace',
        items: [
          'Policy Explained no vende su información y no tiene anuncios.',
          'El sitio funciona en Cloudflare, que maneja su conexión para mostrar las páginas, como cualquier servicio de alojamiento web.',
        ],
      },
    ],
  },

  login: {
    unavailable: 'El inicio de sesión no está disponible en este momento.',
    createTitle: 'Crear una cuenta',
    welcomeTitle: 'Te damos la bienvenida de nuevo',
    createText: 'Con una cuenta, puedes seguir proyectos de ley y funcionarios en tu Panel.',
    welcomeText: 'Inicia sesión para ver los proyectos de ley y los funcionarios que sigues.',
    email: 'Correo electrónico',
    password: 'Contraseña',
    forgot: '¿Olvidaste tu contraseña?',
    signUp: 'Crear cuenta',
    signIn: 'Iniciar sesión',
    or: 'o',
    google: 'Continuar con Google',
    haveAccount: '¿Ya tienes una cuenta?',
    noAccount: '¿Todavía no tienes una cuenta?',
    signInHere: 'Inicia sesión aquí',
    signUpHere: 'Créala aquí',
    typeEmailFirst: 'Escribe tu correo electrónico arriba y elige "¿Olvidaste tu contraseña?" otra vez.',
    resetSent: (email: string) => `Si hay una cuenta para ${email}, te enviamos un enlace para restablecer la contraseña.`,
    errors: {
      wrongPassword: 'Ese correo electrónico y esa contraseña no coinciden con ninguna cuenta.',
      emailInUse: 'Ya existe una cuenta con ese correo electrónico. Intenta iniciar sesión.',
      weakPassword: 'Usa una contraseña de al menos 6 caracteres.',
      invalidEmail: 'Escribe un correo electrónico válido.',
      popupClosed: 'La ventana de Google se cerró antes de terminar de iniciar sesión.',
      unauthorizedDomain: 'El inicio de sesión todavía no está configurado para esta dirección.',
      tooManyRequests: 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.',
    },
  },

  report: {
    button: 'Reportar un error',
    prompt: '¿Ve algo incorrecto en esta página?',
    title: 'Reportar un error',
    intro: 'Cuéntenos qué parece estar mal y, si puede, dónde vio la información correcta. Cada reporte se compara con la fuente oficial.',
    messageLabel: '¿Qué parece estar mal?',
    emailLabel: 'Su correo electrónico (opcional)',
    emailHelp: 'Solo si desea una respuesta. No se usa para nada más.',
    send: 'Enviar reporte',
    sending: 'Enviando',
    thanks: 'Gracias. Lo compararemos con la fuente oficial y lo corregiremos si está mal.',
    close: 'Cerrar',
    error: 'No se pudo enviar. Inténtelo de nuevo en unos minutos.',
    tooShort: 'Describa el problema en pocas palabras.',
    tooMany: 'Hoy se enviaron demasiados reportes desde aquí. Inténtelo de nuevo mañana.',
    badEmail: 'Ese correo no parece correcto. Revíselo o déjelo en blanco.',
    pageTitle: 'Reportar un problema',
    pageIntro: '¿Encontró un error, un enlace roto o algo difícil de entender? Avísenos.',
    correctionsTitle: 'Cómo se hacen las correcciones',
    correctionsText: 'Cada reporte se compara con la fuente oficial, y los errores de Policy Explained se corrigen lo antes posible. Los datos de los proyectos vienen directamente de Congress.gov, así que un error allí se corrige cuando Congress.gov actualiza su registro.',
    footer: 'Reportar un problema',
    aboutLink: '¿Encontró un error? Repórtelo',
  },

  comingSoon: {
    text: 'Esta sección estará disponible pronto.',
    meanwhile: (link: ReactNode): ReactNode => <>Mientras tanto, puedes ver la {link}.</>,
    currentLegislation: 'legislación actual',
  },

  about: {
    title: 'Acerca de Policy Explained',
    mission: 'Ampliar el acceso cívico para todos',
    missionText: 'Policy Explained hace que las leyes y las políticas públicas sean fáciles de encontrar y entender, para que cualquier persona que lo desee se sienta informada y con la confianza para participar.',
    sections: [
      { title: 'Qué puede hacer aquí', text: 'Consultar los proyectos de ley que está tratando el Congreso, saber quién lo representa con solo escribir su dirección, seguir proyectos y funcionarios en su propio Panel y aprender cómo funciona el Congreso, en 19 idiomas.' },
      { title: 'Independiente y apartidista', text: 'Policy Explained es un proyecto independiente. No tiene vínculos con ningún partido político, candidato, campaña ni agencia del gobierno, y no le dice qué pensar sobre un proyecto de ley. Hasta los colores evitan el rojo y el azul de los partidos.' },
      { title: 'De dónde viene la información', text: 'Los proyectos de ley y los miembros del Congreso vienen de Congress.gov, el sitio oficial administrado por la Biblioteca del Congreso. Los resúmenes oficiales los escribe el Servicio de Investigación del Congreso. La búsqueda por dirección usa la Oficina del Censo de EE. UU. Cada página de un proyecto enlaza a su registro oficial.' },
      { title: 'Cómo se usa la inteligencia artificial', text: "La IA escribe una versión en palabras sencillas del resumen oficial de cada proyecto de ley y resume lo que dice cada parte en los informes oficiales de los comités. Siempre se muestran junto al texto oficial y nunca agregan opiniones. La IA también traduce las páginas a otros idiomas. El texto en inglés es siempre la versión oficial, y cada página traducida de un proyecto de ley enlaza con la versión en inglés." },
      { title: 'Cómo se financia el sitio', text: 'Policy Explained se sostiene gracias a lectores en Patreon. El sitio no tiene anuncios.' },
    ],
    patreon: 'Apoye a Policy Explained en Patreon',
    learnMore: 'Vea cómo verificar una afirmación y nuestra lista de fuentes confiables',
  },

  notFound: {
    title: 'Página no encontrada',
    text: 'No encontramos esa página.',
    home: 'Ir a la página de inicio',
  },

  news: {
    title: "Noticias",
    intro: "Actualizaciones oficiales del Congreso y de agencias federales, de la más reciente a la más antigua: actividad en el pleno, nuevas leyes, estimaciones de costos, informes de supervisión e investigaciones. Cada titular se abre en el sitio oficial.",
    source: "Fuente",
    allSources: "Todas las fuentes",
    loading: "Cargando noticias",
    error: "No se pudieron cargar las noticias. Inténtalo de nuevo más tarde.",
    empty: "Todavía no hay titulares. El sitio revisa cada fuente aproximadamente una vez por hora.",
    more: "Mostrar más",
    englishNote: "Los titulares se muestran en inglés, tal como los publican las fuentes oficiales.",
    inTheNews: "En las noticias",
  },

  assistant: {
    button: "Haz una pregunta",
    title: "Haz una pregunta",
    intro: "Pregunta sobre un proyecto de ley o sobre cómo funciona el Congreso. Cada respuesta enlaza sus fuentes oficiales. Sin opiniones ni consejos de voto.",
    placeholder: "Escribe tu pregunta",
    send: "Enviar",
    close: "Cerrar",
    thinking: "Buscando…",
    sources: "Fuentes",
    openHere: "Abrir en este sitio",
    decline: "Solo comparto hechos con fuentes, así que no doy opiniones, predicciones ni consejos de voto. Puedo explicar qué dice un proyecto de ley, en qué etapa está o cómo funciona el Congreso.",
    offTopic: "Puedo responder preguntas sobre proyectos de ley, el Congreso y cómo funciona el gobierno de los Estados Unidos.",
    notFound: "No encontré eso en mis fuentes, así que no voy a adivinar. Intenta buscar proyectos de ley o preguntar de otra forma.",
    billsOnly: "No pude responder eso con fuentes oficiales, pero estos proyectos de ley coinciden con tu pregunta:",
    resting: (time: string) => `Estoy en pausa hasta las ${time}, cuando se renueva el uso gratuito diario. Puedes seguir buscando proyectos de ley.`,
    slowDown: "Son muchas preguntas a la vez. Espera un minuto y vuelve a intentarlo.",
    error: "Algo salió mal. Inténtalo de nuevo en un minuto.",
    tooLong: "Escribe una pregunta de menos de 500 caracteres.",
    searchLink: "Buscar proyectos de ley",
    checkNote: "Las respuestas pueden tener errores, así que revisa las fuentes.",
  },
  learn: {
    title: 'Cómo funciona el Congreso',
    intro: 'Guías cortas, en lenguaje sencillo, sobre cómo se hacen las leyes federales y quién las hace.',
    onThisPage: 'En esta página',
    nav: {
      check: 'Cómo verificar una afirmación',
      sources: 'Fuentes confiables',
      steps: 'Cómo un proyecto se convierte en ley',
      branches: 'Los tres poderes',
      types: 'Tipos de proyecto',
      statuses: 'Qué significa cada estado',
      faq: 'Preguntas frecuentes',
      glossary: 'Glosario',
    },
    stepsTitle: 'Cómo un proyecto se convierte en ley',
    steps: [
      {
        title: 'Un legislador presenta el proyecto',
        text: 'Solo un miembro del Congreso puede presentar un proyecto de ley. Quien lo presenta es el autor (sponsor), y quienes lo apoyan formalmente son coautores (cosponsors). Los proyectos que suben impuestos deben empezar en la Cámara.',
      },
      {
        title: 'Un comité lo revisa',
        text: 'El proyecto va al comité que se encarga del tema. El comité puede hacer audiencias, cambiar el texto en una reunión llamada markup y votar para enviarlo al pleno. La mayoría de los proyectos no pasa de esta etapa.',
      },
      {
        title: 'El pleno vota',
        text: 'Si el comité aprueba enviarlo, el pleno de la Cámara o del Senado puede debatir, modificar y votar el proyecto. En el Senado, terminar el debate de la mayoría de los proyectos requiere 60 votos.',
      },
      {
        title: 'La otra cámara hace lo mismo',
        text: 'Un proyecto aprobado en una cámara pasa a la otra, que puede aprobarlo tal como está, modificarlo o dejarlo de lado.',
      },
      {
        title: 'Las dos cámaras aprueban el mismo texto',
        text: 'La Cámara y el Senado tienen que aprobar exactamente las mismas palabras. Si sus versiones son distintas, llegan a un acuerdo intercambiando cambios o mediante un comité de conferencia.',
      },
      {
        title: 'El Presidente decide',
        text: 'El Presidente puede firmar el proyecto para convertirlo en ley o vetarlo. El Congreso puede anular un veto con dos tercios de los votos en ambas cámaras. Si el Presidente no hace nada en 10 días (sin contar los domingos) mientras el Congreso está en sesión, el proyecto se convierte en ley sin firma. Si el Congreso cerró su sesión en ese plazo, el proyecto muere, lo que se llama veto de bolsillo (pocket veto).',
      },
    ],
    fullDetails: (link: ReactNode): ReactNode => <>Para todos los detalles, consulta las {link}.</>,
    fullDetailsLink: 'guías sobre el proceso legislativo en Congress.gov (en inglés)',
    branchesTitle: 'Los tres poderes del gobierno',
    branchesIntro: 'La Constitución divide el poder federal en tres partes, para que cada poder pueda controlar a los demás.',
    who: 'Quién:',
    whatItDoes: 'Qué hace:',
    branches: [
      {
        name: 'Poder Legislativo',
        who: 'El Congreso: el Senado (100 senadores, 2 por estado, mandatos de 6 años) y la Cámara de Representantes (435 miembros con derecho a voto, elegidos por distrito, mandatos de 2 años, además de 6 miembros sin derecho a voto).',
        does: 'Escribe y aprueba leyes, fija el presupuesto federal, confirma muchos nombramientos del Presidente (el Senado) y puede iniciar un juicio político (impeachment) y destituir a funcionarios federales.',
      },
      {
        name: 'Poder Ejecutivo',
        who: 'El Presidente, el Vicepresidente, el gabinete y las agencias federales.',
        does: 'Pone en práctica y hace cumplir las leyes, dirige las Fuerzas Armadas, firma tratados con la aprobación del Senado y puede firmar o vetar proyectos de ley. El Vicepresidente también preside el Senado y desempata sus votaciones.',
      },
      {
        name: 'Poder Judicial',
        who: 'La Corte Suprema (9 jueces nombrados de por vida) y los tribunales federales inferiores.',
        does: 'Resuelve casos sobre la ley federal y la Constitución, y puede anular leyes o actos que violen la Constitución.',
      },
    ],
    typesTitle: 'Cómo leer el número de un proyecto',
    typesIntro:
      'Las letras antes del número indican dónde empezó el proyecto y qué tipo de propuesta es. HR 1234 es el proyecto número 1234 de la Cámara.',
    types: [
      { code: 'H.R. / S.', text: 'Un proyecto de ley que empieza en la Cámara (H.R.) o en el Senado (S.). Si ambas cámaras lo aprueban y el Presidente lo firma, se convierte en ley.' },
      { code: 'H.J.Res. / S.J.Res.', text: 'Una resolución conjunta. Funciona como un proyecto de ley y puede convertirse en ley. También es la forma en que el Congreso propone enmiendas a la Constitución, que van a los estados en lugar de al Presidente.' },
      { code: 'H.Con.Res. / S.Con.Res.', text: 'Una resolución concurrente. Ambas cámaras la aprueban, pero no va al Presidente y no es ley. Se usa, por ejemplo, para el plan del presupuesto o para reglas comunes a las dos cámaras.' },
      { code: 'H.Res. / S.Res.', text: 'Una resolución simple. Solo vota una cámara. Se usa para las reglas de esa cámara o para expresar una opinión.' },
    ],
    statusesTitle: 'Qué significa cada estado en este sitio',
    statuses: [
      { name: 'Presentado', text: 'El proyecto se registró y está a la espera de que avance.' },
      { name: 'En comité', text: 'Un comité está revisando el proyecto.' },
      { name: 'Aprobado en la Cámara / Aprobado en el Senado', text: 'Una cámara aprobó el proyecto, y ahora necesita la otra.' },
      { name: 'Enviado al Presidente', text: 'Ambas cámaras aprobaron el mismo texto, y está a la espera del Presidente.' },
      { name: 'Se convirtió en ley', text: 'El proyecto se firmó, o se convirtió en ley sin firma o porque se anuló un veto.' },
      { name: 'Vetado', text: 'El Presidente rechazó el proyecto. El Congreso todavía puede intentar anular el veto.' },
    ],
    statusesNote:
      'Determinamos el estado a partir de la última acción oficial de cada proyecto, así que la página del proyecto en Congress.gov tiene la última palabra.',
    checkTitle: 'Cómo verificar una afirmación',
    checkIntro: 'Antes de compartir una afirmación sobre un proyecto de ley, una ley o un político, tómate un minuto para verificarla. Los verificadores de datos profesionales no juzgan una fuente por su apariencia. Abren pestañas nuevas y ven qué dicen otras fuentes confiables. Esto se llama lectura lateral.',
    checks: [
      { title: 'Haz una pausa', text: 'Si una afirmación te enoja, te asusta o te emociona, ve más despacio. Las emociones fuertes son el momento en que se comparten afirmaciones falsas sin revisarlas.' },
      { title: 'Averigua quién está detrás', text: 'Busca en una pestaña nueva el nombre de la persona, el grupo o el sitio web y mira qué dicen otros sobre ellos. La página “Quiénes somos” del propio sitio no basta.' },
      { title: 'Busca una verificación', text: 'Busca la afirmación junto con las palabras “fact check” o “verificación”. Puede que alguien ya la haya verificado.' },
      { title: 'Busca mejor cobertura', text: 'Fíjate si varios medios o expertos confiables informan lo mismo.' },
      { title: 'Ve a la fuente original', text: 'Lee el proyecto de ley en Congress.gov, el registro real de la votación, o la cita o el video completos, no solo el resumen de otra persona.' },
      { title: 'Revisa las pruebas', text: 'Pregúntate qué datos respaldan la afirmación. Para costos y resultados, busca cifras oficiales de fuentes como la Oficina de Presupuesto del Congreso o la Oficina de Rendición de Cuentas del Gobierno.' },
      { title: 'Revisa la fecha y el contexto', text: 'Las noticias y fotos viejas suelen volver a circular como si fueran nuevas.' },
      { title: 'Lee más allá del titular', text: 'Los titulares se escriben para atraer clics. Los detalles a menudo cuentan otra historia.' },
      { title: 'Busca de nuevo con otras palabras', text: 'Si lo que encontraste no lo aclara, vuelve a buscar usando lo que acabas de aprender.' },
    ],
    checkWarning: 'La apariencia o la dirección de un sitio no son prueba. Una dirección .gov indica que la publicó una oficina del gobierno, no que sea neutral. Cualquiera puede obtener una dirección .org, y una página .edu puede ser la página personal de alguien y no de la universidad.',
    methodsCredit: 'Estos pasos vienen de métodos conocidos para verificar información: SIFT de Mike Caulfield, Civic Online Reasoning del Digital Inquiry Group y el News Literacy Project.',
    sourcesTitle: 'Fuentes confiables',
    sourcesIntro: 'Estos sitios los administra el gobierno federal u organizaciones independientes y no partidistas. Son buenos lugares para verificar datos por tu cuenta. Cada enlace se abre en una pestaña nueva. Casi todos están en inglés.',
    govTitle: 'Fuentes oficiales del gobierno',
    checkersTitle: 'Verificadores de datos y lecciones',
    sourcesNote: 'Ninguna fuente es perfecta. Comparar varias es la mejor manera de ver el panorama completo.',
    newTab: '(se abre en una pestaña nueva)',
    sources: {
      loc: { name: 'Library of Congress', text: 'La biblioteca nacional, que también administra Congress.gov y los informes del CRS. Busca en sus documentos históricos, fotos y mapas, o pide ayuda a un bibliotecario.' },
      lawGuides: { name: 'Guías de investigación de la Biblioteca Jurídica del Congreso', text: 'Puntos de partida para investigar leyes, desde rastrear la historia de un proyecto de ley hasta encontrar leyes estatales.' },
      congress: { name: 'Congress.gov', text: 'El sitio oficial de los proyectos de ley federales. Lee el texto completo, mira quién lo patrocina y sigue en qué etapa está.' },
      crs: { name: 'CRS Reports', text: 'Explicaciones sencillas sobre temas de política pública, escritas para los miembros del Congreso por el Servicio de Investigación del Congreso.' },
      cbo: { name: 'Congressional Budget Office (CBO)', text: 'Estimaciones no partidistas de lo que costaría un proyecto de ley.' },
      gao: { name: 'Government Accountability Office (GAO)', text: 'Informes sobre si los programas del gobierno funcionan y cómo se gasta el dinero federal.' },
      govinfo: { name: 'GovInfo', text: 'Copias oficiales de las leyes federales, el Congressional Record y el Federal Register.' },
      scotus: { name: 'Fallos de la Corte Suprema', text: 'Los fallos completos de la Corte, en sus propias palabras.' },
      factcheck: { name: 'FactCheck.org', text: 'Verifica afirmaciones de políticos de ambos partidos. Lo dirige el Annenberg Public Policy Center de la Universidad de Pensilvania.' },
      ap: { name: 'AP Fact Check', text: 'The Associated Press verifica afirmaciones que circulan en las noticias.' },
      nlp: { name: 'News Literacy Project', text: 'Lecciones y cuestionarios gratis para detectar información falsa, para todas las edades.' },
    },
    faqTitle: 'Preguntas frecuentes',
    faq: {
      whoQ: '¿Quién me representa en el Congreso?',
      whoA: (home: ReactNode, officials: ReactNode): ReactNode => (
        <>
          Todos los estados tienen dos senadores y al menos un representante. Escribe tu dirección en Encontrar a mis
          representantes en nuestra {home} o en la página {officials} para ver a tu representante y a tus dos senadores.
        </>
      ),
      homePage: 'página de inicio',
      officialsPage: 'Funcionarios electos',
      contactQ: '¿Cómo me comunico con mis senadores o mi representante?',
      contactA: (link: ReactNode): ReactNode => (
        <>
          La página de cada funcionario aquí muestra su teléfono y su sitio web cuando Congress.gov tiene esa
          información. El Senado también tiene una {link}.
        </>
      ),
      contactLink: 'lista de contactos de todos los senadores (en inglés)',
      whyQ: '¿Por qué tantos proyectos de ley nunca avanzan?',
      whyIntro: 'Se presentan miles de proyectos en cada Congreso, y solo una pequeña parte se convierte en ley.',
      whyReasons: [
        'Casi todos los proyectos van a un comité, y los comités eligen cuáles tendrán audiencias y votaciones, así que la mayoría se queda ahí.',
        'Algunos responden a un problema local o a una petición de los votantes.',
        'Algunos muestran la postura de un legislador o dejan constancia de una prioridad.',
        'Algunos van sumando coautores con el tiempo, a menudo a lo largo de varios Congresos.',
        'Algunos están pensados para incluirse después en un proyecto más grande, como el proyecto anual de defensa o un proyecto de presupuesto.',
        'Algunos son proyectos gemelos: una versión igual en la otra cámara, para que los dos avancen juntos.',
      ],
      sourceQ: '¿De dónde viene esta información?',
      sourceA:
        'Los datos de proyectos y legisladores vienen de la API oficial de Congress.gov, que mantiene la Biblioteca del Congreso. Nuestra copia se actualiza cada hora, así que las acciones más recientes pueden tardar un poco en aparecer.',
      sidesQ: '¿Policy Explained toma partido?',
      sidesA:
        'No. El objetivo es explicar qué dicen los proyectos de ley y en qué etapa están, no decirte qué pensar de ellos.',
      languageQ: '¿Puedo leer este sitio en otro idioma?',
      languageA:
        'Sí. Elige un idioma en el menú de la parte superior de cualquier página. Los menús y las guías se traducen con anticipación. Los títulos y resúmenes de los proyectos de ley se traducen automáticamente la primera vez que alguien los abre, por eso el texto oficial en inglés en Congress.gov siempre tiene la última palabra.',
    },
    glossaryTitle: 'Glosario',
    glossary: [
      { term: 'Enmienda (Amendment)', text: 'Un cambio propuesto al texto de un proyecto, o un cambio a la Constitución.' },
      { term: 'Asignaciones (Appropriations)', text: 'Proyectos que fijan cuánto dinero pueden gastar de verdad los programas federales cada año.' },
      { term: 'Autorización (Authorization)', text: 'Una ley que crea o mantiene un programa y dice cuánto puede recibir. El dinero en sí viene de las asignaciones.' },
      { term: 'Cierre del debate (Cloture)', text: 'Una votación en el Senado para terminar el debate. En la mayoría de los proyectos requiere 60 votos.' },
      { term: 'Comité (Committee)', text: 'Un grupo más pequeño de legisladores que estudia proyectos sobre un tema, como agricultura o las Fuerzas Armadas.' },
      { term: 'Congreso numerado (Congress)', text: 'Cada Congreso dura dos años. Por ejemplo, el 119.º Congreso va de enero de 2025 a enero de 2027. Los proyectos que no se aprueban antes de que termine un Congreso deben presentarse de nuevo.' },
      { term: 'Coautor (Cosponsor)', text: 'Un legislador que apoya formalmente un proyecto que presentó otra persona.' },
      { term: 'Obstruccionismo (Filibuster)', text: 'El uso de las reglas de debate largo del Senado para retrasar o bloquear una votación.' },
      { term: 'Markup', text: 'La reunión del comité en la que los legisladores cambian el texto de un proyecto antes de votarlo.' },
      { term: 'Anulación del veto (Override)', text: 'Aprobar un proyecto a pesar de un veto, lo que requiere dos tercios de los votos en ambas cámaras.' },
      { term: 'Veto de bolsillo (Pocket veto)', text: 'Cuando un proyecto muere porque el Presidente no lo firma y el Congreso ya cerró su sesión.' },
      { term: 'Ley pública (Public law)', text: 'Un proyecto que se convirtió en ley. Recibe un número como P.L. 119-1.' },
      { term: 'Quórum (Quorum)', text: 'El número mínimo de legisladores que deben estar presentes para sesionar.' },
      { term: 'Reconciliación (Reconciliation)', text: 'Un proceso presupuestario que permite aprobar algunos proyectos de impuestos y gastos en el Senado por mayoría simple y con debate limitado.' },
      { term: 'Autor (Sponsor)', text: 'El legislador que presenta un proyecto.' },
      { term: 'Veto', text: 'El rechazo de un proyecto por parte del Presidente.' },
    ],
  },
};

export default es;
