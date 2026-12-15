import { ReactNode } from 'react';
import type { Messages } from './en';

// 日本語 (standard Japanese in the polite です・ます form, plain and clear).
// Must have exactly the same entries as en.tsx. Glossary terms keep the
// English word in parentheses, because bill titles and official summaries on
// Congress.gov use the English terms. House = 下院, Senate = 上院,
// Congress = 連邦議会, sponsor = 提出者, cosponsor = 共同提出者.

const ja: Messages = {
  locale: 'ja-JP',

  common: {
    loading: '読み込み中',
    clearAll: 'すべてクリア',
    search: '検索',
    signIn: 'ログイン',
    signOut: 'ログアウト',
    dashboard: 'ダッシュボード',
    cancel: 'キャンセル',
    go: '移動',
    tryAgainError: '問題が発生しました。もう一度お試しください。',
    saveError: '保存できませんでした。もう一度お試しください。',
  },

  language: {
    label: '言語',
    choose: '言語を選ぶ',
  },

  header: {
    openMenu: 'メニューを開く',
    homeLabel: 'Policy Explained ホーム',
    searchPlaceholder: '法案を検索...',
    searchShort: '検索', // shorter hint for phones
    searchLabel: '法案を検索',
  },

  nav: {
    home: 'ホーム',
    dashboard: 'ダッシュボード',
    legislation: '法案',
    electedOfficials: '選出議員・公職者',
    allOfficials: 'すべての公職者',
    house: '下院',
    senators: '上院議員',
    president: '大統領',
    vicePresident: '副大統領',
    scotus: '最高裁判所',
    educationalResources: '学習コンテンツ',
    interactiveMap: 'インタラクティブ地図',
    about: '概要',
  },

  footer: {
    label: 'フッター',
    patreon: 'Patreon で応援する',
    dataSource: '法案の情報は Congress.gov の公式 API から取得しています。',
    privacy: 'プライバシー',
  },

  chambers: {
    House: '下院',
    Senate: '上院',
    Joint: '両院',
  },
  statuses: {
    Introduced: '提出済み',
    'In Committee': '委員会審議中',
    'Passed House': '下院で可決',
    'Passed Senate': '上院で可決',
    'Sent to President': '大統領に送付',
    'Became Law': '成立',
    Vetoed: '拒否権行使',
  },
  parties: {
    Democratic: '民主党',
    Republican: '共和党',
    Independent: '無所属',
  },
  policyAreas: {
    'Agriculture and Food': '農業・食料',
    Animals: '動物',
    'Armed Forces and National Security': '軍・国家安全保障',
    'Arts, Culture, Religion': '芸術・文化・宗教',
    'Civil Rights and Liberties, Minority Issues': '公民権・自由・少数者の問題',
    Commerce: '商業',
    Congress: '連邦議会',
    'Crime and Law Enforcement': '犯罪・法執行',
    'Economics and Public Finance': '経済・財政',
    Education: '教育',
    'Emergency Management': '危機管理',
    Energy: 'エネルギー',
    'Environmental Protection': '環境保護',
    Families: '家族',
    'Finance and Financial Sector': '金融・金融業界',
    'Foreign Trade and International Finance': '貿易・国際金融',
    'Government Operations and Politics': '政府運営・政治',
    Health: '保健・医療',
    'Housing and Community Development': '住宅・地域開発',
    Immigration: '移民',
    'International Affairs': '国際問題',
    'Labor and Employment': '労働・雇用',
    Law: '法律',
    'Native Americans': 'アメリカ先住民',
    'Private Legislation': '個別法案',
    'Public Lands and Natural Resources': '公有地・天然資源',
    'Science, Technology, Communications': '科学・技術・通信',
    'Social Sciences and History': '社会科学・歴史',
    'Social Welfare': '社会福祉',
    'Sports and Recreation': 'スポーツ・レクリエーション',
    Taxation: '税制',
    'Transportation and Public Works': '交通・公共事業',
    'Water Resources Development': '水資源開発',
  },
  // State names in katakana, the way Japanese news writes them.
  states: {
    Alabama: 'アラバマ州',
    Alaska: 'アラスカ州',
    Arizona: 'アリゾナ州',
    Arkansas: 'アーカンソー州',
    California: 'カリフォルニア州',
    Colorado: 'コロラド州',
    Connecticut: 'コネチカット州',
    Delaware: 'デラウェア州',
    Florida: 'フロリダ州',
    Georgia: 'ジョージア州',
    Hawaii: 'ハワイ州',
    Idaho: 'アイダホ州',
    Illinois: 'イリノイ州',
    Indiana: 'インディアナ州',
    Iowa: 'アイオワ州',
    Kansas: 'カンザス州',
    Kentucky: 'ケンタッキー州',
    Louisiana: 'ルイジアナ州',
    Maine: 'メイン州',
    Maryland: 'メリーランド州',
    Massachusetts: 'マサチューセッツ州',
    Michigan: 'ミシガン州',
    Minnesota: 'ミネソタ州',
    Mississippi: 'ミシシッピ州',
    Missouri: 'ミズーリ州',
    Montana: 'モンタナ州',
    Nebraska: 'ネブラスカ州',
    Nevada: 'ネバダ州',
    'New Hampshire': 'ニューハンプシャー州',
    'New Jersey': 'ニュージャージー州',
    'New Mexico': 'ニューメキシコ州',
    'New York': 'ニューヨーク州',
    'North Carolina': 'ノースカロライナ州',
    'North Dakota': 'ノースダコタ州',
    Ohio: 'オハイオ州',
    Oklahoma: 'オクラホマ州',
    Oregon: 'オレゴン州',
    Pennsylvania: 'ペンシルベニア州',
    'Rhode Island': 'ロードアイランド州',
    'South Carolina': 'サウスカロライナ州',
    'South Dakota': 'サウスダコタ州',
    Tennessee: 'テネシー州',
    Texas: 'テキサス州',
    Utah: 'ユタ州',
    Vermont: 'バーモント州',
    Virginia: 'バージニア州',
    Washington: 'ワシントン州',
    'West Virginia': 'ウェストバージニア州',
    Wisconsin: 'ウィスコンシン州',
    Wyoming: 'ワイオミング州',
    'District of Columbia': 'コロンビア特別区',
    'Puerto Rico': 'プエルトリコ',
    Guam: 'グアム',
    'American Samoa': '米領サモア',
    'Northern Mariana Islands': '北マリアナ諸島',
    'Virgin Islands': '米領バージン諸島',
  },

  serverErrors: {
    "We couldn’t find that address. Try the full street address with city and state.":
      'その住所が見つかりませんでした。番地・市・州を含む完全な住所でお試しください。',
    "We couldn’t reach the Census Bureau’s address lookup. Please try again in a minute.":
      '国勢調査局（Census Bureau）の住所検索に接続できませんでした。少し待ってからもう一度お試しください。',
    'Please enter a full street address, city, and state.': '番地・市・州を含む完全な住所を入力してください。',
    'Please sign in.': 'ログインしてください。',
    'You can track up to 500 items.': 'フォローできるのは最大 500 件までです。',
    'Something went wrong on our end.': 'こちら側で問題が発生しました。',
    'Not found': '見つかりません',
    'Invalid item': '無効な項目です',
    'Invalid district': '無効な選挙区です',
    'Invalid state': '無効な州です',
    'Not allowed': '許可されていません',
  },

  bills: {
    congress: (n: number) => `第${n}議会`,
    latestAction: '最新の動き',
    latestActionOn: (date: string) => `最新の動き（${date}）`,
  },

  home: {
    heroTitle: '連邦議会であなたを代表しているのは誰？',
    heroText:
      '住所を入力すると、あなたの下院議員と2人の上院議員がわかります。その議員が取り組んでいる法案を、Congress.gov の公式データとわかりやすい説明で確認できます。',
    sections: {
      legislation: {
        title: '法案',
        text: '直近3つの議会の法案を検索し、それぞれがどこまで進んでいるかを確認できます。',
        link: '法案を見る',
      },
      officials: {
        title: '選出議員・公職者',
        text: 'あなたの上院議員と下院議員を探し、どんな法案を提出しているかを確認できます。',
        link: 'あなたの代表を知る',
      },
      learn: {
        title: '連邦議会のしくみ',
        text: 'わかりやすいガイド：法案が法律になるまで、三権分立、よく使われる用語。',
        link: '学び始める',
      },
    },
    latestTitle: '連邦議会の最新の動き',
    seeAll: 'すべての法案を見る',
    loadingLatest: '最新の法案を読み込み中',
    latestError: '現在、最新の法案を読み込めません。数分後にもう一度お試しください。',
    noBills: 'まだ法案が読み込まれていません。少し後でもう一度ご確認ください。',
    followTitle: '気になる法案をフォローしましょう',
    followText: '無料アカウントを作成すると、ダッシュボードで法案や議員をフォローできます。',
    followButton: 'ログインまたはアカウント作成',
  },

  reps: {
    placeholder: 'ご自宅の住所（例：123 Main St, Sacramento, CA）',
    addressLabel: 'ご自宅の住所',
    button: '自分の代表議員を探す',
    privacy:
      '番地・市・州を含む完全な住所を入力してください。住所は選挙区を調べるためだけに米国国勢調査局（U.S. Census Bureau）に送信され、保存されません。',
    looking: '選挙区を調べています',
    zipHint:
      '郵便番号（ZIP code）だけでは調べられません。1つの郵便番号が複数の選挙区にまたがることが多いためです。番地・市・州も追加してください（例：123 Main St, Vacaville, CA）。',
    searchFailed: '検索できませんでした。もう一度お試しください。',
    resultsFor: (place: string) => `${place} のあなたの代表議員`,
    noMembers: '選挙区は見つかりましたが、議員の情報がまだ読み込まれていません。少し後でもう一度ご確認ください。',
    saved: (dashboardLink: ReactNode): ReactNode => (
      <>保存しました。あなたの代表議員が{dashboardLink}に表示されます。</>
    ),
    saveButton: 'ダッシュボードに保存',
    saveNote: '保存されるのは州と選挙区だけで、住所は保存されません。',
    signInToSave: (signInLink: ReactNode): ReactNode => (
      <>代表議員をダッシュボードに保存するには{signInLink}してください。</>
    ),
    district: (state: string, district: number) => `${state}第${district}選挙区`,
    atLarge: (state: string) => `${state}（州全体）`,
  },

  track: {
    signInToTrack: 'ログインしてフォロー',
    tracking: 'フォロー中',
    track: 'フォローする',
  },

  legislation: {
    title: '法案',
    intro:
      'キーワードや法案番号（例：「HR 1234」）で法案を検索し、院・状況・議会・分野・提出者・委員会で絞り込めます。',
    searchLabel: '法案を検索',
    searchPlaceholder: '例：health care、veterans、HR 1234',
    englishSearchNote:
      '法案は英語で書かれているため、検索は英語の単語で行います（例：「health」＝保健、「veterans」＝退役軍人）。下の絞り込みは日本語で使えます。',
    chamber: '院',
    bothChambers: '両院',
    status: '状況',
    anyStatus: 'すべて',
    congress: '議会',
    anyCongress: 'すべての議会',
    sortBy: '並べ替え',
    sortLatest: '最新の動き',
    sortIntroduced: '提出日が新しい順',
    topic: '分野',
    anyTopic: 'すべての分野',
    sponsor: '提出者',
    sponsorPlaceholder: '名前を入力',
    noSponsors: '該当する議員がいません',
    committee: '委員会',
    anyCommittee: 'すべての委員会',
    loadingBills: '法案を読み込み中',
    loadError: '現在、法案を読み込めません。後でもう一度お試しください。',
    noMatches: 'この条件に合う法案はありません。絞り込みを減らすか、別の言葉でお試しください。',
    noneYet: 'まだ法案が見つかりません。',
    stillLoading:
      ' 古い法案の提出者と委員会の情報はまだ追加中のため、今後数日で結果が増えます。',
    count: (total: string, _n: number, search: string) =>
      `${search ? `「${search}」の検索結果：` : ''}${total} 件の法案`,
  },

  bill: {
    loading: '法案を読み込み中',
    notFound: 'この法案は見つからないか、現在読み込めません。',
    back: 'すべての法案に戻る',
    sponsor: '提出者',
    cosponsors: '共同提出者',
    introduced: '提出日',
    latestAction: '最新の動き',
    plainEnglish: 'わかりやすい説明',
    officialSummary: '公式の要約',
    writtenByCrs: '議会調査局（Congressional Research Service）作成',
    noSummary: '公式の要約はまだありません。要約は通常、法案の提出から数週間後に公開されます。',
    readFull: '法案の全文を Congress.gov で読む（英語）',
    translating: 'この法案を日本語に翻訳しています...',
    machineNote:
      'この法案のタイトル、最新の動き、要約は自動翻訳です。正式なものは英語版です。',
    showEnglish: '英語で表示',
    showTranslation: '翻訳を表示',
    limitNote:
      '本日の自動翻訳の上限に達したため、この法案は英語で表示しています。後でもう一度お試しください。',
    errorNote: 'この法案を今は翻訳できなかったため、英語で表示しています。後でもう一度お試しください。',
    summaryTooLong: 'この要約は自動翻訳するには長すぎるため、英語で表示しています。',
    sourcesTitle: 'この情報の出典',
    sourceData: '法案の情報は、米国議会図書館が運営する連邦法の公式サイト Congress.gov から取得しています。',
    sourceSummary: '公式要約は、議会のために働く超党派の機関である議会調査局（CRS）が作成しています。',
    aiNote: 'Policy Explained は法案の作成や要約に AI を使っていません。AI はページを他の言語に翻訳するためだけに使っており、正式な版は常に英語の原文です。',
    lastUpdated: (date: string) => `Congress.gov での最終更新日：${date}`,
  },

  officials: {
    title: '選出議員・公職者',
    intro: 'ワシントンであなたを代表しているのは誰か、何に取り組んでいるか、それぞれの役職がどう機能するかを知りましょう。',
    findTitle: 'あなたの代表議員を探す',
    learnMore: '詳しく見る',
    sections: {
      house: { title: '下院', text: '各選挙区から1人ずつ選ばれる、投票権を持つ435人の議員。' },
      senate: { title: '上院議員', text: '各州から2人ずつ選ばれる上院議員。' },
      president: { title: '大統領', text: '行政府を率い、法案に署名または拒否権を行使します。' },
      vicePresident: { title: '副大統領', text: '上院で可否同数のときに決定票を投じます。' },
      scotus: { title: '最高裁判所', text: '法律が憲法に合っているかを判断する9人の判事。' },
    },
  },

  members: {
    house: {
      title: '下院',
      intro: '下院には投票権を持つ議員が435人いて、2年ごとに各選挙区から選ばれます。州ごとにあなたの議員を探せます。',
    },
    senate: {
      title: '上院議員',
      intro: '各州には上院議員が2人いて、任期は6年です。州ごとにあなたの上院議員を探せます。',
    },
    searchByName: '名前で検索',
    state: '州',
    allStates: 'すべての州',
    party: '政党',
    allParties: 'すべての政党',
    loading: '議員を読み込み中',
    loadError: '現在、議員の情報を読み込めません。後でもう一度お試しください。',
    noMatches: 'この条件に合う議員はいません。',
    count: (n: number) => `${n} 人の議員`,
    senatorFrom: (state: string) => `${state}選出の上院議員`,
    repAtLarge: (state: string) => `${state}選出の下院議員（州全体）`,
    repForDistrict: (state: string, district: number) => `${state}第${district}選挙区選出の下院議員`,
  },

  member: {
    loading: '議員を読み込み中',
    notFound: 'この議員は見つからないか、ページを現在読み込めません。',
    backToOfficials: '選出議員・公職者に戻る',
    backToSenators: 'すべての上院議員に戻る',
    backToHouse: '下院に戻る',
    since: (year: string | number) => `${year}年から連邦議会に在籍`,
    notServing: '現在は在職していません',
    sponsored: '提出した法案',
    cosponsored: '共同提出した法案',
    phone: 'ワシントン事務所の電話',
    office: 'ワシントン事務所',
    website: '公式ウェブサイト',
    recentBills: '最近提出した法案',
    noRecent: '最近の法案は見つかりませんでした。',
    showingRecent: '新しい順に10件を表示しています。',
  },

  offices: {
    president: {
      title: '大統領',
      paragraphs: [
        '大統領は、連邦議会が可決した法律を実行する行政府を率います。大統領は4年ごとに選ばれ、最長2期まで務めることができます。',
        '連邦議会が法案を可決すると、大統領は署名して法律にするか、拒否権を行使できます。連邦議会は、下院と上院の両方で3分の2の賛成があれば拒否権を覆すことができます。',
        '大統領は軍の最高司令官でもあります。上院の同意を得て条約を結び、連邦判事、最高裁判事、閣僚を指名します。',
      ],
      linkLabel: '現政権について WhiteHouse.gov を見る',
    },
    vicePresident: {
      title: '副大統領',
      paragraphs: [
        '副大統領は大統領と同じ候補者名簿で選ばれ、大統領が職務を続けられなくなった場合、最初にその地位を継ぎます。',
        '副大統領は上院議長も務めます。ほとんどの法案には投票しませんが、上院で50対50の同数になったときは決定票を投じます。',
      ],
      linkLabel: '現政権について WhiteHouse.gov を見る',
    },
    scotus: {
      title: '最高裁判所',
      paragraphs: [
        '最高裁判所は国の最上級の裁判所です。首席判事（Chief Justice）1人と陪席判事8人の、計9人の判事がいます。',
        '判事は大統領が指名し、上院が承認します。任期は終身です。',
        '最高裁は、法律や政府の行動が憲法に合っているかを判断します。その判決は全国に適用され、変えられるのは後の判決か憲法修正だけです。',
      ],
      linkLabel: '現在の判事について SupremeCourt.gov を見る',
    },
  },

  dashboard: {
    title: 'あなたのダッシュボード',
    signedOutText: 'ログインすると、フォローしたい法案や議員の一覧を保存できます。',
    signedInAs: (who: string) => `${who} としてログイン中`,
    loadingTracked: 'フォロー中の項目を読み込み中',
    myReps: '自分の代表議員',
    districtLoadError: '保存した代表議員を読み込めませんでした。ページを再読み込みしてください。',
    removeError: '削除できませんでした。もう一度お試しください。',
    changeAddress: '住所を変更',
    remove: '削除',
    enterAddress: '住所を入力して保存すると、代表議員がここに表示され続けます。',
    billsTracked: (n: number) => `フォロー中の法案（${n}）`,
    noBills: (legislationLink: ReactNode): ReactNode => (
      <>まだ法案をフォローしていません。{legislationLink}で法案を開き、「フォローする」を選んでください。</>
    ),
    billLoadError: (id: string) => `${id} の情報を読み込めませんでした。`,
    openIt: '開く',
    officialsTracked: (n: number) => `フォロー中の議員・公職者（${n}）`,
    noOfficials: (officialsLink: ReactNode): ReactNode => (
      <>まだ議員をフォローしていません。{officialsLink}で代表議員を探し、「フォローする」を選んでください。</>
    ),
  },

  privacy: {
    title: 'プライバシー',
    updated: (date: string) => `最終更新：${date}`,
    intro: 'Policy Explained は、あなたに関する情報をできるだけ少なくしか保存しません。このページでは、サイトが何を保存し、ほかのサービスに何を送り、あなたが何を削除できるかを説明します。',
    sections: [
      {
        title: '閲覧するだけの場合',
        items: [
          '法案を読む、代表議員を探す、ガイドを使うのにアカウントは不要です。',
          '選んだ言語はあなたのブラウザ内にだけ保存され、次回もその言語でサイトが開きます。',
          'サイトは訪問数を数え、どのページが使われているかを知るために Google Analytics for Firebase を使っています。Google は閲覧したページ、端末とブラウザ、おおよその地域などの情報を集め、訪問を区別するために Cookie を使います。',
          'フォントは Google Fonts から、議員の写真は Congress.gov から読み込むため、これらのサービスはあなたのブラウザからのリクエストを受け取ります。',
        ],
      },
      {
        title: '住所を検索する場合',
        items: [
          '選挙区を調べるため、当サイトのサーバーがあなたの住所を米国国勢調査局の住所検索サービスに送ります。国勢調査局は住所を見ますが、あなたが誰かはわかりません。',
          'Policy Explained は住所を保存しません。',
        ],
      },
      {
        title: 'アカウントを作る場合',
        items: [
          'ログインは Google Firebase が処理し、メールアドレスと、Google でログインした場合は名前を保存します。パスワードは Firebase に直接送られ、Policy Explained が保存することはありません。',
          'Policy Explained は、あなたのアカウント ID をフォロー中の法案や議員とともに保存します。',
          'ダッシュボードに選挙区を保存した場合、保存されるのは州と選挙区番号だけで、番地は保存しません。',
          'フォロー中の項目や保存した選挙区は、いつでもダッシュボードから削除できます。アカウントの削除は「問題を報告」ページからご依頼ください。',
        ],
      },
      {
        title: '誤りを報告する場合',
        items: [
          '報告内容、対象のページ、使用言語は、報告が処理されるまで保存され、その後削除されます。',
          'メールアドレスは入力した場合にのみ保存され、返信にだけ使います。',
          '迷惑な投稿を防ぐため、接続情報は毎日変わる暗号化されたコードとしてのみ保存します。',
        ],
      },
      {
        title: '翻訳',
        items: [
          'ページを翻訳するときは、法案の公開テキストだけを Cloudflare の AI サービスに送ります。あなたに関する情報は送りません。',
        ],
      },
      {
        title: 'Policy Explained がしないこと',
        items: [
          'Policy Explained はあなたの情報を販売せず、広告もありません。',
          'サイトは Cloudflare 上で動いており、ほかのウェブホストと同じように、ページを表示するためにあなたの接続を処理します。',
        ],
      },
    ],
  },

  login: {
    unavailable: '現在ログインはご利用いただけません。',
    createTitle: 'アカウント作成',
    welcomeTitle: 'おかえりなさい',
    createText: 'アカウントを作成すると、ダッシュボードで法案や議員をフォローできます。',
    welcomeText: 'ログインして、フォロー中の法案や議員を確認しましょう。',
    email: 'メールアドレス',
    password: 'パスワード',
    forgot: 'パスワードをお忘れですか？',
    signUp: 'アカウント作成',
    signIn: 'ログイン',
    or: 'または',
    google: 'Google で続ける',
    haveAccount: 'すでにアカウントをお持ちですか？',
    noAccount: 'アカウントをお持ちでないですか？',
    signInHere: 'こちらからログイン',
    signUpHere: 'こちらから作成',
    typeEmailFirst: '上にメールアドレスを入力してから、もう一度「パスワードをお忘れですか？」を選んでください。',
    resetSent: (email: string) => `${email} のアカウントがある場合、パスワード再設定用のリンクを送信しました。`,
    errors: {
      wrongPassword: 'メールアドレスとパスワードが一致するアカウントがありません。',
      emailInUse: 'このメールアドレスのアカウントはすでに存在します。ログインをお試しください。',
      weakPassword: '6文字以上のパスワードを使ってください。',
      invalidEmail: '正しいメールアドレスを入力してください。',
      popupClosed: 'ログインが完了する前に Google のウィンドウが閉じられました。',
      unauthorizedDomain: 'このウェブアドレスではまだログインの準備ができていません。',
      tooManyRequests: '試行回数が多すぎます。数分待ってからもう一度お試しください。',
    },
  },

  report: {
    button: '誤りを報告',
    prompt: 'このページに誤りがありましたか？',
    title: '誤りを報告',
    intro: 'どこが誤っていると思うか、できれば正しい情報をどこで見たかを教えてください。報告はすべて公式の出典と照らし合わせて確認します。',
    messageLabel: 'どこが誤っていますか？',
    emailLabel: 'メールアドレス（任意）',
    emailHelp: '返信を希望する場合のみ入力してください。それ以外の目的には使いません。',
    send: '報告を送信',
    sending: '送信中',
    thanks: 'ありがとうございます。公式の出典と照らし合わせて確認し、誤りがあれば修正します。',
    close: '閉じる',
    error: '送信できませんでした。数分後にもう一度お試しください。',
    tooShort: '問題を簡単に説明してください。',
    tooMany: '本日ここから送信された報告が多すぎます。明日もう一度お試しください。',
    badEmail: 'メールアドレスが正しくないようです。確認するか、空欄のままにしてください。',
    pageTitle: '問題を報告',
    pageIntro: '誤り、リンク切れ、わかりにくい内容を見つけましたか？お知らせください。',
    correctionsTitle: '訂正の方法',
    correctionsText: '報告はすべて公式の出典と照らし合わせて確認し、Policy Explained の誤りはできるだけ早く修正します。法案の情報は Congress.gov から直接取得しているため、そこにある誤りは Congress.gov が記録を更新したときに修正されます。',
    footer: '問題を報告',
    aboutLink: '誤りを見つけましたか？問題を報告',
  },

  comingSoon: {
    text: 'このコーナーは近日公開予定です。',
    meanwhile: (link: ReactNode): ReactNode => <>それまでの間、{link}をご覧いただけます。</>,
    currentLegislation: '現在の法案',
  },

  about: {
    title: 'Policy Explained について',
    mission: 'すべての人に市民参加への入り口を',
    missionText: 'Policy Explained は、法律や政策を見つけやすく、わかりやすくすることで、望む人なら誰でも十分な情報を得て、自信を持って参加できるようにします。',
    sections: [
      { title: 'ここでできること', text: '議会で審議中の法案を調べる、住所を入力して自分の代表議員を知る、ダッシュボードで法案や議員をフォローする、議会のしくみを学ぶ。すべて 19 の言語で利用できます。' },
      { title: '独立・超党派', text: 'Policy Explained は独立したプロジェクトです。政党、候補者、選挙運動、政府機関とは一切関係がなく、法案についてどう考えるべきかを伝えることもありません。サイトの色も政党の赤と青を避けています。' },
      { title: '情報の出典', text: '法案と議員の情報は、米国議会図書館が運営する公式サイト Congress.gov から取得しています。公式の法案要約は議会調査局が作成しています。住所検索には米国国勢調査局のサービスを使っています。各法案のページには公式記録へのリンクがあります。' },
      { title: 'AI の使い方', text: 'AI はページを他の言語に翻訳するためだけに使っています。法案の作成や要約には使っていません。正式な版は常に英語の原文で、翻訳されたページにはすべて英語版を見るリンクがあります。' },
      { title: '運営資金', text: 'Policy Explained は Patreon の支援者によって支えられています。サイトに広告はありません。' },
    ],
    patreon: 'Patreon で Policy Explained を支援する',
    learnMore: '情報の確かめ方と、信頼できる情報源の一覧を見る',
  },

  notFound: {
    title: 'ページが見つかりません',
    text: 'このページは見つかりませんでした。',
    home: 'ホームに戻る',
  },

  learn: {
    title: '連邦議会のしくみ',
    intro: '連邦の法律がどのように作られ、誰が作るのかを、短くわかりやすく説明します。',
    onThisPage: 'このページの内容',
    nav: {
      check: '情報の確かめ方',
      sources: '信頼できる情報源',
      steps: '法案が法律になるまで',
      branches: '三権',
      types: '法案の種類',
      statuses: '各状況の意味',
      faq: 'よくある質問',
      glossary: '用語集',
    },
    stepsTitle: '法案が法律になるまで',
    steps: [
      {
        title: '連邦議会の議員が提出する',
        text: '法案を提出できるのは連邦議会の議員だけです。提出した議員が提出者（sponsor）で、正式に支持を表明した議員が共同提出者（cosponsors）です。増税を伴う法案は下院から始めなければなりません。',
      },
      {
        title: '委員会が審査する',
        text: '法案はその分野を担当する委員会に送られます。委員会は公聴会を開き、マークアップ（markup）と呼ばれる会議で内容を修正し、本会議に送るかどうかを採決します。ほとんどの法案はこの段階で止まります。',
      },
      {
        title: '本会議で採決する',
        text: '委員会が法案を送ると、下院または上院の本会議で審議・修正・採決ができます。上院では、ほとんどの法案で討論を終えるのに60票が必要です。',
      },
      {
        title: 'もう一方の院も同じことをする',
        text: '一方の院で可決された法案はもう一方の院に送られ、そのまま可決、修正、または放置されます。',
      },
      {
        title: '両院が同じ文面を可決する',
        text: '下院と上院はまったく同じ文面を可決する必要があります。内容が異なる場合は、修正案をやり取りするか、両院協議会（conference committee）で調整します。',
      },
      {
        title: '大統領が判断する',
        text: '大統領は署名して法律にするか、拒否権を行使できます。連邦議会は両院で3分の2の賛成があれば拒否権を覆せます。議会の会期中に大統領が10日間（日曜日を除く）何もしなければ、法案は署名なしで法律になります。その間に議会が閉会した場合、法案は廃案となり、これを握りつぶし拒否権（pocket veto）といいます。',
      },
    ],
    fullDetails: (link: ReactNode): ReactNode => <>詳しくは{link}をご覧ください。</>,
    fullDetailsLink: 'Congress.gov の立法プロセスのガイド（英語）',
    branchesTitle: '政府の三権',
    branchesIntro: '憲法は連邦の権限を三つの部門に分け、それぞれが他の二つを抑制できるようにしています。',
    who: '構成：',
    whatItDoes: '役割：',
    branches: [
      {
        name: '立法府',
        who: '連邦議会：上院（各州2人、計100人、任期6年）と下院（選挙区から選ばれる投票権のある議員435人、任期2年、ほかに投票権のない議員6人）。',
        does: '法律を作って可決し、連邦予算を決め、大統領の多くの任命を承認し（上院）、弾劾（impeachment）によって連邦の公職者を罷免できます。',
      },
      {
        name: '行政府',
        who: '大統領、副大統領、閣僚、連邦政府機関。',
        does: '法律を実行し、軍を率い、上院の同意を得て条約を結び、法案に署名または拒否権を行使できます。副大統領は上院の議長も務め、可否同数のときに決定票を投じます。',
      },
      {
        name: '司法府',
        who: '最高裁判所（終身任命の判事9人）と下級の連邦裁判所。',
        does: '連邦法と憲法に関わる事件を裁き、憲法に反する法律や行為を無効にできます。',
      },
    ],
    typesTitle: '法案番号の読み方',
    typesIntro:
      '番号の前の文字は、法案がどこで始まったか、どんな種類の文書かを表します。HR 1234 は下院の1234番目の法案です。',
    types: [
      { code: 'H.R. / S.', text: '下院（H.R.）または上院（S.）で始まる法案。両院が可決し大統領が署名すれば法律になります。' },
      { code: 'H.J.Res. / S.J.Res.', text: '両院合同決議。法案と同じように扱われ、法律になることがあります。連邦議会が憲法修正を提案する方法でもあり、その場合は大統領ではなく各州に送られます。' },
      { code: 'H.Con.Res. / S.Con.Res.', text: '両院一致決議。両院が可決しますが、大統領には送られず、法的な効力はありません。予算計画や両院共通のルールに使われます。' },
      { code: 'H.Res. / S.Res.', text: '単純決議。一方の院だけが採決します。その院のルールを定めたり、意見を表明したりするために使われます。' },
    ],
    statusesTitle: 'このサイトでの各状況の意味',
    statuses: [
      { name: '提出済み', text: '法案が提出され、次の段階を待っています。' },
      { name: '委員会審議中', text: '委員会が法案を審査しています。' },
      { name: '下院／上院で可決', text: '一方の院で可決され、もう一方の院での可決を待っています。' },
      { name: '大統領に送付', text: '両院が同じ文面を可決し、大統領の判断を待っています。' },
      { name: '成立', text: '法案が署名されたか、署名なしまたは拒否権を覆して法律になりました。' },
      { name: '拒否権行使', text: '大統領が法案を拒否しました。連邦議会はまだ拒否権を覆そうとすることができます。' },
    ],
    statusesNote:
      '各法案の状況は最新の公式の動きから判断しています。最終的には Congress.gov の法案ページが正式な情報です。',
    checkTitle: '情報の確かめ方',
    checkIntro: '法案や法律、政治家についての情報を共有する前に、1分だけ時間をとって確かめましょう。プロのファクトチェッカーは、見た目で情報源を判断しません。新しいタブを開き、ほかの信頼できる情報源が何と言っているかを確認します。これを「ラテラル・リーディング（横読み）」と言います。',
    checks: [
      { title: '一度立ち止まる', text: 'ある情報に怒りや恐怖、興奮を感じたら、ペースを落としましょう。感情が強いときこそ、誤った情報が確認されないまま広まります。' },
      { title: '発信者を調べる', text: 'その人や団体、ウェブサイトの名前を新しいタブで検索し、ほかの人がどう評価しているかを見ましょう。そのサイト自身の「概要」ページだけでは不十分です。' },
      { title: 'ファクトチェックを探す', text: 'その情報を「fact check」や「ファクトチェック」という言葉と一緒に検索しましょう。すでに誰かが確認しているかもしれません。' },
      { title: 'より良い報道を探す', text: '信頼できる複数の報道機関や専門家が、同じことを伝えているかを確認しましょう。' },
      { title: '元の情報にあたる', text: '誰かの要約だけでなく、Congress.gov で法案そのもの、実際の投票記録、発言や動画の全体を確認しましょう。' },
      { title: '根拠を確かめる', text: 'その情報を裏づけるデータは何かを考えましょう。費用や成果については、議会予算局（Congressional Budget Office）や政府説明責任局（Government Accountability Office）などの公式な数字を探しましょう。' },
      { title: '日付と文脈を確かめる', text: '古いニュースや写真が、新しいもののように再び出回ることはよくあります。' },
      { title: '見出しだけで判断しない', text: '見出しはクリックを集めるために書かれています。詳細を読むと違う話であることがよくあります。' },
      { title: '言葉を変えて検索し直す', text: '見つかったことで判断がつかなければ、今わかったことを使ってもう一度検索しましょう。' },
    ],
    checkWarning: 'ウェブサイトの見た目やアドレスは証拠になりません。.gov のアドレスは政府機関が公開したことを示すだけで、中立であることを意味しません。.org のアドレスは誰でも取得でき、.edu のページも学校ではなく個人のページである場合があります。',
    methodsCredit: 'これらの手順は、よく知られた情報確認の方法に基づいています：Mike Caulfield の SIFT、Digital Inquiry Group の Civic Online Reasoning、そして News Literacy Project です。',
    sourcesTitle: '信頼できる情報源',
    sourcesIntro: 'これらのサイトは、連邦政府、または独立した超党派の団体が運営しています。自分で事実を確かめるのに役立ちます。リンクはそれぞれ新しいタブで開きます。ほとんどは英語のサイトです。',
    govTitle: '政府の公式情報源',
    checkersTitle: 'ファクトチェック機関と学習教材',
    sourcesNote: '完璧な情報源はありません。いくつかを比べることが、全体像をつかむいちばんの方法です。',
    newTab: '（新しいタブで開きます）',
    sources: {
      loc: { name: 'Library of Congress', text: '米国の国立図書館で、Congress.gov と CRS レポートも運営しています。歴史的な文書や写真、地図を検索したり、司書に相談したりできます。' },
      lawGuides: { name: '米国議会法律図書館の調査ガイド', text: '法案の経緯をたどることから州法を探すことまで、法律を調べるための入り口となるガイドです。' },
      congress: { name: 'Congress.gov', text: '連邦法案の公式サイトです。法案の全文を読み、提出者を確認し、審議の状況を追うことができます。' },
      crs: { name: 'CRS Reports', text: '議会調査局が議員向けに書いた、政策課題についてのわかりやすい解説です。' },
      cbo: { name: 'Congressional Budget Office (CBO)', text: '法案にかかる費用についての、党派に偏らない見積もりです。' },
      gao: { name: 'Government Accountability Office (GAO)', text: '政府のプログラムが機能しているか、連邦の資金がどう使われているかについての報告書です。' },
      govinfo: { name: 'GovInfo', text: '連邦法、議会議事録（Congressional Record）、連邦官報（Federal Register）の公式版です。' },
      scotus: { name: '最高裁判所の判決', text: '最高裁判所自身の言葉による判決の全文です。' },
      factcheck: { name: 'FactCheck.org', text: '両党の政治家の発言を検証します。ペンシルベニア大学アネンバーグ公共政策センターが運営しています。' },
      ap: { name: 'AP Fact Check', text: 'AP通信（Associated Press）が、ニュースで広まっている情報を検証します。' },
      nlp: { name: 'News Literacy Project', text: 'あらゆる年代向けの、誤った情報を見分けるための無料の授業とクイズです。' },
    },
    faqTitle: 'よくある質問',
    faq: {
      whoQ: '連邦議会で私を代表しているのは誰ですか？',
      whoA: (home: ReactNode, officials: ReactNode): ReactNode => (
        <>
          各州には上院議員が2人と、下院議員が少なくとも1人います。{home}または{officials}ページの「自分の代表議員を探す」に住所を入力すると、
          あなたの下院議員と2人の上院議員がわかります。
        </>
      ),
      homePage: 'ホーム',
      officialsPage: '選出議員・公職者',
      contactQ: '上院議員や下院議員に連絡するにはどうすればいいですか？',
      contactA: (link: ReactNode): ReactNode => (
        <>
          Congress.gov に情報がある場合、このサイトの各議員のページに電話番号とウェブサイトが表示されます。上院は{link}
          も公開しています。
        </>
      ),
      contactLink: '全上院議員の連絡先一覧（英語）',
      whyQ: 'なぜ多くの法案が先に進まないのですか？',
      whyIntro: '各議会では何千もの法案が提出されますが、法律になるのはそのうちのわずかです。',
      whyReasons: [
        'ほぼすべての法案は委員会に送られ、どの法案を公聴会や採決にかけるかは委員会が決めます。そのため多くはそこで止まります。',
        '地元の問題や選挙区の住民の要望に応えるためのものもあります。',
        '議員の立場を示したり、優先課題を訴えたりするためのものもあります。',
        '時間をかけて共同提出者を集めるものもあり、複数の議会にわたることもよくあります。',
        '毎年の国防関連法や歳出法など、後で大きな法律に組み込まれることを目的に書かれるものもあります。',
        'もう一方の院に同じ内容の「対の法案」を出し、並行して進めるためのものもあります。',
      ],
      sourceQ: 'この情報はどこから来ていますか？',
      sourceA:
        '法案と議員のデータは、米国議会図書館が運営する Congress.gov の公式 API から取得しています。1時間ごとに更新しているため、新しい動きが表示されるまで少し時間がかかることがあります。',
      sidesQ: 'Policy Explained はどちらかの立場に立っていますか？',
      sidesA: 'いいえ。目的は、法案に何が書かれているか、どこまで進んでいるかを説明することで、どう考えるべきかを伝えることではありません。',
      languageQ: 'このサイトを他の言語で読めますか？',
      languageA:
        'はい。どのページでも、上部のメニューから言語を選べます。メニューとガイドは翻訳済みです。法案のタイトルと要約は最初に開いたときに自動翻訳されるため、最終的には Congress.gov の英語の公式文書が正式なものです。',
    },
    glossaryTitle: '用語集',
    glossary: [
      { term: '修正（Amendment）', text: '法案の文面に対する変更案、または憲法の改正。' },
      { term: '歳出（Appropriations）', text: '連邦の事業が毎年実際にいくら使えるかを決める法律。' },
      { term: '授権（Authorization）', text: '事業を設けたり継続したりし、受け取れる金額を示す法律。実際の資金は歳出法から出ます。' },
      { term: '討論終結（Cloture）', text: '討論を終えるための上院の採決。ほとんどの法案で60票が必要です。' },
      { term: '委員会（Committee）', text: '農業や軍など、特定の分野の法案を審査する少人数の議員のグループ。' },
      { term: '議会の期（Congress）', text: '各議会は2年間続きます。たとえば第119議会は2025年1月から2027年1月までです。期の終わりまでに可決されなかった法案は、改めて提出する必要があります。' },
      { term: '共同提出者（Cosponsor）', text: '他の議員が提出した法案を正式に支持する議員。' },
      { term: 'フィリバスター（Filibuster）', text: '採決を遅らせたり阻止したりするために、上院の長時間討論のルールを使うこと。' },
      { term: 'マークアップ（Markup）', text: '採決の前に議員が法案の文面を修正する委員会の会議。' },
      { term: '拒否権の覆し（Override）', text: '拒否権にかかわらず法案を可決すること。両院で3分の2の賛成が必要です。' },
      { term: '握りつぶし拒否権（Pocket veto）', text: '大統領が署名せず、その間に議会が閉会した場合に法案が廃案になること。' },
      { term: '公法（Public law）', text: '法律になった法案。P.L. 119-1 のような番号が付きます。' },
      { term: '定足数（Quorum）', text: '議事を進めるために出席が必要な議員の数。' },
      { term: '財政調整（Reconciliation）', text: '一部の税や歳出の法案を、上院で単純過半数かつ限られた討論で可決できる予算手続き。' },
      { term: '提出者（Sponsor）', text: '法案を提出する議員。' },
      { term: '拒否権（Veto）', text: '大統領が法案を拒否すること。' },
    ],
  },
};

export default ja;
