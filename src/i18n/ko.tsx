import { ReactNode } from 'react';
import type { Messages } from './en';

// 한국어 (standard Korean in the polite 합니다/하세요 style, as Korean
// Americans read it). Must have exactly the same entries as en.tsx. Glossary
// terms keep the English word in parentheses, because bill titles and official
// summaries on Congress.gov use the English terms.

const ko: Messages = {
  locale: 'ko-KR',

  common: {
    loading: '불러오는 중',
    clearAll: '모두 지우기',
    search: '검색',
    signIn: '로그인',
    signOut: '로그아웃',
    dashboard: '대시보드',
    cancel: '취소',
    go: '이동',
    tryAgainError: '문제가 생겼습니다. 다시 시도해 주세요.',
    saveError: '저장하지 못했습니다. 다시 시도해 주세요.',
  },

  language: {
    label: '언어',
    choose: '언어 선택',
  },

  header: {
    openMenu: '메뉴 열기',
    homeLabel: 'PolicyExplained 홈페이지',
    searchPlaceholder: '법안 검색...',
    searchShort: '검색', // shorter hint for phones
    searchLabel: '법안 검색',
  },

  nav: {
    home: '홈',
    dashboard: '대시보드',
    legislation: '법안',
    electedOfficials: '선출직 공직자',
    allOfficials: '모든 공직자',
    house: '하원',
    senators: '상원의원',
    president: '대통령',
    vicePresident: '부통령',
    scotus: '연방대법원',
    educationalResources: '교육 자료',
    interactiveMap: '인터랙티브 지도',
  },

  footer: {
    label: '바닥글',
    patreon: 'Patreon에서 후원하기',
    dataSource: '법안 정보는 Congress.gov 공식 API에서 가져옵니다.',
  },

  chambers: {
    House: '하원',
    Senate: '상원',
    Joint: '양원 공동',
  },
  statuses: {
    Introduced: '발의됨',
    'In Committee': '위원회 심사 중',
    'Passed House': '하원 통과',
    'Passed Senate': '상원 통과',
    'Sent to President': '대통령에게 송부됨',
    'Became Law': '법률로 제정됨',
    Vetoed: '거부권 행사됨',
  },
  parties: {
    Democratic: '민주당',
    Republican: '공화당',
    Independent: '무소속',
  },
  policyAreas: {
    'Agriculture and Food': '농업 및 식품',
    Animals: '동물',
    'Armed Forces and National Security': '군대 및 국가 안보',
    'Arts, Culture, Religion': '예술, 문화, 종교',
    'Civil Rights and Liberties, Minority Issues': '시민권과 자유, 소수자 문제',
    Commerce: '상업',
    Congress: '의회',
    'Crime and Law Enforcement': '범죄 및 법 집행',
    'Economics and Public Finance': '경제 및 공공 재정',
    Education: '교육',
    'Emergency Management': '재난 관리',
    Energy: '에너지',
    'Environmental Protection': '환경 보호',
    Families: '가족',
    'Finance and Financial Sector': '금융 및 금융 부문',
    'Foreign Trade and International Finance': '대외 무역 및 국제 금융',
    'Government Operations and Politics': '정부 운영 및 정치',
    Health: '보건',
    'Housing and Community Development': '주택 및 지역 개발',
    Immigration: '이민',
    'International Affairs': '국제 문제',
    'Labor and Employment': '노동 및 고용',
    Law: '법률',
    'Native Americans': '아메리카 원주민',
    'Private Legislation': '개인 법안',
    'Public Lands and Natural Resources': '공유지 및 천연자원',
    'Science, Technology, Communications': '과학, 기술, 통신',
    'Social Sciences and History': '사회과학 및 역사',
    'Social Welfare': '사회 복지',
    'Sports and Recreation': '스포츠 및 여가',
    Taxation: '조세',
    'Transportation and Public Works': '교통 및 공공사업',
    'Water Resources Development': '수자원 개발',
  },
  states: {
    Alabama: '앨라배마',
    Alaska: '알래스카',
    Arizona: '애리조나',
    Arkansas: '아칸소',
    California: '캘리포니아',
    Colorado: '콜로라도',
    Connecticut: '코네티컷',
    Delaware: '델라웨어',
    Florida: '플로리다',
    Georgia: '조지아',
    Hawaii: '하와이',
    Idaho: '아이다호',
    Illinois: '일리노이',
    Indiana: '인디애나',
    Iowa: '아이오와',
    Kansas: '캔자스',
    Kentucky: '켄터키',
    Louisiana: '루이지애나',
    Maine: '메인',
    Maryland: '메릴랜드',
    Massachusetts: '매사추세츠',
    Michigan: '미시간',
    Minnesota: '미네소타',
    Mississippi: '미시시피',
    Missouri: '미주리',
    Montana: '몬태나',
    Nebraska: '네브래스카',
    Nevada: '네바다',
    'New Hampshire': '뉴햄프셔',
    'New Jersey': '뉴저지',
    'New Mexico': '뉴멕시코',
    'New York': '뉴욕',
    'North Carolina': '노스캐롤라이나',
    'North Dakota': '노스다코타',
    Ohio: '오하이오',
    Oklahoma: '오클라호마',
    Oregon: '오리건',
    Pennsylvania: '펜실베이니아',
    'Rhode Island': '로드아일랜드',
    'South Carolina': '사우스캐롤라이나',
    'South Dakota': '사우스다코타',
    Tennessee: '테네시',
    Texas: '텍사스',
    Utah: '유타',
    Vermont: '버몬트',
    Virginia: '버지니아',
    Washington: '워싱턴',
    'West Virginia': '웨스트버지니아',
    Wisconsin: '위스콘신',
    Wyoming: '와이오밍',
    'District of Columbia': '컬럼비아 특별구',
    'Puerto Rico': '푸에르토리코',
    Guam: '괌',
    'American Samoa': '아메리칸사모아',
    'Northern Mariana Islands': '북마리아나 제도',
    'Virgin Islands': '미국령 버진아일랜드',
  },

  serverErrors: {
    "We couldn't find that address. Try the full street address with city and state.":
      '해당 주소를 찾지 못했습니다. 도로명, 도시, 주를 모두 포함한 전체 주소로 다시 시도해 주세요.',
    "We couldn't reach the Census Bureau's address lookup. Please try again in a minute.":
      '인구조사국 주소 조회 서비스에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.',
    'Please enter a full street address, city, and state.': '도로명, 도시, 주를 모두 포함한 전체 주소를 입력해 주세요.',
    'Please sign in.': '로그인해 주세요.',
    'You can track up to 500 items.': '최대 500개 항목까지 팔로우할 수 있습니다.',
    'Something went wrong on our end.': '저희 쪽에서 문제가 생겼습니다.',
    'Not found': '찾을 수 없음',
    'Invalid item': '잘못된 항목',
    'Invalid district': '잘못된 선거구',
    'Invalid state': '잘못된 주',
    'Not allowed': '허용되지 않음',
  },

  bills: {
    congress: (n: number) => `제${n}대 의회`,
    latestAction: '최근 진행 상황',
    latestActionOn: (date: string) => `최근 진행 상황 (${date})`,
  },

  home: {
    heroTitle: '의회에서 나를 대표하는 사람은 누구일까요?',
    heroText:
      '주소를 입력하면 내 지역구 하원의원과 상원의원 두 명을 확인하고, 이들이 다루는 법안을 Congress.gov의 공식 데이터를 바탕으로 쉬운 말로 살펴볼 수 있습니다.',
    sections: {
      legislation: {
        title: '법안',
        text: '최근 세 회기 의회의 법안을 검색하고 각 법안이 어디까지 진행됐는지 확인하세요.',
        link: '법안 둘러보기',
      },
      officials: {
        title: '선출직 공직자',
        text: '내 상원의원과 하원의원을 찾고 이들이 발의한 법안을 확인하세요.',
        link: '내 대표 알아보기',
      },
      learn: {
        title: '의회는 어떻게 움직이나요',
        text: '법안이 법률이 되는 과정, 삼권 분립, 자주 쓰는 용어를 쉬운 말로 설명합니다.',
        link: '배우기 시작하기',
      },
    },
    latestTitle: '의회 최신 소식',
    seeAll: '모든 법안 보기',
    loadingLatest: '최신 법안을 불러오는 중',
    latestError: '지금은 최신 법안을 불러올 수 없습니다. 몇 분 후 다시 시도해 주세요.',
    noBills: '아직 불러온 법안이 없습니다. 곧 다시 확인해 주세요.',
    followTitle: '관심 있는 법안을 팔로우하세요',
    followText: '무료 계정을 만들면 나만의 대시보드에서 법안과 공직자를 팔로우할 수 있습니다.',
    followButton: '로그인 또는 계정 만들기',
  },

  reps: {
    placeholder: '주소 입력, 예: 123 Main St, Sacramento, CA',
    addressLabel: '집 주소',
    button: '내 대표 찾기',
    privacy:
      '도로명, 도시, 주를 모두 포함한 전체 주소를 입력하세요. 주소는 선거구를 찾기 위해 미국 인구조사국(U.S. Census Bureau)에만 보내며 저장하지 않습니다.',
    looking: '선거구를 찾는 중',
    zipHint:
      '우편번호(ZIP code)만으로는 찾을 수 없습니다. 하나의 우편번호가 여러 선거구에 걸쳐 있는 경우가 많기 때문입니다. 도로명, 도시, 주를 함께 입력해 주세요. 예: 123 Main St, Vacaville, CA',
    searchFailed: '검색이 되지 않았습니다. 다시 시도해 주세요.',
    resultsFor: (place: string) => `${place}의 내 대표`,
    noMembers: '선거구는 찾았지만 해당 의원 정보가 아직 불러와지지 않았습니다. 곧 다시 확인해 주세요.',
    saved: (dashboardLink: ReactNode): ReactNode => (
      <>완료되었습니다. 이제 내 대표가 {dashboardLink}에 표시됩니다.</>
    ),
    saveButton: '내 대시보드에 저장',
    saveNote: '주소가 아니라 주와 선거구만 저장됩니다.',
    signInToSave: (signInLink: ReactNode): ReactNode => (
      <>내 대표를 대시보드에 저장하려면 {signInLink}하세요.</>
    ),
    district: (state: string, district: number) => `${state} 제${district}선거구`,
    atLarge: (state: string) => `${state} (주 전체 단일 선거구)`,
  },

  track: {
    signInToTrack: '로그인하고 팔로우하기',
    tracking: '팔로우 중',
    track: '팔로우',
  },

  legislation: {
    title: '법안',
    intro:
      '키워드나 번호(예: "HR 1234")로 법안을 검색하고 하원·상원, 법안 상태, 회기, 주제, 대표 발의자, 위원회로 걸러 보세요.',
    searchLabel: '법안 검색',
    searchPlaceholder: 'health care, veterans, HR 1234 등을 입력해 보세요',
    englishSearchNote:
      '법안은 영어로 되어 있어 검색은 "health"(보건)나 "veterans"(재향군인) 같은 영어 단어로 해야 합니다. 아래 필터는 한국어로 사용할 수 있습니다.',
    chamber: '하원·상원',
    bothChambers: '양원 모두',
    status: '법안 상태',
    anyStatus: '모든 상태',
    congress: '회기',
    anyCongress: '모든 회기',
    sortBy: '정렬',
    sortLatest: '최근 진행 순',
    sortIntroduced: '최근 발의 순',
    topic: '주제',
    anyTopic: '모든 주제',
    sponsor: '대표 발의자',
    sponsorPlaceholder: '이름을 입력하세요',
    noSponsors: '해당하는 의원이 없습니다',
    committee: '위원회',
    anyCommittee: '모든 위원회',
    loadingBills: '법안을 불러오는 중',
    loadError: '지금은 법안을 불러올 수 없습니다. 나중에 다시 시도해 주세요.',
    noMatches: '조건에 맞는 법안이 없습니다. 필터를 줄이거나 다른 단어로 검색해 보세요.',
    noneYet: '아직 찾은 법안이 없습니다.',
    stillLoading:
      ' 이전 법안에는 아직 발의자와 위원회 정보를 추가하는 중이라, 앞으로 며칠 동안 결과가 더 늘어납니다.',
    count: (total: string, _n: number, search: string) =>
      `${search ? `"${search}" 검색 결과 ` : ''}법안 ${total}건`,
  },

  bill: {
    loading: '법안을 불러오는 중',
    notFound: '해당 법안을 찾지 못했거나 지금은 불러올 수 없습니다.',
    back: '모든 법안으로 돌아가기',
    sponsor: '대표 발의자',
    cosponsors: '공동 발의자',
    introduced: '발의일',
    latestAction: '최근 진행 상황',
    plainEnglish: '쉬운 말로 보기',
    officialSummary: '공식 요약',
    writtenByCrs: '의회조사국(Congressional Research Service) 작성',
    noSummary: '아직 공식 요약이 없습니다. 요약은 보통 법안이 발의되고 몇 주 뒤에 게시됩니다.',
    readFull: 'Congress.gov에서 법안 전문 읽기 (영어)',
    translating: '이 법안을 한국어로 번역하는 중...',
    machineNote: '이 법안의 제목, 최근 진행 상황, 요약은 자동 번역되었습니다. 공식 버전은 영어 원문입니다.',
    showEnglish: '영어로 보기',
    showTranslation: '번역 보기',
    limitNote: '오늘 사용할 수 있는 자동 번역 한도에 도달해 이 법안은 당분간 영어로 표시됩니다. 나중에 다시 시도해 주세요.',
    errorNote: '지금은 이 법안을 번역할 수 없어 영어로 표시됩니다. 나중에 다시 시도해 주세요.',
    summaryTooLong: '이 요약은 자동 번역하기에는 너무 길어 영어로 표시됩니다.',
  },

  officials: {
    title: '선출직 공직자',
    intro: '워싱턴에서 나를 대표하는 사람이 누구인지, 무슨 일을 하는지, 각 직책이 어떤 역할을 하는지 알아보세요.',
    findTitle: '내 대표 찾기',
    learnMore: '자세히 알아보기',
    sections: {
      house: { title: '하원', text: '선거구마다 한 명씩, 투표권이 있는 의원 435명.' },
      senate: { title: '상원의원', text: '주마다 두 명.' },
      president: { title: '대통령', text: '행정부를 이끌며 법안에 서명하거나 거부권을 행사합니다.' },
      vicePresident: { title: '부통령', text: '상원 표결이 동수일 때 결정표를 던집니다.' },
      scotus: { title: '연방대법원', text: '법률이 헌법에 맞는지 판단하는 대법관 9명.' },
    },
  },

  members: {
    house: {
      title: '하원',
      intro: '하원에는 2년마다 선출되는, 투표권이 있는 의원 435명이 있으며 각자 하나의 선거구를 대표합니다. 주별로 내 의원을 찾아보세요.',
    },
    senate: {
      title: '상원의원',
      intro: '각 주에는 임기 6년의 상원의원이 두 명씩 있습니다. 주별로 내 상원의원을 찾아보세요.',
    },
    searchByName: '이름으로 검색',
    state: '주',
    allStates: '모든 주',
    party: '정당',
    allParties: '모든 정당',
    loading: '의원 정보를 불러오는 중',
    loadError: '지금은 의원 정보를 불러올 수 없습니다. 나중에 다시 시도해 주세요.',
    noMatches: '조건에 맞는 의원이 없습니다.',
    count: (n: number) => `의원 ${n}명`,
    senatorFrom: (state: string) => `${state} 상원의원`,
    repAtLarge: (state: string) => `${state} 하원의원 (주 전체 단일 선거구)`,
    repForDistrict: (state: string, district: number) => `${state} 제${district}선거구 하원의원`,
  },

  member: {
    loading: '의원 정보를 불러오는 중',
    notFound: '해당 의원을 찾지 못했거나 지금은 페이지를 불러올 수 없습니다.',
    backToOfficials: '선출직 공직자로 돌아가기',
    backToSenators: '모든 상원의원으로 돌아가기',
    backToHouse: '하원으로 돌아가기',
    since: (year: string | number) => `${year}년부터 의회 활동`,
    notServing: '현재 재임 중이 아님',
    sponsored: '대표 발의한 법안',
    cosponsored: '공동 발의한 법안',
    phone: '워싱턴 사무실 전화',
    office: '워싱턴 사무실',
    website: '공식 웹사이트',
    recentBills: '최근 발의한 법안',
    noRecent: '최근 법안이 없습니다.',
    showingRecent: '최근 법안 10건을 보여 드립니다.',
  },

  offices: {
    president: {
      title: '대통령',
      paragraphs: [
        '대통령은 의회가 통과시킨 법률을 실행하는 행정부를 이끕니다. 대통령은 4년마다 선출되며 두 번까지 재임할 수 있습니다.',
        '의회가 법안을 통과시키면 대통령은 서명해 법률로 만들거나 거부권을 행사할 수 있습니다. 의회는 하원과 상원에서 각각 3분의 2의 찬성으로 거부권을 무효로 할 수 있습니다.',
        '대통령은 군 최고 통수권자이기도 하며, 상원의 동의를 얻어 조약을 체결하고 연방 판사, 연방대법관, 각료를 지명합니다.',
      ],
      linkLabel: 'WhiteHouse.gov에서 현 행정부 보기',
    },
    vicePresident: {
      title: '부통령',
      paragraphs: [
        '부통령은 대통령과 같은 후보 명단으로 선출되며, 대통령이 직무를 수행할 수 없게 되면 가장 먼저 그 자리를 승계합니다.',
        '부통령은 상원 의장도 겸합니다. 대부분의 법안에는 표결하지 않지만, 상원 표결이 50 대 50 동수일 때 결정표를 던집니다.',
      ],
      linkLabel: 'WhiteHouse.gov에서 현 행정부 보기',
    },
    scotus: {
      title: '연방대법원',
      paragraphs: [
        '연방대법원은 미국 최고 법원입니다. 대법원장(Chief Justice) 1명과 대법관 8명, 모두 9명으로 이루어져 있습니다.',
        '대법관은 대통령이 지명하고 상원이 인준하며, 종신으로 재직할 수 있습니다.',
        '대법원은 법률과 정부의 조치가 헌법에 맞는지 판단합니다. 그 판결은 전국에 적용되며, 이후의 판결이나 헌법 개정으로만 바뀔 수 있습니다.',
      ],
      linkLabel: 'SupremeCourt.gov에서 현 대법관 보기',
    },
  },

  dashboard: {
    title: '내 대시보드',
    signedOutText: '로그인하면 팔로우하려는 법안과 선출직 공직자 목록을 모아 둘 수 있습니다.',
    signedInAs: (who: string) => `${who}(으)로 로그인됨`,
    loadingTracked: '팔로우 목록을 불러오는 중',
    myReps: '내 대표',
    districtLoadError: '저장된 내 대표를 불러오지 못했습니다. 페이지를 새로고침해 주세요.',
    removeError: '삭제하지 못했습니다. 다시 시도해 주세요.',
    changeAddress: '주소 변경',
    remove: '삭제',
    enterAddress: '주소를 입력하고 저장을 선택하면 여기에서 내 대표를 볼 수 있습니다.',
    billsTracked: (n: number) => `팔로우 중인 법안 (${n})`,
    noBills: (legislationLink: ReactNode): ReactNode => (
      <>아직 팔로우하는 법안이 없습니다. {legislationLink}에서 법안을 열고 팔로우를 선택하세요.</>
    ),
    billLoadError: (id: string) => `${id} 법안의 세부 정보를 불러오지 못했습니다.`,
    openIt: '열기',
    officialsTracked: (n: number) => `팔로우 중인 공직자 (${n})`,
    noOfficials: (officialsLink: ReactNode): ReactNode => (
      <>아직 팔로우하는 공직자가 없습니다. {officialsLink}에서 내 대표를 찾고 팔로우를 선택하세요.</>
    ),
  },

  login: {
    unavailable: '지금은 로그인할 수 없습니다.',
    createTitle: '계정 만들기',
    welcomeTitle: '다시 오신 것을 환영합니다',
    createText: '계정이 있으면 대시보드에서 법안과 공직자를 팔로우할 수 있습니다.',
    welcomeText: '로그인하면 팔로우 중인 법안과 공직자를 볼 수 있습니다.',
    email: '이메일',
    password: '비밀번호',
    forgot: '비밀번호를 잊으셨나요?',
    signUp: '계정 만들기',
    signIn: '로그인',
    or: '또는',
    google: 'Google로 계속하기',
    haveAccount: '이미 계정이 있으신가요?',
    noAccount: '아직 계정이 없으신가요?',
    signInHere: '여기에서 로그인',
    signUpHere: '여기에서 만들기',
    typeEmailFirst: '위에 이메일을 입력한 뒤 "비밀번호를 잊으셨나요?"를 다시 선택하세요.',
    resetSent: (email: string) => `${email} 계정이 있다면 비밀번호 재설정 링크를 보냈습니다.`,
    errors: {
      wrongPassword: '이메일과 비밀번호가 일치하는 계정이 없습니다.',
      emailInUse: '이 이메일로 만든 계정이 이미 있습니다. 로그인해 보세요.',
      weakPassword: '비밀번호는 6자 이상으로 정해 주세요.',
      invalidEmail: '올바른 이메일 주소를 입력해 주세요.',
      popupClosed: '로그인이 끝나기 전에 Google 창이 닫혔습니다.',
      unauthorizedDomain: '이 주소에서는 아직 로그인을 사용할 수 없습니다.',
      tooManyRequests: '시도 횟수가 너무 많습니다. 몇 분 기다린 뒤 다시 시도해 주세요.',
    },
  },

  comingSoon: {
    text: '이 섹션은 곧 공개됩니다.',
    meanwhile: (link: ReactNode): ReactNode => <>그동안 {link}을 살펴보세요.</>,
    currentLegislation: '현재 법안',
  },

  notFound: {
    title: '페이지를 찾을 수 없습니다',
    text: '해당 페이지를 찾지 못했습니다.',
    home: '홈페이지로 가기',
  },

  learn: {
    title: '의회는 어떻게 움직이나요',
    intro: '연방 법률이 누구에 의해, 어떻게 만들어지는지 쉬운 말로 짧게 설명합니다.',
    onThisPage: '이 페이지의 내용',
    nav: {
      steps: '법안이 법률이 되는 과정',
      branches: '삼권 분립',
      types: '법안의 종류',
      statuses: '법안 상태의 의미',
      faq: '자주 묻는 질문',
      glossary: '용어집',
    },
    stepsTitle: '법안이 법률이 되는 과정',
    steps: [
      {
        title: '의원이 법안을 발의합니다',
        text: '법안은 의회 의원만 발의할 수 있습니다. 법안을 낸 의원을 대표 발의자(sponsor)라고 하고, 공식적으로 지지를 표명한 의원을 공동 발의자(cosponsor)라고 합니다. 세금을 올리는 법안은 반드시 하원에서 시작해야 합니다.',
      },
      {
        title: '위원회가 검토합니다',
        text: '법안은 해당 분야를 맡은 위원회로 넘어갑니다. 위원회는 청문회를 열고, 마크업(markup)이라는 회의에서 문구를 고치고, 본회의에 올릴지 표결할 수 있습니다. 대부분의 법안은 이 단계를 넘지 못합니다.',
      },
      {
        title: '본회의에서 표결합니다',
        text: '위원회를 통과하면 하원이나 상원 전체가 법안을 토론하고, 수정하고, 표결할 수 있습니다. 상원에서는 대부분의 법안에 대해 토론을 끝내려면 60표가 필요합니다.',
      },
      {
        title: '다른 쪽 의회도 같은 절차를 거칩니다',
        text: '한쪽에서 통과된 법안은 다른 쪽으로 넘어가며, 그쪽에서는 그대로 통과시키거나 수정하거나 처리하지 않을 수 있습니다.',
      },
      {
        title: '양원이 같은 문안을 통과시킵니다',
        text: '하원과 상원은 문구까지 완전히 같은 법안을 통과시켜야 합니다. 두 안이 다르면 수정안을 주고받거나 양원 협의회를 통해 하나로 맞춥니다.',
      },
      {
        title: '대통령이 결정합니다',
        text: '대통령은 법안에 서명해 법률로 만들거나 거부권을 행사할 수 있습니다. 의회는 양원에서 각각 3분의 2의 찬성으로 거부권을 무효로 할 수 있습니다. 의회가 회기 중인데 대통령이 10일(일요일 제외) 동안 아무 조치도 하지 않으면 법안은 서명 없이 법률이 됩니다. 그 기간 안에 의회가 휴회하면 법안은 폐기되는데, 이를 보류 거부권(pocket veto)이라고 합니다.',
      },
    ],
    fullDetails: (link: ReactNode): ReactNode => <>자세한 내용은 {link}를 참고하세요.</>,
    fullDetailsLink: 'Congress.gov의 입법 절차 안내 (영어)',
    branchesTitle: '정부의 세 부서',
    branchesIntro: '헌법은 연방 권력을 세 부서로 나누어 서로를 견제할 수 있게 합니다.',
    who: '구성:',
    whatItDoes: '하는 일:',
    branches: [
      {
        name: '입법부',
        who: '의회: 상원(상원의원 100명, 주마다 2명, 임기 6년)과 하원(선거구별로 선출되는 투표권 있는 의원 435명, 임기 2년, 투표권 없는 의원 6명 별도).',
        does: '법률을 만들고 통과시키며, 연방 예산을 정하고, 대통령의 여러 임명을 인준하고(상원), 연방 공직자를 탄핵(impeachment)해 파면할 수 있습니다.',
      },
      {
        name: '행정부',
        who: '대통령, 부통령, 내각, 연방 기관.',
        does: '법률을 실행하고 집행하며, 군을 지휘하고, 상원의 동의를 얻어 조약을 체결하고, 법안에 서명하거나 거부권을 행사합니다. 부통령은 상원 의장으로서 동수일 때 결정표를 던집니다.',
      },
      {
        name: '사법부',
        who: '연방대법원(종신으로 임명되는 대법관 9명)과 하급 연방 법원.',
        does: '연방법과 헌법에 관한 사건을 판결하며, 헌법에 어긋나는 법률이나 조치를 무효로 할 수 있습니다.',
      },
    ],
    typesTitle: '법안 번호 읽는 법',
    typesIntro: '번호 앞의 글자는 법안이 어디서 시작됐는지, 어떤 종류의 안건인지 알려 줍니다. HR 1234는 하원의 1234번 법안입니다.',
    types: [
      { code: 'H.R. / S.', text: '하원(H.R.)이나 상원(S.)에서 시작하는 법안입니다. 양원이 통과시키고 대통령이 서명하면 법률이 됩니다.' },
      { code: 'H.J.Res. / S.J.Res.', text: '공동 결의안입니다. 법안처럼 작동해 법률이 될 수 있습니다. 의회가 헌법 개정을 제안할 때도 이 형식을 쓰며, 이 경우 대통령이 아니라 각 주로 보내집니다.' },
      { code: 'H.Con.Res. / S.Con.Res.', text: '양원 합동 결의안입니다. 양원이 통과시키지만 대통령에게 가지 않으며 법률이 아닙니다. 예산 계획이나 양원 공통 규칙 등에 쓰입니다.' },
      { code: 'H.Res. / S.Res.', text: '단순 결의안입니다. 한쪽 의회만 표결합니다. 그 의회의 규칙을 정하거나 의견을 밝힐 때 쓰입니다.' },
    ],
    statusesTitle: '이 사이트의 법안 상태가 뜻하는 것',
    statuses: [
      { name: '발의됨', text: '법안이 접수되어 다음 단계를 기다리고 있습니다.' },
      { name: '위원회 심사 중', text: '위원회가 법안을 검토하고 있습니다.' },
      { name: '하원 통과 / 상원 통과', text: '한쪽 의회가 법안을 통과시켰고, 이제 다른 쪽의 통과가 필요합니다.' },
      { name: '대통령에게 송부됨', text: '양원이 같은 문안을 통과시켰고, 대통령의 결정을 기다리고 있습니다.' },
      { name: '법률로 제정됨', text: '법안이 서명되었거나, 서명 없이 또는 거부권 무효화로 법률이 되었습니다.' },
      { name: '거부권 행사됨', text: '대통령이 법안을 거부했습니다. 의회는 아직 거부권 무효화를 시도할 수 있습니다.' },
    ],
    statusesNote: '각 법안의 상태는 가장 최근의 공식 조치를 바탕으로 판단하므로, 최종 기준은 Congress.gov의 해당 법안 페이지입니다.',
    faqTitle: '자주 묻는 질문',
    faq: {
      whoQ: '의회에서 나를 대표하는 사람은 누구인가요?',
      whoA: (home: ReactNode, officials: ReactNode): ReactNode => (
        <>
          모든 주에는 상원의원 두 명과 하원의원이 한 명 이상 있습니다. {home}이나 {officials} 페이지의 내 대표 찾기에
          주소를 입력하면 내 하원의원과 상원의원 두 명을 볼 수 있습니다.
        </>
      ),
      homePage: '홈페이지',
      officialsPage: '선출직 공직자',
      contactQ: '상원의원이나 하원의원에게 어떻게 연락하나요?',
      contactA: (link: ReactNode): ReactNode => (
        <>
          Congress.gov에 정보가 있으면 이 사이트의 각 공직자 페이지에 전화번호와 웹사이트가 나옵니다. 상원에서도{' '}
          {link}을 제공합니다.
        </>
      ),
      contactLink: '모든 상원의원 연락처 목록 (영어)',
      whyQ: '왜 이렇게 많은 법안이 진행되지 않나요?',
      whyIntro: '의회 회기마다 수천 건의 법안이 발의되지만, 법률이 되는 것은 그중 일부에 불과합니다.',
      whyReasons: [
        '거의 모든 법안은 위원회로 가는데, 위원회가 청문회와 표결을 할 법안을 고르기 때문에 대부분은 그 단계에 머뭅니다.',
        '지역 문제나 유권자의 요청에 응하기 위한 법안도 있습니다.',
        '의원의 입장을 보여 주거나 우선순위를 기록으로 남기기 위한 법안도 있습니다.',
        '여러 회기에 걸쳐 시간을 두고 공동 발의자를 모으는 법안도 있습니다.',
        '연례 국방 법안이나 예산 법안처럼 더 큰 법안에 나중에 포함시키려고 만든 법안도 있습니다.',
        '다른 쪽 의회에 같은 내용으로 낸 짝 법안(companion bill)도 있어, 두 법안이 함께 진행되도록 합니다.',
      ],
      sourceQ: '이 정보는 어디서 오나요?',
      sourceA:
        '법안과 의원 데이터는 의회도서관이 관리하는 Congress.gov 공식 API에서 가져옵니다. 저희 사본은 매시간 업데이트되므로 가장 최근 조치는 조금 늦게 나타날 수 있습니다.',
      sidesQ: 'Policy Explained는 어느 한쪽 편을 드나요?',
      sidesA: '아닙니다. 목표는 법안이 무엇을 말하고 어디까지 진행됐는지 설명하는 것이지, 어떻게 생각해야 하는지 알려 주는 것이 아닙니다.',
      languageQ: '이 사이트를 다른 언어로 볼 수 있나요?',
      languageA:
        '네. 어느 페이지에서든 맨 위 메뉴에서 언어를 고르세요. 메뉴와 안내 글은 미리 번역되어 있습니다. 법안 제목과 요약은 누군가 처음 열 때 자동 번역되므로, 항상 Congress.gov의 공식 영어 원문이 최종 기준입니다.',
    },
    glossaryTitle: '용어집',
    glossary: [
      { term: '수정안 (Amendment)', text: '법안 문구를 바꾸자는 제안, 또는 헌법의 개정.' },
      { term: '세출 (Appropriations)', text: '연방 프로그램이 매년 실제로 쓸 수 있는 돈의 액수를 정하는 법안.' },
      { term: '수권 (Authorization)', text: '프로그램을 만들거나 유지하고, 받을 수 있는 금액의 한도를 정하는 법률. 실제 돈은 세출 법안에서 나옵니다.' },
      { term: '토론 종결 (Cloture)', text: '토론을 끝내기 위한 상원 표결. 대부분의 법안에 60표가 필요합니다.' },
      { term: '위원회 (Committee)', text: '농업이나 군대 같은 한 분야의 법안을 검토하는 소규모 의원 모임.' },
      { term: '의회 회기 (Congress)', text: '의회는 2년 단위로 번호가 붙습니다. 예를 들어 제119대 의회는 2025년 1월부터 2027년 1월까지입니다. 회기가 끝나기 전에 통과되지 못한 법안은 다시 발의해야 합니다.' },
      { term: '공동 발의자 (Cosponsor)', text: '다른 의원이 발의한 법안을 공식적으로 지지하는 의원.' },
      { term: '필리버스터 (Filibuster)', text: '상원의 긴 토론 규칙을 이용해 표결을 늦추거나 막는 것.' },
      { term: '마크업 (Markup)', text: '위원회가 표결 전에 법안 문구를 고치는 회의.' },
      { term: '거부권 무효화 (Override)', text: '양원에서 각각 3분의 2의 찬성으로 거부권에도 불구하고 법안을 통과시키는 것.' },
      { term: '보류 거부권 (Pocket veto)', text: '대통령이 서명하지 않은 상태에서 의회가 휴회해 법안이 폐기되는 것.' },
      { term: '공법 (Public law)', text: '법률이 된 법안. P.L. 119-1 같은 번호가 붙습니다.' },
      { term: '의사 정족수 (Quorum)', text: '회의를 열기 위해 출석해야 하는 최소 의원 수.' },
      { term: '예산 조정 (Reconciliation)', text: '일부 세금·지출 법안을 상원에서 단순 과반수와 제한된 토론으로 통과시킬 수 있게 하는 예산 절차.' },
      { term: '대표 발의자 (Sponsor)', text: '법안을 발의한 의원.' },
      { term: '거부권 (Veto)', text: '대통령이 법안을 거부하는 것.' },
    ],
  },
};

export default ko;
