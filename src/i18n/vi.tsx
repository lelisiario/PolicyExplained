import { ReactNode } from 'react';
import type { Messages } from './en';

// Tiếng Việt (Vietnamese, as read by Vietnamese Americans). Must have exactly the
// same entries as en.tsx. Glossary terms keep the English word in parentheses,
// because bill titles and official summaries on Congress.gov use the English terms.

const vi: Messages = {
  locale: 'vi-VN',

  common: {
    loading: 'Đang tải',
    clearAll: 'Xóa tất cả',
    search: 'Tìm kiếm',
    signIn: 'Đăng nhập',
    signOut: 'Đăng xuất',
    dashboard: 'Trang cá nhân',
    cancel: 'Hủy',
    go: 'Đi',
    tryAgainError: 'Đã xảy ra lỗi. Vui lòng thử lại.',
    saveError: 'Không lưu được. Vui lòng thử lại.',
  },

  language: {
    label: 'Ngôn ngữ',
    choose: 'Chọn ngôn ngữ',
  },

  header: {
    openMenu: 'Mở menu',
    homeLabel: 'Trang chủ Policy Explained',
    searchPlaceholder: 'Tìm dự luật...',
    searchShort: 'Tìm dự luật', // shorter hint for phones
    searchLabel: 'Tìm dự luật',
  },

  nav: {
    home: 'Trang chủ',
    dashboard: 'Trang cá nhân',
    legislation: 'Luật pháp',
    news: "Tin tức",
    issues: "Vấn đề",
    electedOfficials: 'Quan chức dân cử',
    allOfficials: 'Tất cả quan chức',
    house: 'Hạ viện',
    senators: 'Thượng nghị sĩ',
    president: 'Tổng thống',
    vicePresident: 'Phó Tổng thống',
    scotus: 'Tối cao Pháp viện',
    educationalResources: 'Tài liệu học tập',
    interactiveMap: 'Bản đồ tương tác',
    about: 'Giới thiệu',
  },

  footer: {
    label: 'Chân trang',
    patreon: 'Ủng hộ chúng tôi trên Patreon',
    dataSource: 'Thông tin về dự luật lấy từ API chính thức của Congress.gov.',
    privacy: 'Quyền riêng tư',
  },

  chambers: {
    House: 'Hạ viện',
    Senate: 'Thượng viện',
    Joint: 'Lưỡng viện',
  },
  statuses: {
    Introduced: 'Đã đệ trình',
    'In Committee': 'Đang ở ủy ban',
    'Passed House': 'Hạ viện đã thông qua',
    'Passed Senate': 'Thượng viện đã thông qua',
    'Sent to President': 'Đã gửi lên Tổng thống',
    'Became Law': 'Đã thành luật',
    Vetoed: 'Bị phủ quyết',
  },
  parties: {
    Democratic: 'Dân chủ',
    Republican: 'Cộng hòa',
    Independent: 'Độc lập',
  },
  policyAreas: {
    'Agriculture and Food': 'Nông nghiệp và thực phẩm',
    Animals: 'Động vật',
    'Armed Forces and National Security': 'Quân đội và an ninh quốc gia',
    'Arts, Culture, Religion': 'Nghệ thuật, văn hóa và tôn giáo',
    'Civil Rights and Liberties, Minority Issues': 'Dân quyền, tự do và các nhóm thiểu số',
    Commerce: 'Thương mại',
    Congress: 'Quốc hội',
    'Crime and Law Enforcement': 'Tội phạm và thực thi pháp luật',
    'Economics and Public Finance': 'Kinh tế và tài chính công',
    Education: 'Giáo dục',
    'Emergency Management': 'Quản lý tình trạng khẩn cấp',
    Energy: 'Năng lượng',
    'Environmental Protection': 'Bảo vệ môi trường',
    Families: 'Gia đình',
    'Finance and Financial Sector': 'Tài chính và ngành tài chính',
    'Foreign Trade and International Finance': 'Ngoại thương và tài chính quốc tế',
    'Government Operations and Politics': 'Hoạt động chính phủ và chính trị',
    Health: 'Y tế',
    'Housing and Community Development': 'Nhà ở và phát triển cộng đồng',
    Immigration: 'Di trú',
    'International Affairs': 'Đối ngoại',
    'Labor and Employment': 'Lao động và việc làm',
    Law: 'Luật',
    'Native Americans': 'Người Mỹ bản địa',
    'Private Legislation': 'Luật riêng',
    'Public Lands and Natural Resources': 'Đất công và tài nguyên thiên nhiên',
    'Science, Technology, Communications': 'Khoa học, công nghệ và truyền thông',
    'Social Sciences and History': 'Khoa học xã hội và lịch sử',
    'Social Welfare': 'Phúc lợi xã hội',
    'Sports and Recreation': 'Thể thao và giải trí',
    Taxation: 'Thuế',
    'Transportation and Public Works': 'Giao thông và công trình công cộng',
    'Water Resources Development': 'Phát triển tài nguyên nước',
  },
  // Vietnamese keeps most state names as they are; only these are written differently.
  states: {
    'District of Columbia': 'Đặc khu Columbia',
    'American Samoa': 'Samoa thuộc Hoa Kỳ',
    'Northern Mariana Islands': 'Quần đảo Bắc Mariana',
    'Virgin Islands': 'Quần đảo Virgin thuộc Hoa Kỳ',
  },

  serverErrors: {
    "We couldn't find that address. Try the full street address with city and state.":
      'Không tìm thấy địa chỉ đó. Hãy thử nhập đầy đủ số nhà, tên đường, thành phố và tiểu bang.',
    "We couldn't reach the Census Bureau's address lookup. Please try again in a minute.":
      'Không kết nối được với dịch vụ tra cứu địa chỉ của Cục Thống kê Dân số. Vui lòng thử lại sau một phút.',
    'Please enter a full street address, city, and state.': 'Vui lòng nhập đầy đủ địa chỉ: số nhà, tên đường, thành phố và tiểu bang.',
    'Please sign in.': 'Vui lòng đăng nhập.',
    'You can track up to 500 items.': 'Bạn có thể theo dõi tối đa 500 mục.',
    'Something went wrong on our end.': 'Hệ thống của chúng tôi gặp lỗi.',
    'Not found': 'Không tìm thấy',
    'Invalid item': 'Mục không hợp lệ',
    'Invalid district': 'Khu vực bầu cử không hợp lệ',
    'Invalid state': 'Tiểu bang không hợp lệ',
    'Not allowed': 'Không được phép',
  },

  bills: {
    congress: (n: number) => `Quốc hội khóa ${n}`,
    latestAction: 'Diễn tiến mới nhất',
    latestActionOn: (date: string) => `Diễn tiến mới nhất (${date})`,
  },

  home: {
    heroTitle: 'Ai đại diện cho bạn tại Quốc hội?',
    heroText:
      'Nhập địa chỉ của bạn để biết dân biểu và hai thượng nghị sĩ của mình, rồi theo dõi các dự luật họ đang làm, bằng lời lẽ dễ hiểu và dữ liệu chính thức từ Congress.gov.',
    sections: {
      legislation: {
        title: 'Luật pháp',
        text: 'Tìm dự luật từ năm {year} đến nay và xem mỗi dự luật đang ở giai đoạn nào.',
        link: 'Xem các dự luật',
      },
      officials: {
        title: 'Quan chức dân cử',
        text: 'Tìm thượng nghị sĩ và dân biểu của bạn, và xem các dự luật họ đề xuất.',
        link: 'Gặp các đại diện của bạn',
      },
      learn: {
        title: 'Quốc hội hoạt động thế nào',
        text: 'Hướng dẫn dễ hiểu về cách một dự luật trở thành luật, ba nhánh quyền lực và các thuật ngữ thường gặp.',
        link: 'Bắt đầu tìm hiểu',
      },
    },
    latestTitle: 'Mới nhất tại Quốc hội',
    seeAll: 'Xem tất cả dự luật',
    loadingLatest: 'Đang tải các dự luật mới nhất',
    latestError: 'Hiện không tải được các dự luật mới nhất. Vui lòng thử lại sau vài phút.',
    noBills: 'Chưa có dự luật nào được tải. Vui lòng quay lại sau.',
    followTitle: 'Theo dõi những dự luật bạn quan tâm',
    followText: 'Tạo tài khoản miễn phí để theo dõi dự luật và quan chức trên Trang cá nhân của bạn.',
    followButton: 'Đăng nhập hoặc tạo tài khoản',
  },

  reps: {
    placeholder: 'Địa chỉ của bạn, ví dụ 123 Main St, Sacramento, CA',
    addressLabel: 'Địa chỉ nhà của bạn',
    button: 'Tìm đại diện của tôi',
    privacy:
      'Nhập đầy đủ số nhà, tên đường, thành phố và tiểu bang. Địa chỉ chỉ được gửi đến Cục Thống kê Dân số Hoa Kỳ (U.S. Census Bureau) để tìm khu vực bầu cử của bạn, và chúng tôi không lưu lại.',
    looking: 'Đang tìm khu vực bầu cử của bạn',
    zipHint:
      'Chỉ có mã bưu điện (ZIP code) là chưa đủ, vì nhiều mã bưu điện thuộc hơn một khu vực bầu cử. Hãy thêm số nhà, tên đường, thành phố và tiểu bang, ví dụ 123 Main St, Vacaville, CA.',
    searchFailed: 'Tìm kiếm không thành công. Vui lòng thử lại.',
    resultsFor: (place: string) => `Các đại diện của bạn ở ${place}`,
    noMembers: 'Đã tìm thấy khu vực bầu cử của bạn, nhưng thông tin về các đại diện chưa được tải. Vui lòng quay lại sau.',
    saved: (dashboardLink: ReactNode): ReactNode => (
      <>Xong. Các đại diện của bạn giờ đã hiện trên {dashboardLink}.</>
    ),
    saveButton: 'Lưu vào Trang cá nhân',
    saveNote: 'Chỉ lưu tiểu bang và khu vực bầu cử, không lưu địa chỉ của bạn.',
    signInToSave: (signInLink: ReactNode): ReactNode => (
      <>{signInLink} để lưu các đại diện của bạn vào Trang cá nhân.</>
    ),
    district: (state: string, district: number) => `${state}, khu vực bầu cử số ${district}`,
    atLarge: (state: string) => `${state} (khu vực bầu cử toàn tiểu bang)`,
  },

  track: {
    signInToTrack: 'Đăng nhập để theo dõi',
    tracking: 'Đang theo dõi',
    track: 'Theo dõi',
  },

  legislation: {
    title: 'Luật pháp',
    intro:
      'Tìm dự luật theo từ khóa hoặc số hiệu (ví dụ "HR 1234") và lọc theo viện, trạng thái, khóa Quốc hội, chủ đề, người đề xuất hoặc ủy ban.',
    searchLabel: 'Tìm dự luật',
    searchPlaceholder: 'Thử health care, veterans hoặc HR 1234',
    englishSearchNote:
      'Các dự luật được viết bằng tiếng Anh, nên ô tìm kiếm dùng từ tiếng Anh, như "health" (y tế) hoặc "veterans" (cựu chiến binh). Các bộ lọc bên dưới dùng được bằng tiếng Việt.',
    chamber: 'Viện',
    bothChambers: 'Cả hai viện',
    status: 'Trạng thái',
    anyStatus: 'Mọi trạng thái',
    congress: 'Khóa Quốc hội',
    anyCongress: 'Mọi khóa',
    sortBy: 'Sắp xếp theo',
    sortLatest: 'Diễn tiến mới nhất',
    sortIntroduced: 'Mới đệ trình',
    topic: 'Chủ đề',
    anyTopic: 'Mọi chủ đề',
    sponsor: 'Người đề xuất',
    sponsorPlaceholder: 'Nhập tên',
    noSponsors: 'Không tìm thấy nhà lập pháp nào',
    committee: 'Ủy ban',
    anyCommittee: 'Mọi ủy ban',
    loadingBills: 'Đang tải dự luật',
    loadError: 'Hiện không tải được các dự luật. Vui lòng thử lại sau.',
    noMatches: 'Không có dự luật nào khớp với các bộ lọc này. Hãy bớt bộ lọc hoặc thử từ khác.',
    noneYet: 'Chưa tìm thấy dự luật nào.',
    olderBills: (year: string, link: ReactNode): ReactNode => (
      <>Policy Explained có các dự luật từ năm {year} đến nay. Để tìm dự luật cũ hơn, hãy tìm trên {link}.</>
    ),
    olderBillsLink: 'Congress.gov',
    stillLoading:
      ' Thông tin về người đề xuất và ủy ban vẫn đang được bổ sung cho các dự luật cũ hơn, nên sẽ có thêm kết quả trong vài ngày tới.',
    count: (total: string, n: number, search: string) =>
      `${total} dự luật${search ? ` cho "${search}"` : ''}`,
  },

  bill: {
    loading: 'Đang tải dự luật',
    notFound: 'Không tìm thấy dự luật đó, hoặc hiện không tải được.',
    back: 'Quay lại tất cả dự luật',
    sponsor: 'Người đề xuất',
    cosponsors: 'Người đồng đề xuất',
    introduced: 'Ngày đệ trình',
    latestAction: 'Diễn tiến mới nhất',
    plainEnglish: 'Giải thích dễ hiểu',
    plainNote: "Do AI viết dựa trên bản tóm tắt chính thức bên dưới, nên có thể bỏ sót chi tiết. Nếu hai bản khác nhau, bản tóm tắt chính thức là đúng.",
    plainLoading: "Đang viết phiên bản dễ hiểu…",
    sidesTitle: "Mỗi bên nói gì",
    sidesNote: "Do AI tóm tắt từ báo cáo chính thức của ủy ban, theo cách diễn đạt của mỗi bên. Policy Explained không đứng về bên nào.",
    sidesLink: "Đọc báo cáo của ủy ban",
    officialSummary: 'Tóm tắt chính thức',
    writtenByCrs: 'Do Congressional Research Service (Cơ quan Nghiên cứu của Quốc hội) soạn',
    noSummary: 'Chưa có tóm tắt chính thức. Tóm tắt thường được đăng vài tuần sau khi dự luật được đệ trình.',
    readFull: 'Đọc toàn văn dự luật trên Congress.gov (bằng tiếng Anh)',
    translating: 'Đang dịch dự luật này sang tiếng Việt...',
    machineNote:
      'Tiêu đề, diễn tiến mới nhất và bản tóm tắt của dự luật này được dịch tự động. Bản tiếng Anh là bản chính thức.',
    showEnglish: 'Xem bản tiếng Anh',
    showTranslation: 'Xem bản dịch',
    limitNote:
      'Hôm nay đã hết hạn mức dịch tự động, nên dự luật này tạm thời hiện bằng tiếng Anh. Vui lòng thử lại sau.',
    errorNote: 'Hiện không dịch được dự luật này, nên dự luật hiện bằng tiếng Anh. Vui lòng thử lại sau.',
    summaryTooLong: 'Bản tóm tắt này quá dài để dịch tự động, nên được hiện bằng tiếng Anh.',
    sourcesTitle: 'Thông tin này lấy từ đâu',
    sourceData: 'Thông tin về dự luật lấy từ Congress.gov, trang web chính thức về luật liên bang, do Thư viện Quốc hội quản lý.',
    sourceSummary: 'Bản tóm tắt chính thức do Cơ quan Nghiên cứu Quốc hội (CRS) viết, một cơ quan phi đảng phái làm việc cho Quốc hội.',
    aiNote: "Trên các trang dự luật, Policy Explained dùng AI cho hai việc: viết phiên bản dễ hiểu của bản tóm tắt chính thức của dự luật, luôn hiển thị cùng bản tóm tắt chính thức, và dịch các trang sang ngôn ngữ khác. Văn bản chính thức bằng tiếng Anh luôn là bản chính thức.",
    lastUpdated: (date: string) => `Congress.gov cập nhật dự luật này lần cuối vào ${date}.`,
  },

  officials: {
    title: 'Quan chức dân cử',
    intro: 'Tìm hiểu ai đại diện cho bạn ở Washington, họ đang làm gì và mỗi chức vụ hoạt động ra sao.',
    findTitle: 'Tìm đại diện của bạn',
    learnMore: 'Tìm hiểu thêm',
    sections: {
      house: { title: 'Hạ viện', text: '435 thành viên có quyền biểu quyết, mỗi người đại diện một khu vực bầu cử.' },
      senate: { title: 'Thượng nghị sĩ', text: 'Mỗi tiểu bang có hai thượng nghị sĩ.' },
      president: { title: 'Tổng thống', text: 'Đứng đầu ngành hành pháp, ký hoặc phủ quyết dự luật.' },
      vicePresident: { title: 'Phó Tổng thống', text: 'Bỏ lá phiếu quyết định khi Thượng viện hòa phiếu.' },
      scotus: { title: 'Tối cao Pháp viện', text: 'Chín thẩm phán quyết định luật có phù hợp với Hiến pháp hay không.' },
    },
  },

  members: {
    house: {
      title: 'Hạ viện',
      intro:
        'Hạ viện có 435 thành viên có quyền biểu quyết, được bầu hai năm một lần, mỗi người đại diện một khu vực bầu cử. Tìm dân biểu của bạn theo tiểu bang.',
    },
    senate: {
      title: 'Thượng nghị sĩ',
      intro: 'Mỗi tiểu bang có hai thượng nghị sĩ với nhiệm kỳ sáu năm. Tìm thượng nghị sĩ của bạn theo tiểu bang.',
    },
    searchByName: 'Tìm theo tên',
    state: 'Tiểu bang',
    allStates: 'Tất cả tiểu bang',
    party: 'Đảng',
    allParties: 'Tất cả các đảng',
    loading: 'Đang tải danh sách nhà lập pháp',
    loadError: 'Hiện không tải được danh sách thành viên Quốc hội. Vui lòng thử lại sau.',
    noMatches: 'Không có nhà lập pháp nào khớp với các bộ lọc này.',
    count: (n: number) => `${n} nhà lập pháp`,
    senatorFrom: (state: string) => `Thượng nghị sĩ tiểu bang ${state}`,
    repAtLarge: (state: string) => `Dân biểu tiểu bang ${state} (khu vực bầu cử toàn tiểu bang)`,
    repForDistrict: (state: string, district: number) => `Dân biểu tiểu bang ${state}, khu vực bầu cử số ${district}`,
  },

  member: {
    loading: 'Đang tải thông tin nhà lập pháp',
    notFound: 'Không tìm thấy thành viên Quốc hội đó, hoặc hiện không tải được trang của họ.',
    backToOfficials: 'Quay lại Quan chức dân cử',
    backToSenators: 'Quay lại tất cả thượng nghị sĩ',
    backToHouse: 'Quay lại Hạ viện',
    since: (year: string | number) => `Ở Quốc hội từ năm ${year}`,
    notServing: 'Hiện không còn tại chức',
    sponsored: 'Dự luật đã đề xuất',
    cosponsored: 'Dự luật đồng đề xuất',
    phone: 'Điện thoại văn phòng ở DC',
    office: 'Văn phòng ở DC',
    website: 'Trang web chính thức',
    recentBills: 'Các dự luật đề xuất gần đây',
    noRecent: 'Không tìm thấy dự luật gần đây.',
    showingRecent: 'Đang hiện 10 dự luật mới nhất.',
  },

  offices: {
    president: {
      title: 'Tổng thống',
      paragraphs: [
        'Tổng thống đứng đầu ngành hành pháp, cơ quan thi hành các luật do Quốc hội thông qua. Tổng thống được bầu bốn năm một lần và có thể giữ chức hai nhiệm kỳ.',
        'Khi Quốc hội thông qua một dự luật, Tổng thống có thể ký để dự luật thành luật hoặc phủ quyết. Quốc hội có thể vượt qua quyền phủ quyết với hai phần ba số phiếu ở cả Hạ viện và Thượng viện.',
        'Tổng thống cũng là Tổng tư lệnh quân đội, ký hiệp ước khi được Thượng viện chấp thuận, và đề cử thẩm phán liên bang, thẩm phán Tối cao Pháp viện và các thành viên nội các.',
      ],
      linkLabel: 'Xem chính quyền hiện tại trên WhiteHouse.gov',
    },
    vicePresident: {
      title: 'Phó Tổng thống',
      paragraphs: [
        'Phó Tổng thống được bầu cùng liên danh với Tổng thống và là người đầu tiên kế nhiệm nếu Tổng thống không thể tiếp tục làm việc.',
        'Phó Tổng thống cũng là Chủ tịch Thượng viện. Phó Tổng thống không bỏ phiếu cho phần lớn các dự luật, nhưng bỏ lá phiếu quyết định khi Thượng viện hòa 50-50.',
      ],
      linkLabel: 'Xem chính quyền hiện tại trên WhiteHouse.gov',
    },
    scotus: {
      title: 'Tối cao Pháp viện',
      paragraphs: [
        'Tối cao Pháp viện là tòa án cao nhất của Hoa Kỳ. Tòa có chín thẩm phán: một Chánh án (Chief Justice) và tám Thẩm phán.',
        'Các thẩm phán do Tổng thống đề cử và Thượng viện phê chuẩn, và có thể giữ chức suốt đời.',
        'Tòa quyết định luật và hành động của chính phủ có phù hợp với Hiến pháp hay không. Phán quyết của Tòa áp dụng cho cả nước và chỉ có thể thay đổi bằng một phán quyết sau này hoặc một tu chính án Hiến pháp.',
      ],
      linkLabel: 'Xem các thẩm phán hiện tại trên SupremeCourt.gov',
    },
  },

  dashboard: {
    title: 'Trang cá nhân của bạn',
    signedOutText: 'Đăng nhập để có danh sách các dự luật và quan chức dân cử bạn muốn theo dõi.',
    signedInAs: (who: string) => `Đã đăng nhập với ${who}`,
    loadingTracked: 'Đang tải những mục bạn theo dõi',
    myReps: 'Đại diện của tôi',
    districtLoadError: 'Không tải được các đại diện bạn đã lưu. Hãy tải lại trang.',
    removeError: 'Không xóa được. Vui lòng thử lại.',
    changeAddress: 'Đổi địa chỉ',
    remove: 'Xóa',
    enterAddress: 'Nhập địa chỉ của bạn rồi chọn Lưu để các đại diện của bạn hiện ở đây.',
    billsTracked: (n: number) => `Dự luật bạn theo dõi (${n})`,
    noBills: (legislationLink: ReactNode): ReactNode => (
      <>Bạn chưa theo dõi dự luật nào. Mở một dự luật trong mục {legislationLink} và chọn Theo dõi.</>
    ),
    billLoadError: (id: string) => `Không tải được thông tin chi tiết của dự luật ${id}.`,
    openIt: 'Mở',
    officialsTracked: (n: number) => `Quan chức bạn theo dõi (${n})`,
    noOfficials: (officialsLink: ReactNode): ReactNode => (
      <>Bạn chưa theo dõi quan chức nào. Tìm các đại diện của bạn trong mục {officialsLink} và chọn Theo dõi.</>
    ),
  },

  privacy: {
    title: 'Quyền riêng tư',
    updated: (date: string) => `Cập nhật lần cuối: ${date}`,
    intro: 'Policy Explained giữ càng ít thông tin về bạn càng tốt. Trang này giải thích trang web lưu gì, gửi gì cho các dịch vụ khác và bạn có thể xóa gì.',
    sections: [
      {
        title: 'Nếu bạn chỉ xem trang',
        items: [
          'Bạn không cần tài khoản để đọc dự luật, tìm người đại diện hay dùng các hướng dẫn.',
          'Ngôn ngữ bạn chọn chỉ được lưu trong trình duyệt của bạn, để lần sau trang web mở bằng ngôn ngữ đó.',
          'Trang web dùng Google Analytics cho Firebase để đếm lượt truy cập và xem trang nào được dùng. Google thu thập thông tin như các trang bạn xem, thiết bị và trình duyệt của bạn, khu vực gần đúng của bạn, và dùng cookie để phân biệt các lượt truy cập.',
          'Phông chữ tải từ Google Fonts và ảnh các thành viên Quốc hội tải từ Congress.gov, nên các dịch vụ đó nhận được yêu cầu từ trình duyệt của bạn.',
        ],
      },
      {
        title: 'Nếu bạn tra địa chỉ',
        items: [
          'Máy chủ của chúng tôi gửi địa chỉ của bạn tới dịch vụ tra cứu địa chỉ của Cục Điều tra Dân số Hoa Kỳ để tìm khu vực bầu cử của bạn. Cục Điều tra Dân số thấy địa chỉ nhưng không biết bạn là ai.',
          'Policy Explained không lưu địa chỉ.',
        ],
      },
      {
        title: 'Nếu bạn tạo tài khoản',
        items: [
          'Việc đăng nhập do Google Firebase xử lý; Firebase lưu email của bạn, và tên của bạn nếu bạn đăng nhập bằng Google. Mật khẩu của bạn đi thẳng tới Firebase và Policy Explained không bao giờ lưu nó.',
          'Policy Explained lưu mã tài khoản của bạn cùng các dự luật và quan chức bạn theo dõi.',
          'Nếu bạn lưu khu vực bầu cử trên Trang cá nhân, chỉ tiểu bang và số khu vực được lưu, không bao giờ lưu địa chỉ của bạn.',
          'Bạn có thể xóa các mục đang theo dõi và khu vực đã lưu trên Trang cá nhân bất cứ lúc nào. Để xóa tài khoản, hãy gửi yêu cầu ở trang Báo cáo sự cố.',
        ],
      },
      {
        title: 'Nếu bạn báo lỗi',
        items: [
          'Báo cáo của bạn, trang liên quan và ngôn ngữ của bạn được lưu cho đến khi báo cáo được xử lý, sau đó bị xóa.',
          'Email của bạn chỉ được lưu nếu bạn nhập, và chỉ dùng để trả lời bạn.',
          'Để hạn chế thư rác, kết nối của bạn chỉ được lưu dưới dạng một mã đã xáo trộn, thay đổi mỗi ngày.',
        ],
      },
      {
        title: 'Bản dịch',
        items: [
          'Khi một trang được dịch, chỉ văn bản công khai của dự luật được gửi tới dịch vụ AI của Cloudflare. Không có thông tin nào về bạn được gửi đi.',
        ],
      },
      {
        title: 'Những gì Policy Explained không làm',
        items: [
          'Policy Explained không bán thông tin của bạn và không có quảng cáo.',
          'Trang web chạy trên Cloudflare, nơi xử lý kết nối của bạn để hiển thị trang, như mọi dịch vụ lưu trữ web.',
        ],
      },
    ],
  },

  login: {
    unavailable: 'Hiện chưa thể đăng nhập.',
    createTitle: 'Tạo tài khoản',
    welcomeTitle: 'Chào mừng bạn trở lại',
    createText: 'Có tài khoản, bạn có thể theo dõi dự luật và quan chức trên Trang cá nhân.',
    welcomeText: 'Đăng nhập để xem các dự luật và quan chức bạn đang theo dõi.',
    email: 'Email',
    password: 'Mật khẩu',
    forgot: 'Quên mật khẩu?',
    signUp: 'Tạo tài khoản',
    signIn: 'Đăng nhập',
    or: 'hoặc',
    google: 'Tiếp tục với Google',
    haveAccount: 'Đã có tài khoản?',
    noAccount: 'Chưa có tài khoản?',
    signInHere: 'Đăng nhập tại đây',
    signUpHere: 'Tạo tài khoản tại đây',
    typeEmailFirst: 'Nhập email của bạn ở trên rồi chọn "Quên mật khẩu?" một lần nữa.',
    resetSent: (email: string) => `Nếu có tài khoản dùng ${email}, chúng tôi đã gửi một đường link để đặt lại mật khẩu.`,
    errors: {
      wrongPassword: 'Email và mật khẩu này không khớp với tài khoản nào.',
      emailInUse: 'Email này đã có tài khoản. Hãy thử đăng nhập.',
      weakPassword: 'Hãy dùng mật khẩu có ít nhất 6 ký tự.',
      invalidEmail: 'Vui lòng nhập email hợp lệ.',
      popupClosed: 'Cửa sổ Google đã đóng trước khi đăng nhập xong.',
      unauthorizedDomain: 'Chưa thiết lập đăng nhập cho địa chỉ trang này.',
      tooManyRequests: 'Thử quá nhiều lần. Vui lòng đợi vài phút rồi thử lại.',
    },
  },

  report: {
    button: 'Báo lỗi',
    prompt: 'Bạn thấy điều gì sai trên trang này?',
    title: 'Báo lỗi',
    intro: 'Hãy cho chúng tôi biết điều gì có vẻ sai và, nếu được, bạn đã thấy thông tin đúng ở đâu. Mỗi báo cáo đều được đối chiếu với nguồn chính thức.',
    messageLabel: 'Điều gì có vẻ sai?',
    emailLabel: 'Email của bạn (không bắt buộc)',
    emailHelp: 'Chỉ khi bạn muốn được trả lời. Email không được dùng vào việc gì khác.',
    send: 'Gửi báo cáo',
    sending: 'Đang gửi',
    thanks: 'Cảm ơn bạn. Chúng tôi sẽ đối chiếu với nguồn chính thức và sửa nếu sai.',
    close: 'Đóng',
    error: 'Chưa gửi được. Vui lòng thử lại sau vài phút.',
    tooShort: 'Vui lòng mô tả vấn đề bằng vài từ.',
    tooMany: 'Hôm nay đã có quá nhiều báo cáo gửi từ đây. Vui lòng thử lại vào ngày mai.',
    badEmail: 'Địa chỉ email này có vẻ không đúng. Hãy kiểm tra lại hoặc để trống.',
    pageTitle: 'Báo cáo sự cố',
    pageIntro: 'Bạn thấy lỗi, liên kết hỏng hoặc điều gì khó hiểu? Hãy cho chúng tôi biết.',
    correctionsTitle: 'Cách chúng tôi sửa lỗi',
    correctionsText: 'Mỗi báo cáo đều được đối chiếu với nguồn chính thức, và lỗi trên Policy Explained được sửa sớm nhất có thể. Thông tin dự luật lấy trực tiếp từ Congress.gov, nên lỗi ở đó sẽ được sửa khi Congress.gov cập nhật hồ sơ.',
    footer: 'Báo cáo sự cố',
    aboutLink: 'Bạn thấy lỗi? Báo cáo tại đây',
  },

  comingSoon: {
    text: 'Mục này sắp ra mắt.',
    meanwhile: (link: ReactNode): ReactNode => <>Trong lúc chờ, bạn có thể xem {link}.</>,
    currentLegislation: 'các dự luật hiện hành',
  },

  about: {
    title: 'Giới thiệu Policy Explained',
    mission: 'Mở rộng quyền tiếp cận công dân cho mọi người',
    missionText: 'Policy Explained giúp mọi người dễ dàng tìm và hiểu luật pháp và chính sách, để bất kỳ ai muốn đều cảm thấy được thông tin đầy đủ và tự tin tham gia.',
    sections: [
      { title: 'Bạn có thể làm gì ở đây', text: 'Tra cứu các dự luật Quốc hội đang xem xét, nhập địa chỉ để biết ai đại diện cho bạn, theo dõi dự luật và quan chức trên Bảng điều khiển của riêng bạn, và tìm hiểu cách Quốc hội hoạt động, bằng 19 ngôn ngữ.' },
      { title: 'Độc lập và phi đảng phái', text: 'Policy Explained là một dự án độc lập. Dự án không liên quan đến bất kỳ đảng phái, ứng cử viên, chiến dịch hay cơ quan chính phủ nào, và không bảo bạn phải nghĩ gì về một dự luật. Ngay cả màu sắc cũng tránh màu đỏ và xanh của các đảng.' },
      { title: 'Thông tin lấy từ đâu', text: 'Dự luật và thành viên Quốc hội lấy từ Congress.gov, trang chính thức do Thư viện Quốc hội quản lý. Bản tóm tắt chính thức do Cơ quan Nghiên cứu Quốc hội viết. Tìm theo địa chỉ dùng Cục Điều tra Dân số Hoa Kỳ. Mỗi trang dự luật đều có liên kết đến hồ sơ chính thức. Các hướng dẫn về vấn đề cũng dùng nghiên cứu, và mỗi nghiên cứu đều ghi rõ ai trả tiền.' },
      { title: 'AI được dùng như thế nào', text: "AI viết phiên bản dễ hiểu của bản tóm tắt chính thức của mỗi dự luật và tóm tắt điều mỗi bên nói trong các báo cáo chính thức của ủy ban. Những nội dung này luôn hiển thị bên cạnh văn bản chính thức và không bao giờ thêm ý kiến. AI cũng dịch các trang sang ngôn ngữ khác. Văn bản tiếng Anh luôn là bản chính thức, và mỗi trang dự luật được dịch đều có liên kết về bản tiếng Anh. AI cũng soạn bản nháp các hướng dẫn về vấn đề từ những nguồn được liên kết, và có người xem lại trước khi đăng." },
      { title: 'Trang web được tài trợ thế nào', text: 'Policy Explained được độc giả ủng hộ qua Patreon. Trang web không có quảng cáo.' },
    ],
    patreon: 'Ủng hộ Policy Explained trên Patreon',
    learnMore: 'Xem cách kiểm chứng một thông tin và danh sách nguồn đáng tin cậy của chúng tôi',
  },

  notFound: {
    title: 'Không tìm thấy trang',
    text: 'Chúng tôi không tìm thấy trang đó.',
    home: 'Về trang chủ',
  },

  news: {
    title: "Tin tức",
    intro: "Cập nhật chính thức từ Quốc hội và các cơ quan liên bang, mới nhất trước: hoạt động tại phiên họp, luật mới, ước tính chi phí, báo cáo giám sát và nghiên cứu. Mỗi tiêu đề mở trên trang web chính thức.",
    source: "Nguồn",
    allSources: "Tất cả các nguồn",
    loading: "Đang tải tin tức",
    error: "Hiện không tải được tin tức. Vui lòng thử lại sau.",
    empty: "Chưa có tiêu đề nào. Trang web kiểm tra mỗi nguồn khoảng một lần mỗi giờ.",
    more: "Xem thêm",
    englishNote: "Tiêu đề được hiển thị bằng tiếng Anh, đúng như các nguồn chính thức công bố.",
    inTheNews: "Tin tức liên quan",
  },

  issues: {
    title: "Vấn đề",
    intro: "Những chủ đề lớn trên tin tức, được giải thích bằng sự thật. Mỗi hướng dẫn cho biết các dự luật sẽ làm gì, các nghiên cứu tìm thấy gì và ai trả tiền cho chúng, và mỗi bên nói gì.",
    englishNote: "Hiện các hướng dẫn chỉ có bằng tiếng Anh. Bạn có thể đặt câu hỏi cho trợ lý bằng ngôn ngữ của mình.",
    loading: "Đang tải",
    error: "Hiện không thể tải. Vui lòng thử lại sau.",
    notFound: "Chưa có hướng dẫn cho vấn đề này.",
    all: "Tất cả vấn đề",
    read: "Đọc hướng dẫn",
    checked: (date: string) => `Nguồn được kiểm tra lần cuối ngày ${date}.`,
    onThisPage: "Trên trang này",
    short: "Tóm tắt ngắn",
    today: "Tình hình hiện nay",
    how: "Cách thức hoạt động",
    bills: "Dự luật tại Quốc hội",
    billsNote: "Mở một dự luật để xem bản tóm tắt chính thức và tình trạng hiện tại.",
    moreBills: "Tìm thêm dự luật về vấn đề này",
    findings: "Các nghiên cứu tìm thấy gì",
    differ: "Vì sao các ước tính khác nhau",
    sides: "Mỗi bên nói gì",
    sidesNote: "Đây là lập luận của mỗi bên, không phải kết quả nghiên cứu. Hãy mở liên kết để đọc đầy đủ.",
    supporters: "Bên ủng hộ",
    opponents: "Bên phản đối",
    faq: "Câu hỏi thường gặp",
    studies: "Thư viện nguồn",
    checksTitle: "Cách chúng tôi chọn nghiên cứu",
    checksIntro: "Chúng tôi đối xử với mọi nghiên cứu như nhau, bất kể khuynh hướng chính trị:",
    checks: [
      { term: "Tiền", text: "không ngành nghề, nhà tài trợ cá nhân lớn hay nhóm vận động nào trả tiền cho nghiên cứu." },
      { term: "Phương pháp", text: "nghiên cứu cho thấy dữ liệu và cách đi đến kết quả." },
      { term: "Thẩm định", text: "chúng tôi tìm các nghiên cứu đã được những chuyên gia không tham gia viết kiểm tra. Ba báo cáo của chính phủ trong bài hướng dẫn về lương tối thiểu không cho biết có chuyên gia bên ngoài nào thẩm định hay không." },
      { term: "Khác biệt", text: "nếu các nghiên cứu tốt khác có kết quả khác, bài hướng dẫn sẽ cho bạn biết." },
    ],
    studiesNote: "Với mỗi nghiên cứu ở đây, chúng tôi ghi rõ ai trả tiền và những gì chúng tôi biết về người đã kiểm tra. Những con số bạn thấy ở nơi khác có thể đến từ nghiên cứu mà chúng tôi không đưa vào.",
    paidBy: "Bên trả tiền:",
    checkedBy: "Người kiểm tra:",
    goodToKnow: "Nên biết:",
    found: "Kết quả:",
    otherSources: "Các nguồn khác trên trang này",
  },
  assistant: {
    button: "Đặt câu hỏi",
    title: "Đặt câu hỏi",
    intro: "Hỏi về một dự luật hoặc cách Quốc hội hoạt động. Mỗi câu trả lời đều có liên kết đến nguồn. Không đưa ra ý kiến hay lời khuyên bỏ phiếu.",
    placeholder: "Nhập câu hỏi của quý vị",
    send: "Gửi",
    close: "Đóng",
    thinking: "Đang tìm…",
    sources: "Nguồn",
    openHere: "Mở trên trang này",
    guide: "Đọc hướng dẫn đầy đủ:",
    study: "Nghiên cứu liên quan:",
    decline: "Tôi chỉ chia sẻ sự thật có nguồn, nên tôi không đưa ra ý kiến, dự đoán hay lời khuyên bỏ phiếu. Tôi có thể giải thích một dự luật nói gì, đang ở giai đoạn nào hoặc Quốc hội hoạt động ra sao.",
    offTopic: "Tôi có thể trả lời câu hỏi về các dự luật, Quốc hội và cách chính phủ Hoa Kỳ hoạt động.",
    notFound: "Tôi không tìm thấy điều đó trong các nguồn của mình, nên tôi sẽ không đoán. Hãy thử tìm dự luật hoặc hỏi theo cách khác.",
    billsOnly: "Tôi không thể trả lời câu đó từ các nguồn chính thức, nhưng những dự luật này khớp với câu hỏi của bạn:",
    resting: (time: string) => `Tôi tạm nghỉ đến ${time}, khi hạn mức miễn phí hằng ngày được làm mới. Quý vị vẫn có thể tìm dự luật.`,
    slowDown: "Quá nhiều câu hỏi cùng lúc. Vui lòng chờ một phút rồi thử lại.",
    error: "Đã xảy ra lỗi. Vui lòng thử lại sau một phút.",
    tooLong: "Vui lòng viết câu hỏi dưới 500 ký tự.",
    searchLink: "Tìm dự luật",
    checkNote: "Câu trả lời có thể có sai sót, vì vậy hãy kiểm tra các nguồn.",
  },
  learn: {
    title: 'Quốc hội hoạt động thế nào',
    intro: 'Hướng dẫn ngắn, dễ hiểu về cách luật liên bang được làm ra và ai làm ra luật.',
    onThisPage: 'Trên trang này',
    nav: {
      check: 'Cách kiểm chứng một thông tin',
      sources: 'Nguồn đáng tin cậy',
      steps: 'Cách một dự luật trở thành luật',
      branches: 'Ba nhánh quyền lực',
      types: 'Các loại dự luật',
      statuses: 'Ý nghĩa của từng trạng thái',
      faq: 'Câu hỏi thường gặp',
      glossary: 'Thuật ngữ',
    },
    stepsTitle: 'Cách một dự luật trở thành luật',
    steps: [
      {
        title: 'Một nhà lập pháp đệ trình dự luật',
        text: 'Chỉ thành viên Quốc hội mới có thể đệ trình dự luật. Người đệ trình là người đề xuất (sponsor), và những người chính thức ủng hộ là người đồng đề xuất (cosponsors). Dự luật tăng thuế phải bắt đầu ở Hạ viện.',
      },
      {
        title: 'Một ủy ban xem xét',
        text: 'Dự luật được chuyển đến ủy ban phụ trách lĩnh vực đó. Ủy ban có thể tổ chức điều trần, sửa văn bản trong một buổi họp gọi là markup, và biểu quyết để đưa ra toàn viện. Phần lớn dự luật dừng lại ở giai đoạn này.',
      },
      {
        title: 'Toàn viện biểu quyết',
        text: 'Nếu ủy ban đồng ý đưa ra, toàn thể Hạ viện hoặc Thượng viện có thể tranh luận, sửa đổi và biểu quyết dự luật. Ở Thượng viện, muốn chấm dứt tranh luận về phần lớn các dự luật cần 60 phiếu.',
      },
      {
        title: 'Viện còn lại làm tương tự',
        text: 'Dự luật được một viện thông qua sẽ chuyển sang viện kia, nơi có thể thông qua nguyên văn, sửa đổi hoặc gác lại.',
      },
      {
        title: 'Cả hai viện thông qua cùng một văn bản',
        text: 'Hạ viện và Thượng viện phải thông qua đúng cùng một văn bản. Nếu hai bản khác nhau, hai viện thống nhất bằng cách trao đổi các sửa đổi hoặc qua một ủy ban hòa giải.',
      },
      {
        title: 'Tổng thống quyết định',
        text: 'Tổng thống có thể ký để dự luật thành luật hoặc phủ quyết. Quốc hội có thể vượt qua quyền phủ quyết với hai phần ba số phiếu ở cả hai viện. Nếu Tổng thống không làm gì trong 10 ngày (không kể Chủ nhật) khi Quốc hội đang họp, dự luật tự thành luật mà không cần chữ ký. Nếu Quốc hội đã bế mạc trong thời gian đó, dự luật bị hủy, gọi là phủ quyết ngầm (pocket veto).',
      },
    ],
    fullDetails: (link: ReactNode): ReactNode => <>Để biết đầy đủ chi tiết, xem {link}.</>,
    fullDetailsLink: 'hướng dẫn về quy trình lập pháp trên Congress.gov (bằng tiếng Anh)',
    branchesTitle: 'Ba nhánh quyền lực của chính phủ',
    branchesIntro: 'Hiến pháp chia quyền lực liên bang thành ba nhánh, để mỗi nhánh có thể kiểm soát các nhánh còn lại.',
    who: 'Gồm ai:',
    whatItDoes: 'Làm gì:',
    branches: [
      {
        name: 'Nhánh lập pháp',
        who: 'Quốc hội: Thượng viện (100 thượng nghị sĩ, mỗi tiểu bang 2 người, nhiệm kỳ 6 năm) và Hạ viện (435 thành viên có quyền biểu quyết, bầu theo khu vực, nhiệm kỳ 2 năm, cùng 6 thành viên không có quyền biểu quyết).',
        does: 'Soạn và thông qua luật, quyết định ngân sách liên bang, phê chuẩn nhiều đề cử của Tổng thống (Thượng viện), và có thể luận tội (impeachment) và bãi nhiệm quan chức liên bang.',
      },
      {
        name: 'Nhánh hành pháp',
        who: 'Tổng thống, Phó Tổng thống, nội các và các cơ quan liên bang.',
        does: 'Thi hành và thực thi luật, chỉ huy quân đội, ký hiệp ước khi được Thượng viện chấp thuận, và có thể ký hoặc phủ quyết dự luật. Phó Tổng thống cũng chủ tọa Thượng viện và bỏ lá phiếu quyết định khi hòa phiếu.',
      },
      {
        name: 'Nhánh tư pháp',
        who: 'Tối cao Pháp viện (9 thẩm phán giữ chức suốt đời) và các tòa án liên bang cấp dưới.',
        does: 'Xét xử các vụ việc liên quan đến luật liên bang và Hiến pháp, và có thể hủy bỏ luật hoặc hành động vi phạm Hiến pháp.',
      },
    ],
    typesTitle: 'Cách đọc số hiệu dự luật',
    typesIntro:
      'Các chữ cái trước con số cho biết dự luật bắt đầu ở đâu và thuộc loại nào. HR 1234 là dự luật số 1234 của Hạ viện.',
    types: [
      { code: 'H.R. / S.', text: 'Dự luật bắt đầu ở Hạ viện (H.R.) hoặc Thượng viện (S.). Nếu cả hai viện thông qua và Tổng thống ký, dự luật trở thành luật.' },
      { code: 'H.J.Res. / S.J.Res.', text: 'Nghị quyết chung. Hoạt động như một dự luật và có thể trở thành luật. Đây cũng là cách Quốc hội đề xuất tu chính án Hiến pháp, được gửi đến các tiểu bang thay vì Tổng thống.' },
      { code: 'H.Con.Res. / S.Con.Res.', text: 'Nghị quyết đồng thuận. Cả hai viện cùng thông qua, nhưng không gửi lên Tổng thống và không phải là luật. Dùng cho những việc như kế hoạch ngân sách hoặc quy định chung của hai viện.' },
      { code: 'H.Res. / S.Res.', text: 'Nghị quyết đơn. Chỉ một viện biểu quyết. Dùng cho quy định của viện đó hoặc để bày tỏ quan điểm.' },
    ],
    statusesTitle: 'Ý nghĩa của từng trạng thái trên trang này',
    statuses: [
      { name: 'Đã đệ trình', text: 'Dự luật đã được ghi nhận và đang chờ bước tiếp theo.' },
      { name: 'Đang ở ủy ban', text: 'Một ủy ban đang xem xét dự luật.' },
      { name: 'Hạ viện đã thông qua / Thượng viện đã thông qua', text: 'Một viện đã thông qua dự luật, giờ cần viện còn lại.' },
      { name: 'Đã gửi lên Tổng thống', text: 'Cả hai viện đã thông qua cùng một văn bản, đang chờ Tổng thống.' },
      { name: 'Đã thành luật', text: 'Dự luật đã được ký, hoặc trở thành luật mà không cần chữ ký hay sau khi Quốc hội vượt qua quyền phủ quyết.' },
      { name: 'Bị phủ quyết', text: 'Tổng thống đã bác bỏ dự luật. Quốc hội vẫn có thể tìm cách vượt qua quyền phủ quyết.' },
    ],
    statusesNote:
      'Chúng tôi xác định trạng thái dựa trên diễn tiến chính thức mới nhất của mỗi dự luật, nên trang của dự luật trên Congress.gov là căn cứ cuối cùng.',
    checkTitle: 'Cách kiểm chứng một thông tin',
    checkIntro: 'Trước khi chia sẻ một thông tin về dự luật, luật hay một chính trị gia, hãy dành một phút để kiểm chứng. Những người kiểm chứng chuyên nghiệp không đánh giá một nguồn qua vẻ bề ngoài. Họ mở thẻ mới và xem các nguồn đáng tin cậy khác nói gì. Cách này gọi là đọc theo chiều ngang (lateral reading).',
    checks: [
      { title: 'Dừng lại', text: 'Nếu một thông tin khiến bạn tức giận, sợ hãi hay phấn khích, hãy chậm lại. Chính lúc cảm xúc mạnh là khi thông tin sai được chia sẻ mà không ai xem lại.' },
      { title: 'Tìm hiểu ai đứng sau', text: 'Tìm tên người, nhóm hoặc trang web đó trong một thẻ mới và xem người khác nói gì về họ. Trang “Giới thiệu” của chính trang web đó là chưa đủ.' },
      { title: 'Tìm bài kiểm chứng', text: 'Tìm thông tin đó kèm theo cụm từ “fact check”. Có thể ai đó đã kiểm chứng rồi.' },
      { title: 'Tìm nguồn đưa tin tốt hơn', text: 'Xem nhiều cơ quan báo chí hoặc chuyên gia đáng tin cậy có đưa tin giống nhau không.' },
      { title: 'Tìm đến bản gốc', text: 'Đọc chính dự luật trên Congress.gov, hồ sơ biểu quyết thật, hoặc toàn bộ câu trích dẫn hay video, chứ không chỉ bản tóm tắt của người khác.' },
      { title: 'Kiểm tra bằng chứng', text: 'Hãy hỏi dữ liệu nào chứng minh thông tin đó. Về chi phí và kết quả, hãy tìm số liệu chính thức từ các nguồn như Congressional Budget Office hoặc Government Accountability Office.' },
      { title: 'Kiểm tra ngày tháng và bối cảnh', text: 'Tin cũ và ảnh cũ thường được lan truyền lại như thể là mới.' },
      { title: 'Đọc kỹ hơn tiêu đề', text: 'Tiêu đề được viết để thu hút lượt nhấp. Chi tiết bên trong thường nói khác.' },
      { title: 'Tìm lại với từ khóa mới', text: 'Nếu những gì bạn tìm được chưa rõ ràng, hãy tìm lại bằng những điều bạn vừa biết thêm.' },
    ],
    checkWarning: 'Vẻ ngoài hay địa chỉ của trang web không phải là bằng chứng. Địa chỉ .gov cho biết một cơ quan chính phủ đã đăng nó, không có nghĩa là trung lập. Ai cũng có thể có địa chỉ .org, và một trang .edu có thể là trang cá nhân của một người chứ không phải của trường.',
    methodsCredit: 'Các bước này dựa trên những phương pháp kiểm chứng thông tin nổi tiếng: SIFT của Mike Caulfield, Civic Online Reasoning của Digital Inquiry Group và News Literacy Project.',
    sourcesTitle: 'Nguồn đáng tin cậy',
    sourcesIntro: 'Các trang này do chính phủ liên bang hoặc các tổ chức độc lập, không đảng phái điều hành. Đây là nơi tốt để bạn tự kiểm chứng thông tin. Mỗi liên kết mở trong một thẻ mới. Hầu hết bằng tiếng Anh.',
    govTitle: 'Nguồn chính thức của chính phủ',
    checkersTitle: 'Trang kiểm chứng và bài học',
    sourcesNote: 'Không có nguồn nào hoàn hảo. So sánh vài nguồn là cách tốt nhất để thấy toàn cảnh.',
    newTab: '(mở trong thẻ mới)',
    sources: {
      loc: { name: 'Library of Congress', text: 'Thư viện quốc gia Hoa Kỳ, cũng là nơi điều hành Congress.gov và các báo cáo CRS. Tìm trong kho tài liệu lịch sử, ảnh và bản đồ, hoặc nhờ thủ thư giúp đỡ.' },
      lawGuides: { name: 'Hướng dẫn nghiên cứu của Thư viện Luật Quốc hội', text: 'Điểm khởi đầu để tìm hiểu luật, từ lịch sử của một dự luật đến luật của từng tiểu bang.' },
      congress: { name: 'Congress.gov', text: 'Trang chính thức về các dự luật liên bang. Đọc toàn văn, xem ai đề xuất và theo dõi dự luật đang ở giai đoạn nào.' },
      crs: { name: 'CRS Reports', text: 'Giải thích dễ hiểu về các vấn đề chính sách, do Cơ quan Nghiên cứu Quốc hội viết cho các thành viên Quốc hội.' },
      cbo: { name: 'Congressional Budget Office (CBO)', text: 'Ước tính không đảng phái về chi phí của một dự luật.' },
      gao: { name: 'Government Accountability Office (GAO)', text: 'Báo cáo về việc các chương trình của chính phủ có hiệu quả không và tiền liên bang được chi tiêu ra sao.' },
      govinfo: { name: 'GovInfo', text: 'Bản chính thức của luật liên bang, Congressional Record và Federal Register.' },
      scotus: { name: 'Phán quyết của Tòa án Tối cao', text: 'Toàn văn phán quyết của Tòa, bằng chính lời của Tòa.' },
      factcheck: { name: 'FactCheck.org', text: 'Kiểm chứng phát ngôn của chính trị gia cả hai đảng. Do Annenberg Public Policy Center của Đại học Pennsylvania điều hành.' },
      ap: { name: 'AP Fact Check', text: 'Hãng tin Associated Press kiểm chứng những thông tin lan truyền trong tin tức.' },
      nlp: { name: 'News Literacy Project', text: 'Bài học và câu đố miễn phí giúp nhận biết thông tin sai, cho mọi lứa tuổi.' },
    },
    faqTitle: 'Câu hỏi thường gặp',
    faq: {
      whoQ: 'Ai đại diện cho tôi tại Quốc hội?',
      whoA: (home: ReactNode, officials: ReactNode): ReactNode => (
        <>
          Mỗi tiểu bang có hai thượng nghị sĩ và ít nhất một dân biểu. Nhập địa chỉ của bạn vào ô Tìm đại diện của tôi trên{' '}
          {home} hoặc trang {officials} để xem dân biểu và hai thượng nghị sĩ của bạn.
        </>
      ),
      homePage: 'trang chủ',
      officialsPage: 'Quan chức dân cử',
      contactQ: 'Làm sao để liên lạc với thượng nghị sĩ hoặc dân biểu của tôi?',
      contactA: (link: ReactNode): ReactNode => (
        <>
          Trang của mỗi quan chức trên đây có số điện thoại và trang web của họ khi Congress.gov có thông tin đó. Thượng viện
          cũng có {link}.
        </>
      ),
      contactLink: 'danh sách liên lạc của tất cả thượng nghị sĩ (bằng tiếng Anh)',
      whyQ: 'Vì sao nhiều dự luật không bao giờ được thông qua?',
      whyIntro: 'Mỗi khóa Quốc hội có hàng nghìn dự luật được đệ trình, và chỉ một phần nhỏ trở thành luật.',
      whyReasons: [
        'Hầu hết dự luật được chuyển đến một ủy ban, và ủy ban chọn dự luật nào được điều trần và biểu quyết, nên phần lớn dừng lại ở đó.',
        'Có dự luật nhằm giải quyết một vấn đề địa phương hoặc theo yêu cầu của cử tri.',
        'Có dự luật để thể hiện lập trường của một nhà lập pháp hoặc ghi nhận một ưu tiên.',
        'Có dự luật dần dần có thêm người đồng đề xuất, thường qua nhiều khóa Quốc hội.',
        'Có dự luật được soạn để sau này đưa vào một dự luật lớn hơn, như dự luật quốc phòng hằng năm hoặc dự luật ngân sách.',
        'Có dự luật song song: một bản giống hệt ở viện kia, để hai bản cùng tiến triển.',
      ],
      sourceQ: 'Thông tin này lấy từ đâu?',
      sourceA:
        'Dữ liệu về dự luật và nhà lập pháp lấy từ API chính thức của Congress.gov, do Thư viện Quốc hội quản lý. Bản sao của chúng tôi được cập nhật mỗi giờ, nên các diễn tiến mới nhất có thể hiện chậm một chút.',
      sidesQ: 'Policy Explained có đứng về phe nào không?',
      sidesA:
        'Không. Mục tiêu là giải thích nội dung các dự luật và tiến trình của chúng, không phải bảo bạn nên nghĩ gì về chúng.',
      languageQ: 'Tôi có thể đọc trang này bằng ngôn ngữ khác không?',
      languageA:
        'Có. Chọn ngôn ngữ trong menu ở đầu mỗi trang. Menu và các hướng dẫn được dịch sẵn. Tiêu đề và bản tóm tắt của dự luật được dịch tự động vào lần đầu có người mở, vì vậy văn bản chính thức bằng tiếng Anh trên Congress.gov luôn là căn cứ cuối cùng.',
    },
    glossaryTitle: 'Thuật ngữ',
    glossary: [
      { term: 'Sửa đổi (Amendment)', text: 'Đề xuất thay đổi văn bản của một dự luật, hoặc một thay đổi đối với Hiến pháp (tu chính án).' },
      { term: 'Phân bổ ngân sách (Appropriations)', text: 'Các dự luật quyết định số tiền mà các chương trình liên bang thực sự được chi mỗi năm.' },
      { term: 'Cho phép (Authorization)', text: 'Luật lập ra hoặc duy trì một chương trình và cho biết chương trình đó được nhận bao nhiêu. Tiền thực tế đến từ phân bổ ngân sách.' },
      { term: 'Chấm dứt tranh luận (Cloture)', text: 'Cuộc biểu quyết ở Thượng viện để kết thúc tranh luận. Với phần lớn dự luật cần 60 phiếu.' },
      { term: 'Ủy ban (Committee)', text: 'Một nhóm nhỏ nhà lập pháp chuyên xem xét dự luật về một lĩnh vực, như nông nghiệp hoặc quân đội.' },
      { term: 'Khóa Quốc hội (Congress)', text: 'Mỗi khóa Quốc hội kéo dài hai năm. Ví dụ, Quốc hội khóa 119 kéo dài từ tháng 1 năm 2025 đến tháng 1 năm 2027. Dự luật chưa được thông qua trước khi hết khóa phải được đệ trình lại.' },
      { term: 'Người đồng đề xuất (Cosponsor)', text: 'Nhà lập pháp chính thức ủng hộ một dự luật do người khác đệ trình.' },
      { term: 'Kéo dài tranh luận (Filibuster)', text: 'Dùng quy định cho phép tranh luận dài của Thượng viện để trì hoãn hoặc ngăn một cuộc biểu quyết.' },
      { term: 'Markup', text: 'Buổi họp ủy ban trong đó các nhà lập pháp sửa văn bản dự luật trước khi biểu quyết.' },
      { term: 'Vượt qua phủ quyết (Override)', text: 'Thông qua dự luật bất chấp quyền phủ quyết, cần hai phần ba số phiếu ở cả hai viện.' },
      { term: 'Phủ quyết ngầm (Pocket veto)', text: 'Khi dự luật bị hủy vì Tổng thống không ký và Quốc hội đã bế mạc.' },
      { term: 'Luật công (Public law)', text: 'Một dự luật đã trở thành luật. Được đánh số như P.L. 119-1.' },
      { term: 'Túc số (Quorum)', text: 'Số nhà lập pháp tối thiểu phải có mặt để làm việc.' },
      { term: 'Điều hòa ngân sách (Reconciliation)', text: 'Một thủ tục ngân sách cho phép một số dự luật về thuế và chi tiêu được thông qua ở Thượng viện bằng đa số đơn giản với thời gian tranh luận giới hạn.' },
      { term: 'Người đề xuất (Sponsor)', text: 'Nhà lập pháp đệ trình một dự luật.' },
      { term: 'Phủ quyết (Veto)', text: 'Việc Tổng thống bác bỏ một dự luật.' },
    ],
  },
};

export default vi;
