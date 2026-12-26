import { ReactNode } from 'react';

// Every word the site shows, in English. Other languages copy this file's
// shape exactly (TypeScript checks that nothing is missing).
// Entries that are functions fill in numbers, names or links.

const ordinal = (n: number) => {
  const tens = n % 100;
  if (tens >= 11 && tens <= 13) return `${n}th`;
  return `${n}${['th', 'st', 'nd', 'rd'][n % 10] || 'th'}`;
};

export const en = {
  locale: 'en-US',

  common: {
    loading: 'Loading',
    clearAll: 'Clear all',
    search: 'Search',
    signIn: 'Sign in',
    signOut: 'Sign out',
    dashboard: 'Dashboard',
    cancel: 'Cancel',
    go: 'Go',
    tryAgainError: 'Something went wrong. Please try again.',
    saveError: "That didn't save. Please try again.",
  },

  language: {
    label: 'Language',
    choose: 'Choose a language',
  },

  header: {
    openMenu: 'Open menu',
    homeLabel: 'Policy Explained home',
    searchPlaceholder: 'Search bills...',
    searchShort: 'Search bills', // shorter hint for phones
    searchLabel: 'Search bills',
  },

  nav: {
    home: 'Home',
    dashboard: 'Dashboard',
    legislation: 'Legislation',
    news: "News",
    issues: "Issues",
    electedOfficials: 'Elected Officials',
    allOfficials: 'All officials',
    house: 'House of Representatives',
    senators: 'Senators',
    president: 'President',
    vicePresident: 'Vice President',
    scotus: 'SCOTUS',
    educationalResources: 'Educational Resources',
    interactiveMap: 'Interactive Map',
    about: 'About',
  },

  footer: {
    label: 'Footer',
    patreon: 'Support me on Patreon',
    dataSource: 'Bill information comes from the official Congress.gov API.',
    privacy: 'Privacy',
  },

  // Labels for values that come from Congress.gov. Anything not listed shows as is.
  chambers: {
    House: 'House',
    Senate: 'Senate',
    Joint: 'Joint',
  } as Record<string, string>,
  statuses: {
    Introduced: 'Introduced',
    'In Committee': 'In Committee',
    'Passed House': 'Passed House',
    'Passed Senate': 'Passed Senate',
    'Sent to President': 'Sent to President',
    'Became Law': 'Became Law',
    Vetoed: 'Vetoed',
  } as Record<string, string>,
  parties: {
    Democratic: 'Democratic',
    Republican: 'Republican',
    Independent: 'Independent',
  } as Record<string, string>,
  policyAreas: {} as Record<string, string>,
  states: {} as Record<string, string>,

  // Error messages the server sends, so they can be shown in other languages.
  serverErrors: {} as Record<string, string>,

  bills: {
    congress: (n: number) => `${ordinal(n)} Congress`,
    latestAction: 'Latest action',
    latestActionOn: (date: string) => `Latest action (${date})`,
  },

  home: {
    heroTitle: 'Who represents you in Congress?',
    heroText:
      "Enter your address to meet your representative and two senators, then follow the bills they're working on, in plain language from official Congress.gov data.",
    sections: {
      legislation: {
        title: 'Legislation',
        text: 'Search bills from {year} to today and see where each one stands.',
        link: 'Browse bills',
      },
      officials: {
        title: 'Elected Officials',
        text: 'Find your senators and representative, and see the bills they sponsor.',
        link: 'Meet your officials',
      },
      learn: {
        title: 'How Congress Works',
        text: 'Plain-language guides to how a bill becomes law, the three branches, and common terms.',
        link: 'Start learning',
      },
    },
    latestTitle: 'Latest activity in Congress',
    seeAll: 'See all bills',
    loadingLatest: 'Loading the newest bills',
    latestError: "The newest bills couldn't load right now. Please try again in a few minutes.",
    noBills: 'No bills have loaded yet. Check back soon.',
    followTitle: 'Follow the bills you care about',
    followText: 'Make a free account to track bills and officials on your own Dashboard.',
    followButton: 'Sign in or sign up',
  },

  reps: {
    placeholder: 'Your home address, like 123 Main St, Sacramento, CA',
    addressLabel: 'Your home address',
    button: 'Find My Representatives',
    privacy:
      "Enter your full street address, city and state. We send it to the U.S. Census Bureau only to find your district, and we don't keep it.",
    looking: 'Looking up your district',
    zipHint:
      "A ZIP code alone isn't enough, because many ZIP codes are split between more than one district. Please add your street address, city and state, like 123 Main St, Vacaville, CA.",
    searchFailed: "That search didn't work. Please try again.",
    resultsFor: (place: string) => `Your Representatives for ${place}`,
    noMembers: "We found your district but don't have its members loaded yet. Please check back soon.",
    saved: (dashboardLink: ReactNode): ReactNode => (
      <>Saved. Your representatives now show on your {dashboardLink}.</>
    ),
    saveButton: 'Save to my Dashboard',
    saveNote: 'This saves your state and district, not your street address.',
    signInToSave: (signInLink: ReactNode): ReactNode => (
      <>{signInLink} to save your representatives to your Dashboard.</>
    ),
    district: (state: string, district: number) => `${state}, District ${district}`,
    atLarge: (state: string) => `${state} (at large)`,
  },

  track: {
    signInToTrack: 'Sign in to track',
    tracking: 'Tracking',
    track: 'Track',
  },

  legislation: {
    title: 'Legislation',
    intro:
      'Search bills by keyword or bill number (like "HR 1234"), then narrow them down by chamber, status, Congress, topic, sponsor or committee.',
    searchLabel: 'Search bills',
    searchPlaceholder: 'Try health care, veterans or HR 1234',
    englishSearchNote: '',
    chamber: 'Chamber',
    bothChambers: 'Both',
    status: 'Status',
    anyStatus: 'Any status',
    congress: 'Congress',
    anyCongress: 'Any Congress',
    sortBy: 'Sort by',
    sortLatest: 'Latest action',
    sortIntroduced: 'Recently introduced',
    topic: 'Topic',
    anyTopic: 'Any topic',
    sponsor: 'Sponsor',
    sponsorPlaceholder: 'Type a name',
    noSponsors: 'No matching members',
    committee: 'Committee',
    anyCommittee: 'Any committee',
    loadingBills: 'Loading bills',
    loadError: "Bills couldn't load right now. Please try again later.",
    noMatches: 'No bills match these filters. Try fewer filters or different words.',
    noneYet: 'No bills found yet.',
    olderBills: (year: string, link: ReactNode): ReactNode => (
      <>Policy Explained has bills from {year} to today. For older bills, search {link}.</>
    ),
    olderBillsLink: 'Congress.gov',
    stillLoading:
      ' Sponsor and committee details are still being added for older bills, so more results will show up over the next few days.',
    count: (total: string, n: number, search: string) =>
      `${total} ${n === 1 ? 'bill' : 'bills'}${search ? ` matching "${search}"` : ''}`,
  },

  bill: {
    loading: 'Loading bill',
    notFound: "We couldn't find that bill, or it couldn't load right now.",
    back: 'Back to all bills',
    sponsor: 'Sponsor',
    cosponsors: 'Cosponsors',
    introduced: 'Introduced',
    latestAction: 'Latest action',
    plainEnglish: 'In plain words',
    plainNote: "Written by AI from the official summary below, so it may leave out details. If they differ, the official summary is right.",
    plainLoading: "Writing a plain-words version…",
    sidesTitle: "What each side says",
    sidesNote: "Summed up by AI from the official committee report, in each side’s own terms. Policy Explained doesn’t take a side.",
    sidesLink: "Read the committee report",
    officialSummary: 'Official summary',
    writtenByCrs: 'Written by the Congressional Research Service',
    noSummary: 'No official summary yet. Summaries are usually added a few weeks after a bill is introduced.',
    readFull: 'Read the full bill on Congress.gov',
    // Shown only when the page is in another language.
    translating: '',
    machineNote: '',
    showEnglish: '',
    showTranslation: '',
    limitNote: '',
    errorNote: '',
    summaryTooLong: '',
    sourcesTitle: 'Where this information comes from',
    sourceData: 'Bill details come from Congress.gov, the official website for federal legislation, run by the Library of Congress.',
    sourceSummary: 'The official summary is written by the Congressional Research Service, a nonpartisan office that works for Congress.',
    aiNote: "On bill pages, Policy Explained uses AI for two things: writing a plain-words version of a bill’s official summary, which is always shown with the official summary, and translating pages into other languages. The English official text is always the official version.",
    lastUpdated: (date: string) => `Congress.gov last updated this bill on ${date}.`,
  },

  officials: {
    title: 'Elected Officials',
    intro: "Find who represents you in Washington, what they're working on, and how each office works.",
    findTitle: 'Find your Representatives',
    learnMore: 'Learn more',
    sections: {
      house: { title: 'House of Representatives', text: '435 voting members, one for each district.' },
      senate: { title: 'Senators', text: 'Two senators for each state.' },
      president: { title: 'Office of the President', text: 'Leads the executive branch and signs or vetoes bills.' },
      vicePresident: { title: 'Office of the Vice President', text: 'Breaks ties in the Senate.' },
      scotus: { title: 'Supreme Court', text: 'Nine justices who decide if laws follow the Constitution.' },
    },
  },

  members: {
    house: {
      title: 'House of Representatives',
      intro: 'The House has 435 voting members, each elected every two years to represent one district. Find yours by state.',
    },
    senate: {
      title: 'Senators',
      intro: 'Each state has two senators, elected to six-year terms. Find yours by state.',
    },
    searchByName: 'Search by name',
    state: 'State',
    allStates: 'All states',
    party: 'Party',
    allParties: 'All parties',
    loading: 'Loading members',
    loadError: "Members of Congress couldn't load right now. Please try again later.",
    noMatches: 'No members match these filters.',
    count: (n: number) => `${n} ${n === 1 ? 'member' : 'members'}`,
    senatorFrom: (state: string) => `Senator from ${state}`,
    repAtLarge: (state: string) => `Representative for ${state} (at large)`,
    repForDistrict: (state: string, district: number) => `Representative for ${state}, District ${district}`,
  },

  member: {
    loading: 'Loading member',
    notFound: "We couldn't find that member of Congress, or their page couldn't load right now.",
    backToOfficials: 'Back to elected officials',
    backToSenators: 'Back to all senators',
    backToHouse: 'Back to the House',
    since: (year: string | number) => `In Congress since ${year}`,
    notServing: 'No longer serving',
    sponsored: 'Bills sponsored',
    cosponsored: 'Bills cosponsored',
    phone: 'DC office phone',
    office: 'DC office',
    website: 'Official website',
    recentBills: 'Recent bills they sponsored',
    noRecent: 'No recent bills found.',
    showingRecent: 'Showing their 10 most recent bills.',
  },

  offices: {
    president: {
      title: 'Office of the President',
      paragraphs: [
        'The President leads the executive branch, which carries out the laws Congress passes. The President is elected every four years and can serve two terms.',
        'When Congress passes a bill, the President can sign it into law or veto it. Congress can override a veto with a two-thirds vote in both the House and the Senate.',
        "The President also commands the armed forces, makes treaties with the Senate's approval, and nominates federal judges, Supreme Court justices and cabinet members.",
      ],
      linkLabel: 'See the current administration at WhiteHouse.gov',
    },
    vicePresident: {
      title: 'Office of the Vice President',
      paragraphs: [
        'The Vice President is elected on the same ticket as the President and is first in line to take over if the President can no longer serve.',
        "The Vice President is also President of the Senate. They don't vote on most bills, but they cast the deciding vote when the Senate is tied 50 to 50.",
      ],
      linkLabel: 'See the current administration at WhiteHouse.gov',
    },
    scotus: {
      title: 'Supreme Court',
      paragraphs: [
        'The Supreme Court is the highest court in the country. It has nine justices: one Chief Justice and eight Associate Justices.',
        'Justices are nominated by the President and confirmed by the Senate, and they can serve for life.',
        'The Court decides whether laws and government actions follow the Constitution. Its rulings apply nationwide and can only be changed by a later ruling or a constitutional amendment.',
      ],
      linkLabel: 'See the current justices at SupremeCourt.gov',
    },
  },

  dashboard: {
    title: 'Your Dashboard',
    signedOutText: 'Sign in to keep a list of the bills and elected officials you want to follow.',
    signedInAs: (who: string) => `Signed in as ${who}`,
    loadingTracked: 'Loading your tracked items',
    myReps: 'My Representatives',
    districtLoadError: "Your saved representatives couldn't load. Please refresh the page.",
    removeError: "That didn't remove. Please try again.",
    changeAddress: 'Change address',
    remove: 'Remove',
    enterAddress: 'Enter your address, then choose Save to keep your representatives here.',
    billsTracked: (n: number) => `Bills you track (${n})`,
    noBills: (legislationLink: ReactNode): ReactNode => (
      <>You aren't tracking any bills yet. Open a bill from {legislationLink} and choose Track.</>
    ),
    billLoadError: (id: string) => `We couldn't load the details for bill ${id}.`,
    openIt: 'Open it',
    officialsTracked: (n: number) => `Officials you track (${n})`,
    noOfficials: (officialsLink: ReactNode): ReactNode => (
      <>You aren't tracking any officials yet. Find yours under {officialsLink} and choose Track.</>
    ),
  },

  privacy: {
    title: 'Privacy',
    updated: (date: string) => `Last updated ${date}`,
    intro: 'Policy Explained keeps as little information about you as it can. This page explains what the site stores, what it sends to other services, and what you can remove.',
    sections: [
      {
        title: 'If you just browse',
        items: [
          'You don’t need an account to read bills, find your representatives or use the guides.',
          'Your language choice is saved only in your own browser, so the site opens in that language next time.',
          'The site uses Google Analytics for Firebase to count visits and see which pages are used. Google collects information such as the pages you view, your device and browser and your general area, and uses cookies to tell visits apart.',
          'Fonts load from Google Fonts and pictures of members of Congress load from Congress.gov, so those services receive your browser’s request.',
        ],
      },
      {
        title: 'If you look up your address',
        items: [
          'Your address is sent from our server to the U.S. Census Bureau’s address lookup to find your congressional district. The Census Bureau sees the address, but not who you are.',
          'Policy Explained does not save the address.',
        ],
      },
      {
        title: 'If you make an account',
        items: [
          'Sign-in is handled by Google Firebase, which keeps your email address, and your name if you sign in with Google. Your password goes straight to Firebase and is never stored by Policy Explained.',
          'Policy Explained stores your account ID with the bills and officials you track.',
          'If you save your district on your Dashboard, only the state and district number are kept, never your street address.',
          'You can remove tracked items and your saved district from your Dashboard at any time. To delete your account, send a request on the Report a problem page.',
        ],
      },
      {
        title: 'If you report a mistake',
        items: [
          'Your report, the page it is about and your language are kept until the report is handled, then deleted.',
          'Your email is kept only if you add it, and is used only to reply to you.',
          'To limit spam, your connection is kept only as a scrambled code that changes every day.',
        ],
      },
      {
        title: 'Translations',
        items: [
          'When a page is translated, only the bill’s public text is sent to Cloudflare’s AI service. Nothing about you is sent.',
        ],
      },
      {
        title: 'What Policy Explained doesn’t do',
        items: [
          'Policy Explained doesn’t sell your information, and there are no ads.',
          'The site runs on Cloudflare, which handles your connection to deliver pages, as any web host does.',
        ],
      },
    ],
  },

  login: {
    unavailable: "Sign-in isn't available right now.",
    createTitle: 'Create an account',
    welcomeTitle: 'Welcome back',
    createText: 'An account lets you track bills and officials on your Dashboard.',
    welcomeText: 'Sign in to see the bills and officials you track.',
    email: 'Email address',
    password: 'Password',
    forgot: 'Forgot your password?',
    signUp: 'Sign up',
    signIn: 'Sign in',
    or: 'or',
    google: 'Continue with Google',
    haveAccount: 'Already have an account?',
    noAccount: "Don't have an account yet?",
    signInHere: 'Sign in here',
    signUpHere: 'Sign up here',
    typeEmailFirst: 'Type your email above first, then choose "Forgot your password?" again.',
    resetSent: (email: string) => `If there's an account for ${email}, a reset link is on its way.`,
    errors: {
      wrongPassword: "That email and password don't match an account.",
      emailInUse: 'There is already an account with that email. Try signing in.',
      weakPassword: 'Please use a password with at least 6 characters.',
      invalidEmail: 'Please enter a valid email address.',
      popupClosed: 'The Google window was closed before signing in finished.',
      unauthorizedDomain: "Sign-in isn't set up for this web address yet.",
      tooManyRequests: 'Too many tries. Please wait a few minutes and try again.',
    },
  },

  report: {
    button: 'Report a mistake',
    prompt: 'See something wrong on this page?',
    title: 'Report a mistake',
    intro: 'Tell us what looks wrong and, if you can, where you saw the correct information. Every report is checked against the official source.',
    messageLabel: 'What looks wrong?',
    emailLabel: 'Your email (optional)',
    emailHelp: 'Only if you would like a reply. It is not used for anything else.',
    send: 'Send report',
    sending: 'Sending',
    thanks: 'Thank you. We will check it against the official source and fix it if it is wrong.',
    close: 'Close',
    error: 'That didn\'t send. Please try again in a few minutes.',
    tooShort: 'Please describe the problem in a few words.',
    tooMany: 'Too many reports have been sent from here today. Please try again tomorrow.',
    badEmail: 'That email address doesn’t look right. Check it, or leave it blank.',
    pageTitle: 'Report a problem',
    pageIntro: 'Found a mistake, a broken link or something hard to understand? Let us know.',
    correctionsTitle: 'How corrections work',
    correctionsText: 'Every report is checked against the official source, and mistakes on Policy Explained are fixed as soon as possible. Bill details come straight from Congress.gov, so an error there is corrected when Congress.gov updates its record.',
    footer: 'Report a problem',
    aboutLink: 'Found a mistake? Report a problem',
  },

  comingSoon: {
    text: 'This section is coming soon.',
    meanwhile: (link: ReactNode): ReactNode => <>In the meantime, you can browse {link}.</>,
    currentLegislation: 'current legislation',
  },

  about: {
    title: 'About Policy Explained',
    mission: 'Expanding civic access for everyone',
    missionText: 'Policy Explained makes legislation and policy easy to find and understand, so anyone can feel informed and empowered to take part.',
    sections: [
      { title: 'What you can do here', text: 'Look up the bills Congress is working on, find out who represents you, follow bills and officials on your own Dashboard, and learn how Congress works. The site is available in 19 languages.' },
      { title: 'Independent and nonpartisan', text: 'Policy Explained is an independent project. It has no ties to any political party, candidate, campaign, or government agency, and it does not tell you what to think about any bill. Even the site’s colors avoid party red and blue.' },
      { title: 'Where the information comes from', text: 'Information about bills and members of Congress comes from Congress.gov, the official website run by the Library of Congress. The Congressional Research Service writes the official bill summaries, and address searches use the U.S. Census Bureau. Every bill page links to its official record. Issue guides also use studies, and each one shows who paid for it.' },
      { title: 'How AI is used', text: "AI writes a plain-words version of each bill’s official summary and sums up what each side says in official committee reports. These are always shown next to the official text, and they never add opinions. AI also translates pages into other languages. The English text is always the official version, and every translated bill page links back to the English. AI also drafts the issue guides from the sources they link to, and a person reviews them before they are published." },
      { title: 'How the site is funded', text: 'Policy Explained is supported by readers on Patreon, and the site has no ads.' },
    ],
    patreon: 'Support Policy Explained on Patreon',
    learnMore: 'Learn how to check a claim, and see our list of trusted sources',
  },

  notFound: {
    title: 'Page not found',
    text: "We couldn't find that page.",
    home: 'Go to the home page',
  },

  news: {
    title: "News",
    intro: "Official updates from Congress and federal agencies, newest first: floor activity, new laws, cost estimates, watchdog reports and research. Each headline opens on the official website.",
    source: "Source",
    allSources: "All sources",
    loading: "Loading news",
    error: "News couldn't load right now. Please try again later.",
    empty: "No headlines yet. The site checks each source about once an hour.",
    more: "Show more",
    englishNote: "Headlines are shown in English, as the official sources publish them.",
    inTheNews: "In the news",
  },

  issues: {
    title: "Issues",
    intro: "Big topics in the news, explained with facts. Each guide covers what the bills would do, what studies found and who paid for them, and what each side says.",
    englishNote: "",
    loading: "Loading",
    error: "This couldn’t load right now. Please try again later.",
    notFound: "There is no guide for that issue yet.",
    all: "All issues",
    read: "Read the guide",
    checked: (date: string) => `Sources last checked ${date}.`,
    onThisPage: "On this page",
    short: "The short version",
    today: "How things are today",
    how: "How it would work",
    bills: "Bills in Congress",
    billsNote: "Open a bill to see its official summary and where it stands now.",
    moreBills: "Search for more bills on this issue",
    findings: "What the studies found",
    differ: "Why the estimates differ",
    sides: "What each side says",
    sidesNote: "These are each side’s own arguments, not findings. Follow the links to read them in full.",
    supporters: "Supporters",
    opponents: "Opponents",
    faq: "Common questions",
    studies: "Source library",
    checksTitle: "How we choose studies",
    checksIntro: "We treat every study the same way, whatever its politics:",
    checks: [
      { term: "Money", text: "no industry, big personal donor or advocacy group paid for it." },
      { term: "Method", text: "it shows its data and how it got its answer." },
      { term: "Review", text: "we look for studies that were checked by experts who didn’t write them. Three government reports in the minimum wage guide don’t say whether outside experts reviewed them." },
      { term: "Disagreement", text: "if other good studies reached a different result, the guide tells you." },
    ],
    studiesNote: "For every study here, we show who paid for it and what we know about who checked it. Numbers you see elsewhere may come from studies we left out.",
    paidBy: "Paid for by:",
    checkedBy: "Checked by:",
    goodToKnow: "Good to know:",
    found: "What it found:",
    otherSources: "Other sources on this page",
  },
  assistant: {
    button: "Ask a question",
    title: "Ask a question",
    intro: "Ask about a bill or how Congress works. Every answer links its sources. No opinions or voting advice.",
    placeholder: "Type your question",
    send: "Send",
    close: "Close",
    thinking: "Looking it up…",
    sources: "Sources",
    openHere: "Open on this site",
    guide: "Read the full guide:",
    study: "Related study:",
    decline: "I only share facts with sources, so I don’t give opinions, predictions or voting advice. I can explain what a bill says, where it stands or how Congress works.",
    offTopic: "I can answer questions about bills, Congress and how the U.S. government works.",
    notFound: "I couldn’t find that in my sources, so I won’t guess. Try searching bills or asking another way.",
    billsOnly: "I couldn’t answer that from official sources, but these bills match your question:",
    resting: (time: string) => `I’m resting until ${time}, when the free daily allowance resets. You can still search bills.`,
    slowDown: "That’s a lot of questions at once. Please wait a minute and try again.",
    error: "Something went wrong. Please try again in a minute.",
    tooLong: "Please keep your question under 500 characters.",
    searchLink: "Search bills",
    checkNote: "Answers can have mistakes, so check the sources.",
  },
  learn: {
    title: 'How Congress Works',
    intro: 'Short, plain-language guides to how federal laws are made and who makes them.',
    onThisPage: 'On this page',
    nav: {
      check: 'How to check a claim',
      sources: 'Trusted sources',
      steps: 'How a bill becomes law',
      branches: 'The three branches',
      types: 'Types of bills',
      statuses: 'What our statuses mean',
      faq: 'FAQ',
      glossary: 'Glossary',
    },
    stepsTitle: 'How a bill becomes law',
    steps: [
      {
        title: 'A member introduces the bill',
        text: 'Only a member of Congress can introduce a bill. The member who introduces it is the sponsor, and others who sign on are cosponsors. Bills that raise taxes must start in the House.',
      },
      {
        title: 'A committee reviews it',
        text: 'The bill is sent to the committee that covers its subject. The committee can hold hearings, change the text in a meeting called a markup, and vote to send it to the full chamber. Most bills never get past this step.',
      },
      {
        title: 'The full chamber votes',
        text: 'If the committee sends the bill on, the full House or Senate can debate it, change it and vote on it. In the Senate, ending debate on most bills takes 60 votes.',
      },
      {
        title: 'The other chamber does the same',
        text: 'A bill that passes one chamber goes to the other, which can pass it as is, change it, or ignore it.',
      },
      {
        title: 'Both chambers agree on one text',
        text: 'The House and Senate must pass exactly the same words. If their versions differ, they work it out by sending changes back and forth or through a conference committee.',
      },
      {
        title: 'The President acts',
        text: 'The President can sign the bill into law or veto it. Congress can override a veto with a two-thirds vote in both chambers. If the President does nothing for 10 days (not counting Sundays) while Congress is in session, the bill becomes law without a signature. If Congress has adjourned in that time, the bill dies, which is called a pocket veto.',
      },
    ],
    fullDetails: (link: ReactNode): ReactNode => <>For the full details, see the {link}.</>,
    fullDetailsLink: 'legislative process guides on Congress.gov',
    branchesTitle: 'The three branches of government',
    branchesIntro: 'The Constitution splits federal power three ways so that each branch can check the others.',
    who: 'Who:',
    whatItDoes: 'What it does:',
    branches: [
      {
        name: 'Legislative branch',
        who: 'Congress: the Senate (100 senators, 2 per state, 6-year terms) and the House of Representatives (435 voting members elected by district, 2-year terms, plus 6 non-voting members).',
        does: 'Writes and passes laws, sets the federal budget, confirms many presidential nominees (Senate), and can impeach and remove federal officials.',
      },
      {
        name: 'Executive branch',
        who: 'The President, the Vice President, the Cabinet and federal agencies.',
        does: 'Carries out and enforces the laws, leads the military, makes treaties with the Senate’s approval, and can sign or veto bills. The Vice President also presides over the Senate and breaks tie votes there.',
      },
      {
        name: 'Judicial branch',
        who: 'The Supreme Court (9 justices appointed for life) and the lower federal courts.',
        does: 'Decides cases about federal law and the Constitution, and can strike down laws or actions that break the Constitution.',
      },
    ],
    typesTitle: 'Reading a bill number',
    typesIntro:
      'The letters before a bill’s number tell you where it started and what kind of measure it is. HR 1234 is House bill number 1234.',
    types: [
      { code: 'H.R. / S.', text: 'A bill that starts in the House (H.R.) or Senate (S.). If both chambers pass it and the President signs it, it becomes law.' },
      { code: 'H.J.Res. / S.J.Res.', text: 'A joint resolution. It works like a bill and can become law. It is also how Congress proposes amendments to the Constitution, which go to the states instead of the President.' },
      { code: 'H.Con.Res. / S.Con.Res.', text: 'A concurrent resolution. Both chambers pass it, but it does not go to the President and is not a law. It is used for things like the budget outline or joint rules.' },
      { code: 'H.Res. / S.Res.', text: 'A simple resolution. Only one chamber votes on it. It is used for that chamber’s own rules or to express an opinion.' },
    ],
    statusesTitle: 'What the statuses on this site mean',
    statuses: [
      { name: 'Introduced', text: 'The bill was filed and is waiting for action.' },
      { name: 'In Committee', text: 'A committee is reviewing the bill.' },
      { name: 'Passed House / Passed Senate', text: 'One chamber has passed the bill, and it now needs the other.' },
      { name: 'Sent to President', text: 'Both chambers passed the same text, and it is waiting for the President.' },
      { name: 'Became Law', text: 'The bill was signed, or became law without a signature or by a veto override.' },
      { name: 'Vetoed', text: 'The President rejected the bill. Congress can still try to override the veto.' },
    ],
    statusesNote: 'We work these out from each bill’s latest official action, so a bill’s page on Congress.gov is the final word.',
    checkTitle: 'How to check a claim',
    checkIntro: 'Before you share a claim about a bill, a law or a politician, take a minute to check it. Professional fact-checkers don’t judge a source by how it looks. They open new tabs and see what other trusted sources say. This is called lateral reading.',
    checks: [
      { title: 'Pause', text: 'If a claim makes you angry, scared or thrilled, slow down. Strong feelings are when false claims get shared without a second look.' },
      { title: 'Find out who is behind it', text: 'Search the name of the person, group or website in a new tab and see what others say about them. A site’s own About page isn’t enough.' },
      { title: 'Look for a fact-check', text: 'Search the claim along with the words “fact check.” Someone may have checked it already.' },
      { title: 'Find better coverage', text: 'See whether several reliable news outlets or experts report the same thing.' },
      { title: 'Go to the original', text: 'Read the bill itself on Congress.gov, the actual vote record, or the full quote or video, not just someone’s summary of it.' },
      { title: 'Check the evidence', text: 'Ask what data backs the claim. For costs and results, look for official numbers from sources like the Congressional Budget Office or the Government Accountability Office.' },
      { title: 'Check the date and context', text: 'Old stories and photos often come back around as if they were new.' },
      { title: 'Read past the headline', text: 'Headlines are written to get clicks. The details often tell a different story.' },
      { title: 'Search again with new words', text: 'If what you found doesn’t settle it, search again using what you just learned.' },
    ],
    checkWarning: 'A website’s look or address isn’t proof. A .gov address tells you a government office published it, not that it’s neutral. Anyone can get a .org address, and a .edu page may be one person’s page rather than the school’s.',
    methodsCredit: 'These steps come from well-known ways of checking information: SIFT by Mike Caulfield, Civic Online Reasoning by the Digital Inquiry Group, and the News Literacy Project.',
    sourcesTitle: 'Trusted sources',
    sourcesIntro: 'These sites are run by the federal government or by independent, nonpartisan organizations. They’re good places to check facts for yourself. Each link opens in a new tab.',
    govTitle: 'Official government sources',
    checkersTitle: 'Fact-checkers and lessons',
    sourcesNote: 'No single source is perfect. Comparing a few is the best way to get the full picture.',
    newTab: '(opens in a new tab)',
    sources: {
      loc: { name: 'Library of Congress', text: 'The nation’s library, which also runs Congress.gov and CRS Reports. Search its historical documents, photos and maps, or ask a librarian for help.' },
      lawGuides: { name: 'Law Library of Congress research guides', text: 'Starting points for researching laws, from tracing a bill’s history to finding state laws.' },
      congress: { name: 'Congress.gov', text: 'The official site for federal bills. Read a bill’s full text, see its sponsors and track where it stands.' },
      crs: { name: 'CRS Reports', text: 'Plain-language background on policy issues, written for members of Congress by the Congressional Research Service.' },
      cbo: { name: 'Congressional Budget Office (CBO)', text: 'Nonpartisan estimates of what a bill would cost.' },
      gao: { name: 'Government Accountability Office (GAO)', text: 'Reports on whether government programs work and how federal money is spent.' },
      govinfo: { name: 'GovInfo', text: 'Official copies of federal laws, the Congressional Record and the Federal Register.' },
      scotus: { name: 'Supreme Court opinions', text: 'The Court’s full rulings, in its own words.' },
      factcheck: { name: 'FactCheck.org', text: 'Checks claims by politicians of both parties. Run by the Annenberg Public Policy Center at the University of Pennsylvania.' },
      ap: { name: 'AP Fact Check', text: 'The Associated Press checks claims that spread in the news.' },
      nlp: { name: 'News Literacy Project', text: 'Free lessons and quizzes on spotting false information, for all ages.' },
    },
    faqTitle: 'Frequently asked questions',
    faq: {
      whoQ: 'Who represents me in Congress?',
      whoA: (home: ReactNode, officials: ReactNode): ReactNode => (
        <>
          Every state has two senators and at least one representative. Enter your street address in Find your
          representatives on our {home} or {officials} page to see your representative and both senators.
        </>
      ),
      homePage: 'home page',
      officialsPage: 'Elected Officials',
      contactQ: 'How do I contact my senators or representative?',
      contactA: (link: ReactNode): ReactNode => (
        <>
          Each official’s page here lists their phone number and website when Congress.gov has them. The Senate also
          keeps a {link}.
        </>
      ),
      contactLink: 'contact list for every senator',
      whyQ: 'Why do so many bills never move?',
      whyIntro: 'Thousands of bills are introduced in each Congress, and only a small share become law.',
      whyReasons: [
        'Nearly every bill is sent to a committee, and committees choose which ones get hearings and votes, so most stop there.',
        'Some bills respond to an issue back home or a request from constituents.',
        'Some show where a member stands or put a priority on the record.',
        'Some build cosponsor support over time, often across several Congresses.',
        'Some are meant to be added later to a larger bill, like the annual defense bill or a spending bill.',
        'Some are companion bills: a matching version in the other chamber so both move together.',
      ],
      sourceQ: 'Where does this information come from?',
      sourceA:
        'Bill and member details come from the official Congress.gov API, run by the Library of Congress. Our copy refreshes every hour, so the newest actions can take a little while to appear.',
      sidesQ: 'Does Policy Explained take sides?',
      sidesA: 'No. The goal is to explain what bills say and where they stand, not to tell you what to think about them.',
      languageQ: 'Can I read this site in another language?',
      languageA:
        'Yes. Choose a language from the menu at the top of any page. Menus and guides are translated ahead of time. Bill titles and summaries are translated automatically the first time someone opens them, so the official English text on Congress.gov is always the final word.',
    },
    glossaryTitle: 'Glossary',
    glossary: [
      { term: 'Amendment', text: 'A proposed change to a bill’s text, or a change to the Constitution.' },
      { term: 'Appropriations', text: 'Bills that set how much money federal programs can actually spend each year.' },
      { term: 'Authorization', text: 'A law that creates or continues a program and says how much it may be funded. The money itself comes from appropriations.' },
      { term: 'Cloture', text: 'A Senate vote to end debate. On most bills it takes 60 votes.' },
      { term: 'Committee', text: 'A smaller group of members that studies bills on one subject, like agriculture or armed services.' },
      { term: 'Congress (numbered)', text: 'Each Congress lasts two years. For example, the 119th Congress runs from January 2025 to January 2027. Bills that have not passed by the end of a Congress have to be introduced again.' },
      { term: 'Cosponsor', text: 'A member who formally supports a bill someone else introduced.' },
      { term: 'Filibuster', text: 'Using the Senate’s long debate rules to delay or block a vote.' },
      { term: 'Markup', text: 'The committee meeting where members change a bill’s text before voting on it.' },
      { term: 'Override', text: 'Passing a bill despite a veto, which takes a two-thirds vote in both chambers.' },
      { term: 'Pocket veto', text: 'When a bill dies because the President does not sign it and Congress has adjourned.' },
      { term: 'Public law', text: 'A bill that has become law. It gets a number like P.L. 119-1.' },
      { term: 'Quorum', text: 'The minimum number of members who must be present to do business.' },
      { term: 'Reconciliation', text: 'A budget process that lets some tax and spending bills pass the Senate with a simple majority and limited debate.' },
      { term: 'Sponsor', text: 'The member who introduces a bill.' },
      { term: 'Veto', text: 'The President’s rejection of a bill.' },
    ],
  },
};

export type Messages = typeof en;
