import { LanguageCode } from "./languages";

export interface TranslationDictionary {
  // Navigation
  navHome: string;
  navFleet: string;
  navServices: string;
  navAbout: string;
  navContact: string;
  navBookNow: string;
  navInquireNow: string;
  navSelectLanguage: string;
  navCallUs: string;
  navEmailUs: string;

  // Language Modal
  modalWelcomeHeader: string;
  modalWelcomeSubtitle: string;
  modalConfirmLanguage: string;
  modalChangeLanguageNote: string;

  // Categories
  catAllVehicles: string;
  catSedan: string;
  catMPV: string;
  catVan: string;
  catVIPVan: string;
  catSUV: string;
  catCoaster: string;
  catBus: string;
  catPremiumVIP: string;

  // Vehicle Details Modal
  vehicleDetailTitle: string;
  actualUnitPhotos: string;
  seatingCapacityLabel: string;
  interiorLabel: string;
  colorLabel: string;
  othersLabel: string;
  driverIncludedLabel: string;
  driverIncludedValue: string;
  viewDetails: string;
  bookThisVehicle: string;
  closeModal: string;
  featuresTitle: string;
  importantNotesTitle: string;
  generalCategoryTitle: string;

  // Fleet Showroom & Home Showcase
  fleetTitle: string;
  fleetSubtitle: string;
  fleetFilterLabel: string;
  featuredVehicles: string;
  executiveFleet: string;
  viewAllFleet: string;
  withProfessionalDriver: string;
  officialSalesInvoices: string;

  // Services
  servicesTitle: string;
  servicesSubtitle: string;
  corporateTravel: string;
  airportTransfers: string;
  outOfTownTours: string;
  eventsDelegations: string;
  learnMore: string;

  // About & Trust
  aboutTitle: string;
  aboutSubtitle: string;
  dtiBirRegistered: string;
  whyChooseUs: string;
  visitFacebookPage: string;
  facebookVerificationText: string;

  // Booking Form
  bookingFormTitle: string;
  bookingFormSubtitle: string;
  passengerInformation: string;
  tripDetails: string;
  servicePreferences: string;
  fullNameLabel: string;
  contactNumberLabel: string;
  emailLabel: string;
  vehicleCategoryLabel: string;
  passengersLabel: string;
  travelDateLabel: string;
  pickupTimeLabel: string;
  pickupLocationLabel: string;
  destinationLabel: string;
  tripTypeLabel: string;
  specialRequestsLabel: string;
  submitBookingRequest: string;
  copySummaryText: string;
  copiedSuccess: string;
  bookingSubmittedTitle: string;
  bookingSubmittedDesc: string;
  sendViaWhatsApp: string;
  sendViaEmail: string;
  editRequestDetails: string;

  // Footer & Common
  footerTagline: string;
  footerQuickLinks: string;
  footerContactUs: string;
  footerCoverage: string;
  copyrightText: string;
  registeredDtiBir: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    navHome: "Home",
    navFleet: "Our Fleet",
    navServices: "Services",
    navAbout: "About Us",
    navContact: "Contact",
    navBookNow: "Book Now",
    navInquireNow: "Inquire Now",
    navSelectLanguage: "Language",
    navCallUs: "Call Us",
    navEmailUs: "Email Us",

    modalWelcomeHeader: "Select Your Preferred Language",
    modalWelcomeSubtitle: "Welcome to Juan Transport Services. Please choose your language to customize your experience.",
    modalConfirmLanguage: "Continue",
    modalChangeLanguageNote: "You can change your language selection anytime in the menu.",

    catAllVehicles: "All Vehicles",
    catSedan: "Sedan",
    catMPV: "MPV",
    catVan: "Van",
    catVIPVan: "VIP Van",
    catSUV: "SUV",
    catCoaster: "Coaster",
    catBus: "Bus",
    catPremiumVIP: "Premium/VIP",

    vehicleDetailTitle: "Vehicle Details",
    actualUnitPhotos: "Click here for actual unit photo",
    seatingCapacityLabel: "Seating Capacity",
    interiorLabel: "Interior",
    colorLabel: "Color",
    othersLabel: "Others",
    driverIncludedLabel: "Chauffeur Service",
    driverIncludedValue: "Professional Driver Included",
    viewDetails: "View Details",
    bookThisVehicle: "Book This Vehicle",
    closeModal: "Close",
    featuresTitle: "Cabin & Comfort Features",
    importantNotesTitle: "Important Rental Notes",
    generalCategoryTitle: "General Fleet Category Inquiry",

    fleetTitle: "Our Executive Fleet",
    fleetSubtitle: "Explore premium sedans, versatile MPVs, spacious vans, and luxury VIP vehicles tailored for your travel.",
    fleetFilterLabel: "Category Filter",
    featuredVehicles: "Featured Vehicles",
    executiveFleet: "Executive Fleet Showcase",
    viewAllFleet: "View Full Fleet Catalog",
    withProfessionalDriver: "Chauffeured Service",
    officialSalesInvoices: "Official Sales Invoices",

    servicesTitle: "Services & Solutions",
    servicesSubtitle: "Tailored luxury transport services for corporate travel, leisure tours, and VIP transfers.",
    corporateTravel: "Corporate & Business Travel",
    airportTransfers: "Airport & Hotel Transfers",
    outOfTownTours: "Out-of-Town Private Tours",
    eventsDelegations: "Events & VIP Delegations",
    learnMore: "Learn More",

    aboutTitle: "About Juan Transport Services",
    aboutSubtitle: "Premier provider of chauffeured vehicle rentals across NCR and Luzon.",
    dtiBirRegistered: "DTI & BIR Registered Business",
    whyChooseUs: "Why Choose Juan Transport",
    visitFacebookPage: "Visit Official Facebook Page",
    facebookVerificationText: "View official updates, trip logs, and announcements directly on our Facebook page.",

    bookingFormTitle: "Vehicle Booking & Inquiry Request",
    bookingFormSubtitle: "Complete the form below to request custom rates and schedule your trip.",
    passengerInformation: "Passenger Information",
    tripDetails: "Trip Itinerary & Schedule",
    servicePreferences: "Vehicle & Service Preferences",
    fullNameLabel: "Full Name",
    contactNumberLabel: "Contact Number",
    emailLabel: "Email Address",
    vehicleCategoryLabel: "Vehicle Category",
    passengersLabel: "Number of Passengers",
    travelDateLabel: "Travel Date",
    pickupTimeLabel: "Pick-up Time",
    pickupLocationLabel: "Pick-up Location",
    destinationLabel: "Destination",
    tripTypeLabel: "Trip Type",
    specialRequestsLabel: "Special Requests / Notes",
    submitBookingRequest: "Submit Booking Request",
    copySummaryText: "Copy Booking Summary",
    copiedSuccess: "Summary Copied!",
    bookingSubmittedTitle: "Request Form Prepared",
    bookingSubmittedDesc: "Choose your preferred channel to send your booking request directly to our team.",
    sendViaWhatsApp: "Send via WhatsApp",
    sendViaEmail: "Send via Email",
    editRequestDetails: "Edit Request Details",

    footerTagline: "Rent with Confidence | Drive Elegance, Arrive in Style | Your VIP Experience",
    footerQuickLinks: "Quick Links",
    footerContactUs: "Contact Us",
    footerCoverage: "Service Coverage",
    copyrightText: "© 2026 Juan Transport Services (JT Srvcs.). All rights reserved.",
    registeredDtiBir: "DTI & BIR Registered · Official Sales Invoices Provided",
  },
  zh: {
    navHome: "首页",
    navFleet: "车队阵容",
    navServices: "服务项目",
    navAbout: "关于我们",
    navContact: "联系方式",
    navBookNow: "立即预订",
    navInquireNow: "在线咨询",
    navSelectLanguage: "语言选择",
    navCallUs: "电话联系",
    navEmailUs: "发送邮件",

    modalWelcomeHeader: "选择您的首选语言",
    modalWelcomeSubtitle: "欢迎访问 Juan Transport Services。请选择您的语言以获得最佳浏览体验。",
    modalConfirmLanguage: "继续浏览",
    modalChangeLanguageNote: "您可以随时在导航菜单中更改语言设置。",

    catAllVehicles: "所有车型",
    catSedan: "轿车",
    catMPV: "多用途车 (MPV)",
    catVan: "商务面包车",
    catVIPVan: "尊享 VIP 商务车",
    catSUV: "运动型多用途车 (SUV)",
    catCoaster: "中型客车 (Coaster)",
    catBus: "大型巴士",
    catPremiumVIP: "高端 VIP 系列",

    vehicleDetailTitle: "车辆详细信息",
    actualUnitPhotos: "实车照片",
    seatingCapacityLabel: "座位数",
    interiorLabel: "内饰配置",
    colorLabel: "车身颜色",
    othersLabel: "其他说明",
    driverIncludedLabel: "专职司机服务",
    driverIncludedValue: "包含专业专职司机",
    viewDetails: "查看详情",
    bookThisVehicle: "预订此车型",
    closeModal: "关闭",
    featuresTitle: "座舱与舒适配置",
    importantNotesTitle: "重要租赁说明",
    generalCategoryTitle: "车队类别通用咨询",

    fleetTitle: "行政尊享车队",
    fleetSubtitle: "探索为您的出行量身定制的高端轿车、多功能 MPV、宽敞面包车和奢华 VIP 车辆。",
    fleetFilterLabel: "车型分类",
    featuredVehicles: "精选推荐车型",
    executiveFleet: "行政车队展厅",
    viewAllFleet: "查看完整车队目录",
    withProfessionalDriver: "配配备专业司机",
    officialSalesInvoices: "开具正规发票",

    servicesTitle: "服务与解决方案",
    servicesSubtitle: "为商务出行、休闲旅游和 VIP 接送提供定制化奢华客运服务。",
    corporateTravel: "商务与企业出行",
    airportTransfers: "机场与酒店接送",
    outOfTownTours: "跨市包车与私人游",
    eventsDelegations: "大型活动与贵宾接待",
    learnMore: "了解更多",

    aboutTitle: "关于 Juan Transport Services",
    aboutSubtitle: "大马尼拉及吕宋地区领先的配司机高档车辆租赁服务商。",
    dtiBirRegistered: "DTI 与 BIR 正规注册企业",
    whyChooseUs: "选择 Juan Transport 的优势",
    visitFacebookPage: "访问官方 Facebook 专页",
    facebookVerificationText: "在我们的官方 Facebook 专页上查看最新动态、行程记录和官方公告。",

    bookingFormTitle: "车辆预订与报价申请",
    bookingFormSubtitle: "填写下方表格以获取定制报价并安排您的行程。",
    passengerInformation: "乘客信息",
    tripDetails: "行程与时间安排",
    servicePreferences: "车型与偏好要求",
    fullNameLabel: "姓名全称",
    contactNumberLabel: "联系电话",
    emailLabel: "电子邮箱",
    vehicleCategoryLabel: "预订车型类别",
    passengersLabel: "乘车人数",
    travelDateLabel: "出行日期",
    pickupTimeLabel: "接送时间",
    pickupLocationLabel: "上车地点",
    destinationLabel: "目的地",
    tripTypeLabel: "行程类型",
    specialRequestsLabel: "特殊要求 / 备注",
    submitBookingRequest: "提交预订申请",
    copySummaryText: "复制预订摘要",
    copiedSuccess: "已复制摘要！",
    bookingSubmittedTitle: "预订申请表已生成",
    bookingSubmittedDesc: "请选择您偏好的沟通渠道，将预订信息直接发送给我们的团队。",
    sendViaWhatsApp: "通过 WhatsApp 发送",
    sendViaEmail: "通过电子邮件发送",
    editRequestDetails: "修改申请详情",

    footerTagline: "安心租车 | 尊享出行，彰显尊贵 | 您的 VIP 专车体验",
    footerQuickLinks: "快速链接",
    footerContactUs: "联系方式",
    footerCoverage: "服务覆盖范围",
    copyrightText: "© 2026 Juan Transport Services (JT Srvcs.). 保留所有权利。",
    registeredDtiBir: "DTI 与 BIR 正规注册 · 提供官方销售发票",
  },
  ja: {
    navHome: "ホーム",
    navFleet: "保有车辆",
    navServices: "服务内容",
    navAbout: "会社概要",
    navContact: "お問い合わせ",
    navBookNow: "今すぐ予約",
    navInquireNow: "お見積り・相談",
    navSelectLanguage: "言語選択",
    navCallUs: "お电话",
    navEmailUs: "メール",

    modalWelcomeHeader: "希望の言語を選択してください",
    modalWelcomeSubtitle: "Juan Transport Services へようこそ。快適にご利用いただくため言語を選択してください。",
    modalConfirmLanguage: "次へ進む",
    modalChangeLanguageNote: "言語の設定はメニューからいつでも変更いただけます。",

    catAllVehicles: "全車両",
    catSedan: "セダン",
    catMPV: "MPV",
    catVan: "バン",
    catVIPVan: "VIP商务バン",
    catSUV: "SUV",
    catCoaster: "マイクロバス (Coaster)",
    catBus: "大型バス",
    catPremiumVIP: "プレミアム/VIP",

    vehicleDetailTitle: "车辆詳細",
    actualUnitPhotos: "実車写真",
    seatingCapacityLabel: "乗车定員",
    interiorLabel: "内装・仕様",
    colorLabel: "ボディカラー",
    othersLabel: "その他",
    driverIncludedLabel: "専属ドライバー",
    driverIncludedValue: "プロのドライバー付き",
    viewDetails: "詳細を見る",
    bookThisVehicle: "この車両を予約",
    closeModal: "闭じる",
    featuresTitle: "车内・快適装備",
    importantNotesTitle: "ご予約に関する注意事項",
    generalCategoryTitle: "カテゴリー全般のお問い合わせ",

    fleetTitle: "エグゼクティブ・フリート",
    fleetSubtitle: "ビジネスや観光、VIP送迎に最適な高品質セダン、多目的MPV、高級バンをご用意しております。",
    fleetFilterLabel: "カテゴリー絞り込み",
    featuredVehicles: "おすすめ車両",
    executiveFleet: "車両ラインナップ",
    viewAllFleet: "全車両カタログを見る",
    withProfessionalDriver: "ドライバー付きサービス",
    officialSalesInvoices: "公式領収書発行対応",

    servicesTitle: "サービス案内",
    servicesSubtitle: "役員送迎、空港送迎、チャーター観光など上質な移動空間を提供いたします。",
    corporateTravel: "法人・ビジネス移動",
    airportTransfers: "空港・ホテル送迎",
    outOfTownTours: "郊外プライベートツアー",
    eventsDelegations: "イベント・VIP送迎",
    learnMore: "詳細を見る",

    aboutTitle: "Juan Transport Services について",
    aboutSubtitle: "マニラ首都圏およびルソン全域でドライバー付き高級車レンタルを提供。",
    dtiBirRegistered: "DTI & BIR 正式登録事業者",
    whyChooseUs: "当社が選ばれる理由",
    visitFacebookPage: "公式 Facebook ページへ",
    facebookVerificationText: "最新情報や稼働実績は公式 Facebook ページでご覧いただけます。",

    bookingFormTitle: "車両予約・お見積りリクエスト",
    bookingFormSubtitle: "以下のフォームにご入力いただくと、カスタム料金と利用可否をご案内いたします。",
    passengerInformation: "お客様情報",
    tripDetails: "運行日程・目的地",
    servicePreferences: "ご希望の車種・条件",
    fullNameLabel: "お名前",
    contactNumberLabel: "電話番号",
    emailLabel: "メールアドレス",
    vehicleCategoryLabel: "希望車種カテゴリー",
    passengersLabel: "ご乗車人数",
    travelDateLabel: "ご利用日",
    pickupTimeLabel: "お迎え時間",
    pickupLocationLabel: "お迎え場所",
    destinationLabel: "目的地",
    tripTypeLabel: "ご利用用途",
    specialRequestsLabel: "特別リクエスト・備考",
    submitBookingRequest: "予約リクエストを送信",
    copySummaryText: "予約内容をコピー",
    copiedSuccess: "コピーしました！",
    bookingSubmittedTitle: "リクエスト内容の準備完了",
    bookingSubmittedDesc: "ご希望の連絡方法を選択して、担当チームへリクエストをお送りください。",
    sendViaWhatsApp: "WhatsApp で送信",
    sendViaEmail: "メールで送信",
    editRequestDetails: "リクエスト内容を編集",

    footerTagline: "安心のレンタカー | エレガントな移動と最高のホスピタリティをご提供",
    footerQuickLinks: "クイックリンク",
    footerContactUs: "お問い合わせ",
    footerCoverage: "対応エリア",
    copyrightText: "© 2026 Juan Transport Services (JT Srvcs.). All rights reserved.",
    registeredDtiBir: "DTI & BIR 正式登録済 · 正式営業領収書発行",
  },
  ko: {
    navHome: "홈",
    navFleet: "차량 안내",
    navServices: "서비스",
    navAbout: "회사 소개",
    navContact: "문의하기",
    navBookNow: "지금 예약",
    navInquireNow: "견적 문의",
    navSelectLanguage: "언어 선택",
    navCallUs: "전화 문의",
    navEmailUs: "이메일 문의",

    modalWelcomeHeader: "선호하는 언어를 선택하세요",
    modalWelcomeSubtitle: "Juan Transport Services에 오신 것을 환영합니다. 원하시는 언어를 선택해 주세요.",
    modalConfirmLanguage: "계속하기",
    modalChangeLanguageNote: "메뉴에서 언제든지 언어 설정을 변경하실 수 있습니다.",

    catAllVehicles: "전체 차량",
    catSedan: "세단",
    catMPV: "MPV",
    catVan: "밴",
    catVIPVan: "VIP 밴",
    catSUV: "SUV",
    catCoaster: "미니버스 (Coaster)",
    catBus: "대형 버스",
    catPremiumVIP: "프리미엄/VIP",

    vehicleDetailTitle: "차량 상세 정보",
    actualUnitPhotos: "실제 차량 사진",
    seatingCapacityLabel: "탑승 인원",
    interiorLabel: "인테리어 사양",
    colorLabel: "차량 색상",
    othersLabel: "기타 사항",
    driverIncludedLabel: "전담 기사 서비스",
    driverIncludedValue: "전문 드라이버 포함",
    viewDetails: "상세보기",
    bookThisVehicle: "이 차량 예약하기",
    closeModal: "닫기",
    featuresTitle: "실내 및 편의 사양",
    importantNotesTitle: "예약 유의사항",
    generalCategoryTitle: "카테고리 일반 문의",

    fleetTitle: "프리미엄 차량 라인업",
    fleetSubtitle: "비즈니스, 여행, VIP 의전을 위한 최상급 세단, MPV, 승합차 및 VIP 전용 차량을 확인하세요.",
    fleetFilterLabel: "카테고리 필터",
    featuredVehicles: "추천 차량",
    executiveFleet: "의전 전용 차량관",
    viewAllFleet: "전체 차량 카탈로그 보기",
    withProfessionalDriver: "전문 드라이버 동반",
    officialSalesInvoices: "정식 영수증 발급 가능",

    servicesTitle: "서비스 및 솔루션",
    servicesSubtitle: "기업 출장, 공항 샌딩, 관광 투어 및 VIP 의전을 위한 맞춤형 렌터카 서비스.",
    corporateTravel: "기업 출장 및 의전",
    airportTransfers: "공항 & 호텔 픽업/샌딩",
    outOfTownTours: "외곽 프라이빗 투어",
    eventsDelegations: "이벤트 및 VIP 의전",
    learnMore: "자세히 보기",

    aboutTitle: "Juan Transport Services 소개",
    aboutSubtitle: "메트로 마닐라 및 루손 전역 전문 기사 동반 차량 렌탈 서비스.",
    dtiBirRegistered: "DTI 및 BIR 정식 등록 업체",
    whyChooseUs: "Juan Transport의 특별함",
    visitFacebookPage: "공식 페이스북 방문",
    facebookVerificationText: "공식 페이스북 페이지에서 최신 소식 및 운행 안내를 확인하세요.",

    bookingFormTitle: "차량 예약 및 견적 신청",
    bookingFormSubtitle: "양식을 작성해주시면 신속하게 맞춤 요금과 차량 가능 여부를 안내해 드립니다.",
    passengerInformation: "승객 정보",
    tripDetails: "일정 및 운행 정보",
    servicePreferences: "차량 및 요청사항",
    fullNameLabel: "성함",
    contactNumberLabel: "연락처",
    emailLabel: "이메일 주소",
    vehicleCategoryLabel: "희망 차량 카테고리",
    passengersLabel: "탑승 인원",
    travelDateLabel: "이용 날짜",
    pickupTimeLabel: "픽업 시간",
    pickupLocationLabel: "픽업 장소",
    destinationLabel: "목적지",
    tripTypeLabel: "이용 목적",
    specialRequestsLabel: "특별 요청사항 / 메모",
    submitBookingRequest: "예약 신청서 제출",
    copySummaryText: "예약 요약 복사",
    copiedSuccess: "복사되었습니다!",
    bookingSubmittedTitle: "신청서 작성 완료",
    bookingSubmittedDesc: "원하시는 접수 채널을 선택하여 전담 팀으로 신청서를 발송해 주세요.",
    sendViaWhatsApp: "WhatsApp으로 전송",
    sendViaEmail: "이메일로 전송",
    editRequestDetails: "요청사항 수정",

    footerTagline: "신뢰할 수 있는 렌터카 | 품격 있는 이동, VIP 전용 의전 서비스",
    footerQuickLinks: "빠른 링크",
    footerContactUs: "문의처",
    footerCoverage: "서비스 가능 지역",
    copyrightText: "© 2026 Juan Transport Services (JT Srvcs.). All rights reserved.",
    registeredDtiBir: "DTI 및 BIR 정식 등록 · 정식 세무 영수증 발급",
  },
  ms: {
    navHome: "Laman Utama",
    navFleet: "Armada Kenderaan",
    navServices: "Perkhidmatan",
    navAbout: "Tentang Kami",
    navContact: "Hubungi Kami",
    navBookNow: "Tempah Sekarang",
    navInquireNow: "Pertanyaan",
    navSelectLanguage: "Bahasa",
    navCallUs: "Hubungi",
    navEmailUs: "Emel",

    modalWelcomeHeader: "Pilih Bahasa Pilihan Anda",
    modalWelcomeSubtitle: "Selamat datang ke Juan Transport Services. Sila pilih bahasa anda untuk pengalaman terbaik.",
    modalConfirmLanguage: "Teruskan",
    modalChangeLanguageNote: "Anda boleh mengubah pilihan bahasa anda pada bila-bila masa melalui menu.",

    catAllVehicles: "Semua Kenderaan",
    catSedan: "Sedan",
    catMPV: "MPV",
    catVan: "Van",
    catVIPVan: "Van VIP",
    catSUV: "SUV",
    catCoaster: "Bas Mini (Coaster)",
    catBus: "Bas Persiaran",
    catPremiumVIP: "VIP & Premium",

    vehicleDetailTitle: "Maklumat Kenderaan",
    actualUnitPhotos: "Foto Unit Sebenar",
    seatingCapacityLabel: "Kapasiti Tempat Duduk",
    interiorLabel: "Spesifikasi Dalaman",
    colorLabel: "Warna Kenderaan",
    othersLabel: "Lain-lain Nota",
    driverIncludedLabel: "Perkhidmatan Pemandu",
    driverIncludedValue: "Pemandu Profesional Disediakan",
    viewDetails: "Lihat Butiran",
    bookThisVehicle: "Tempah Kenderaan Ini",
    closeModal: "Tutup",
    featuresTitle: "Ciri Keselesaan & Kabin",
    importantNotesTitle: "Nota Penting Sewaan",
    generalCategoryTitle: "Pertanyaan Kategori Umum",

    fleetTitle: "Armada Eksekutif",
    fleetSubtitle: "Terokai sedan premium, MPV serbaguna, van selesa, dan kenderaan VIP khas untuk perjalanan anda.",
    fleetFilterLabel: "Tapis Kategori",
    featuredVehicles: "Kenderaan Pilihan",
    executiveFleet: "Pameran Armada Eksekutif",
    viewAllFleet: "Lihat Katalog Penuh",
    withProfessionalDriver: "Servis Bersama Pemandu",
    officialSalesInvoices: "Resit & Invois Rasmi",

    servicesTitle: "Perkhidmatan & Penyelesaian",
    servicesSubtitle: "Perkhidmatan pengangkutan mewah untuk urusan korporat, pelancongan, dan hantaran VIP.",
    corporateTravel: "Perjalanan Korporat & Perniagaan",
    airportTransfers: "Pindahan Lapangan Terbang & Hotel",
    outOfTownTours: "Pakej Pelancongan Luar Bandar",
    eventsDelegations: "Acara Rasmi & Delegasi VIP",
    learnMore: "Maklumat Lanjut",

    aboutTitle: "Mengenai Juan Transport Services",
    aboutSubtitle: "Penyedia utama sewaan kenderaan berpemandu di sekitar NCR dan Luzon.",
    dtiBirRegistered: "Syarikat Berdaftar DTI & BIR",
    whyChooseUs: "Mengapa Memilih Juan Transport",
    visitFacebookPage: "Layari Laman Facebook Rasmi",
    facebookVerificationText: "Lihat pengumuman rasmi dan aktiviti perjalanan terus di halaman Facebook kami.",

    bookingFormTitle: "Borang Tempahan & Pertanyaan Kenderaan",
    bookingFormSubtitle: "Sila isi borang di bawah untuk mendapatkan sebut harga khas dan tempahan jaduai.",
    passengerInformation: "Maklumat Penumpang",
    tripDetails: "Jadual & Laluan Perjalanan",
    servicePreferences: "Keutamaan Kenderaan & Perkhidmatan",
    fullNameLabel: "Nama Penuh",
    contactNumberLabel: "Nombor Telefon",
    emailLabel: "Alamat Emel",
    vehicleCategoryLabel: "Kategori Kenderaan",
    passengersLabel: "Bilangan Penumpang",
    travelDateLabel: "Tarikh Perjalanan",
    pickupTimeLabel: "Masa Ambillan",
    pickupLocationLabel: "Lokasi Ambillan",
    destinationLabel: "Destinasi",
    tripTypeLabel: "Jenis Perjalanan",
    specialRequestsLabel: "Permintaan Khas / Nota",
    submitBookingRequest: "Hantar Borang Tempahan",
    copySummaryText: "Salin Ringkasan Tempahan",
    copiedSuccess: "Berjaya Disalin!",
    bookingSubmittedTitle: "Borang Tempahan Disediakan",
    bookingSubmittedDesc: "Pilih saluran pilihan anda untuk menghantar borang terus kepada pasukan kami.",
    sendViaWhatsApp: "Hantar Menerusi WhatsApp",
    sendViaEmail: "Hantar Menerusi Emel",
    editRequestDetails: "Sunting Butiran Tempahan",

    footerTagline: "Sewa Dengan Yakin | Pemanduan Elegan, Tiba Dengan Gaya | Pengalaman VIP Anda",
    footerQuickLinks: "Pautan Pantas",
    footerContactUs: "Hubungi Kami",
    footerCoverage: "Kawasan Perkhidmatan",
    copyrightText: "© 2026 Juan Transport Services (JT Srvcs.). Hak cipta terpelihara.",
    registeredDtiBir: "Berdaftar DTI & BIR · Invois Jualan Rasmi Disediakan",
  },
};
