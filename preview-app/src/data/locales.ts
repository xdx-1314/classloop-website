export type Locale = 'zh-CN' | 'zh-Hant' | 'en'
export type LanguageMode = 'auto' | Locale
export type PageKind = 'home' | 'support' | 'privacy' | 'terms'

export const SUPPORTED_LOCALES: readonly Locale[] = ['zh-CN', 'zh-Hant', 'en'] as const

export const APP_STORE_URL = 'https://apps.apple.com/us/app/classloop-study-planner/id6762817263'
export const APP_STORE_MAC_URL = 'https://apps.apple.com/us/app/classloop-study-planner/id6762817263?platform=mac'
export const APPLE_EULA_URL = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'
export const SUPPORT_EMAIL = 'Pitbullgej@outlook.com'

export interface PlaygroundCard {
  id: string
  tag: string
  deck: string
  question: string
  answer: string
  hint: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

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
    experience: string
    customize: string
    plans: string
    faq: string
    support: string
    download: string
    backHome: string
    menu: string
    languageSection: string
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
    heroBadge: string
    kicker: string
    h1Line1: string
    h1Line2: string
    intro: string
    heroFreeNote: string
    heroTryCta: string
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
    retentionLabel: string
    retentionHint: string
    metricIntervalLabel: string
    metricLoadLabel: string
    metricLoadBalanced: string
    metricLoadSteady: string
    metricLoadIntensive: string
    metricDailyCapNote: string
    chartHeadLeft: string
    chartHeadRight: string
    chartCanvasAria: string
    chartTime: string
    chartCaption: string
    chartReviewLabel: string
    workflowKicker: string
    workflowTitle: string
    steps: { title: string; body: string }[]
    playground: {
      tabDemo: string
      tabScreens: string
      cardCounterLabel: string
      promptLabel: string
      answerLabel: string
      flipHint: string
      revealButton: string
      ratePrompt: string
      ratings: {
        id: 'again' | 'hard' | 'good' | 'easy'
        label: string
        accent: string
      }[]
      doneTitle: string
      doneBody: string
      restartLabel: string
      cards: PlaygroundCard[]
    }
    reviewEnglishAlt: string
    reviewCardAlt: string
    reviewCaption: string
    toolsKicker: string
    toolsTitle: string
    toolsIntro: string
    tools: {
      title: string
      body: string
      badge: string
      image: string
      alt: string
      width: number
      height: number
      caption?: string
      mediaClass?: string
    }[]
    customize: {
      kicker: string
      title: string
      subtitle: string
      themesLabel: string
      iconsLabel: string
      iconDarkModeLabel: string
      iconDarkModeDesc: string
      independentNote: string
      previewScreenLabel: string
      previewDockLabel: string
      freeTag: string
      proTag: string
    }
    plansKicker: string
    plansTitle: string
    plansIntro: string
    freeFirstBadge: string
    freeFirstCards: { title: string; body: string }[]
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
    deviceIphoneAlt: string
    devicesCaption: string
    faq: {
      kicker: string
      title: string
      subtitle: string
      items: FaqItem[]
    }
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
      features: '记忆曲线',
      experience: '在线试玩',
      customize: '主题图标',
      plans: '免费与 Pro',
      faq: '问答',
      support: '支持',
      download: '下载',
      backHome: '返回首页',
      menu: '导航',
      languageSection: '切换语言',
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
      title: '课灵 ClassLoop — 个人学习助手',
      description:
        '课灵 ClassLoop 是小而美的个人学习助手。结合 FSRS-5 遗忘曲线记忆卡、番茄钟专注与简洁今日安排，无需账号即可开始。支持 iPhone、iPad 与 Mac。',
      heroBadge: 'FSRS-5',
      kicker: '个人学习助手',
      h1Line1: '把学过的，',
      h1Line2: '记得更久。',
      intro: '打开今日理清几件事，开一次番茄钟投入当下，再让 FSRS-5 间隔复习帮你在快忘掉前巩固记忆。',
      heroFreeNote: '核心制卡、FSRS-5 复习、专注计时与今日安排全部免费 · 无需注册 · 无广告',
      heroTryCta: '在线体验交互',
      downloadGroupAria: '免费下载 ClassLoop',
      downloadIos: '下载 iPhone / iPad 版',
      downloadMac: '下载 Mac 版',
      heroHomeAlt: '新版 ClassLoop「今日」界面，集中显示今日复习、学习目标与番茄钟',
      heroCardAlt: 'ClassLoop 记忆卡复习页，翻面显示答案与四档主动回忆评分',
      heroCaption: 'ClassLoop 新版实机界面 · 今日与记忆卡',
      curveKicker: 'FSRS-5 遗忘曲线实验室',
      curveTitleLine1: '每次回想，',
      curveTitleLine2: '都在巩固记忆。',
      curveBody:
        'ClassLoop 内置新版 FSRS-5 记忆引擎，并配合凌晨 4 点学习日切分与间隔微调。你可以在 App 内自由设置目标记忆保持率（80%–97%）和每日新卡上限，让节奏由你掌控。',
      retentionLabel: '目标记忆保持率',
      retentionHint: '拖动下方液态玻璃滑块，实时预览排程节奏变化',
      metricIntervalLabel: '三轮后预计间隔',
      metricLoadLabel: '复习节奏',
      metricLoadBalanced: '轻松持久',
      metricLoadSteady: '科学均衡',
      metricLoadIntensive: '考前高强度',
      metricDailyCapNote: '支持自定义每日新卡上限（0–999 张）与 04:00 学习日切分',
      chartHeadLeft: '记忆保持率',
      chartHeadRight: 'FSRS-5 实时曲线示意',
      chartCanvasAria: '示意图中，记忆随时间下降，每次复习后回升，不同目标保持率对应不同的复习时机与间隔。',
      chartTime: '时间',
      chartCaption: '虚线表示未复习时的自然遗忘；水平线为你设定的目标保持率阈值。',
      chartReviewLabel: '复习',
      workflowKicker: '一次复习',
      workflowTitle: '先从记忆里找答案。',
      steps: [
        { title: '把资料做成卡', body: '手动制卡或导入 CSV / TSV 题库，每天的新卡上限 0–999 张随心定。' },
        { title: '到期时主动回想', body: '先在脑中回想答案，再点击翻卡核对，支持多轮自测。' },
        { title: '四档自评动态排程', body: '按回想费力程度点选「忘了 / 困难 / 记得 / 轻松」，FSRS-5 实时算好下一次见面时间。' },
      ],
      playground: {
        tabDemo: '在线试玩',
        tabScreens: 'App 实机',
        cardCounterLabel: '示例卡',
        promptLabel: '回想题目',
        answerLabel: '参考答案',
        flipHint: '先回忆一下，再点击卡片或按钮翻面',
        revealButton: '查看答案',
        ratePrompt: '回想起来有多费力？选择后看下一张：',
        ratings: [
          { id: 'again', label: '忘了', accent: '#ef4444' },
          { id: 'hard', label: '困难', accent: '#f59e0b' },
          { id: 'good', label: '记得', accent: '#9c6b49' },
          { id: 'easy', label: '轻松', accent: '#10b981' },
        ],
        doneTitle: '本轮主动回忆完成',
        doneBody: '你已经完成 3 张示例卡的回想与排程。在 App 内，到期卡片会自动进入每天的复习队列。',
        restartLabel: '再来一轮',
        cards: [
          {
            id: 'fsrs',
            tag: '学习科学',
            deck: '记忆方法 · 1/3',
            question: '为什么「先回想再翻卡」比反复通读笔记更有效？',
            answer: '主动提取（Active Recall）会迫使大脑重建记忆路径，即使一时没想起，翻卡后的修正效率也远高于被动浏览。',
            hint: '提示：主动回忆效应（Testing Effect）',
          },
          {
            id: 'calculus',
            tag: '高等数学',
            deck: '概念卡 · 2/3',
            question: '导数在几何上代表什么含义？',
            answer: '函数曲线在该点处切线的斜率，同时表示函数值在该点的瞬时变化率。',
            hint: '提示：斜率与瞬时变化率',
          },
          {
            id: 'english',
            tag: '英语口语',
            deck: '表达积累 · 3/3',
            question: '如何地道表达「每天坚持十五分钟也会聚沙成塔」？',
            answer: 'Even fifteen minutes a day adds up — consistency is the key.',
            hint: '提示：adds up',
          },
        ],
      },
      reviewEnglishAlt: '新版 ClassLoop 复习工作台，显示今日待处理新卡与卡组列表',
      reviewCardAlt: '记忆卡翻面后的答案展示与四档评分按钮',
      reviewCaption: 'App 内复习工作台与翻卡评分实机截图',
      toolsKicker: '专注与日常闭环',
      toolsTitle: '看清今天，专心学一件事。',
      toolsIntro: '不再塞满冗余列表——高频动作留在首屏，在校课表也能按需开启。',
      tools: [
        {
          title: '复习工作台',
          badge: '核心',
          body: '直观分清到期复习与新学配额，内建卡组管理与掌握度进度条，一键开始或导入 CSV。',
          image: '/assets/review-home.webp',
          alt: 'ClassLoop 复习工作台界面，展示新卡配额、开始复习按钮与卡组列表',
          width: 640,
          height: 1391,
        },
        {
          title: '今日与学习目标',
          badge: '日常',
          body: '精简不重复的今日总览：待复习摘要、当前学习目标、最多 3 件今日安排与专注入口。',
          image: '/assets/today.webp',
          alt: 'ClassLoop 今日界面，展示学习目标、今日复习与番茄钟快捷入口',
          width: 640,
          height: 1391,
        },
        {
          title: '番茄钟专注计时',
          badge: '专注',
          body: '预设 15/25/45/60 分钟与平滑滑块自定义时长，沉浸记录每次专注。',
          image: '/assets/feature-focus.webp',
          alt: 'ClassLoop 番茄钟专注计时页面，展示 25 分钟倒计时圆环与滑块',
          width: 640,
          height: 1391,
        },
        {
          title: '按需开启的学生课表',
          badge: '可选',
          body: '自学者与职场备考默认隐藏课表保持界面纯净；在校学生可在设置里一键开启周课表。',
          image: '/assets/schedule.webp',
          alt: '按时间排列的周课表界面示意',
          width: 600,
          height: 1305,
        },
      ],
      customize: {
        kicker: '主题风格与独立图标',
        title: '主题色与图标，各自自由搭配。',
        subtitle: '6 套浅/深双色主题、7 款立体液态环 App 图标（含深色模式外观）。界面主题和桌面图标彼此独立，怎么搭都顺眼。',
        themesLabel: '界面主题（点击可实时切换本页光影）',
        iconsLabel: '桌面图标（7 款独立可选）',
        iconDarkModeLabel: '预览深色图标外观',
        iconDarkModeDesc: '切换 iOS / iPadOS 深色主屏幕图标效果',
        independentNote: '提示：切换页面下方与顶部高光已实时联动所选主题。',
        previewScreenLabel: 'App 实时配色预览',
        previewDockLabel: '桌面图标效果',
        freeTag: '免费',
        proTag: 'Pro',
      },
      plansKicker: '小而美 · 免费优先',
      plansTitle: '核心学习功能，免费就能用好。',
      plansIntro: '制卡、导入、FSRS-5 复习、专注计时与今日安排没有任何卡片上限。如果你喜欢并需要进阶统计与全部主题，再按需选择 Pro。',
      freeFirstBadge: '无账号 · 无广告 · 无卡数上限',
      freeFirstCards: [
        { title: '核心复习全免费', body: '自由建卡组、导入 CSV/TSV、使用 FSRS-5 与自定义每日新卡和保持率。' },
        { title: '数据只留在你手里', body: '免注册直接用，无跨 App 跟踪，本机保存 + 可选个人 iCloud 同步。' },
        { title: 'Pro 温和可选', body: '如果你喜欢这些细节打磨，可以选择轻量支持；免费版日常已经足够顺手。' },
      ],
      plansTableCaption: '免费版与 ClassLoop Pro 功能对照',
      plansHeaders: ['功能', '免费版', 'Pro'],
      plansRows: [
        ['记忆卡与 FSRS-5', '无限建卡组、CSV/TSV 导入、FSRS-5 排程、自定义每日新卡与保持率', '包含免费功能，另可按标签筛选或专攻薄弱遗忘卡'],
        ['复习与掌握统计', '到期统计、近 7 天复习趋势与基础卡组进度', '另可穿透查看各卡组与单张卡片掌握度分布'],
        ['今日、专注与课表', '今日安排、番茄钟（含自定义滑块）、可选学生周课表', '另有学期复用、桌面小组件与进阶专注报告'],
        ['主题与桌面图标', '经典陶土、清澈蓝主题 + 经典墨韵图标', '解锁紫罗兰 / 薄荷青 / 日落橙 / 墨白 + 6 款立体图标'],
      ],
      billingTitle: '如果你想支持 ClassLoop（可选 Pro）',
      billingIntro: '三种方式解锁相同的进阶体验与全部外观。',
      billingOptions: [
        { id: 'monthly', name: '月度支持', price: '¥8', period: '／月', note: '按月自动续订，随时可停' },
        { id: 'annual', name: '年度支持', price: '¥68', period: '／年', note: '折合约 ¥5.6/月' },
        { id: 'lifetime', name: '终身买断', price: '¥98', period: '／一次性', note: '一次购买，长期解锁全部 Pro' },
      ],
      billingFinePrintBefore: '以上金额以人民币显示，实际价格以 App Store 内购页为准。订阅管理方式见',
      billingFinePrintLink: '使用条款',
      billingFinePrintAfter: '。',
      devicesKicker: 'iPhone · iPad · Mac',
      devicesTitle: '手边有哪台，就用哪台学。',
      devicesBody: '通勤路上用 iPhone 过几张卡；回到桌前，用 iPad 分栏或 Mac 大屏整理目标与卡组。支持本机导出备份一键迁移，也可按需打开个人 iCloud 同步。',
      devicesStoreHelp: '可在 App Store 搜索「课灵 ClassLoop」获取对应平台版本。',
      deviceMacAlt: 'Mac 上的 ClassLoop 今日与侧边栏界面',
      deviceIpadAlt: 'iPad 上的 ClassLoop 分栏今日界面',
      deviceIphoneAlt: 'iPhone 上的 ClassLoop 复习工作台界面',
      devicesCaption: 'ClassLoop for Mac、iPad 与 iPhone · 多端原生适配',
      faq: {
        kicker: '常见问题',
        title: '上手前你可能想了解的事',
        subtitle: '点击展开任意一条，查看更细致的说明。',
        items: [
          {
            id: 'account',
            question: '需要注册账号吗？我的学习数据存在哪里？',
            answer: '完全不需要注册账号。你的卡组、学习任务与专注记录默认保存在自己的设备本地；如果开启了 iCloud，也会通过你自己的 Apple 账户私有同步，开发者服务器不保存任何用户数据。',
          },
          {
            id: 'free-limit',
            question: '免费版会限制卡片数量或每天复习次数吗？',
            answer: '不限制。你可以自由新建卡组、导入 CSV/TSV 题库、调整每日新卡上限（0–999 张）以及目标保持率（80%–97%），日常学习与复习全部免费完整可用。',
          },
          {
            id: 'schedule',
            question: '我不是在校学生，课程表会不会显得很杂乱？',
            answer: '不会。新版已将「课程表」设为可选模块——非学生用户默认隐藏课表入口，首页与计划页专注服务于「复习、目标、任务与番茄钟」；如果你需要查课表，随时在设置中打开即可。',
          },
          {
            id: 'sync',
            question: '在 iPhone、iPad 和 Mac 之间如何备份或迁移复习卡组？',
            answer: '你可以在「复习」右上角菜单或「设置 → 数据与备份」中一键导出完整的学习备份文件，通过隔空投送或文件 App 导入到另一台设备恢复。',
          },
        ],
      },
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
      features: '記憶曲線',
      experience: '線上試玩',
      customize: '主題圖示',
      plans: '免費與 Pro',
      faq: '問答',
      support: '支援',
      download: '下載',
      backHome: '返回首頁',
      menu: '選單',
      languageSection: '切換語言',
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
      title: '課靈 ClassLoop — 個人學習助手',
      description:
        '課靈 ClassLoop 是小而美的個人學習助手。結合 FSRS-5 遺忘曲線記憶卡、番茄鐘專注與簡潔今日安排，無需帳號即可開始。支援 iPhone、iPad 與 Mac。',
      heroBadge: 'FSRS-5',
      kicker: '個人學習助手',
      h1Line1: '把學過的，',
      h1Line2: '記得更久。',
      intro: '打開今日理清幾件事，開一次番茄鐘投入當下，再讓 FSRS-5 間隔複習幫你在快忘掉前鞏固記憶。',
      heroFreeNote: '核心制卡、FSRS-5 複習、專注計時與今日安排全部免費 · 無需註冊 · 無廣告',
      heroTryCta: '線上體驗互動',
      downloadGroupAria: '免費下載 ClassLoop',
      downloadIos: '下載 iPhone / iPad 版',
      downloadMac: '下載 Mac 版',
      heroHomeAlt: '新版 ClassLoop「今日」介面，集中顯示今日複習、學習目標與番茄鐘',
      heroCardAlt: 'ClassLoop 記憶卡複習頁，翻面顯示答案與四檔主動回憶評分',
      heroCaption: 'ClassLoop 新版實機介面 · 今日與記憶卡',
      curveKicker: 'FSRS-5 遺忘曲線實驗室',
      curveTitleLine1: '每次回想，',
      curveTitleLine2: '都在鞏固記憶。',
      curveBody:
        'ClassLoop 內建新版 FSRS-5 記憶引擎，並配合凌晨 4 點學習日切分與間隔微調。你可以在 App 內自由設定目標記憶保持率（80%–97%）與每日新卡上限，讓節奏由你掌控。',
      retentionLabel: '目標記憶保持率',
      retentionHint: '拖動下方液態玻璃滑塊，即時預覽排程節奏變化',
      metricIntervalLabel: '三輪後預計間隔',
      metricLoadLabel: '複習節奏',
      metricLoadBalanced: '輕鬆持久',
      metricLoadSteady: '科學均衡',
      metricLoadIntensive: '考前高強度',
      metricDailyCapNote: '支援自訂每日新卡上限（0–999 張）與 04:00 學習日切分',
      chartHeadLeft: '記憶保持率',
      chartHeadRight: 'FSRS-5 即時曲線示意',
      chartCanvasAria: '示意圖中，記憶隨時間下降，每次複習後回升，不同目標保持率對應不同的複習時機與間隔。',
      chartTime: '時間',
      chartCaption: '虛線表示未複習時的自然遺忘；水平線為你設定的目標保持率閾值。',
      chartReviewLabel: '複習',
      workflowKicker: '一次複習',
      workflowTitle: '先從記憶裡找答案。',
      steps: [
        { title: '把資料做成卡', body: '手動制卡或匯入 CSV / TSV 題庫，每天的新卡上限 0–999 張隨心訂。' },
        { title: '到期時主動回想', body: '先在腦中回想答案，再點擊翻卡核對，支援多輪自測。' },
        { title: '四檔自評動態排程', body: '依回想費力程度點選「忘了 / 困難 / 記得 / 輕鬆」，FSRS-5 即時算好下一次見面時間。' },
      ],
      playground: {
        tabDemo: '線上試玩',
        tabScreens: 'App 實機',
        cardCounterLabel: '範例卡',
        promptLabel: '回想題目',
        answerLabel: '參考答案',
        flipHint: '先回憶一下，再點擊卡片或按鈕翻面',
        revealButton: '查看答案',
        ratePrompt: '回想起來有多費力？選擇後看下一張：',
        ratings: [
          { id: 'again', label: '忘了', accent: '#ef4444' },
          { id: 'hard', label: '困難', accent: '#f59e0b' },
          { id: 'good', label: '記得', accent: '#9c6b49' },
          { id: 'easy', label: '輕鬆', accent: '#10b981' },
        ],
        doneTitle: '本輪主動回憶完成',
        doneBody: '你已經完成 3 張範例卡的回想與排程。在 App 內，到期卡片會自動進入每天的複習佇列。',
        restartLabel: '再來一輪',
        cards: [
          {
            id: 'fsrs',
            tag: '學習科學',
            deck: '記憶方法 · 1/3',
            question: '為什麼「先回想再翻卡」比反覆通讀筆記更有效？',
            answer: '主動提取（Active Recall）會迫使大腦重建記憶路徑，即使一時沒想起，翻卡後的修正效率也遠高於被動瀏覽。',
            hint: '提示：主動回憶效應（Testing Effect）',
          },
          {
            id: 'calculus',
            tag: '高等數學',
            deck: '概念卡 · 2/3',
            question: '導數在幾何上代表什麼含義？',
            answer: '函數曲線在該點處切線的斜率，同時表示函數值在該點的瞬時變化率。',
            hint: '提示：斜率與瞬時變化率',
          },
          {
            id: 'english',
            tag: '英語口語',
            deck: '表達積累 · 3/3',
            question: '如何地道表達「每天堅持十五分鐘也會積少成多」？',
            answer: 'Even fifteen minutes a day adds up — consistency is the key.',
            hint: '提示：adds up',
          },
        ],
      },
      reviewEnglishAlt: '新版 ClassLoop 複習工作台，顯示今日待處理新卡與卡組列表',
      reviewCardAlt: '記憶卡翻面後的答案展示與四檔評分按鈕',
      reviewCaption: 'App 內複習工作台與翻卡評分實機截圖',
      toolsKicker: '專注與日常閉環',
      toolsTitle: '看清今天，專心學一件事。',
      toolsIntro: '不再塞滿冗餘列表——高頻動作留在首屏，在校課表也能按需開啓。',
      tools: [
        {
          title: '複習工作台',
          badge: '核心',
          body: '直覺分清到期複習與新學配額，內建卡組管理與掌握度進度條，一鍵開始或匯入 CSV。',
          image: '/assets/review-home.webp',
          alt: 'ClassLoop 複習工作台介面，展示新卡配額、開始複習按鈕與卡組列表',
          width: 640,
          height: 1391,
        },
        {
          title: '今日與學習目標',
          badge: '日常',
          body: '精簡不重複的今日總覽：待複習摘要、目前學習目標、最多 3 件今日安排與專注入口。',
          image: '/assets/today.webp',
          alt: 'ClassLoop 今日介面，展示學習目標、今日複習與番茄鐘快捷入口',
          width: 640,
          height: 1391,
        },
        {
          title: '番茄鐘專注計時',
          badge: '專注',
          body: '預設 15/25/45/60 分鐘與平滑滑塊自訂時長，沉浸記錄每次專注。',
          image: '/assets/feature-focus.webp',
          alt: 'ClassLoop 番茄鐘專注計時頁面，展示 25 分鐘倒計時圓環與滑塊',
          width: 640,
          height: 1391,
        },
        {
          title: '按需開啓的學生課表',
          badge: '可選',
          body: '自學者與職場備考預設隱藏課表保持介面純淨；在校學生可在設置裡一鍵開啓週課表。',
          image: '/assets/schedule.webp',
          alt: '按時間排列的週課表介面示意',
          width: 600,
          height: 1305,
        },
      ],
      customize: {
        kicker: '主題風格與獨立圖示',
        title: '主題色與圖示，各自自由搭配。',
        subtitle: '6 套淺/深雙色主題、7 款立體液態環 App 圖示（含深色模式外觀）。介面主題和桌面圖示彼此獨立，怎麼搭都順眼。',
        themesLabel: '介面主題（點擊可即時切換本頁光影）',
        iconsLabel: '桌面圖示（7 款獨立可選）',
        iconDarkModeLabel: '預覽深色圖示外觀',
        iconDarkModeDesc: '切換 iOS / iPadOS 深色主畫面圖示效果',
        independentNote: '提示：切換頁面下方與頂部高光已即時連動所選主題。',
        previewScreenLabel: 'App 即時配色預覽',
        previewDockLabel: '桌面圖示效果',
        freeTag: '免費',
        proTag: 'Pro',
      },
      plansKicker: '小而美 · 免費優先',
      plansTitle: '核心學習功能，免費就能用好。',
      plansIntro: '制卡、匯入、FSRS-5 複習、專注計時與今日安排沒有任何卡片上限。如果你喜歡並需要進階統計與全部主題，再按需選擇 Pro。',
      freeFirstBadge: '無帳號 · 無廣告 · 無卡數上限',
      freeFirstCards: [
        { title: '核心複習全免費', body: '自由建卡組、匯入 CSV/TSV、使用 FSRS-5 與自訂每日新卡和保持率。' },
        { title: '資料只留在你手裡', body: '免註冊直接用，無跨 App 追蹤，本機保存 + 可選個人 iCloud 同步。' },
        { title: 'Pro 溫和可選', body: '如果你喜歡這些細節打磨，可以選擇輕量支援；免費版日常已經足夠順手。' },
      ],
      plansTableCaption: '免費版與 ClassLoop Pro 功能對照',
      plansHeaders: ['功能', '免費版', 'Pro'],
      plansRows: [
        ['記憶卡與 FSRS-5', '無限建卡組、CSV/TSV 匯入、FSRS-5 排程、自訂每日新卡與保持率', '包含免費功能，另可按標籤篩選或專攻薄弱遺忘卡'],
        ['複習與掌握統計', '到期統計、近 7 天複習趨勢與基礎卡組進度', '另可穿透查看各卡組與單張卡片掌握度分佈'],
        ['今日、專注與課表', '今日安排、番茄鐘（含自訂滑塊）、可選學生週課表', '另有學期復用、桌面小工具與進階專注報告'],
        ['主題與桌面圖示', '經典陶土、清澈藍主題 + 經典墨韻圖示', '解鎖紫羅蘭 / 薄荷青 / 日落橙 / 墨白 + 6 款立體圖示'],
      ],
      billingTitle: '如果你想支援 ClassLoop（可選 Pro）',
      billingIntro: '三種方式解鎖相同的進階體驗與全部外觀。',
      billingOptions: [
        { id: 'monthly', name: '月度支援', price: '¥8', period: '／月', note: '按月自動續訂，隨時可停' },
        { id: 'annual', name: '年度支援', price: '¥68', period: '／年', note: '折合約 ¥5.6/月' },
        { id: 'lifetime', name: '終身買斷', price: '¥98', period: '／一次性', note: '一次購買，長期解鎖全部 Pro' },
      ],
      billingFinePrintBefore: '以上金額以人民幣顯示，實際價格以 App Store 內購頁為準。訂閱管理方式見',
      billingFinePrintLink: '使用條款',
      billingFinePrintAfter: '。',
      devicesKicker: 'iPhone · iPad · Mac',
      devicesTitle: '手邊有哪台，就用哪台學。',
      devicesBody: '通勤路上用 iPhone 過幾張卡；回到桌前，用 iPad 分欄或 Mac 大屏整理目標與卡組。支援本機匯出備份一鍵遷移，也可按需打開個人 iCloud 同步。',
      devicesStoreHelp: '可在 App Store 搜索「課靈 ClassLoop」獲取對應平台版本。',
      deviceMacAlt: 'Mac 上的 ClassLoop 今日與側邊欄介面',
      deviceIpadAlt: 'iPad 上的 ClassLoop 分欄今日介面',
      deviceIphoneAlt: 'iPhone 上的 ClassLoop 複習工作台介面',
      devicesCaption: 'ClassLoop for Mac、iPad 與 iPhone · 多端原生適配',
      faq: {
        kicker: '常見問題',
        title: '上手前你可能想了解的事',
        subtitle: '點擊展開任意一條，查看更細緻的說明。',
        items: [
          {
            id: 'account',
            question: '需要註冊帳號嗎？我的學習資料存在哪裡？',
            answer: '完全不需要註冊帳號。你的卡組、學習任務與專注記錄預設保存在自己的裝置本機；如果開啓了 iCloud，也會透過你自己的 Apple 帳戶私有同步，開發者伺服器不保存任何用戶資料。',
          },
          {
            id: 'free-limit',
            question: '免費版會限制卡片數量或每天複習次數嗎？',
            answer: '不限制。你可以自由新建卡組、匯入 CSV/TSV 題庫、調整每日新卡上限（0–999 張）以及目標保持率（80%–97%），日常學習與複習全部免費完整可用。',
          },
          {
            id: 'schedule',
            question: '我不是在校學生，課程表會不會顯得很雜亂？',
            answer: '不會。新版已將「課程表」設為可選模組——非學生用戶預設隱藏課表入口，首頁與計劃頁專注服務於「複習、目標、任務與番茄鐘」；如果你需要查課表，隨時在設置中打開即可。',
          },
          {
            id: 'sync',
            question: '在 iPhone、iPad 和 Mac 之間如何備份或遷移複習卡組？',
            answer: '你可以在「複習」右上角選單或「設置 → 資料與備份」中一鍵匯出完整的學習備份檔案，透過隔空投送或檔案 App 匯入到另一台裝置恢復。',
          },
        ],
      },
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
      features: 'Memory',
      experience: 'Demo',
      customize: 'Themes',
      plans: 'Free & Pro',
      faq: 'FAQ',
      support: 'Support',
      download: 'Download',
      backHome: 'Back to home',
      menu: 'Menu',
      languageSection: 'Language',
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
      title: 'ClassLoop — Personal learning assistant',
      description:
        'ClassLoop is a focused personal learning assistant for iPhone, iPad, and Mac. Combine FSRS-5 spaced repetition, Pomodoro focus, and daily priorities without an account.',
      heroBadge: 'FSRS-5',
      kicker: 'Personal learning assistant',
      h1Line1: 'Learn it today.',
      h1Line2: 'Remember it longer.',
      intro: 'Start in Today to see what matters, block time with the Pomodoro timer, and reinforce recall right before it fades with FSRS-5.',
      heroFreeNote: 'Core flashcards, FSRS-5 scheduling, focus timer & daily plan are free · No sign-up · No ads',
      heroTryCta: 'Try Interactive Demo',
      downloadGroupAria: 'Download ClassLoop for free',
      downloadIos: 'Download for iPhone / iPad',
      downloadMac: 'Download for Mac',
      heroHomeAlt: 'The ClassLoop Today view showing due review cards, study goals, and Pomodoro focus',
      heroCardAlt: 'A flashcard in ClassLoop revealing the answer and four recall rating buttons',
      heroCaption: 'ClassLoop App · Today & Flashcard Review',
      curveKicker: 'FSRS-5 Memory Curve Lab',
      curveTitleLine1: 'Every recall',
      curveTitleLine2: 'strengthens your memory.',
      curveBody:
        'Powered by FSRS-5 with a 4:00 AM study-day rollover and smart interval fuzzing. Dial in your own target retention (80%–97%) and daily new card limit (0–999) inside the app.',
      retentionLabel: 'Target Memory Retention',
      retentionHint: 'Drag the Liquid Glass slider to preview how FSRS-5 adapts review spacing',
      metricIntervalLabel: 'Est. 3rd-review interval',
      metricLoadLabel: 'Study pace',
      metricLoadBalanced: 'Light & lasting',
      metricLoadSteady: 'Balanced pace',
      metricLoadIntensive: 'Exam intensive',
      metricDailyCapNote: 'Supports custom daily new-card caps (0–999) and 4:00 AM day rollover',
      chartHeadLeft: 'Memory retention',
      chartHeadRight: 'Live FSRS-5 simulation',
      chartCanvasAria: 'Interactive memory curve showing retention decaying over time and bouncing higher at each FSRS-5 review.',
      chartTime: 'Time',
      chartCaption: 'Dashed curve shows memory fading without review; horizontal line marks your target retention.',
      chartReviewLabel: 'Review',
      workflowKicker: 'Active recall session',
      workflowTitle: 'Try to recall the answer first.',
      steps: [
        { title: 'Build or import decks', body: 'Create cards by hand or import CSV/TSV files, with a custom daily new-card limit from 0 to 999.' },
        { title: 'Recall before flipping', body: 'Retrieve the answer from memory first, then tap to flip with smooth angle-coupled specular shading.' },
        { title: 'Four ratings tune your schedule', body: 'Rate Again, Hard, Good, or Easy so FSRS-5 times the next review right when you need it.' },
      ],
      playground: {
        tabDemo: 'Interactive Demo',
        tabScreens: 'App Screens',
        cardCounterLabel: 'Sample',
        promptLabel: 'Recall prompt',
        answerLabel: 'Answer',
        flipHint: 'Think of the answer first, then tap the card or button to flip',
        revealButton: 'Show Answer',
        ratePrompt: 'How easy was the recall? Pick a rating to advance:',
        ratings: [
          { id: 'again', label: 'Again', accent: '#ef4444' },
          { id: 'hard', label: 'Hard', accent: '#f59e0b' },
          { id: 'good', label: 'Good', accent: '#9c6b49' },
          { id: 'easy', label: 'Easy', accent: '#10b981' },
        ],
        doneTitle: 'Sample round complete',
        doneBody: 'You recalled and scheduled all 3 sample cards. Inside ClassLoop, due cards automatically appear in your daily queue.',
        restartLabel: 'Practice again',
        cards: [
          {
            id: 'fsrs',
            tag: 'Learning Science',
            deck: 'Method · 1/3',
            question: 'Why does trying to recall before flipping beat re-reading notes?',
            answer: 'Active recall forces your brain to reconstruct the retrieval pathway—even failed attempts make the correction stick far better.',
            hint: 'Hint: The Testing Effect',
          },
          {
            id: 'calculus',
            tag: 'Calculus',
            deck: 'Concepts · 2/3',
            question: 'What does a derivative represent geometrically?',
            answer: 'The slope of the tangent line to a curve at a point, and the instantaneous rate of change there.',
            hint: 'Hint: Tangent slope & instantaneous rate',
          },
          {
            id: 'english',
            tag: 'Expression',
            deck: 'Spoken English · 3/3',
            question: 'How can you naturally say small daily practice compounds over time?',
            answer: 'Even fifteen minutes a day adds up — consistency is the key.',
            hint: 'Hint: adds up',
          },
        ],
      },
      reviewEnglishAlt: 'ClassLoop Review Workbench showing due cards, new-card quota, and decks',
      reviewCardAlt: 'A flipped flashcard showing the answer and four rating pills',
      reviewCaption: 'ClassLoop Review Workbench and Flashcard Session',
      toolsKicker: 'Focused daily loop',
      toolsTitle: 'See your day. Focus on one thing.',
      toolsIntro: 'No noisy clutter—keep high-frequency review and focus front and center, with an optional timetable when you need it.',
      tools: [
        {
          title: 'Review Workbench',
          badge: 'Core',
          body: 'Clear due vs. new counts, inline deck creation & CSV import, and 3-segment mastery bars.',
          image: '/assets/review-home.webp',
          alt: 'ClassLoop Review Workbench displaying new cards, due queue, and deck mastery',
          width: 640,
          height: 1391,
        },
        {
          title: 'Today & Study Goals',
          badge: 'Daily',
          body: 'A clean, non-redundant daily hub pairing due review cards, study goals, and up to 3 Today priorities.',
          image: '/assets/today.webp',
          alt: 'ClassLoop Today view showing due review summary, study goal, and focus shortcut',
          width: 640,
          height: 1391,
        },
        {
          title: 'Pomodoro Focus Timer',
          badge: 'Focus',
          body: 'Preset durations and a precision slider let you lock into deep work and log every minute.',
          image: '/assets/feature-focus.webp',
          alt: 'ClassLoop Pomodoro focus timer with 25-minute ring and smooth duration slider',
          width: 640,
          height: 1391,
        },
        {
          title: 'Optional Class Timetable',
          badge: 'Optional',
          body: 'Hidden by default for self-learners to keep the app minimal; students can enable it anytime in Settings.',
          image: '/assets/schedule.webp',
          alt: 'Weekly timetable showing classes and rooms in chronological order',
          width: 600,
          height: 1305,
        },
      ],
      customize: {
        kicker: 'Themes & Independent Icons',
        title: 'Mix any theme with any App icon.',
        subtitle: 'Choose from 6 dual-mode color themes and 7 sculpted Liquid Glass icons (with Light & Dark home-screen variants). Themes and icons work independently.',
        themesLabel: 'App Themes (tap to re-tint this page live)',
        iconsLabel: 'App Icons (7 independent styles)',
        iconDarkModeLabel: 'Dark Icon Appearance',
        iconDarkModeDesc: 'Preview iOS & iPadOS dark home-screen icon finish',
        independentNote: 'Live preview: page highlights and glass accents update immediately as you switch themes.',
        previewScreenLabel: 'Theme screen preview',
        previewDockLabel: 'Home screen icon',
        freeTag: 'Free',
        proTag: 'Pro',
      },
      plansKicker: 'Small, Focused & Free-First',
      plansTitle: 'Everything you need to study daily is free.',
      plansIntro: 'Unlimited decks, CSV/TSV import, FSRS-5 scheduling, Pomodoro focus, and Today view are included free. Upgrade to Pro only if you want deeper analytics and extra themes.',
      freeFirstBadge: 'No Account · No Ads · Unlimited Cards',
      freeFirstCards: [
        { title: 'Complete core loop for free', body: 'Unlimited decks, CSV/TSV imports, full FSRS-5 engine, custom daily new limits & target retention.' },
        { title: 'Your data stays yours', body: 'Works offline with zero account required, local storage first, plus optional private iCloud sync.' },
        { title: 'Calm, optional Pro', body: 'Unlock deeper per-card analytics, extra themes, and alternate icons anytime—no pushy paywalls.' },
      ],
      plansTableCaption: 'Compare Free and ClassLoop Pro',
      plansHeaders: ['Capabilities', 'Free', 'Pro'],
      plansRows: [
        ['Flashcards & FSRS-5', 'Unlimited decks, CSV/TSV import, FSRS-5 scheduling, custom daily cap & retention', 'Includes Free, plus tag filters & weak-card cramming'],
        ['Mastery analytics', 'Due counts, 7-day trend & basic deck progress', 'Per-deck & per-card mastery breakdown'],
        ['Today, Focus & Schedule', 'Today priorities, Pomodoro slider & optional student timetable', 'Term reuse, widgets & extended focus reports'],
        ['Themes & App Icons', 'Classic Clay & Clear Sky themes + Classic Ink icon', 'Violet, Mint, Sunset, Ink & Paper + 6 sculpted icons'],
      ],
      billingTitle: 'Support ClassLoop with Pro (Optional)',
      billingIntro: 'All three options unlock the same analytics, themes, and icons.',
      billingOptions: [
        { id: 'monthly', name: 'Monthly', price: '¥8', period: '/ month', note: 'Renews monthly, cancel anytime' },
        { id: 'annual', name: 'Annual', price: '¥68', period: '/ year', note: 'Save ~30% vs. monthly' },
        { id: 'lifetime', name: 'Lifetime', price: '¥98', period: 'once', note: 'One-time unlock for Pro' },
      ],
      billingFinePrintBefore: 'Prices shown are in CNY; check the App Store screen in your region for local currency. Manage subscriptions per the ',
      billingFinePrintLink: 'Terms of Use',
      billingFinePrintAfter: '.',
      devicesKicker: 'iPhone · iPad · Mac',
      devicesTitle: 'Study seamlessly across every screen.',
      devicesBody: 'Flip through a quick queue on iPhone while commuting, or open iPad split-view and Mac at your desk. Export a local backup file to move decks cleanly or enable personal iCloud sync.',
      devicesStoreHelp: 'Search “ClassLoop” in the App Store on iPhone, iPad, or Mac.',
      deviceMacAlt: 'ClassLoop Today and sidebar view on Mac',
      deviceIpadAlt: 'ClassLoop split-view Today layout on iPad',
      deviceIphoneAlt: 'ClassLoop Review Workbench on iPhone',
      devicesCaption: 'Native layouts tailored for Mac, iPad, and iPhone',
      faq: {
        kicker: 'FAQ',
        title: 'Quick answers before you start',
        subtitle: 'Select any question to expand details.',
        items: [
          {
            id: 'account',
            question: 'Do I need an account, and where is my study data stored?',
            answer: 'No account is needed. Your flashcards, study goals, and focus sessions stay on your device by default, or sync privately via your own Apple iCloud if enabled. The developer never stores your study data.',
          },
          {
            id: 'free-limit',
            question: 'Does the free version cap my flashcards or daily reviews?',
            answer: 'No. Creating decks, importing CSV/TSV files, tuning your daily new-card limit (0–999), setting target retention (80%–97%), and daily FSRS-5 reviews are completely unlimited in Free.',
          },
          {
            id: 'schedule',
            question: 'I am not a student—will the class schedule clutter the app?',
            answer: 'Not at all. The class timetable is an optional module disabled cleanly when you do not need it, keeping Today and Plan focused on flashcards, goals, tasks, and Pomodoro focus.',
          },
          {
            id: 'sync',
            question: 'How do I back up or transfer my decks between iPhone, iPad, and Mac?',
            answer: 'You can export a complete study backup file from the Review menu or Settings → Data & Backup and import it via AirDrop or Files on your other Apple devices.',
          },
        ],
      },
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
