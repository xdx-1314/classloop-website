export type Locale = 'zh-CN' | 'zh-Hant' | 'en'
export type LanguageMode = 'auto' | Locale
export type PageKind = 'home' | 'support' | 'privacy' | 'terms'

export const SUPPORTED_LOCALES: readonly Locale[] = ['zh-CN', 'zh-Hant', 'en'] as const

export const APP_STORE_URL = 'https://apps.apple.com/us/app/classloop-study-planner/id6762817263'
export const APP_STORE_MAC_URL = 'https://apps.apple.com/us/app/classloop-study-planner/id6762817263?platform=mac'
export const APPLE_EULA_URL = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'
export const SUPPORT_EMAIL = 'Pitbullgej@outlook.com'

export interface LocaleContent {
  lang: Locale
  brand: string
  brandInfo: string
  skipToContent: string
  navAriaLabel: string
  footerNavAriaLabel: string
  languageAriaLabel: string
  languageOptions: {
    auto: string
    'zh-CN': string
    'zh-Hant': string
    en: string
  }
  nav: {
    features: string
    plans: string
    support: string
    download: string
    backHome: string
  }
  footer: {
    copyright: string
    copyrightInfo: string
    privacy: string
    terms: string
    support: string
    glassCredit: string
  }
  home: {
    title: string
    description: string
    kicker: string
    h1Line1: string
    h1Line2: string
    intro: string
    downloadGroupAria: string
    downloadIos: string
    downloadMac: string
    heroHomeAlt: string
    heroCardAlt: string
    heroCaption: string
    curveKicker: string
    curveTitleLine1: string
    curveTitleLine2: string
    curveBody: string
    chartHeadLeft: string
    chartHeadRight: string
    chartCanvasAria: string
    chartTime: string
    chartCaption: string
    chartReviewLabel: string
    workflowKicker: string
    workflowTitle: string
    steps: { title: string; body: string }[]
    reviewEnglishAlt: string
    reviewCardAlt: string
    reviewCaption: string
    toolsTitle: string
    tools: {
      title: string
      body: string
      image: string
      alt: string
      width: number
      height: number
      caption?: string
      mediaClass?: string
    }[]
    plansKicker: string
    plansTitle: string
    plansIntro: string
    plansTableCaption: string
    plansHeaders: [string, string, string]
    plansRows: [string, string, string][]
    billingTitle: string
    billingIntro: string
    billingOptions: {
      id: 'monthly' | 'annual' | 'lifetime'
      name: string
      price: string
      period: string
      note: string
    }[]
    billingFinePrintBefore: string
    billingFinePrintLink: string
    billingFinePrintAfter: string
    devicesKicker: string
    devicesTitle: string
    devicesBody: string
    devicesStoreHelp: string
    deviceMacAlt: string
    deviceIpadAlt: string
    devicesCaption: string
  }
  support: {
    title: string
    eyebrow: string
    heading: string
    lead: string
    emailLabel: string
    emailNote: string
    purchasesHeading: string
    purchasesBody: string
    privacyHeading: string
    privacyLinkText: string
    privacyAfter: string
  }
  privacy: {
    title: string
    eyebrow: string
    heading: string
    lead: string
    sections: { heading: string; body: string }[]
    contactHeading: string
    contactBefore: string
    contactAfter: string
  }
  terms: {
    title: string
    eyebrow: string
    heading: string
    lead: string
    licenseHeading: string
    licenseBefore: string
    licenseLinkText: string
    licenseAfter: string
    subsHeading: string
    subsParagraphs: string[]
    restoreHeading: string
    restoreBody: string
    privacySupportHeading: string
    privacySupportBefore: string
    privacyLinkText: string
    privacySupportMiddle: string
    supportLinkText: string
    privacySupportAfter: string
  }
}

export const LOCALES: Record<Locale, LocaleContent> = {
  'zh-CN': {
    lang: 'zh-CN',
    brand: '课灵｜ClassLoop',
    brandInfo: '课灵｜ClassLoop',
    skipToContent: '跳到正文',
    navAriaLabel: '主导航',
    footerNavAriaLabel: '页脚导航',
    languageAriaLabel: '网站语言',
    languageOptions: {
      auto: '跟随设备',
      'zh-CN': '简体中文',
      'zh-Hant': '繁體中文',
      en: 'English',
    },
    nav: {
      features: '功能',
      plans: '订阅',
      support: '支持',
      download: '下载',
      backHome: '返回首页',
    },
    footer: {
      copyright: '© 2026 课灵 ClassLoop',
      copyrightInfo: '© 2026 课灵｜ClassLoop',
      privacy: '隐私政策',
      terms: '使用条款',
      support: '获取支持',
      glassCredit: 'Liquid Glass UI (MIT) · Bilal Abdullah Gürşen',
    },
    home: {
      title: '课灵 ClassLoop — 复习优先的个人学习助手',
      description:
        '课灵 ClassLoop 是复习优先的个人学习助手。用课表和任务安排每天的学习，用专注计时投入当下，再通过记忆卡与间隔复习巩固所学。支持 iPhone、iPad 和 Mac。',
      kicker: '复习优先的个人学习助手',
      h1Line1: '把学过的，',
      h1Line2: '记得更久。',
      intro: '用 ClassLoop 理清今天的任务，留出专注时间，再用记忆卡和间隔复习，把学过的知识慢慢记牢。',
      downloadGroupAria: '免费下载 ClassLoop',
      downloadIos: '下载 iPhone / iPad 版',
      downloadMac: '下载 Mac 版',
      heroHomeAlt: 'iPhone 上的记忆首页，显示到期卡片和卡组',
      heroCardAlt: 'iPhone 上的记忆卡，翻面后可从四档中选择评分',
      heroCaption: 'ClassLoop for iPhone · 旧样板图（非 3.1 实机；即将开放文案未替换）',
      curveKicker: '艾宾浩斯遗忘曲线',
      curveTitleLine1: '每次回想，',
      curveTitleLine2: '都在巩固记忆。',
      curveBody:
        '记忆会随着时间变模糊。ClassLoop 用间隔复习帮你反复巩固。想不起来的卡片更早回来，已经记牢的卡片可以隔更久再见。',
      chartHeadLeft: '记忆保持',
      chartHeadRight: '遗忘曲线示意',
      chartCanvasAria: '示意图中，记忆随时间下降，每次复习后回升，随后的复习间隔逐渐拉长。',
      chartTime: '时间',
      chartCaption: '虚线表示未复习时的变化。实际间隔会随评分调整。',
      chartReviewLabel: '复习',
      workflowKicker: '一次复习',
      workflowTitle: '先从记忆里找答案。',
      steps: [
        { title: '把材料做成卡', body: '手动制卡，或导入 CSV、TSV 文件。' },
        { title: '到期时主动回想', body: '先试着回答，再翻卡核对。每天从到期队列开始。' },
        { title: '用评分安排下一次', body: '回想起来有多费力？用四档自评，让排程跟着掌握程度变化。' },
      ],
      reviewEnglishAlt: '复习时先看到题目，可以回想后再显示答案',
      reviewCardAlt: '另一张卡片翻面后的答案和四档评分按钮',
      reviewCaption: 'App 内复习界面 · 回想、核对与评分',
      toolsTitle: '看清今天，专心学一件事。',
      tools: [
        {
          title: '课程表',
          body: '导入或手动添加课程，随时看下一节课的时间和教室。',
          image: '/assets/schedule.webp',
          alt: '周课表中按时间排列的课程与教室',
          width: 600,
          height: 1305,
        },
        {
          title: '作业与考试',
          body: '记下任务和重要日期，在「今日」查看当天安排。',
          image: '/assets/feature-tasks.webp',
          alt: '作业列表的界面示意，展示任务名称、截止日期和进度',
          width: 560,
          height: 911,
          caption: '界面示意',
          mediaClass: 'tasks-media',
        },
        {
          title: '专注计时',
          body: '为一项任务开启番茄钟，回顾完成情况和专注时长。',
          image: '/assets/feature-focus.webp',
          alt: '专注计时的界面示意，展示 25 分钟倒计时和专注记录',
          width: 560,
          height: 911,
          caption: '界面示意',
          mediaClass: 'focus-media',
        },
      ],
      plansKicker: '免费版与 ClassLoop Pro',
      plansTitle: '日常复习，免费就能做。',
      plansIntro: '免费版包含制卡、到期复习和基础统计。想集中练薄弱内容，或看清每张卡的掌握情况，可以选择 Pro。',
      plansTableCaption: '免费版与 ClassLoop Pro 功能对照',
      plansHeaders: ['功能', '免费版', 'Pro'],
      plansRows: [
        ['记忆卡与复习', '建卡组、导入卡片、到期复习与自动排程', '包含免费功能，可按标签筛选或只复习遗忘过的卡'],
        ['复习统计', '到期数量、近 7 天复习次数', '另可查看各卡组及单张卡的掌握情况'],
        ['课表与专注', '课表导入、任务、番茄钟与基础报告', '另有学期复用、小组件、高清报告和进阶专注统计'],
        ['外观', '经典陶土、清澈蓝', '另有紫罗兰、薄荷、日落和墨白主题'],
      ],
      billingTitle: 'Pro 购买方式',
      billingIntro: '三种方式解锁相同的 Pro 权益。',
      billingOptions: [
        { id: 'monthly', name: '月度订阅', price: '¥8', period: '／月', note: '按月自动续订' },
        { id: 'annual', name: '年度订阅', price: '¥68', period: '／年', note: '按年自动续订' },
        { id: 'lifetime', name: '终身买断', price: '¥98', period: '／一次性', note: '一次购买，长期使用 Pro' },
      ],
      billingFinePrintBefore: '以上金额以人民币显示。实际价格与优惠以 App 内购买页面为准。订阅管理和取消方式见',
      billingFinePrintLink: '使用条款',
      billingFinePrintAfter: '。',
      devicesKicker: 'iPhone、iPad 与 Mac',
      devicesTitle: '手边有哪台，就用哪台复习。',
      devicesBody: '路上用 iPhone 过几张卡；回到桌前，用 iPad 或 Mac 的大屏查看课表、任务与复习安排。复习卡组保存在本机，换设备请用复习备份。',
      devicesStoreHelp: '也可在设备上的 App Store 搜索「课灵 ClassLoop」。',
      deviceMacAlt: 'Mac 上的 ClassLoop 今日界面',
      deviceIpadAlt: 'iPad 上的 ClassLoop 今日界面',
      devicesCaption: 'ClassLoop for Mac 与 iPad · 旧样板图（非 3.1 实机）',
    },
    support: {
      title: '获取支持 · 课灵｜ClassLoop',
      eyebrow: 'CLASSLOOP',
      heading: '获取支持',
      lead: '如果你遇到购买、课表、通知、小组件、iCloud 或其他使用问题，可以直接联系 ClassLoop 开发者。',
      emailLabel: '发送邮件',
      emailNote: '请附上设备型号、iOS 版本和简短的问题描述。',
      purchasesHeading: '购买与订阅',
      purchasesBody: '如需恢复购买，请打开 ClassLoop，依次进入「设置」「账户与 Pro」「恢复购买」。你可以在 Apple 账户的订阅设置中查看或取消订阅。',
      privacyHeading: '隐私政策',
      privacyLinkText: '阅读 ClassLoop 隐私政策',
      privacyAfter: '。',
    },
    privacy: {
      title: '隐私政策 · 课灵｜ClassLoop',
      eyebrow: '生效日期：2026 年 7 月 19 日',
      heading: '隐私政策',
      lead: 'ClassLoop 无需账户，无广告，也不会进行跨 App 跟踪。开发者未运营接收你的课程表、作业、成绩、专注记录或出勤记录的服务器。',
      sections: [
        {
          heading: 'ClassLoop 保存的信息',
          body: '课程、作业、倒计时、成绩、出勤、偏好设置、专注记录和基本使用计数会保存在你的设备上，不会上传给开发者。',
        },
        {
          heading: 'iCloud 同步',
          body: '如果启用了 iCloud，ClassLoop 会通过 Apple 的 iCloud 服务，在登录同一 Apple 账户的设备之间同步学习数据。ClassLoop 开发者无法访问这些数据。',
        },
        {
          heading: '购买',
          body: '订阅和 App 内购买由 Apple StoreKit 处理。开发者不会收到你的完整付款信息。',
        },
        {
          heading: '数据共享与跟踪',
          body: 'ClassLoop 不出售个人信息，不展示第三方广告，不进行跨 App 跟踪，也不会与广告或分析服务提供商共享学习数据。',
        },
        {
          heading: '数据保留、删除与你的选择',
          body: '本地数据会一直保留，直到你在 ClassLoop 内删除数据或卸载 App。你可以通过 Apple 账户和 iCloud 设置管理 iCloud 中的数据。开发者的服务器上没有可供删除的个人档案或数据副本。',
        },
        {
          heading: '儿童隐私',
          body: 'ClassLoop 不会故意在开发者运营的服务器上收集儿童的个人信息。',
        },
        {
          heading: '政策更新',
          body: '当 ClassLoop 的功能或数据处理方式发生变化时，本政策可能会更新。页面上的生效日期标明最近一次修订。',
        },
      ],
      contactHeading: '联系方式',
      contactBefore: '如有隐私相关问题，请发送邮件至 ',
      contactAfter: '。',
    },
    terms: {
      title: '使用条款 · 课灵｜ClassLoop',
      eyebrow: '生效日期：2026 年 7 月 26 日',
      heading: '使用条款',
      lead: 'ClassLoop 采用 Apple 标准最终用户许可协议。',
      licenseHeading: '许可协议',
      licenseBefore: '你对 ClassLoop 的使用受 ',
      licenseLinkText: 'Apple 标准最终用户许可协议（EULA）',
      licenseAfter: '约束。',
      subsHeading: '订阅与终身买断',
      subsParagraphs: [
        'ClassLoop Pro 提供月度自动续订、年度自动续订和一次性终身买断。价格在购买前于 App 内显示，可能因 App Store 地区而异。',
        '确认购买后，订阅费用将从你的 Apple 账户扣除。除非在当前周期结束至少 24 小时前取消，否则订阅会自动续订。你可以在 Apple 账户设置中管理或取消订阅。符合条件的优惠期结束后，若未取消，订阅将转为所选的付费方案。',
      ],
      restoreHeading: '恢复购买',
      restoreBody: '打开 ClassLoop，依次进入「设置」「账户与 Pro」「恢复购买」。',
      privacySupportHeading: '隐私与支持',
      privacySupportBefore: '你可以阅读 ',
      privacyLinkText: '隐私政策',
      privacySupportMiddle: '，或 ',
      supportLinkText: '联系 ClassLoop 支持',
      privacySupportAfter: '。',
    },
  },

  'zh-Hant': {
    lang: 'zh-Hant',
    brand: '課靈｜ClassLoop',
    brandInfo: '課靈｜ClassLoop',
    skipToContent: '跳到正文',
    navAriaLabel: '主導航',
    footerNavAriaLabel: '頁腳導航',
    languageAriaLabel: '語言選擇',
    languageOptions: {
      auto: '跟隨裝置',
      'zh-CN': '简体中文',
      'zh-Hant': '繁體中文',
      en: 'English',
    },
    nav: {
      features: '功能',
      plans: '訂閱',
      support: '支援',
      download: '下載',
      backHome: '返回首頁',
    },
    footer: {
      copyright: '© 2026 課靈 ClassLoop',
      copyrightInfo: '© 2026 課靈｜ClassLoop',
      privacy: '隱私政策',
      terms: '使用條款',
      support: '獲取支援',
      glassCredit: 'Liquid Glass UI (MIT) · Bilal Abdullah Gürşen',
    },
    home: {
      title: '課靈 ClassLoop — 複習優先的個人學習助手',
      description:
        '課靈 ClassLoop 是複習優先的個人學習助手。用課表和任務安排每天的學習，用專注計時投入當下，再透過記憶卡與間隔複習鞏固所學。支援 iPhone、iPad 和 Mac。',
      kicker: '複習優先的個人學習助手',
      h1Line1: '把學過的，',
      h1Line2: '記得更久。',
      intro: '用 ClassLoop 理清今天的任務，留出專注時間，再用記憶卡和間隔複習，把學過的知識慢慢記牢。',
      downloadGroupAria: '免費下載 ClassLoop',
      downloadIos: '下載 iPhone / iPad 版',
      downloadMac: '下載 Mac 版',
      heroHomeAlt: 'iPhone 上的記憶首頁，顯示到期卡片和卡組',
      heroCardAlt: 'iPhone 上的記憶卡，翻面後可從四檔中選擇評分',
      heroCaption: 'ClassLoop for iPhone · 舊樣板圖（非 3.1 實機；即將開放文案未替換）',
      curveKicker: '艾賓浩斯遺忘曲線',
      curveTitleLine1: '每次回想，',
      curveTitleLine2: '都在鞏固記憶。',
      curveBody:
        '記憶會隨著時間變模糊。ClassLoop 用間隔複習幫你反復鞏固。想不起來的卡片更早回來，已經記牢的卡片可以隔更久再見。',
      chartHeadLeft: '記憶保持',
      chartHeadRight: '遺忘曲線示意',
      chartCanvasAria: '示意圖中，記憶隨時間下降，每次複習後回升，隨後的複習間隔逐漸拉長。',
      chartTime: '時間',
      chartCaption: '虛線表示未複習時的變化。實際間隔會隨評分調整。',
      chartReviewLabel: '複習',
      workflowKicker: '一次複習',
      workflowTitle: '先從記憶里找答案。',
      steps: [
        { title: '把材料做成卡', body: '手動制卡，或導入 CSV、TSV 檔案。' },
        { title: '到期時主動回想', body: '先試著回答，再翻卡核對。每天從到期隊列開始。' },
        { title: '用評分安排下一次', body: '回想起來有多費力？用四檔自評，讓排程跟著掌握程度變化。' },
      ],
      reviewEnglishAlt: '複習時先看到題目，可以回想後再顯示答案',
      reviewCardAlt: '另一張卡片翻面後的答案和四檔評分按鈕',
      reviewCaption: 'App 內複習界面 · 回想、核對與評分',
      toolsTitle: '看清今天，專心學一件事。',
      tools: [
        {
          title: '課程表',
          body: '導入或手動添加課程，隨時看下一節課的時間和教室。',
          image: '/assets/schedule.webp',
          alt: '周課表中按時間排列的課程與教室',
          width: 600,
          height: 1305,
        },
        {
          title: '作業與考試',
          body: '記下任務和重要日期，在「今日」查看當天安排。',
          image: '/assets/feature-tasks.webp',
          alt: '作業列表的界面示意，展示任務名稱、截止日期和進度',
          width: 560,
          height: 911,
          caption: '界面示意',
          mediaClass: 'tasks-media',
        },
        {
          title: '專注計時',
          body: '為一項任務開啓番茄鐘，回顧完成情況和專注時長。',
          image: '/assets/feature-focus.webp',
          alt: '專注計時的界面示意，展示 25 分鐘倒計時和專注記錄',
          width: 560,
          height: 911,
          caption: '界面示意',
          mediaClass: 'focus-media',
        },
      ],
      plansKicker: '免費版與 ClassLoop Pro',
      plansTitle: '日常複習，免費就能做。',
      plansIntro: '免費版包含制卡、到期複習和基礎統計。想集中練薄弱內容，或看清每張卡的掌握情況，可以選擇 Pro。',
      plansTableCaption: '免費版與 ClassLoop Pro 功能對照',
      plansHeaders: ['功能', '免費版', 'Pro'],
      plansRows: [
        ['記憶卡與複習', '建卡組、導入卡片、到期複習與自動排程', '包含免費功能，可按標籤篩選或只複習遺忘過的卡'],
        ['複習統計', '到期數量、近 7 天複習次數', '另可查看各卡組及單張卡的掌握情況'],
        ['課表與專注', '課表導入、任務、番茄鐘與基礎報告', '另有學期復用、小工具、高解析度報告和進階專注統計'],
        ['外觀', '經典陶土、清澈藍', '另有紫羅蘭、薄荷、日落和墨白主題'],
      ],
      billingTitle: 'Pro 購買方式',
      billingIntro: '三種方式解鎖相同的 Pro 權益。',
      billingOptions: [
        { id: 'monthly', name: '月度訂閱', price: '¥8', period: '／月', note: '按月自動續訂' },
        { id: 'annual', name: '年度訂閱', price: '¥68', period: '／年', note: '按年自動續訂' },
        { id: 'lifetime', name: '終身買斷', price: '¥98', period: '／一次性', note: '一次購買，長期使用 Pro' },
      ],
      billingFinePrintBefore: '以上金額以人民幣顯示。實際價格與優惠以 App 內購買頁面為準。訂閱管理和取消方式見',
      billingFinePrintLink: '使用條款',
      billingFinePrintAfter: '。',
      devicesKicker: 'iPhone、iPad 與 Mac',
      devicesTitle: '手邊有哪台，就用哪台複習。',
      devicesBody: '路上用 iPhone 過幾張卡；回到桌前，用 iPad 或 Mac 的大屏查看課表、任務與複習安排。複習卡組保存在本機，換設備請用複習備份。',
      devicesStoreHelp: '也可在裝置上的 App Store 搜索「課靈 ClassLoop」。',
      deviceMacAlt: 'Mac 上的 ClassLoop 今日界面',
      deviceIpadAlt: 'iPad 上的 ClassLoop 今日界面',
      devicesCaption: 'ClassLoop for Mac 與 iPad · 舊樣板圖（非 3.1 實機）',
    },
    support: {
      title: '獲取支援 · 課靈｜ClassLoop',
      eyebrow: 'CLASSLOOP',
      heading: '獲取支援',
      lead: '如果你遇到購買、課表、通知、小工具、iCloud 或其他使用問題，可以直接聯繫 ClassLoop 開發者。',
      emailLabel: '發送郵件',
      emailNote: '請附上裝置型號、iOS 版本和簡短的問題描述。',
      purchasesHeading: '購買與訂閱',
      purchasesBody: '如需恢復購買，請打開 ClassLoop，依次進入「設置」「帳戶與 Pro」「恢復購買」。你可以在 Apple 帳戶的訂閱設置中查看或取消訂閱。',
      privacyHeading: '隱私政策',
      privacyLinkText: '閱讀 ClassLoop 隱私政策',
      privacyAfter: '。',
    },
    privacy: {
      title: '隱私政策 · 課靈｜ClassLoop',
      eyebrow: '生效日期：2026 年 7 月 19 日',
      heading: '隱私政策',
      lead: 'ClassLoop 無需帳戶，無廣告，也不會進行跨 App 追蹤。開發者未運營接收你的課程表、作業、成績、專注記錄或出勤記錄的伺服器。',
      sections: [
        {
          heading: 'ClassLoop 保存的資訊',
          body: '課程、作業、倒計時、成績、出勤、偏好設置、專注記錄和基本使用計數會保存在你的裝置上，不會上傳給開發者。',
        },
        {
          heading: 'iCloud 同步',
          body: '如果啓用了 iCloud，ClassLoop 會透過 Apple 的 iCloud 服務，在登錄同一 Apple 帳戶的裝置之間同步學習資料。ClassLoop 開發者無法訪問這些資料。',
        },
        {
          heading: '購買',
          body: '訂閱和 App 內購買由 Apple StoreKit 處理。開發者不會收到你的完整付款資訊。',
        },
        {
          heading: '資料共享與追蹤',
          body: 'ClassLoop 不出售個人資訊，不展示第三方廣告，不進行跨 App 追蹤，也不會與廣告或分析服務提供商共享學習資料。',
        },
        {
          heading: '資料保留、刪除與你的選擇',
          body: '本地資料會一直保留，直到你在 ClassLoop 內刪除資料或解除安裝 App。你可以透過 Apple 帳戶和 iCloud 設置管理 iCloud 中的資料。開發者的伺服器上沒有可供刪除的個人檔案或資料副本。',
        },
        {
          heading: '兒童隱私',
          body: 'ClassLoop 不會故意在開發者運營的伺服器上收集兒童的個人資訊。',
        },
        {
          heading: '政策更新',
          body: '當 ClassLoop 的功能或資料處理方式發生變化時，本政策可能會更新。頁面上的生效日期標明最近一次修訂。',
        },
      ],
      contactHeading: '聯繫方式',
      contactBefore: '如有隱私相關問題，請發送郵件至 ',
      contactAfter: '。',
    },
    terms: {
      title: '使用條款 · 課靈｜ClassLoop',
      eyebrow: '生效日期：2026 年 7 月 26 日',
      heading: '使用條款',
      lead: 'ClassLoop 採用 Apple 標準最終用戶許可協議。',
      licenseHeading: '許可協議',
      licenseBefore: '你對 ClassLoop 的使用受 ',
      licenseLinkText: 'Apple 標準最終用戶許可協議（EULA）',
      licenseAfter: '約束。',
      subsHeading: '訂閱與終身買斷',
      subsParagraphs: [
        'ClassLoop Pro 提供月度自動續訂、年度自動續訂和一次性終身買斷。價格在購買前於 App 內顯示，可能因 App Store 地區而異。',
        '確認購買後，訂閱費用將從你的 Apple 帳戶扣除。除非在當前週期結束至少 24 小時前取消，否則訂閱會自動續訂。你可以在 Apple 帳戶設置中管理或取消訂閱。符合條件的優惠期結束後，若未取消，訂閱將轉為所選的付費方案。',
      ],
      restoreHeading: '恢復購買',
      restoreBody: '打開 ClassLoop，依次進入「設置」「帳戶與 Pro」「恢復購買」。',
      privacySupportHeading: '隱私與支援',
      privacySupportBefore: '你可以閱讀 ',
      privacyLinkText: '隱私政策',
      privacySupportMiddle: '，或 ',
      supportLinkText: '聯繫 ClassLoop 支援',
      privacySupportAfter: '。',
    },
  },

  en: {
    lang: 'en',
    brand: 'ClassLoop',
    brandInfo: 'ClassLoop',
    skipToContent: 'Skip to content',
    navAriaLabel: 'Main navigation',
    footerNavAriaLabel: 'Footer navigation',
    languageAriaLabel: 'Website language',
    languageOptions: {
      auto: 'Device language',
      'zh-CN': '简体中文',
      'zh-Hant': '繁體中文',
      en: 'English',
    },
    nav: {
      features: 'Features',
      plans: 'Plans',
      support: 'Support',
      download: 'Download',
      backHome: 'Back to home',
    },
    footer: {
      copyright: '© 2026 ClassLoop',
      copyrightInfo: '© 2026 ClassLoop',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      support: 'Get Support',
      glassCredit: 'Liquid Glass UI (MIT) · Bilal Abdullah Gürşen',
    },
    home: {
      title: 'ClassLoop — Review-first personal learning assistant',
      description:
        'ClassLoop is a review-first personal learning assistant for iPhone, iPad, and Mac. Plan your day, make time to focus, and remember what you learn with flashcards and spaced review.',
      kicker: 'Review-first personal learning assistant',
      h1Line1: 'Learn it today.',
      h1Line2: 'Remember it longer.',
      intro: 'Organize today’s tasks, make time to focus, and retain what you learn with flashcards and spaced review.',
      downloadGroupAria: 'Download ClassLoop for free',
      downloadIos: 'Download for iPhone / iPad',
      downloadMac: 'Download for Mac',
      heroHomeAlt: 'The ClassLoop review dashboard on iPhone, showing due cards and decks',
      heroCardAlt: 'A flashcard on iPhone with four rating options after revealing the answer',
      heroCaption: 'ClassLoop for iPhone · Older sample UI (not a 3.1 capture; coming-soon copy not replaced)',
      curveKicker: 'The Ebbinghaus forgetting curve',
      curveTitleLine1: 'Every recall',
      curveTitleLine2: 'strengthens your memory.',
      curveBody:
        'Memories fade over time. ClassLoop helps you strengthen them through spaced review. Cards you struggle to recall return sooner, while familiar cards wait longer.',
      chartHeadLeft: 'Memory retention',
      chartHeadRight: 'Illustrative forgetting curve',
      chartCanvasAria: 'Memory fades over time and rises after each review, with progressively longer intervals between reviews.',
      chartTime: 'Time',
      chartCaption: 'The dashed line shows how memory fades without review. Actual intervals depend on your ratings.',
      chartReviewLabel: 'Review',
      workflowKicker: 'A review session',
      workflowTitle: 'Try to recall the answer first.',
      steps: [
        { title: 'Make flashcards', body: 'Create cards by hand or import CSV or TSV files.' },
        { title: 'Recall when cards are due', body: 'Try to answer before flipping the card. Start each day with the cards due for review.' },
        {
          title: 'Rate your recall',
          body: 'Choose one of four ratings based on how difficult the card was. ClassLoop adjusts the next review accordingly.',
        },
      ],
      reviewEnglishAlt: 'A review question with an option to reveal the answer after recalling it',
      reviewCardAlt: 'The answer and four recall ratings on another flashcard',
      reviewCaption: 'Review in the app · Recall, check, and rate',
      toolsTitle: 'See your day. Focus on one thing.',
      tools: [
        {
          title: 'Class schedule',
          body: 'Import classes or add them by hand. Check when and where your next class takes place.',
          image: '/assets/schedule.webp',
          alt: 'A weekly timetable showing classes and rooms in time order',
          width: 600,
          height: 1305,
        },
        {
          title: 'Assignments and exams',
          body: 'Record tasks and important dates, then check the day’s schedule in Today.',
          image: '/assets/feature-tasks.webp',
          alt: 'Illustration of a task list with assignment names, deadlines, and progress',
          width: 560,
          height: 911,
          caption: 'Illustration',
          mediaClass: 'tasks-media',
        },
        {
          title: 'Focus timer',
          body: 'Start a Pomodoro session for a task, then check your progress and time spent.',
          image: '/assets/feature-focus.webp',
          alt: 'Illustration of a 25-minute focus timer and focus history',
          width: 560,
          height: 911,
          caption: 'Illustration',
          mediaClass: 'focus-media',
        },
      ],
      plansKicker: 'Free and ClassLoop Pro',
      plansTitle: 'Daily review is free.',
      plansIntro:
        'Create cards, review what’s due, and see basic statistics for free. Use Pro to practice cards you struggle with and see how well you know individual cards.',
      plansTableCaption: 'Compare Free and ClassLoop Pro',
      plansHeaders: ['Features', 'Free', 'Pro'],
      plansRows: [
        [
          'Flashcards and review',
          'Create decks, import cards, and review due cards with automatic scheduling',
          'Includes Free, plus review by tag or focus on cards you’ve forgotten',
        ],
        ['Review statistics', 'Due card count and reviews over the past 7 days', 'Also see mastery by deck and individual card'],
        [
          'Schedule and focus',
          'Class imports, tasks, Pomodoro timer, and basic reports',
          'Also includes term reuse, widgets, high-resolution reports, and advanced focus statistics',
        ],
        ['Appearance', 'Classic Clay and Clear Blue', 'Also includes Violet, Mint, Sunset, and Ink & Paper'],
      ],
      billingTitle: 'Ways to buy Pro',
      billingIntro: 'All three options unlock the same Pro features.',
      billingOptions: [
        { id: 'monthly', name: 'Monthly subscription', price: '¥8', period: '/ month', note: 'Renews automatically each month' },
        { id: 'annual', name: 'Annual subscription', price: '¥68', period: '/ year', note: 'Renews automatically each year' },
        { id: 'lifetime', name: 'Lifetime purchase', price: '¥98', period: 'once', note: 'Pay once for ongoing access to Pro' },
      ],
      billingFinePrintBefore:
        'Prices shown are in CNY. See the in-app purchase screen for current prices and offers. To manage or cancel your subscription, see the ',
      billingFinePrintLink: 'Terms of Use',
      billingFinePrintAfter: '.',
      devicesKicker: 'iPhone, iPad, and Mac',
      devicesTitle: 'Review wherever you are.',
      devicesBody:
        'Review a few cards on iPhone while you’re out. At your desk, use the larger screen on iPad or Mac for your schedule, tasks, and what’s due. Review decks stay on this device—use a review backup when you switch devices.',
      devicesStoreHelp: 'You can also search for “ClassLoop” in the App Store on your device.',
      deviceMacAlt: 'The ClassLoop Today view on Mac',
      deviceIpadAlt: 'The ClassLoop Today view on iPad',
      devicesCaption: 'ClassLoop for Mac and iPad · Older sample UI (not a 3.1 capture)',
    },
    support: {
      title: 'Get Support · ClassLoop',
      eyebrow: 'CLASSLOOP',
      heading: 'Get Support',
      lead: 'Contact the ClassLoop developer for help with purchases, schedules, notifications, widgets, iCloud, or other issues.',
      emailLabel: 'Send an email',
      emailNote: 'Please include your device model, iOS version, and a brief description of the issue.',
      purchasesHeading: 'Purchases and subscriptions',
      purchasesBody:
        'To restore purchases, open ClassLoop and go to Settings → Account & Pro → Restore Purchases. You can view or cancel subscriptions in your Apple Account’s subscription settings.',
      privacyHeading: 'Privacy Policy',
      privacyLinkText: 'Read the ClassLoop Privacy Policy',
      privacyAfter: '.',
    },
    privacy: {
      title: 'Privacy Policy · ClassLoop',
      eyebrow: 'Effective July 19, 2026',
      heading: 'Privacy Policy',
      lead: 'ClassLoop requires no account, displays no ads, and does not track you across apps. The developer does not operate servers that receive your class schedules, assignments, grades, focus records, or attendance records.',
      sections: [
        {
          heading: 'Information ClassLoop stores',
          body: 'Classes, assignments, countdowns, grades, attendance, preferences, focus records, and basic usage counts stay on your device and are not uploaded to the developer.',
        },
        {
          heading: 'iCloud sync',
          body: 'If iCloud is enabled, ClassLoop uses Apple’s iCloud service to sync study data across devices signed in to the same Apple Account. The ClassLoop developer cannot access this data.',
        },
        {
          heading: 'Purchases',
          body: 'Apple StoreKit processes subscriptions and in-app purchases. The developer does not receive your full payment information.',
        },
        {
          heading: 'Data sharing and tracking',
          body: 'ClassLoop does not sell personal information, display third-party ads, track you across apps, or share study data with advertising or analytics providers.',
        },
        {
          heading: 'Data retention, deletion, and your choices',
          body: 'Local data stays on your device until you delete it in ClassLoop or uninstall the app. You can manage iCloud data through your Apple Account and iCloud settings. The developer has no personal profiles or copies of your data on its servers to delete.',
        },
        {
          heading: 'Children’s privacy',
          body: 'ClassLoop does not knowingly collect children’s personal information on developer-operated servers.',
        },
        {
          heading: 'Policy updates',
          body: 'This policy may change when ClassLoop features or data handling change. The effective date shows when the policy was last revised.',
        },
      ],
      contactHeading: 'Contact',
      contactBefore: 'For privacy questions, email ',
      contactAfter: '.',
    },
    terms: {
      title: 'Terms of Use · ClassLoop',
      eyebrow: 'Effective July 26, 2026',
      heading: 'Terms of Use',
      lead: 'ClassLoop uses Apple’s standard End User License Agreement.',
      licenseHeading: 'License agreement',
      licenseBefore: 'Your use of ClassLoop is governed by the ',
      licenseLinkText: 'Apple Standard End User License Agreement (EULA)',
      licenseAfter: '.',
      subsHeading: 'Subscriptions and lifetime purchase',
      subsParagraphs: [
        'ClassLoop Pro offers monthly and annual auto-renewing subscriptions and a one-time lifetime purchase. Prices are shown in the app before purchase and may vary by App Store region.',
        'Your Apple Account is charged when you confirm your purchase. Subscriptions renew automatically unless canceled at least 24 hours before the current period ends. You can manage or cancel subscriptions in your Apple Account settings. When an eligible offer ends, the subscription converts to the selected paid plan unless canceled.',
      ],
      restoreHeading: 'Restore purchases',
      restoreBody: 'Open ClassLoop and go to Settings → Account & Pro → Restore Purchases.',
      privacySupportHeading: 'Privacy and support',
      privacySupportBefore: 'You can read the ',
      privacyLinkText: 'Privacy Policy',
      privacySupportMiddle: ', or ',
      supportLinkText: 'contact ClassLoop Support',
      privacySupportAfter: '.',
    },
  },
}
