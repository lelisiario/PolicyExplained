import { ReactNode } from 'react';
import type { Messages } from './en';

// Français (standard French, written so readers in the United States follow it
// easily). Must have exactly the same entries as en.tsx. Glossary terms keep the
// English word in parentheses, because bill titles and official summaries on
// Congress.gov use the English terms. French puts a non-breaking space before
// ? ! : ; and inside « », so a line never starts with that mark.

const fr: Messages = {
  locale: 'fr-FR',

  common: {
    loading: 'Chargement',
    clearAll: 'Tout effacer',
    search: 'Rechercher',
    signIn: 'Se connecter',
    signOut: 'Se déconnecter',
    dashboard: 'Tableau de bord',
    cancel: 'Annuler',
    go: 'OK',
    tryAgainError: 'Une erreur est survenue. Veuillez réessayer.',
    saveError: "L’enregistrement n’a pas fonctionné. Veuillez réessayer.",
  },

  language: {
    label: 'Langue',
    choose: 'Choisir une langue',
  },

  header: {
    openMenu: 'Ouvrir le menu',
    homeLabel: "Page d’accueil de Policy Explained",
    searchPlaceholder: 'Rechercher des projets de loi...',
    searchShort: 'Rechercher', // shorter hint for phones
    searchLabel: 'Rechercher des projets de loi',
  },

  nav: {
    home: 'Accueil',
    dashboard: 'Tableau de bord',
    legislation: 'Législation',
    news: "Actualités",
    issues: "Grands sujets",
    electedOfficials: 'Élus',
    allOfficials: 'Tous les élus',
    house: 'Chambre des représentants',
    senators: 'Sénateurs',
    president: 'Président',
    vicePresident: 'Vice-président',
    scotus: 'Cour suprême',
    educationalResources: 'Ressources pédagogiques',
    interactiveMap: 'Carte interactive',
    about: 'À propos',
  },

  footer: {
    label: 'Pied de page',
    patreon: 'Soutenez-moi sur Patreon',
    dataSource: "Les informations sur les projets de loi proviennent de l’API officielle de Congress.gov.",
    privacy: 'Confidentialité',
  },

  chambers: {
    House: 'Chambre',
    Senate: 'Sénat',
    Joint: 'Commune',
  },
  statuses: {
    Introduced: 'Déposé',
    'In Committee': 'En commission',
    'Passed House': 'Adopté par la Chambre',
    'Passed Senate': 'Adopté par le Sénat',
    'Sent to President': 'Transmis au Président',
    'Became Law': 'Devenu loi',
    Vetoed: 'Veto',
  },
  parties: {
    Democratic: 'Démocrate',
    Republican: 'Républicain',
    Independent: 'Indépendant',
  },
  policyAreas: {
    'Agriculture and Food': 'Agriculture et alimentation',
    Animals: 'Animaux',
    'Armed Forces and National Security': 'Forces armées et sécurité nationale',
    'Arts, Culture, Religion': 'Arts, culture et religion',
    'Civil Rights and Liberties, Minority Issues': 'Droits civiques, libertés et minorités',
    Commerce: 'Commerce',
    Congress: 'Congrès',
    'Crime and Law Enforcement': 'Criminalité et application de la loi',
    'Economics and Public Finance': 'Économie et finances publiques',
    Education: 'Éducation',
    'Emergency Management': 'Gestion des urgences',
    Energy: 'Énergie',
    'Environmental Protection': "Protection de l’environnement",
    Families: 'Familles',
    'Finance and Financial Sector': 'Finance et secteur financier',
    'Foreign Trade and International Finance': 'Commerce extérieur et finance internationale',
    'Government Operations and Politics': "Fonctionnement de l’État et vie politique",
    Health: 'Santé',
    'Housing and Community Development': 'Logement et développement local',
    Immigration: 'Immigration',
    'International Affairs': 'Affaires internationales',
    'Labor and Employment': 'Travail et emploi',
    Law: 'Droit',
    'Native Americans': 'Amérindiens',
    'Private Legislation': 'Lois d’intérêt privé',
    'Public Lands and Natural Resources': 'Terres publiques et ressources naturelles',
    'Science, Technology, Communications': 'Sciences, technologies et communications',
    'Social Sciences and History': 'Sciences sociales et histoire',
    'Social Welfare': 'Protection sociale',
    'Sports and Recreation': 'Sports et loisirs',
    Taxation: 'Fiscalité',
    'Transportation and Public Works': 'Transports et travaux publics',
    'Water Resources Development': 'Ressources en eau',
  },
  // Only the names that are written differently in French.
  states: {
    California: 'Californie',
    Florida: 'Floride',
    Georgia: 'Géorgie',
    Hawaii: 'Hawaï',
    Louisiana: 'Louisiane',
    'New Mexico': 'Nouveau-Mexique',
    'North Carolina': 'Caroline du Nord',
    'North Dakota': 'Dakota du Nord',
    Pennsylvania: 'Pennsylvanie',
    'South Carolina': 'Caroline du Sud',
    'South Dakota': 'Dakota du Sud',
    Virginia: 'Virginie',
    'West Virginia': 'Virginie-Occidentale',
    'District of Columbia': 'District de Columbia',
    'Puerto Rico': 'Porto Rico',
    'American Samoa': 'Samoa américaines',
    'Northern Mariana Islands': 'Îles Mariannes du Nord',
    'Virgin Islands': 'Îles Vierges des États-Unis',
  },

  serverErrors: {
    "We couldn’t find that address. Try the full street address with city and state.":
      "Nous n’avons pas trouvé cette adresse. Essayez l’adresse complète, avec la rue, la ville et l’État.",
    "We couldn’t reach the Census Bureau’s address lookup. Please try again in a minute.":
      "Nous n’avons pas pu joindre le service d’adresses du Bureau du recensement. Veuillez réessayer dans une minute.",
    'Please enter a full street address, city, and state.': "Veuillez saisir l’adresse complète : rue, ville et État.",
    'Please sign in.': 'Veuillez vous connecter.',
    'You can track up to 500 items.': "Vous pouvez suivre jusqu’à 500 éléments.",
    'Something went wrong on our end.': 'Une erreur est survenue de notre côté.',
    'Not found': 'Introuvable',
    'Invalid item': 'Élément non valide',
    'Invalid district': 'Circonscription non valide',
    'Invalid state': 'État non valide',
    'Not allowed': 'Non autorisé',
  },

  bills: {
    congress: (n: number) => `${n}e Congrès`,
    latestAction: 'Dernière action',
    latestActionOn: (date: string) => `Dernière action (${date})`,
  },

  home: {
    heroTitle: 'Qui vous représente au Congrès ?',
    heroText:
      'Saisissez votre adresse pour connaître votre représentant et vos deux sénateurs, puis suivez les projets de loi sur lesquels ils travaillent, expliqués simplement et à partir des données officielles de Congress.gov.',
    sections: {
      legislation: {
        title: 'Législation',
        text: 'Recherchez les projets de loi de {year} à aujourd’hui et voyez où en est chacun.',
        link: 'Parcourir les projets de loi',
      },
      officials: {
        title: 'Élus',
        text: 'Trouvez vos sénateurs et votre représentant, et voyez les projets de loi qu’ils déposent.',
        link: 'Découvrir vos représentants',
      },
      learn: {
        title: 'Comment fonctionne le Congrès',
        text: 'Des guides simples sur la façon dont un projet devient une loi, les trois pouvoirs et les termes courants.',
        link: 'Commencer à apprendre',
      },
    },
    latestTitle: 'Les dernières nouvelles du Congrès',
    seeAll: 'Voir tous les projets de loi',
    loadingLatest: 'Chargement des projets de loi les plus récents',
    latestError: 'Impossible de charger les projets de loi les plus récents pour le moment. Réessayez dans quelques minutes.',
    noBills: "Aucun projet de loi n’est encore chargé. Revenez bientôt.",
    followTitle: 'Suivez les projets de loi qui comptent pour vous',
    followText: 'Créez un compte gratuit pour suivre des projets de loi et des élus dans votre propre tableau de bord.',
    followButton: 'Se connecter ou créer un compte',
  },

  reps: {
    placeholder: 'Votre adresse, par exemple 123 Main St, Sacramento, CA',
    addressLabel: 'Votre adresse personnelle',
    button: 'Trouver mes représentants',
    privacy:
      "Saisissez l’adresse complète, avec la rue, la ville et l’État. Elle est envoyée uniquement au Bureau du recensement des États-Unis (U.S. Census Bureau) pour trouver votre circonscription, et nous ne la conservons pas.",
    looking: 'Recherche de votre circonscription',
    zipHint:
      "Le code postal (ZIP code) seul ne suffit pas, car beaucoup de codes postaux couvrent plusieurs circonscriptions. Ajoutez la rue, la ville et l’État, par exemple 123 Main St, Vacaville, CA.",
    searchFailed: "La recherche n’a pas fonctionné. Veuillez réessayer.",
    resultsFor: (place: string) => `Vos représentants pour ${place}`,
    noMembers: "Nous avons trouvé votre circonscription, mais ses élus ne sont pas encore chargés. Revenez bientôt.",
    saved: (dashboardLink: ReactNode): ReactNode => (
      <>C’est fait. Vos représentants s’affichent maintenant dans votre {dashboardLink}.</>
    ),
    saveButton: 'Enregistrer dans mon tableau de bord',
    saveNote: 'Seuls votre État et votre circonscription sont enregistrés, pas votre adresse.',
    signInToSave: (signInLink: ReactNode): ReactNode => (
      <>{signInLink} pour enregistrer vos représentants dans votre tableau de bord.</>
    ),
    district: (state: string, district: number) => `${state}, circonscription ${district}`,
    atLarge: (state: string) => `${state} (circonscription unique)`,
  },

  track: {
    signInToTrack: 'Connectez-vous pour suivre',
    tracking: 'Suivi',
    track: 'Suivre',
  },

  legislation: {
    title: 'Législation',
    intro:
      'Recherchez des projets de loi par mot-clé ou par numéro (comme « HR 1234 ») et filtrez par chambre, statut, Congrès, thème, auteur ou commission.',
    searchLabel: 'Rechercher des projets de loi',
    searchPlaceholder: 'Essayez health care, veterans ou HR 1234',
    englishSearchNote:
      'Les projets de loi sont en anglais, donc la recherche fonctionne avec des mots anglais, comme « health » (santé) ou « veterans » (anciens combattants). Les filtres ci-dessous fonctionnent en français.',
    chamber: 'Chambre',
    bothChambers: 'Les deux',
    status: 'Statut',
    anyStatus: 'Tous les statuts',
    congress: 'Congrès',
    anyCongress: 'Tous les Congrès',
    sortBy: 'Trier par',
    sortLatest: 'Dernière action',
    sortIntroduced: 'Déposés récemment',
    topic: 'Thème',
    anyTopic: 'Tous les thèmes',
    sponsor: 'Auteur',
    sponsorPlaceholder: 'Saisissez un nom',
    noSponsors: 'Aucun élu trouvé',
    committee: 'Commission',
    anyCommittee: 'Toutes les commissions',
    loadingBills: 'Chargement des projets de loi',
    loadError: 'Impossible de charger les projets de loi pour le moment. Réessayez plus tard.',
    noMatches: 'Aucun projet de loi ne correspond à ces filtres. Essayez avec moins de filtres ou d’autres mots.',
    noneYet: 'Aucun projet de loi trouvé pour le moment.',
    olderBills: (year: string, link: ReactNode): ReactNode => (
      <>Policy Explained contient les projets de loi de {year} à aujourd’hui. Pour des projets plus anciens, cherchez sur {link}.</>
    ),
    olderBillsLink: 'Congress.gov',
    stillLoading:
      ' Les auteurs et les commissions sont encore en cours d’ajout aux projets plus anciens, donc d’autres résultats apparaîtront dans les prochains jours.',
    count: (total: string, n: number, search: string) =>
      `${total} ${n === 1 ? 'projet de loi' : 'projets de loi'}${search ? ` pour « ${search} »` : ''}`,
  },

  bill: {
    loading: 'Chargement du projet de loi',
    notFound: "Nous n’avons pas trouvé ce projet de loi, ou il n’a pas pu être chargé pour le moment.",
    back: 'Retour à tous les projets de loi',
    sponsor: 'Auteur',
    cosponsors: 'Coauteurs',
    introduced: 'Déposé le',
    latestAction: 'Dernière action',
    plainEnglish: 'En termes simples',
    plainNote: "Rédigé par une IA à partir du résumé officiel ci-dessous ; il peut donc omettre des détails. En cas de différence, c’est le résumé officiel qui fait foi.",
    plainLoading: "Rédaction d’une version en mots simples…",
    sidesTitle: "Ce que dit chaque camp",
    sidesNote: "Résumé par une IA à partir du rapport officiel de la commission, dans les termes de chaque camp. Policy Explained ne prend pas parti.",
    sidesLink: "Lire le rapport de la commission",
    officialSummary: 'Résumé officiel',
    writtenByCrs: 'Rédigé par le Congressional Research Service (service de recherche du Congrès)',
    noSummary: "Pas encore de résumé officiel. Les résumés sont généralement publiés quelques semaines après le dépôt d’un projet.",
    readFull: 'Lire le texte complet sur Congress.gov (en anglais)',
    translating: 'Traduction de ce projet de loi en français...',
    machineNote:
      'Le titre, la dernière action et le résumé de ce projet ont été traduits automatiquement. La version officielle est la version anglaise.',
    showEnglish: 'Voir en anglais',
    showTranslation: 'Voir la traduction',
    limitNote:
      'Nous avons atteint la limite quotidienne de traductions automatiques, donc ce projet s’affiche en anglais pour le moment. Réessayez plus tard.',
    errorNote: "Ce projet n’a pas pu être traduit pour le moment, donc il s’affiche en anglais. Réessayez plus tard.",
    summaryTooLong: 'Ce résumé est trop long pour la traduction automatique, donc il s’affiche en anglais.',
    sourcesTitle: 'D’où viennent ces informations',
    sourceData: 'Les données sur le projet viennent de Congress.gov, le site officiel de la législation fédérale, géré par la Bibliothèque du Congrès.',
    sourceSummary: 'Le résumé officiel est rédigé par le Congressional Research Service (CRS), un service non partisan qui travaille pour le Congrès.',
    aiNote: "Sur les pages des projets de loi, Policy Explained utilise l’intelligence artificielle (IA) pour deux choses : rédiger une version en mots simples du résumé officiel d’un projet de loi, toujours affichée avec le résumé officiel, et traduire les pages dans d’autres langues. Le texte officiel en anglais reste toujours la version officielle.",
    lastUpdated: (date: string) => `Congress.gov a mis à jour ce projet pour la dernière fois le ${date}.`,
  },

  officials: {
    title: 'Élus',
    intro: 'Découvrez qui vous représente à Washington, sur quoi ces élus travaillent et à quoi sert chaque fonction.',
    findTitle: 'Trouver vos représentants',
    learnMore: 'En savoir plus',
    sections: {
      house: { title: 'Chambre des représentants', text: '435 membres votants, un par circonscription.' },
      senate: { title: 'Sénateurs', text: 'Deux sénateurs par État.' },
      president: { title: 'Présidence', text: 'Dirige le pouvoir exécutif et signe les projets de loi ou y oppose son veto.' },
      vicePresident: { title: 'Vice-présidence', text: 'Départage les votes à égalité au Sénat.' },
      scotus: { title: 'Cour suprême', text: 'Neuf juges qui décident si les lois respectent la Constitution.' },
    },
  },

  members: {
    house: {
      title: 'Chambre des représentants',
      intro:
        'La Chambre compte 435 membres votants, élus tous les deux ans, chacun pour une circonscription. Trouvez le vôtre par État.',
    },
    senate: {
      title: 'Sénateurs',
      intro: 'Chaque État a deux sénateurs, élus pour six ans. Trouvez les vôtres par État.',
    },
    searchByName: 'Rechercher par nom',
    state: 'État',
    allStates: 'Tous les États',
    party: 'Parti',
    allParties: 'Tous les partis',
    loading: 'Chargement des élus',
    loadError: 'Impossible de charger les membres du Congrès pour le moment. Réessayez plus tard.',
    noMatches: 'Aucun élu ne correspond à ces filtres.',
    count: (n: number) => `${n} ${n === 1 ? 'élu' : 'élus'}`,
    senatorFrom: (state: string) => `Sénateur ou sénatrice (${state})`,
    repAtLarge: (state: string) => `Représentant(e) (${state}, circonscription unique)`,
    repForDistrict: (state: string, district: number) => `Représentant(e) (${state}, circonscription ${district})`,
  },

  member: {
    loading: "Chargement de l’élu",
    notFound: "Nous n’avons pas trouvé ce membre du Congrès, ou sa page n’a pas pu être chargée pour le moment.",
    backToOfficials: 'Retour aux élus',
    backToSenators: 'Retour à tous les sénateurs',
    backToHouse: 'Retour à la Chambre',
    since: (year: string | number) => `Au Congrès depuis ${year}`,
    notServing: "N’est plus en fonction",
    sponsored: 'Projets déposés',
    cosponsored: 'Projets cosignés',
    phone: 'Téléphone du bureau à Washington',
    office: 'Bureau à Washington',
    website: 'Site officiel',
    recentBills: 'Projets de loi déposés récemment',
    noRecent: 'Aucun projet récent trouvé.',
    showingRecent: 'Les 10 projets les plus récents sont affichés.',
  },

  offices: {
    president: {
      title: 'Présidence',
      paragraphs: [
        'Le Président dirige le pouvoir exécutif, qui applique les lois votées par le Congrès. Il est élu pour quatre ans et peut exercer deux mandats.',
        "Quand le Congrès adopte un projet de loi, le Président peut le signer pour qu’il devienne loi, ou y opposer son veto. Le Congrès peut passer outre un veto avec les deux tiers des voix à la Chambre et au Sénat.",
        'Le Président est aussi le commandant en chef des forces armées. Il signe les traités avec l’accord du Sénat et nomme les juges fédéraux, les juges de la Cour suprême et les membres du gouvernement.',
      ],
      linkLabel: "Voir l’administration actuelle sur WhiteHouse.gov",
    },
    vicePresident: {
      title: 'Vice-présidence',
      paragraphs: [
        'Le Vice-président est élu sur le même ticket que le Président et lui succède en premier si le Président ne peut plus exercer ses fonctions.',
        'Le Vice-président est aussi président du Sénat. Il ne vote pas sur la plupart des projets, mais départage le Sénat en cas d’égalité à 50 contre 50.',
      ],
      linkLabel: "Voir l’administration actuelle sur WhiteHouse.gov",
    },
    scotus: {
      title: 'Cour suprême',
      paragraphs: [
        'La Cour suprême est la plus haute juridiction du pays. Elle compte neuf juges : un président de la Cour (Chief Justice) et huit juges associés.',
        'Les juges sont nommés par le Président et confirmés par le Sénat, et peuvent siéger à vie.',
        "La Cour décide si les lois et les actes du gouvernement respectent la Constitution. Ses décisions s’appliquent à tout le pays et ne peuvent changer que par une décision ultérieure ou un amendement à la Constitution.",
      ],
      linkLabel: 'Voir les juges actuels sur SupremeCourt.gov',
    },
  },

  dashboard: {
    title: 'Votre tableau de bord',
    signedOutText: 'Connectez-vous pour garder une liste des projets de loi et des élus que vous voulez suivre.',
    signedInAs: (who: string) => `Connecté en tant que ${who}`,
    loadingTracked: 'Chargement de vos suivis',
    myReps: 'Mes représentants',
    districtLoadError: "Impossible de charger vos représentants enregistrés. Actualisez la page.",
    removeError: "La suppression n’a pas fonctionné. Veuillez réessayer.",
    changeAddress: "Changer d’adresse",
    remove: 'Retirer',
    enterAddress: 'Saisissez votre adresse et choisissez Enregistrer pour retrouver vos représentants ici.',
    billsTracked: (n: number) => `Projets de loi suivis (${n})`,
    noBills: (legislationLink: ReactNode): ReactNode => (
      <>Vous ne suivez encore aucun projet de loi. Ouvrez un projet dans {legislationLink} et choisissez Suivre.</>
    ),
    billLoadError: (id: string) => `Impossible de charger les détails du projet ${id}.`,
    openIt: 'Ouvrir',
    officialsTracked: (n: number) => `Élus suivis (${n})`,
    noOfficials: (officialsLink: ReactNode): ReactNode => (
      <>Vous ne suivez encore aucun élu. Trouvez les vôtres dans {officialsLink} et choisissez Suivre.</>
    ),
  },

  privacy: {
    title: 'Confidentialité',
    updated: (date: string) => `Dernière mise à jour : ${date}`,
    intro: 'Policy Explained conserve le moins d’informations possible sur vous. Cette page explique ce que le site enregistre, ce qu’il envoie à d’autres services et ce que vous pouvez supprimer.',
    sections: [
      {
        title: 'Si vous naviguez simplement',
        items: [
          'Aucun compte n’est nécessaire pour lire les projets de loi, trouver vos représentants ou consulter les guides.',
          'La langue choisie est enregistrée uniquement dans votre navigateur, pour que le site s’ouvre dans cette langue la prochaine fois.',
          'Le site utilise Google Analytics pour Firebase pour compter les visites et voir quelles pages sont utilisées. Google recueille des informations comme les pages consultées, votre appareil et votre navigateur et votre zone approximative, et utilise des cookies pour distinguer les visites.',
          'Les polices se chargent depuis Google Fonts et les photos des membres du Congrès depuis Congress.gov : ces services reçoivent donc la requête de votre navigateur.',
        ],
      },
      {
        title: 'Si vous cherchez votre adresse',
        items: [
          'Notre serveur envoie votre adresse au service de recherche d’adresses du Bureau du recensement des États-Unis pour trouver votre circonscription. Le Bureau du recensement voit l’adresse, mais pas qui vous êtes.',
          'Policy Explained n’enregistre pas l’adresse.',
        ],
      },
      {
        title: 'Si vous créez un compte',
        items: [
          'La connexion est gérée par Google Firebase, qui conserve votre adresse e-mail, et votre nom si vous vous connectez avec Google. Votre mot de passe va directement à Firebase et n’est jamais enregistré par Policy Explained.',
          'Policy Explained enregistre l’identifiant de votre compte avec les projets et les élus que vous suivez.',
          'Si vous enregistrez votre circonscription sur votre tableau de bord, seuls l’État et le numéro de circonscription sont conservés, jamais votre adresse.',
          'Vous pouvez retirer les éléments suivis et votre circonscription depuis votre tableau de bord à tout moment. Pour supprimer votre compte, envoyez une demande depuis la page Signaler un problème.',
        ],
      },
      {
        title: 'Si vous signalez une erreur',
        items: [
          'Votre signalement, la page concernée et votre langue sont conservés jusqu’au traitement du signalement, puis supprimés.',
          'Votre e-mail n’est conservé que si vous l’indiquez, et ne sert qu’à vous répondre.',
          'Pour limiter le spam, votre connexion n’est conservée que sous forme de code brouillé qui change chaque jour.',
        ],
      },
      {
        title: 'Traductions',
        items: [
          'Quand une page est traduite, seul le texte public du projet de loi est envoyé au service d’intelligence artificielle de Cloudflare. Rien vous concernant n’est envoyé.',
        ],
      },
      {
        title: 'Ce que Policy Explained ne fait pas',
        items: [
          'Policy Explained ne vend pas vos informations et n’affiche aucune publicité.',
          'Le site fonctionne sur Cloudflare, qui gère votre connexion pour afficher les pages, comme tout hébergeur web.',
        ],
      },
    ],
  },

  login: {
    unavailable: 'La connexion est indisponible pour le moment.',
    createTitle: 'Créer un compte',
    welcomeTitle: 'Bon retour parmi nous',
    createText: 'Avec un compte, vous pouvez suivre des projets de loi et des élus dans votre tableau de bord.',
    welcomeText: 'Connectez-vous pour voir les projets de loi et les élus que vous suivez.',
    email: 'Adresse e-mail',
    password: 'Mot de passe',
    forgot: 'Mot de passe oublié ?',
    signUp: 'Créer un compte',
    signIn: 'Se connecter',
    or: 'ou',
    google: 'Continuer avec Google',
    haveAccount: 'Vous avez déjà un compte ?',
    noAccount: "Vous n’avez pas encore de compte ?",
    signInHere: 'Connectez-vous ici',
    signUpHere: 'Créez-en un ici',
    typeEmailFirst: 'Saisissez votre adresse e-mail ci-dessus, puis choisissez de nouveau « Mot de passe oublié ? ».',
    resetSent: (email: string) => `S’il existe un compte pour ${email}, nous vous avons envoyé un lien pour réinitialiser le mot de passe.`,
    errors: {
      wrongPassword: 'Cette adresse e-mail et ce mot de passe ne correspondent à aucun compte.',
      emailInUse: 'Un compte existe déjà avec cette adresse e-mail. Essayez de vous connecter.',
      weakPassword: 'Utilisez un mot de passe d’au moins 6 caractères.',
      invalidEmail: 'Saisissez une adresse e-mail valide.',
      popupClosed: 'La fenêtre Google a été fermée avant la fin de la connexion.',
      unauthorizedDomain: "La connexion n’est pas encore configurée pour cette adresse.",
      tooManyRequests: 'Trop de tentatives. Patientez quelques minutes et réessayez.',
    },
  },

  report: {
    button: 'Signaler une erreur',
    prompt: 'Vous voyez une erreur sur cette page ?',
    title: 'Signaler une erreur',
    intro: 'Dites-nous ce qui semble faux et, si possible, où vous avez vu l’information correcte. Chaque signalement est vérifié auprès de la source officielle.',
    messageLabel: 'Qu’est-ce qui semble faux ?',
    emailLabel: 'Votre adresse e-mail (facultatif)',
    emailHelp: 'Seulement si vous souhaitez une réponse. Elle ne sert à rien d’autre.',
    send: 'Envoyer',
    sending: 'Envoi en cours',
    thanks: 'Merci. Nous allons vérifier auprès de la source officielle et corriger si c’est faux.',
    close: 'Fermer',
    error: 'L’envoi n’a pas abouti. Réessayez dans quelques minutes.',
    tooShort: 'Décrivez le problème en quelques mots.',
    tooMany: 'Trop de signalements ont été envoyés d’ici aujourd’hui. Réessayez demain.',
    badEmail: 'Cette adresse e-mail ne semble pas correcte. Vérifiez-la ou laissez le champ vide.',
    pageTitle: 'Signaler un problème',
    pageIntro: 'Une erreur, un lien cassé ou quelque chose de difficile à comprendre ? Dites-le-nous.',
    correctionsTitle: 'Comment se font les corrections',
    correctionsText: 'Chaque signalement est vérifié auprès de la source officielle, et les erreurs de Policy Explained sont corrigées dès que possible. Les données sur les projets viennent directement de Congress.gov : une erreur à cet endroit est corrigée quand Congress.gov met à jour sa fiche.',
    footer: 'Signaler un problème',
    aboutLink: 'Vous avez trouvé une erreur ? Signalez-la',
  },

  comingSoon: {
    text: 'Cette section arrive bientôt.',
    meanwhile: (link: ReactNode): ReactNode => <>En attendant, vous pouvez consulter la {link}.</>,
    currentLegislation: 'législation en cours',
  },

  about: {
    title: 'À propos de Policy Explained',
    mission: 'Ouvrir l’accès civique à tous',
    missionText: 'Policy Explained rend les lois et les politiques publiques faciles à trouver et à comprendre, pour que chacun puisse se sentir informé et en mesure de participer.',
    sections: [
      { title: 'Ce que vous pouvez faire ici', text: 'Consulter les projets de loi étudiés par le Congrès, trouver qui vous représente en saisissant votre adresse, suivre des projets et des élus sur votre tableau de bord et comprendre le fonctionnement du Congrès, en 19 langues.' },
      { title: 'Indépendant et non partisan', text: 'Policy Explained est un projet indépendant. Il n’a aucun lien avec un parti politique, un candidat, une campagne ou un organisme public, et il ne vous dit pas quoi penser d’un projet de loi. Même les couleurs évitent le rouge et le bleu des partis.' },
      { title: 'D’où viennent les informations', text: 'Les projets de loi et les membres du Congrès viennent de Congress.gov, le site officiel géré par la Bibliothèque du Congrès. Les résumés officiels sont rédigés par le Congressional Research Service. La recherche par adresse utilise le Bureau du recensement des États-Unis. Chaque page de projet renvoie à sa fiche officielle. Les guides sur les grands sujets utilisent aussi des études, et chacune indique qui l’a payée.' },
      { title: 'Comment l’intelligence artificielle est utilisée', text: "L’IA rédige une version en mots simples du résumé officiel de chaque projet de loi et résume ce que dit chaque camp dans les rapports officiels des commissions. Ces textes sont toujours affichés à côté du texte officiel et n’ajoutent jamais d’opinion. L’IA traduit aussi les pages dans d’autres langues. Le texte anglais reste toujours la version officielle, et chaque page de projet de loi traduite renvoie à la version anglaise. L’IA rédige aussi des brouillons de ces guides à partir des sources qu’ils citent, et une personne les relit avant leur publication." },
      { title: 'Comment le site est financé', text: 'Policy Explained est soutenu par ses lecteurs sur Patreon. Le site n’affiche aucune publicité.' },
    ],
    patreon: 'Soutenir Policy Explained sur Patreon',
    learnMore: 'Voir comment vérifier une affirmation et notre liste de sources fiables',
  },

  notFound: {
    title: 'Page introuvable',
    text: "Nous n’avons pas trouvé cette page.",
    home: "Aller à la page d’accueil",
  },

  news: {
    title: "Actualités",
    intro: "Mises à jour officielles du Congrès et des agences fédérales, des plus récentes aux plus anciennes : activité en séance, nouvelles lois, estimations de coûts, rapports de contrôle et recherches. Chaque titre s’ouvre sur le site officiel.",
    source: "Source",
    allSources: "Toutes les sources",
    loading: "Chargement des actualités",
    error: "Les actualités n’ont pas pu se charger. Veuillez réessayer plus tard.",
    empty: "Pas encore de titres. Le site vérifie chaque source environ une fois par heure.",
    more: "Afficher plus",
    englishNote: "Les titres sont affichés en anglais, tels que les sources officielles les publient.",
    inTheNews: "Dans l’actualité",
  },

  issues: {
    title: "Grands sujets",
    intro: "Les grands sujets de l’actualité, expliqués par les faits. Chaque guide présente ce que feraient les projets de loi, ce que les études ont trouvé et qui les a payées, et ce que dit chaque camp.",
    englishNote: "Pour l’instant, les guides sont en anglais. Vous pouvez poser vos questions à l’assistant dans votre langue.",
    loading: "Chargement",
    error: "Impossible de charger pour le moment. Veuillez réessayer plus tard.",
    notFound: "Il n’y a pas encore de guide sur ce sujet.",
    all: "Tous les sujets",
    read: "Lire le guide",
    checked: (date: string) => `Sources vérifiées pour la dernière fois le ${date}.`,
    onThisPage: "Sur cette page",
    short: "En bref",
    today: "La situation aujourd’hui",
    how: "Comment cela fonctionnerait",
    bills: "Projets de loi au Congrès",
    billsNote: "Ouvrez un projet de loi pour voir son résumé officiel et où il en est.",
    moreBills: "Chercher d’autres projets de loi sur ce sujet",
    findings: "Ce que les études ont trouvé",
    differ: "Pourquoi les estimations diffèrent",
    sides: "Ce que dit chaque camp",
    sidesNote: "Ce sont les arguments de chaque camp, pas des résultats d’études. Suivez les liens pour les lire en entier.",
    supporters: "Pour",
    opponents: "Contre",
    faq: "Questions fréquentes",
    studies: "Bibliothèque de sources",
    checksTitle: "Comment nous choisissons les études",
    checksIntro: "Nous traitons toutes les études de la même façon, quelle que soit leur tendance politique :",
    checks: [
      { term: "Argent", text: "aucune industrie, aucun gros donateur privé ni groupe militant ne l’a payée." },
      { term: "Méthode", text: "elle montre ses données et comment elle est arrivée à sa réponse." },
      { term: "Relecture", text: "nous cherchons des études vérifiées par des experts qui ne les ont pas écrites. Trois rapports publics du guide sur le salaire minimum ne disent pas si des experts extérieurs les ont relus." },
      { term: "Désaccord", text: "si d’autres bonnes études sont arrivées à un résultat différent, le guide vous le dit." },
    ],
    studiesNote: "Pour chaque étude, nous indiquons qui l’a payée et ce que nous savons de qui l’a vérifiée. Les chiffres que vous voyez ailleurs peuvent venir d’études que nous n’avons pas retenues.",
    paidBy: "Financée par :",
    checkedBy: "Vérifiée par :",
    goodToKnow: "Bon à savoir :",
    found: "Ce qu’elle a trouvé :",
    otherSources: "Autres sources de cette page",
  },
  assistant: {
    button: "Poser une question",
    title: "Poser une question",
    intro: "Posez une question sur un projet de loi ou sur le fonctionnement du Congrès. Chaque réponse renvoie à ses sources. Ni opinions ni conseils de vote.",
    placeholder: "Écrivez votre question",
    send: "Envoyer",
    close: "Fermer",
    thinking: "Recherche en cours…",
    sources: "Sources",
    openHere: "Ouvrir sur ce site",
    guide: "Lire le guide complet :",
    study: "Étude liée :",
    decline: "Je ne partage que des faits sourcés, donc je ne donne ni opinions, ni prédictions, ni conseils de vote. Je peux expliquer ce que dit un projet de loi, où il en est ou comment fonctionne le Congrès.",
    offTopic: "Je peux répondre aux questions sur les projets de loi, le Congrès et le fonctionnement du gouvernement des États-Unis.",
    notFound: "Je n’ai pas trouvé cela dans mes sources, donc je ne vais pas deviner. Essayez de chercher des projets de loi ou de poser la question autrement.",
    billsOnly: "Je n’ai pas pu répondre à cela à partir de sources officielles, mais ces projets de loi correspondent à votre question :",
    resting: (time: string) => `Je suis en pause jusqu’à ${time}, quand l’allocation gratuite du jour se renouvelle. Vous pouvez toujours chercher des projets de loi.`,
    slowDown: "Cela fait beaucoup de questions à la fois. Attendez une minute, puis réessayez.",
    error: "Un problème est survenu. Réessayez dans une minute.",
    tooLong: "Votre question doit faire moins de 500 caractères.",
    searchLink: "Chercher des projets de loi",
    checkNote: "Les réponses peuvent contenir des erreurs, vérifiez donc les sources.",
  },
  learn: {
    title: 'Comment fonctionne le Congrès',
    intro: 'Des guides courts et simples sur la façon dont les lois fédérales sont faites, et par qui.',
    onThisPage: 'Sur cette page',
    nav: {
      check: 'Vérifier une affirmation',
      sources: 'Sources fiables',
      steps: 'Comment un projet devient une loi',
      branches: 'Les trois pouvoirs',
      types: 'Types de projets',
      statuses: 'Ce que veut dire chaque statut',
      faq: 'Questions fréquentes',
      glossary: 'Glossaire',
    },
    stepsTitle: 'Comment un projet devient une loi',
    steps: [
      {
        title: 'Un élu dépose le projet',
        text: 'Seul un membre du Congrès peut déposer un projet de loi. La personne qui le dépose en est l’auteur (sponsor), et celles qui le soutiennent officiellement sont les coauteurs (cosponsors). Les projets qui augmentent les impôts doivent commencer à la Chambre.',
      },
      {
        title: 'Une commission l’examine',
        text: 'Le projet est envoyé à la commission chargée du sujet. Elle peut tenir des auditions, modifier le texte lors d’une réunion appelée markup et voter pour l’envoyer en séance plénière. La plupart des projets s’arrêtent à cette étape.',
      },
      {
        title: 'La chambre entière vote',
        text: 'Si la commission l’envoie en séance, la Chambre ou le Sénat au complet peut débattre du projet, le modifier et le voter. Au Sénat, il faut 60 voix pour clore le débat sur la plupart des projets.',
      },
      {
        title: "L’autre chambre fait de même",
        text: "Un projet adopté par une chambre passe à l’autre, qui peut l’adopter tel quel, le modifier ou le laisser de côté.",
      },
      {
        title: 'Les deux chambres adoptent le même texte',
        text: "La Chambre et le Sénat doivent adopter exactement les mêmes mots. Si leurs versions diffèrent, elles s’accordent en échangeant des modifications ou au sein d’une commission de conférence.",
      },
      {
        title: 'Le Président décide',
        text: "Le Président peut signer le projet pour qu’il devienne loi, ou y opposer son veto. Le Congrès peut passer outre un veto avec les deux tiers des voix dans les deux chambres. Si le Président ne fait rien pendant 10 jours (dimanches non compris) alors que le Congrès siège, le projet devient loi sans signature. Si le Congrès a levé sa session dans ce délai, le projet meurt : c’est ce qu’on appelle un veto de poche (pocket veto).",
      },
    ],
    fullDetails: (link: ReactNode): ReactNode => <>Pour tous les détails, consultez les {link}.</>,
    fullDetailsLink: 'guides sur la procédure législative de Congress.gov (en anglais)',
    branchesTitle: 'Les trois pouvoirs du gouvernement',
    branchesIntro: 'La Constitution partage le pouvoir fédéral en trois, pour que chaque pouvoir puisse contrôler les deux autres.',
    who: 'Qui :',
    whatItDoes: 'Son rôle :',
    branches: [
      {
        name: 'Pouvoir législatif',
        who: 'Le Congrès : le Sénat (100 sénateurs, 2 par État, mandats de 6 ans) et la Chambre des représentants (435 membres votants, élus par circonscription, mandats de 2 ans, plus 6 membres non votants).',
        does: "Écrit et vote les lois, fixe le budget fédéral, confirme de nombreuses nominations du Président (le Sénat) et peut lancer une procédure de destitution (impeachment) et révoquer des responsables fédéraux.",
      },
      {
        name: 'Pouvoir exécutif',
        who: 'Le Président, le Vice-président, le cabinet et les agences fédérales.',
        does: "Applique et fait respecter les lois, dirige les forces armées, signe les traités avec l’accord du Sénat et peut signer les projets de loi ou y opposer son veto. Le Vice-président préside aussi le Sénat et départage les votes à égalité.",
      },
      {
        name: 'Pouvoir judiciaire',
        who: 'La Cour suprême (9 juges nommés à vie) et les tribunaux fédéraux inférieurs.',
        does: 'Tranche les affaires portant sur la loi fédérale et la Constitution, et peut annuler les lois ou les actes contraires à la Constitution.',
      },
    ],
    typesTitle: "Comment lire le numéro d’un projet",
    typesIntro:
      "Les lettres avant le numéro indiquent où le projet a commencé et de quel type de texte il s’agit. HR 1234 est le projet numéro 1234 de la Chambre.",
    types: [
      { code: 'H.R. / S.', text: 'Un projet de loi qui commence à la Chambre (H.R.) ou au Sénat (S.). Si les deux chambres l’adoptent et que le Président le signe, il devient loi.' },
      { code: 'H.J.Res. / S.J.Res.', text: 'Une résolution commune. Elle fonctionne comme un projet de loi et peut devenir loi. C’est aussi ainsi que le Congrès propose des amendements à la Constitution, qui sont envoyés aux États au lieu du Président.' },
      { code: 'H.Con.Res. / S.Con.Res.', text: 'Une résolution concurrente. Les deux chambres l’adoptent, mais elle ne va pas au Président et n’a pas force de loi. Elle sert par exemple pour le plan budgétaire ou des règles communes aux deux chambres.' },
      { code: 'H.Res. / S.Res.', text: 'Une résolution simple. Une seule chambre la vote. Elle sert pour les règles de cette chambre ou pour exprimer une opinion.' },
    ],
    statusesTitle: 'Ce que veut dire chaque statut sur ce site',
    statuses: [
      { name: 'Déposé', text: 'Le projet a été enregistré et attend d’avancer.' },
      { name: 'En commission', text: 'Une commission examine le projet.' },
      { name: 'Adopté par la Chambre / Adopté par le Sénat', text: "Une chambre a adopté le projet, qui doit maintenant passer par l’autre." },
      { name: 'Transmis au Président', text: 'Les deux chambres ont adopté le même texte, qui attend la décision du Président.' },
      { name: 'Devenu loi', text: 'Le projet a été signé, ou est devenu loi sans signature ou après un veto surmonté.' },
      { name: 'Veto', text: 'Le Président a rejeté le projet. Le Congrès peut encore tenter de passer outre le veto.' },
    ],
    statusesNote:
      'Nous déterminons le statut à partir de la dernière action officielle de chaque projet. La page du projet sur Congress.gov fait donc foi.',
    checkTitle: 'Comment vérifier une affirmation',
    checkIntro: 'Avant de partager une affirmation sur un projet de loi, une loi ou une personnalité politique, prenez une minute pour la vérifier. Les vérificateurs professionnels ne jugent pas une source sur son apparence. Ils ouvrent de nouveaux onglets et regardent ce qu’en disent d’autres sources fiables. C’est ce qu’on appelle la lecture latérale.',
    checks: [
      { title: 'Faites une pause', text: 'Si une affirmation vous met en colère, vous fait peur ou vous enthousiasme, ralentissez. C’est sous le coup de l’émotion que les fausses affirmations sont partagées sans vérification.' },
      { title: 'Découvrez qui est derrière', text: 'Cherchez dans un nouvel onglet le nom de la personne, du groupe ou du site, et voyez ce que d’autres en disent. La page « À propos » du site lui-même ne suffit pas.' },
      { title: 'Cherchez une vérification', text: 'Cherchez l’affirmation avec les mots « fact check » ou « vérification ». Quelqu’un l’a peut-être déjà vérifiée.' },
      { title: 'Trouvez une meilleure couverture', text: 'Voyez si plusieurs médias ou experts fiables rapportent la même chose.' },
      { title: 'Remontez à l’original', text: 'Lisez le projet de loi lui-même sur Congress.gov, le relevé réel du vote, ou la citation ou la vidéo complètes, et pas seulement le résumé de quelqu’un.' },
      { title: 'Vérifiez les preuves', text: 'Demandez-vous quelles données appuient l’affirmation. Pour les coûts et les résultats, cherchez des chiffres officiels de sources comme le Congressional Budget Office ou le Government Accountability Office.' },
      { title: 'Vérifiez la date et le contexte', text: 'De vieux articles et de vieilles photos reviennent souvent comme s’ils étaient nouveaux.' },
      { title: 'Lisez au-delà du titre', text: 'Les titres sont écrits pour attirer les clics. Les détails racontent souvent autre chose.' },
      { title: 'Cherchez à nouveau avec d’autres mots', text: 'Si ce que vous avez trouvé ne tranche pas la question, cherchez à nouveau avec ce que vous venez d’apprendre.' },
    ],
    checkWarning: 'L’apparence ou l’adresse d’un site ne prouvent rien. Une adresse en .gov indique qu’un service de l’État l’a publié, pas qu’il est neutre. N’importe qui peut obtenir une adresse en .org, et une page en .edu peut être la page personnelle de quelqu’un plutôt que celle de l’université.',
    methodsCredit: 'Ces étapes s’inspirent de méthodes reconnues de vérification de l’information : SIFT de Mike Caulfield, Civic Online Reasoning du Digital Inquiry Group, et le News Literacy Project.',
    sourcesTitle: 'Sources fiables',
    sourcesIntro: 'Ces sites sont gérés par le gouvernement fédéral ou par des organisations indépendantes et non partisanes. Ce sont de bons endroits pour vérifier les faits par vous-même. Chaque lien s’ouvre dans un nouvel onglet. La plupart sont en anglais.',
    govTitle: 'Sources officielles du gouvernement',
    checkersTitle: 'Vérificateurs de faits et leçons',
    sourcesNote: 'Aucune source n’est parfaite. En comparer plusieurs est le meilleur moyen d’avoir une vue d’ensemble.',
    newTab: '(s’ouvre dans un nouvel onglet)',
    sources: {
      loc: { name: 'Library of Congress', text: 'La bibliothèque nationale des États-Unis, qui gère aussi Congress.gov et les rapports du CRS. Explorez ses documents historiques, photos et cartes, ou demandez l’aide d’un bibliothécaire.' },
      lawGuides: { name: 'Guides de recherche de la Bibliothèque juridique du Congrès', text: 'Des points de départ pour faire des recherches sur les lois, de l’historique d’un projet de loi jusqu’aux lois des États.' },
      congress: { name: 'Congress.gov', text: 'Le site officiel des projets de loi fédéraux. Lisez le texte complet, voyez qui les a déposés et suivez où ils en sont.' },
      crs: { name: 'CRS Reports', text: 'Des explications simples sur les questions politiques, rédigées pour les membres du Congrès par le Congressional Research Service.' },
      cbo: { name: 'Congressional Budget Office (CBO)', text: 'Des estimations non partisanes du coût d’un projet de loi.' },
      gao: { name: 'Government Accountability Office (GAO)', text: 'Des rapports sur l’efficacité des programmes publics et l’utilisation de l’argent fédéral.' },
      govinfo: { name: 'GovInfo', text: 'Les copies officielles des lois fédérales, du Congressional Record et du Federal Register.' },
      scotus: { name: 'Décisions de la Cour suprême', text: 'Les décisions complètes de la Cour, dans ses propres mots.' },
      factcheck: { name: 'FactCheck.org', text: 'Vérifie les déclarations des responsables politiques des deux partis. Géré par l’Annenberg Public Policy Center de l’Université de Pennsylvanie.' },
      ap: { name: 'AP Fact Check', text: 'L’Associated Press vérifie les affirmations qui circulent dans l’actualité.' },
      nlp: { name: 'News Literacy Project', text: 'Des leçons et des quiz gratuits pour repérer les fausses informations, pour tous les âges.' },
    },
    faqTitle: 'Questions fréquentes',
    faq: {
      whoQ: 'Qui me représente au Congrès ?',
      whoA: (home: ReactNode, officials: ReactNode): ReactNode => (
        <>
          Chaque État a deux sénateurs et au moins un représentant. Saisissez votre adresse dans Trouver mes
          représentants sur notre {home} ou sur la page {officials} pour voir votre représentant et vos deux sénateurs.
        </>
      ),
      homePage: "page d’accueil",
      officialsPage: 'Élus',
      contactQ: 'Comment contacter mes sénateurs ou mon représentant ?',
      contactA: (link: ReactNode): ReactNode => (
        <>
          La page de chaque élu sur ce site indique son téléphone et son site web quand Congress.gov a ces
          informations. Le Sénat publie aussi une {link}.
        </>
      ),
      contactLink: 'liste des coordonnées de tous les sénateurs (en anglais)',
      whyQ: "Pourquoi tant de projets de loi n’avancent-ils jamais ?",
      whyIntro: 'Des milliers de projets sont déposés à chaque Congrès, et seule une petite partie devient loi.',
      whyReasons: [
        'Presque tous les projets vont en commission, et les commissions choisissent ceux qui auront des auditions et des votes. La plupart restent donc à cette étape.',
        'Certains répondent à un problème local ou à une demande des électeurs.',
        'Certains montrent la position d’un élu ou marquent une priorité.',
        'Certains rassemblent des coauteurs au fil du temps, souvent sur plusieurs Congrès.',
        'Certains sont prévus pour être intégrés plus tard à un texte plus large, comme la loi annuelle sur la défense ou une loi budgétaire.',
        'Certains sont des projets jumeaux : une version identique dans l’autre chambre, pour que les deux avancent ensemble.',
      ],
      sourceQ: "D’où viennent ces informations ?",
      sourceA:
        "Les données sur les projets et les élus viennent de l’API officielle de Congress.gov, gérée par la Bibliothèque du Congrès. Notre copie est mise à jour toutes les heures, donc les actions les plus récentes peuvent mettre un peu de temps à apparaître.",
      sidesQ: 'Policy Explained prend-il parti ?',
      sidesA:
        "Non. Le but est d’expliquer ce que disent les projets de loi et où ils en sont, pas de vous dire quoi en penser.",
      languageQ: 'Puis-je lire ce site dans une autre langue ?',
      languageA:
        "Oui. Choisissez une langue dans le menu en haut de n’importe quelle page. Les menus et les guides sont traduits à l’avance. Les titres et les résumés des projets de loi sont traduits automatiquement la première fois que quelqu’un les ouvre, c’est pourquoi le texte officiel en anglais sur Congress.gov fait toujours foi.",
    },
    glossaryTitle: 'Glossaire',
    glossary: [
      { term: 'Amendement (Amendment)', text: "Une modification proposée au texte d’un projet, ou une modification de la Constitution." },
      { term: 'Crédits (Appropriations)', text: "Les lois qui fixent combien d’argent les programmes fédéraux peuvent réellement dépenser chaque année." },
      { term: 'Autorisation (Authorization)', text: "Une loi qui crée ou maintient un programme et indique combien il peut recevoir. L’argent lui-même vient des crédits." },
      { term: 'Clôture (Cloture)', text: 'Un vote du Sénat pour mettre fin au débat. Pour la plupart des projets, il faut 60 voix.' },
      { term: 'Commission (Committee)', text: "Un groupe plus restreint d’élus qui étudie les projets sur un sujet, comme l’agriculture ou les forces armées." },
      { term: 'Congrès numéroté (Congress)', text: 'Chaque Congrès dure deux ans. Par exemple, le 119e Congrès va de janvier 2025 à janvier 2027. Les projets non adoptés avant la fin d’un Congrès doivent être déposés à nouveau.' },
      { term: 'Coauteur (Cosponsor)', text: "Un élu qui soutient officiellement un projet déposé par quelqu’un d’autre." },
      { term: 'Obstruction (Filibuster)', text: "L’utilisation des règles de débat prolongé du Sénat pour retarder ou bloquer un vote." },
      { term: 'Markup', text: "La réunion de commission où les élus modifient le texte d’un projet avant de le voter." },
      { term: 'Passer outre un veto (Override)', text: 'Adopter un projet malgré un veto, ce qui demande les deux tiers des voix dans les deux chambres.' },
      { term: 'Veto de poche (Pocket veto)', text: 'Quand un projet meurt parce que le Président ne le signe pas et que le Congrès a déjà levé sa session.' },
      { term: 'Loi publique (Public law)', text: 'Un projet devenu loi. Il reçoit un numéro comme P.L. 119-1.' },
      { term: 'Quorum', text: 'Le nombre minimum d’élus qui doivent être présents pour siéger.' },
      { term: 'Réconciliation (Reconciliation)', text: 'Une procédure budgétaire qui permet au Sénat d’adopter certains projets fiscaux et budgétaires à la majorité simple, avec un débat limité.' },
      { term: 'Auteur (Sponsor)', text: "L’élu qui dépose un projet." },
      { term: 'Veto', text: "Le rejet d’un projet par le Président." },
    ],
  },
};

export default fr;
