import { ReactNode } from 'react';
import type { Messages } from './en';

// Português do Brasil. Must have exactly the same entries as en.tsx.
// Glossary terms keep the English word in parentheses, because bill titles
// and official summaries on Congress.gov use the English terms.

const ptBR: Messages = {
  locale: 'pt-BR',

  common: {
    loading: 'Carregando',
    clearAll: 'Limpar tudo',
    search: 'Buscar',
    signIn: 'Entrar',
    signOut: 'Sair',
    dashboard: 'Painel',
    cancel: 'Cancelar',
    go: 'Ir',
    tryAgainError: 'Algo deu errado. Tente novamente.',
    saveError: 'Não foi possível salvar. Tente novamente.',
  },

  language: {
    label: 'Idioma',
    choose: 'Escolher idioma',
  },

  header: {
    openMenu: 'Abrir menu',
    homeLabel: 'Página inicial do Policy Explained',
    searchPlaceholder: 'Buscar projetos de lei...',
    searchShort: 'Buscar', // shorter hint for phones
    searchLabel: 'Buscar projetos de lei',
  },

  nav: {
    home: 'Início',
    dashboard: 'Painel',
    legislation: 'Legislação',
    news: "Notícias",
    electedOfficials: 'Autoridades eleitas',
    allOfficials: 'Todas as autoridades',
    house: 'Câmara dos Representantes',
    senators: 'Senadores',
    president: 'Presidente',
    vicePresident: 'Vice-presidente',
    scotus: 'Suprema Corte',
    educationalResources: 'Recursos educativos',
    interactiveMap: 'Mapa interativo',
    about: 'Sobre',
  },

  footer: {
    label: 'Rodapé',
    patreon: 'Apoie no Patreon',
    dataSource: 'As informações dos projetos de lei vêm da API oficial do Congress.gov.',
    privacy: 'Privacidade',
  },

  chambers: {
    House: 'Câmara',
    Senate: 'Senado',
    Joint: 'Conjunta',
  },
  statuses: {
    Introduced: 'Apresentado',
    'In Committee': 'Em comissão',
    'Passed House': 'Aprovado na Câmara',
    'Passed Senate': 'Aprovado no Senado',
    'Sent to President': 'Enviado ao Presidente',
    'Became Law': 'Virou lei',
    Vetoed: 'Vetado',
  },
  parties: {
    Democratic: 'Democrata',
    Republican: 'Republicano',
    Independent: 'Independente',
  },
  policyAreas: {
    'Agriculture and Food': 'Agricultura e alimentação',
    Animals: 'Animais',
    'Armed Forces and National Security': 'Forças Armadas e segurança nacional',
    'Arts, Culture, Religion': 'Artes, cultura e religião',
    'Civil Rights and Liberties, Minority Issues': 'Direitos civis, liberdades e minorias',
    Commerce: 'Comércio',
    Congress: 'Congresso',
    'Crime and Law Enforcement': 'Crime e segurança pública',
    'Economics and Public Finance': 'Economia e finanças públicas',
    Education: 'Educação',
    'Emergency Management': 'Gestão de emergências',
    Energy: 'Energia',
    'Environmental Protection': 'Proteção ambiental',
    Families: 'Famílias',
    'Finance and Financial Sector': 'Finanças e setor financeiro',
    'Foreign Trade and International Finance': 'Comércio exterior e finanças internacionais',
    'Government Operations and Politics': 'Funcionamento do governo e política',
    Health: 'Saúde',
    'Housing and Community Development': 'Moradia e desenvolvimento comunitário',
    Immigration: 'Imigração',
    'International Affairs': 'Relações internacionais',
    'Labor and Employment': 'Trabalho e emprego',
    Law: 'Direito',
    'Native Americans': 'Povos indígenas dos EUA',
    'Private Legislation': 'Legislação privada',
    'Public Lands and Natural Resources': 'Terras públicas e recursos naturais',
    'Science, Technology, Communications': 'Ciência, tecnologia e comunicações',
    'Social Sciences and History': 'Ciências sociais e história',
    'Social Welfare': 'Assistência social',
    'Sports and Recreation': 'Esportes e lazer',
    Taxation: 'Impostos',
    'Transportation and Public Works': 'Transporte e obras públicas',
    'Water Resources Development': 'Recursos hídricos',
  },
  // Only the names that are written differently in Portuguese.
  states: {
    Alaska: 'Alasca',
    California: 'Califórnia',
    Florida: 'Flórida',
    Georgia: 'Geórgia',
    Hawaii: 'Havaí',
    Louisiana: 'Luisiana',
    'New Hampshire': 'Nova Hampshire',
    'New Jersey': 'Nova Jersey',
    'New Mexico': 'Novo México',
    'New York': 'Nova York',
    'North Carolina': 'Carolina do Norte',
    'North Dakota': 'Dakota do Norte',
    Pennsylvania: 'Pensilvânia',
    'South Carolina': 'Carolina do Sul',
    'South Dakota': 'Dakota do Sul',
    Virginia: 'Virgínia',
    'West Virginia': 'Virgínia Ocidental',
    'District of Columbia': 'Distrito de Columbia',
    'Puerto Rico': 'Porto Rico',
    'American Samoa': 'Samoa Americana',
    'Northern Mariana Islands': 'Ilhas Marianas do Norte',
    'Virgin Islands': 'Ilhas Virgens Americanas',
  },

  serverErrors: {
    "We couldn't find that address. Try the full street address with city and state.":
      'Não encontramos esse endereço. Tente o endereço completo, com rua, cidade e estado.',
    "We couldn't reach the Census Bureau's address lookup. Please try again in a minute.":
      'Não conseguimos acessar a busca de endereços do Census Bureau. Tente novamente em um minuto.',
    'Please enter a full street address, city, and state.': 'Digite o endereço completo: rua, cidade e estado.',
    'Please sign in.': 'Entre na sua conta.',
    'You can track up to 500 items.': 'Você pode acompanhar até 500 itens.',
    'Something went wrong on our end.': 'Algo deu errado do nosso lado.',
    'Not found': 'Não encontrado',
    'Invalid item': 'Item inválido',
    'Invalid district': 'Distrito inválido',
    'Invalid state': 'Estado inválido',
    'Not allowed': 'Não permitido',
  },

  bills: {
    congress: (n: number) => `${n}º Congresso`,
    latestAction: 'Última ação',
    latestActionOn: (date: string) => `Última ação (${date})`,
  },

  home: {
    heroTitle: 'Quem representa você no Congresso?',
    heroText:
      'Digite seu endereço para conhecer seu deputado e seus dois senadores e acompanhar os projetos de lei em que eles estão trabalhando, em linguagem simples e com dados oficiais do Congress.gov.',
    sections: {
      legislation: {
        title: 'Legislação',
        text: 'Pesquise projetos de lei de {year} até hoje e veja em que etapa cada um está.',
        link: 'Ver projetos de lei',
      },
      officials: {
        title: 'Autoridades eleitas',
        text: 'Encontre seus senadores e seu deputado e veja os projetos de lei que eles apresentam.',
        link: 'Conheça seus representantes',
      },
      learn: {
        title: 'Como o Congresso funciona',
        text: 'Guias em linguagem simples sobre como um projeto vira lei, os três poderes e termos comuns.',
        link: 'Começar a aprender',
      },
    },
    latestTitle: 'Últimas atividades no Congresso',
    seeAll: 'Ver todos os projetos',
    loadingLatest: 'Carregando os projetos de lei mais recentes',
    latestError: 'Não foi possível carregar os projetos mais recentes agora. Tente novamente em alguns minutos.',
    noBills: 'Ainda não há projetos de lei carregados. Volte em breve.',
    followTitle: 'Acompanhe os projetos de lei que importam para você',
    followText: 'Crie uma conta gratuita para acompanhar projetos e autoridades no seu próprio Painel.',
    followButton: 'Entrar ou criar conta',
  },

  reps: {
    placeholder: 'Seu endereço, como 123 Main St, Sacramento, CA',
    addressLabel: 'Seu endereço residencial',
    button: 'Encontrar meus representantes',
    privacy:
      'Digite o endereço completo, com rua, cidade e estado. Ele é enviado ao U.S. Census Bureau apenas para encontrar seu distrito, e nós não o guardamos.',
    looking: 'Buscando seu distrito',
    zipHint:
      'Só o CEP (ZIP code) não basta, porque muitos CEPs ficam em mais de um distrito. Acrescente a rua, a cidade e o estado, como 123 Main St, Vacaville, CA.',
    searchFailed: 'A busca não funcionou. Tente novamente.',
    resultsFor: (place: string) => `Seus representantes em ${place}`,
    noMembers: 'Encontramos seu distrito, mas os membros dele ainda não foram carregados. Volte em breve.',
    saved: (dashboardLink: ReactNode): ReactNode => (
      <>Pronto. Seus representantes agora aparecem no seu {dashboardLink}.</>
    ),
    saveButton: 'Salvar no meu Painel',
    saveNote: 'Isso salva seu estado e distrito, não o seu endereço.',
    signInToSave: (signInLink: ReactNode): ReactNode => (
      <>{signInLink} para salvar seus representantes no seu Painel.</>
    ),
    district: (state: string, district: number) => `${state}, distrito ${district}`,
    atLarge: (state: string) => `${state} (distrito único)`,
  },

  track: {
    signInToTrack: 'Entre para acompanhar',
    tracking: 'Acompanhando',
    track: 'Acompanhar',
  },

  legislation: {
    title: 'Legislação',
    intro:
      'Pesquise projetos de lei por palavra-chave ou número (como "HR 1234") e filtre por casa legislativa, situação, Congresso, tema, autor ou comissão.',
    searchLabel: 'Buscar projetos de lei',
    searchPlaceholder: 'Tente health care, veterans ou HR 1234',
    englishSearchNote:
      'Os projetos de lei estão em inglês, então a busca funciona com palavras em inglês, como "health" (saúde) ou "veterans" (veteranos). Os filtros abaixo funcionam em português.',
    chamber: 'Casa',
    bothChambers: 'Ambas',
    status: 'Situação',
    anyStatus: 'Qualquer situação',
    congress: 'Congresso',
    anyCongress: 'Qualquer Congresso',
    sortBy: 'Ordenar por',
    sortLatest: 'Última ação',
    sortIntroduced: 'Apresentados recentemente',
    topic: 'Tema',
    anyTopic: 'Qualquer tema',
    sponsor: 'Autor',
    sponsorPlaceholder: 'Digite um nome',
    noSponsors: 'Nenhum parlamentar encontrado',
    committee: 'Comissão',
    anyCommittee: 'Qualquer comissão',
    loadingBills: 'Carregando projetos de lei',
    loadError: 'Não foi possível carregar os projetos de lei agora. Tente novamente mais tarde.',
    noMatches: 'Nenhum projeto de lei corresponde a esses filtros. Tente usar menos filtros ou outras palavras.',
    noneYet: 'Nenhum projeto de lei encontrado ainda.',
    olderBills: (year: string, link: ReactNode): ReactNode => (
      <>O Policy Explained tem projetos de lei de {year} até hoje. Para projetos mais antigos, pesquise no {link}.</>
    ),
    olderBillsLink: 'Congress.gov',
    stillLoading:
      ' Os dados de autor e comissão ainda estão sendo adicionados aos projetos mais antigos, então mais resultados vão aparecer nos próximos dias.',
    count: (total: string, n: number, search: string) =>
      `${total} ${n === 1 ? 'projeto de lei' : 'projetos de lei'}${search ? ` para "${search}"` : ''}`,
  },

  bill: {
    loading: 'Carregando projeto de lei',
    notFound: 'Não encontramos esse projeto de lei, ou ele não pôde ser carregado agora.',
    back: 'Voltar para todos os projetos',
    sponsor: 'Autor',
    cosponsors: 'Coautores',
    introduced: 'Apresentado em',
    latestAction: 'Última ação',
    plainEnglish: 'Em linguagem simples',
    plainNote: "Escrito por IA a partir do resumo oficial abaixo, por isso pode deixar de fora alguns detalhes. Se houver diferença, vale o resumo oficial.",
    plainLoading: "Escrevendo uma versão em linguagem simples…",
    sidesTitle: "O que cada lado diz",
    sidesNote: "Resumido por IA a partir do relatório oficial da comissão, nos termos de cada lado. O Policy Explained não toma partido.",
    sidesLink: "Ler o relatório da comissão",
    officialSummary: 'Resumo oficial',
    writtenByCrs: 'Escrito pelo Congressional Research Service (serviço de pesquisa do Congresso)',
    noSummary: 'Ainda não há resumo oficial. Os resumos costumam ser publicados algumas semanas depois que o projeto é apresentado.',
    readFull: 'Ler o projeto completo no Congress.gov (em inglês)',
    translating: 'Traduzindo este projeto de lei para o português...',
    machineNote:
      'O título, a última ação e o resumo deste projeto foram traduzidos automaticamente. A versão oficial é a em inglês.',
    showEnglish: 'Ver em inglês',
    showTranslation: 'Ver a tradução',
    limitNote:
      'Atingimos o limite diário de traduções automáticas, então este projeto aparece em inglês por enquanto. Tente novamente mais tarde.',
    errorNote: 'Não foi possível traduzir este projeto agora, então ele aparece em inglês. Tente novamente mais tarde.',
    summaryTooLong: 'Este resumo é longo demais para a tradução automática, então aparece em inglês.',
    sourcesTitle: 'De onde vêm estas informações',
    sourceData: 'Os dados do projeto vêm do Congress.gov, o site oficial da legislação federal, mantido pela Biblioteca do Congresso.',
    sourceSummary: 'O resumo oficial é escrito pelo Serviço de Pesquisa do Congresso (CRS), um órgão apartidário que trabalha para o Congresso.',
    aiNote: "O Policy Explained usa inteligência artificial (IA) para duas coisas: escrever uma versão em linguagem simples do resumo oficial de um projeto de lei, sempre mostrada junto com o resumo oficial, e traduzir as páginas para outros idiomas. O texto oficial em inglês é sempre a versão oficial.",
    lastUpdated: (date: string) => `O Congress.gov atualizou este projeto pela última vez em ${date}.`,
  },

  officials: {
    title: 'Autoridades eleitas',
    intro: 'Descubra quem representa você em Washington, no que essas pessoas estão trabalhando e como cada cargo funciona.',
    findTitle: 'Encontre seus representantes',
    learnMore: 'Saiba mais',
    sections: {
      house: { title: 'Câmara dos Representantes', text: '435 membros com direito a voto, um por distrito.' },
      senate: { title: 'Senadores', text: 'Dois senadores por estado.' },
      president: { title: 'Presidência', text: 'Comanda o Poder Executivo e sanciona ou veta projetos de lei.' },
      vicePresident: { title: 'Vice-presidência', text: 'Desempata votações no Senado.' },
      scotus: { title: 'Suprema Corte', text: 'Nove juízes que decidem se as leis respeitam a Constituição.' },
    },
  },

  members: {
    house: {
      title: 'Câmara dos Representantes',
      intro:
        'A Câmara tem 435 membros com direito a voto, eleitos a cada dois anos, cada um representando um distrito. Encontre o seu pelo estado.',
    },
    senate: {
      title: 'Senadores',
      intro: 'Cada estado tem dois senadores, eleitos para mandatos de seis anos. Encontre os seus pelo estado.',
    },
    searchByName: 'Buscar por nome',
    state: 'Estado',
    allStates: 'Todos os estados',
    party: 'Partido',
    allParties: 'Todos os partidos',
    loading: 'Carregando parlamentares',
    loadError: 'Não foi possível carregar os membros do Congresso agora. Tente novamente mais tarde.',
    noMatches: 'Nenhum parlamentar corresponde a esses filtros.',
    count: (n: number) => `${n} ${n === 1 ? 'parlamentar' : 'parlamentares'}`,
    senatorFrom: (state: string) => `Senador(a) por ${state}`,
    repAtLarge: (state: string) => `Deputado(a) por ${state} (distrito único)`,
    repForDistrict: (state: string, district: number) => `Deputado(a) por ${state}, distrito ${district}`,
  },

  member: {
    loading: 'Carregando parlamentar',
    notFound: 'Não encontramos esse membro do Congresso, ou a página dele não pôde ser carregada agora.',
    backToOfficials: 'Voltar para autoridades eleitas',
    backToSenators: 'Voltar para todos os senadores',
    backToHouse: 'Voltar para a Câmara',
    since: (year: string | number) => `No Congresso desde ${year}`,
    notServing: 'Não está mais no cargo',
    sponsored: 'Projetos apresentados',
    cosponsored: 'Projetos como coautor',
    phone: 'Telefone do gabinete em DC',
    office: 'Gabinete em DC',
    website: 'Site oficial',
    recentBills: 'Projetos de lei recentes apresentados',
    noRecent: 'Nenhum projeto recente encontrado.',
    showingRecent: 'Mostrando os 10 projetos mais recentes.',
  },

  offices: {
    president: {
      title: 'Presidência',
      paragraphs: [
        'O Presidente comanda o Poder Executivo, que põe em prática as leis aprovadas pelo Congresso. O Presidente é eleito a cada quatro anos e pode cumprir dois mandatos.',
        'Quando o Congresso aprova um projeto de lei, o Presidente pode sancioná-lo, transformando-o em lei, ou vetá-lo. O Congresso pode derrubar um veto com dois terços dos votos na Câmara e no Senado.',
        'O Presidente também é o comandante das Forças Armadas, assina tratados com a aprovação do Senado e indica juízes federais, juízes da Suprema Corte e membros do gabinete.',
      ],
      linkLabel: 'Veja o governo atual em WhiteHouse.gov',
    },
    vicePresident: {
      title: 'Vice-presidência',
      paragraphs: [
        'O Vice-presidente é eleito na mesma chapa que o Presidente e é o primeiro na linha de sucessão caso o Presidente não possa mais exercer o cargo.',
        'O Vice-presidente também é o Presidente do Senado. Não vota na maioria dos projetos, mas dá o voto de desempate quando o Senado fica empatado em 50 a 50.',
      ],
      linkLabel: 'Veja o governo atual em WhiteHouse.gov',
    },
    scotus: {
      title: 'Suprema Corte',
      paragraphs: [
        'A Suprema Corte é o tribunal mais alto do país. Ela tem nove juízes: um Presidente da Corte (Chief Justice) e oito juízes associados.',
        'Os juízes são indicados pelo Presidente e confirmados pelo Senado, e podem ficar no cargo por toda a vida.',
        'A Corte decide se as leis e as ações do governo respeitam a Constituição. Suas decisões valem para todo o país e só podem ser mudadas por uma decisão posterior ou por uma emenda constitucional.',
      ],
      linkLabel: 'Veja os juízes atuais em SupremeCourt.gov',
    },
  },

  dashboard: {
    title: 'Seu Painel',
    signedOutText: 'Entre para manter uma lista dos projetos de lei e das autoridades eleitas que você quer acompanhar.',
    signedInAs: (who: string) => `Conectado como ${who}`,
    loadingTracked: 'Carregando os itens que você acompanha',
    myReps: 'Meus representantes',
    districtLoadError: 'Não foi possível carregar seus representantes salvos. Atualize a página.',
    removeError: 'Não foi possível remover. Tente novamente.',
    changeAddress: 'Mudar endereço',
    remove: 'Remover',
    enterAddress: 'Digite seu endereço e escolha Salvar para manter seus representantes aqui.',
    billsTracked: (n: number) => `Projetos de lei que você acompanha (${n})`,
    noBills: (legislationLink: ReactNode): ReactNode => (
      <>Você ainda não acompanha nenhum projeto de lei. Abra um projeto em {legislationLink} e escolha Acompanhar.</>
    ),
    billLoadError: (id: string) => `Não foi possível carregar os detalhes do projeto ${id}.`,
    openIt: 'Abrir',
    officialsTracked: (n: number) => `Autoridades que você acompanha (${n})`,
    noOfficials: (officialsLink: ReactNode): ReactNode => (
      <>Você ainda não acompanha nenhuma autoridade. Encontre as suas em {officialsLink} e escolha Acompanhar.</>
    ),
  },

  privacy: {
    title: 'Privacidade',
    updated: (date: string) => `Última atualização: ${date}`,
    intro: 'O Policy Explained guarda o mínimo possível de informações sobre você. Esta página explica o que o site guarda, o que envia para outros serviços e o que você pode apagar.',
    sections: [
      {
        title: 'Se você só navegar',
        items: [
          'Você não precisa de conta para ler projetos de lei, encontrar seus representantes ou usar os guias.',
          'O idioma escolhido fica salvo só no seu navegador, para o site abrir nesse idioma da próxima vez.',
          'O site usa o Google Analytics para Firebase para contar visitas e ver quais páginas são usadas. O Google coleta dados como as páginas que você vê, seu aparelho e navegador e sua região aproximada, e usa cookies para diferenciar as visitas.',
          'As fontes carregam do Google Fonts e as fotos dos membros do Congresso carregam do Congress.gov, então esses serviços recebem a solicitação do seu navegador.',
        ],
      },
      {
        title: 'Se você buscar seu endereço',
        items: [
          'Nosso servidor envia seu endereço para a busca de endereços do Census Bureau dos EUA para encontrar seu distrito. O Census Bureau vê o endereço, mas não sabe quem você é.',
          'O Policy Explained não guarda o endereço.',
        ],
      },
      {
        title: 'Se você criar uma conta',
        items: [
          'O login é feito pelo Google Firebase, que guarda seu e-mail, e seu nome se você entrar com o Google. Sua senha vai direto para o Firebase e nunca é guardada pelo Policy Explained.',
          'O Policy Explained guarda o identificador da sua conta junto com os projetos e parlamentares que você acompanha.',
          'Se você salvar seu distrito no Painel, só o estado e o número do distrito ficam guardados, nunca o seu endereço.',
          'Você pode remover os itens acompanhados e o distrito salvo no seu Painel a qualquer momento. Para apagar sua conta, envie um pedido na página Informar um problema.',
        ],
      },
      {
        title: 'Se você informar um erro',
        items: [
          'Seu aviso, a página a que ele se refere e seu idioma ficam guardados até o aviso ser resolvido e depois são apagados.',
          'Seu e-mail só fica guardado se você o informar, e só é usado para responder a você.',
          'Para limitar spam, sua conexão fica guardada apenas como um código embaralhado que muda todo dia.',
        ],
      },
      {
        title: 'Traduções',
        items: [
          'Quando uma página é traduzida, só o texto público do projeto é enviado ao serviço de inteligência artificial da Cloudflare. Nada sobre você é enviado.',
        ],
      },
      {
        title: 'O que o Policy Explained não faz',
        items: [
          'O Policy Explained não vende suas informações e não tem anúncios.',
          'O site funciona na Cloudflare, que cuida da sua conexão para entregar as páginas, como qualquer serviço de hospedagem.',
        ],
      },
    ],
  },

  login: {
    unavailable: 'O login não está disponível agora.',
    createTitle: 'Criar uma conta',
    welcomeTitle: 'Bem-vindo(a) de volta',
    createText: 'Com uma conta, você acompanha projetos de lei e autoridades no seu Painel.',
    welcomeText: 'Entre para ver os projetos de lei e as autoridades que você acompanha.',
    email: 'E-mail',
    password: 'Senha',
    forgot: 'Esqueceu sua senha?',
    signUp: 'Criar conta',
    signIn: 'Entrar',
    or: 'ou',
    google: 'Continuar com o Google',
    haveAccount: 'Já tem uma conta?',
    noAccount: 'Ainda não tem uma conta?',
    signInHere: 'Entre aqui',
    signUpHere: 'Crie aqui',
    typeEmailFirst: 'Digite seu e-mail acima e escolha "Esqueceu sua senha?" de novo.',
    resetSent: (email: string) => `Se houver uma conta para ${email}, um link para redefinir a senha está a caminho.`,
    errors: {
      wrongPassword: 'Esse e-mail e essa senha não correspondem a nenhuma conta.',
      emailInUse: 'Já existe uma conta com esse e-mail. Tente entrar.',
      weakPassword: 'Use uma senha com pelo menos 6 caracteres.',
      invalidEmail: 'Digite um e-mail válido.',
      popupClosed: 'A janela do Google foi fechada antes de terminar o login.',
      unauthorizedDomain: 'O login ainda não está configurado para este endereço.',
      tooManyRequests: 'Muitas tentativas. Espere alguns minutos e tente novamente.',
    },
  },

  report: {
    button: 'Informar um erro',
    prompt: 'Viu algo errado nesta página?',
    title: 'Informar um erro',
    intro: 'Conte o que parece errado e, se puder, onde você viu a informação correta. Cada aviso é comparado com a fonte oficial.',
    messageLabel: 'O que parece errado?',
    emailLabel: 'Seu e-mail (opcional)',
    emailHelp: 'Só se quiser uma resposta. Ele não é usado para mais nada.',
    send: 'Enviar',
    sending: 'Enviando',
    thanks: 'Obrigado. Vamos comparar com a fonte oficial e corrigir se estiver errado.',
    close: 'Fechar',
    error: 'Não foi possível enviar. Tente de novo em alguns minutos.',
    tooShort: 'Descreva o problema em poucas palavras.',
    tooMany: 'Muitos avisos foram enviados daqui hoje. Tente de novo amanhã.',
    badEmail: 'Esse e-mail não parece correto. Confira ou deixe em branco.',
    pageTitle: 'Informar um problema',
    pageIntro: 'Encontrou um erro, um link quebrado ou algo difícil de entender? Conte para a gente.',
    correctionsTitle: 'Como funcionam as correções',
    correctionsText: 'Cada aviso é comparado com a fonte oficial, e os erros do Policy Explained são corrigidos o quanto antes. Os dados dos projetos vêm direto do Congress.gov, então um erro lá é corrigido quando o Congress.gov atualiza o registro.',
    footer: 'Informar um problema',
    aboutLink: 'Encontrou um erro? Informe aqui',
  },

  comingSoon: {
    text: 'Esta seção estará disponível em breve.',
    meanwhile: (link: ReactNode): ReactNode => <>Enquanto isso, você pode ver a {link}.</>,
    currentLegislation: 'legislação atual',
  },

  about: {
    title: 'Sobre o Policy Explained',
    mission: 'Ampliar o acesso cívico para todos',
    missionText: 'O Policy Explained torna leis e políticas públicas fáceis de encontrar e entender, para que qualquer pessoa que queira se sinta informada e confiante para participar.',
    sections: [
      { title: 'O que você pode fazer aqui', text: 'Consultar os projetos de lei em andamento no Congresso, descobrir quem representa você digitando seu endereço, acompanhar projetos e parlamentares no seu Painel e aprender como o Congresso funciona, em 19 idiomas.' },
      { title: 'Independente e apartidário', text: 'O Policy Explained é um projeto independente. Não tem ligação com nenhum partido político, candidato, campanha ou órgão do governo, e não diz o que você deve pensar sobre um projeto de lei. Até as cores evitam o vermelho e o azul dos partidos.' },
      { title: 'De onde vêm as informações', text: 'Os projetos de lei e os membros do Congresso vêm do Congress.gov, o site oficial mantido pela Biblioteca do Congresso. Os resumos oficiais são escritos pelo Serviço de Pesquisa do Congresso. A busca por endereço usa o Census Bureau dos EUA. Cada página de projeto tem um link para o registro oficial.' },
      { title: 'Como a inteligência artificial é usada', text: "A IA escreve uma versão em linguagem simples do resumo oficial de cada projeto de lei e resume o que cada lado diz nos relatórios oficiais das comissões. Esses textos aparecem sempre ao lado do texto oficial e nunca acrescentam opiniões. A IA também traduz as páginas para outros idiomas. O texto em inglês é sempre a versão oficial, e cada página de projeto de lei traduzida tem um link para o inglês." },
      { title: 'Como o site é mantido', text: 'O Policy Explained é mantido por leitores no Patreon. O site não tem anúncios.' },
    ],
    patreon: 'Apoie o Policy Explained no Patreon',
    learnMore: 'Veja como checar uma informação e nossa lista de fontes confiáveis',
  },

  notFound: {
    title: 'Página não encontrada',
    text: 'Não encontramos essa página.',
    home: 'Ir para a página inicial',
  },

  news: {
    title: "Notícias",
    intro: "Atualizações oficiais do Congresso e de órgãos federais, das mais recentes para as mais antigas: atividade no plenário, novas leis, estimativas de custo, relatórios de fiscalização e pesquisas. Cada manchete abre no site oficial.",
    source: "Fonte",
    allSources: "Todas as fontes",
    loading: "Carregando notícias",
    error: "Não foi possível carregar as notícias agora. Tente novamente mais tarde.",
    empty: "Ainda não há manchetes. O site verifica cada fonte cerca de uma vez por hora.",
    more: "Mostrar mais",
    englishNote: "As manchetes aparecem em inglês, como as fontes oficiais as publicam.",
    inTheNews: "Nas notícias",
  },

  assistant: {
    button: "Faça uma pergunta",
    title: "Faça uma pergunta",
    intro: "Pergunte sobre um projeto de lei ou sobre como o Congresso funciona. Cada resposta traz links para as fontes oficiais. Sem opiniões nem conselhos de voto.",
    placeholder: "Digite sua pergunta",
    send: "Enviar",
    close: "Fechar",
    thinking: "Procurando…",
    sources: "Fontes",
    openHere: "Abrir neste site",
    decline: "Eu só compartilho fatos com fontes, então não dou opiniões, previsões nem conselhos de voto. Posso explicar o que um projeto de lei diz, em que etapa ele está ou como o Congresso funciona.",
    offTopic: "Posso responder perguntas sobre projetos de lei, o Congresso e como funciona o governo dos Estados Unidos.",
    notFound: "Não encontrei isso nas minhas fontes, então não vou chutar. Tente buscar projetos de lei ou perguntar de outro jeito.",
    billsOnly: "Não consegui responder com base em fontes oficiais, mas estes projetos de lei correspondem à sua pergunta:",
    resting: (time: string) => `Estou em pausa até as ${time}, quando o uso gratuito diário é renovado. Você ainda pode buscar projetos de lei.`,
    slowDown: "São muitas perguntas de uma vez. Espere um minuto e tente de novo.",
    error: "Algo deu errado. Tente de novo em um minuto.",
    tooLong: "Escreva uma pergunta com menos de 500 caracteres.",
    searchLink: "Buscar projetos de lei",
    checkNote: "As respostas podem ter erros, então confira as fontes.",
  },
  learn: {
    title: 'Como o Congresso funciona',
    intro: 'Guias curtos, em linguagem simples, sobre como as leis federais são feitas e quem as faz.',
    onThisPage: 'Nesta página',
    nav: {
      check: 'Como checar uma afirmação',
      sources: 'Fontes confiáveis',
      steps: 'Como um projeto vira lei',
      branches: 'Os três poderes',
      types: 'Tipos de projeto',
      statuses: 'O que as situações significam',
      faq: 'Perguntas frequentes',
      glossary: 'Glossário',
    },
    stepsTitle: 'Como um projeto vira lei',
    steps: [
      {
        title: 'Um parlamentar apresenta o projeto',
        text: 'Só um membro do Congresso pode apresentar um projeto de lei. Quem apresenta é o autor (sponsor), e quem apoia formalmente é coautor (cosponsor). Projetos que aumentam impostos precisam começar na Câmara.',
      },
      {
        title: 'Uma comissão analisa o projeto',
        text: 'O projeto vai para a comissão responsável pelo assunto. A comissão pode fazer audiências, mudar o texto em uma reunião chamada markup e votar para enviá-lo ao plenário. A maioria dos projetos não passa desta etapa.',
      },
      {
        title: 'O plenário vota',
        text: 'Se a comissão aprovar o envio, o plenário da Câmara ou do Senado pode debater, alterar e votar o projeto. No Senado, encerrar o debate da maioria dos projetos exige 60 votos.',
      },
      {
        title: 'A outra casa faz o mesmo',
        text: 'Um projeto aprovado em uma casa vai para a outra, que pode aprová-lo como está, alterá-lo ou deixá-lo de lado.',
      },
      {
        title: 'As duas casas aprovam o mesmo texto',
        text: 'A Câmara e o Senado precisam aprovar exatamente as mesmas palavras. Se as versões forem diferentes, elas chegam a um acordo trocando alterações ou por meio de uma comissão de conferência.',
      },
      {
        title: 'O Presidente decide',
        text: 'O Presidente pode sancionar o projeto, transformando-o em lei, ou vetá-lo. O Congresso pode derrubar um veto com dois terços dos votos nas duas casas. Se o Presidente não fizer nada em 10 dias (sem contar os domingos) enquanto o Congresso está em sessão, o projeto vira lei sem assinatura. Se o Congresso tiver encerrado a sessão nesse prazo, o projeto morre, o que se chama veto de bolso (pocket veto).',
      },
    ],
    fullDetails: (link: ReactNode): ReactNode => <>Para todos os detalhes, veja os {link}.</>,
    fullDetailsLink: 'guias sobre o processo legislativo no Congress.gov (em inglês)',
    branchesTitle: 'Os três poderes do governo',
    branchesIntro: 'A Constituição divide o poder federal em três partes, para que cada poder possa controlar os outros.',
    who: 'Quem:',
    whatItDoes: 'O que faz:',
    branches: [
      {
        name: 'Poder Legislativo',
        who: 'O Congresso: o Senado (100 senadores, 2 por estado, mandatos de 6 anos) e a Câmara dos Representantes (435 membros com direito a voto, eleitos por distrito, mandatos de 2 anos, além de 6 membros sem direito a voto).',
        does: 'Escreve e aprova leis, define o orçamento federal, confirma muitas indicações do Presidente (Senado) e pode abrir processo de impeachment e destituir autoridades federais.',
      },
      {
        name: 'Poder Executivo',
        who: 'O Presidente, o Vice-presidente, o gabinete e as agências federais.',
        does: 'Põe em prática e faz cumprir as leis, comanda as Forças Armadas, assina tratados com a aprovação do Senado e pode sancionar ou vetar projetos de lei. O Vice-presidente também preside o Senado e desempata as votações ali.',
      },
      {
        name: 'Poder Judiciário',
        who: 'A Suprema Corte (9 juízes nomeados de forma vitalícia) e os tribunais federais inferiores.',
        does: 'Julga casos sobre a lei federal e a Constituição e pode anular leis ou atos que violem a Constituição.',
      },
    ],
    typesTitle: 'Como ler o número de um projeto',
    typesIntro:
      'As letras antes do número mostram onde o projeto começou e que tipo de proposta ele é. HR 1234 é o projeto número 1234 da Câmara.',
    types: [
      { code: 'H.R. / S.', text: 'Um projeto de lei que começa na Câmara (H.R.) ou no Senado (S.). Se as duas casas aprovarem e o Presidente sancionar, ele vira lei.' },
      { code: 'H.J.Res. / S.J.Res.', text: 'Uma resolução conjunta. Funciona como um projeto de lei e pode virar lei. Também é a forma de o Congresso propor emendas à Constituição, que vão para os estados em vez de para o Presidente.' },
      { code: 'H.Con.Res. / S.Con.Res.', text: 'Uma resolução concorrente. As duas casas aprovam, mas ela não vai para o Presidente e não é lei. É usada, por exemplo, para o esboço do orçamento ou para regras comuns às duas casas.' },
      { code: 'H.Res. / S.Res.', text: 'Uma resolução simples. Só uma casa vota. É usada para as regras daquela casa ou para expressar uma opinião.' },
    ],
    statusesTitle: 'O que as situações neste site significam',
    statuses: [
      { name: 'Apresentado', text: 'O projeto foi protocolado e aguarda andamento.' },
      { name: 'Em comissão', text: 'Uma comissão está analisando o projeto.' },
      { name: 'Aprovado na Câmara / Aprovado no Senado', text: 'Uma das casas aprovou o projeto, e agora ele precisa da outra.' },
      { name: 'Enviado ao Presidente', text: 'As duas casas aprovaram o mesmo texto, e ele aguarda o Presidente.' },
      { name: 'Virou lei', text: 'O projeto foi sancionado, ou virou lei sem assinatura ou pela derrubada de um veto.' },
      { name: 'Vetado', text: 'O Presidente rejeitou o projeto. O Congresso ainda pode tentar derrubar o veto.' },
    ],
    statusesNote:
      'Definimos a situação a partir da última ação oficial de cada projeto, então a página do projeto no Congress.gov é a palavra final.',
    checkTitle: 'Como checar uma afirmação',
    checkIntro: 'Antes de compartilhar uma afirmação sobre um projeto de lei, uma lei ou um político, tire um minuto para checá-la. Checadores de fatos profissionais não julgam uma fonte pela aparência. Eles abrem novas abas e veem o que outras fontes confiáveis dizem. Isso se chama leitura lateral.',
    checks: [
      { title: 'Faça uma pausa', text: 'Se uma afirmação deixar você com raiva, com medo ou empolgado, vá com calma. É nos momentos de emoção forte que afirmações falsas são compartilhadas sem checagem.' },
      { title: 'Descubra quem está por trás', text: 'Pesquise em uma nova aba o nome da pessoa, do grupo ou do site e veja o que outros dizem sobre eles. A página “Quem somos” do próprio site não basta.' },
      { title: 'Procure uma checagem', text: 'Pesquise a afirmação junto com as palavras “fact check” ou “checagem”. Alguém pode já ter verificado.' },
      { title: 'Procure uma cobertura melhor', text: 'Veja se vários veículos de notícias ou especialistas confiáveis relatam a mesma coisa.' },
      { title: 'Vá à fonte original', text: 'Leia o próprio projeto de lei no Congress.gov, o registro real da votação, ou a citação ou o vídeo completos, e não só o resumo de alguém.' },
      { title: 'Verifique as provas', text: 'Pergunte quais dados sustentam a afirmação. Para custos e resultados, procure números oficiais de fontes como o Escritório de Orçamento do Congresso ou o Escritório de Responsabilidade do Governo.' },
      { title: 'Verifique a data e o contexto', text: 'Notícias e fotos antigas costumam voltar a circular como se fossem novas.' },
      { title: 'Leia além da manchete', text: 'Manchetes são escritas para atrair cliques. Os detalhes muitas vezes contam outra história.' },
      { title: 'Pesquise de novo com outras palavras', text: 'Se o que você encontrou não resolver, pesquise de novo usando o que acabou de aprender.' },
    ],
    checkWarning: 'A aparência ou o endereço de um site não são prova. Um endereço .gov mostra que um órgão do governo o publicou, não que ele seja neutro. Qualquer pessoa pode ter um endereço .org, e uma página .edu pode ser a página pessoal de alguém, e não da universidade.',
    methodsCredit: 'Estes passos vêm de métodos conhecidos para checar informações: SIFT, de Mike Caulfield, Civic Online Reasoning, do Digital Inquiry Group, e o News Literacy Project.',
    sourcesTitle: 'Fontes confiáveis',
    sourcesIntro: 'Estes sites são mantidos pelo governo federal ou por organizações independentes e apartidárias. São bons lugares para checar fatos por conta própria. Cada link abre em uma nova aba. Quase todos estão em inglês.',
    govTitle: 'Fontes oficiais do governo',
    checkersTitle: 'Checadores de fatos e aulas',
    sourcesNote: 'Nenhuma fonte é perfeita. Comparar algumas é a melhor forma de ver o quadro completo.',
    newTab: '(abre em uma nova aba)',
    sources: {
      loc: { name: 'Library of Congress', text: 'A biblioteca nacional dos EUA, que também mantém o Congress.gov e os relatórios do CRS. Pesquise seus documentos históricos, fotos e mapas, ou peça ajuda a um bibliotecário.' },
      lawGuides: { name: 'Guias de pesquisa da Biblioteca Jurídica do Congresso', text: 'Pontos de partida para pesquisar leis, desde acompanhar a história de um projeto de lei até encontrar leis estaduais.' },
      congress: { name: 'Congress.gov', text: 'O site oficial dos projetos de lei federais. Leia o texto completo, veja quem os apresentou e acompanhe em que etapa estão.' },
      crs: { name: 'CRS Reports', text: 'Explicações simples sobre temas de políticas públicas, escritas para os membros do Congresso pelo Serviço de Pesquisa do Congresso.' },
      cbo: { name: 'Congressional Budget Office (CBO)', text: 'Estimativas apartidárias de quanto um projeto de lei custaria.' },
      gao: { name: 'Government Accountability Office (GAO)', text: 'Relatórios sobre se os programas do governo funcionam e como o dinheiro federal é gasto.' },
      govinfo: { name: 'GovInfo', text: 'Cópias oficiais das leis federais, do Congressional Record e do Federal Register.' },
      scotus: { name: 'Decisões da Suprema Corte', text: 'As decisões completas da Corte, com as palavras dela.' },
      factcheck: { name: 'FactCheck.org', text: 'Checa afirmações de políticos dos dois partidos. Mantido pelo Annenberg Public Policy Center da Universidade da Pensilvânia.' },
      ap: { name: 'AP Fact Check', text: 'A Associated Press checa afirmações que circulam no noticiário.' },
      nlp: { name: 'News Literacy Project', text: 'Aulas e testes gratuitos para identificar informações falsas, para todas as idades.' },
    },
    faqTitle: 'Perguntas frequentes',
    faq: {
      whoQ: 'Quem me representa no Congresso?',
      whoA: (home: ReactNode, officials: ReactNode): ReactNode => (
        <>
          Todo estado tem dois senadores e pelo menos um deputado. Digite seu endereço em Encontrar meus representantes na
          nossa {home} ou na página {officials} para ver seu deputado e seus dois senadores.
        </>
      ),
      homePage: 'página inicial',
      officialsPage: 'Autoridades eleitas',
      contactQ: 'Como entro em contato com meus senadores ou meu deputado?',
      contactA: (link: ReactNode): ReactNode => (
        <>
          A página de cada autoridade aqui mostra o telefone e o site quando o Congress.gov tem essas informações. O
          Senado também mantém uma {link}.
        </>
      ),
      contactLink: 'lista de contatos de todos os senadores (em inglês)',
      whyQ: 'Por que tantos projetos de lei nunca andam?',
      whyIntro: 'Milhares de projetos são apresentados em cada Congresso, e só uma pequena parte vira lei.',
      whyReasons: [
        'Quase todo projeto vai para uma comissão, e as comissões escolhem quais terão audiências e votações, então a maioria para ali.',
        'Alguns projetos respondem a um problema local ou a um pedido dos eleitores.',
        'Alguns mostram a posição de um parlamentar ou registram uma prioridade.',
        'Alguns vão ganhando coautores com o tempo, muitas vezes ao longo de vários Congressos.',
        'Alguns são feitos para serem incluídos depois em um projeto maior, como o projeto anual de defesa ou um projeto de orçamento.',
        'Alguns são projetos gêmeos: uma versão igual na outra casa, para que os dois avancem juntos.',
      ],
      sourceQ: 'De onde vêm essas informações?',
      sourceA:
        'Os dados de projetos e parlamentares vêm da API oficial do Congress.gov, mantida pela Biblioteca do Congresso. Nossa cópia é atualizada a cada hora, então as ações mais recentes podem levar um pouco para aparecer.',
      sidesQ: 'O Policy Explained toma partido?',
      sidesA:
        'Não. O objetivo é explicar o que os projetos de lei dizem e em que etapa estão, não dizer o que você deve pensar sobre eles.',
      languageQ: 'Posso ler este site em outro idioma?',
      languageA:
        'Sim. Escolha um idioma no menu no topo de qualquer página. Os menus e os guias são traduzidos com antecedência. Os títulos e resumos dos projetos de lei são traduzidos automaticamente na primeira vez que alguém os abre, por isso o texto oficial em inglês no Congress.gov é sempre a palavra final.',
    },
    glossaryTitle: 'Glossário',
    glossary: [
      { term: 'Emenda (Amendment)', text: 'Uma proposta de mudança no texto de um projeto, ou uma mudança na Constituição.' },
      { term: 'Dotações (Appropriations)', text: 'Projetos que definem quanto dinheiro os programas federais podem de fato gastar a cada ano.' },
      { term: 'Autorização (Authorization)', text: 'Uma lei que cria ou mantém um programa e diz quanto ele pode receber. O dinheiro em si vem das dotações.' },
      { term: 'Encerramento do debate (Cloture)', text: 'Uma votação no Senado para encerrar o debate. Na maioria dos projetos, exige 60 votos.' },
      { term: 'Comissão (Committee)', text: 'Um grupo menor de parlamentares que estuda projetos sobre um assunto, como agricultura ou Forças Armadas.' },
      { term: 'Congresso numerado (Congress)', text: 'Cada Congresso dura dois anos. Por exemplo, o 119º Congresso vai de janeiro de 2025 a janeiro de 2027. Projetos que não forem aprovados até o fim de um Congresso precisam ser apresentados de novo.' },
      { term: 'Coautor (Cosponsor)', text: 'Um parlamentar que apoia formalmente um projeto apresentado por outra pessoa.' },
      { term: 'Obstrução (Filibuster)', text: 'O uso das regras de debate longo do Senado para atrasar ou bloquear uma votação.' },
      { term: 'Markup', text: 'A reunião da comissão em que os parlamentares alteram o texto de um projeto antes de votá-lo.' },
      { term: 'Derrubada de veto (Override)', text: 'Aprovar um projeto apesar de um veto, o que exige dois terços dos votos nas duas casas.' },
      { term: 'Veto de bolso (Pocket veto)', text: 'Quando um projeto morre porque o Presidente não o assina e o Congresso já encerrou a sessão.' },
      { term: 'Lei pública (Public law)', text: 'Um projeto que virou lei. Ele recebe um número como P.L. 119-1.' },
      { term: 'Quórum (Quorum)', text: 'O número mínimo de parlamentares que precisam estar presentes para deliberar.' },
      { term: 'Reconciliação (Reconciliation)', text: 'Um processo orçamentário que permite aprovar alguns projetos de impostos e gastos no Senado por maioria simples e com debate limitado.' },
      { term: 'Autor (Sponsor)', text: 'O parlamentar que apresenta um projeto.' },
      { term: 'Veto', text: 'A rejeição de um projeto pelo Presidente.' },
    ],
  },
};

export default ptBR;
