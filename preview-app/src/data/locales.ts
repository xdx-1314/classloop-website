import { EXTRA_LOCALES } from './locales-extra'

export type Locale = 'zh-CN' | 'zh-Hant' | 'en' | 'ja' | 'ko' | 'de' | 'id' | 'vi'
export type LanguageMode = 'auto' | Locale
export type PageKind = 'home' | 'support' | 'privacy' | 'terms'

export const SUPPORTED_LOCALES: readonly Locale[] = ['zh-CN', 'zh-Hant', 'en', 'ja', 'ko', 'de', 'id', 'vi'] as const

export const APP_STORE_ID = 'id6762817263'
export const APP_STORE_URL = 'https://apps.apple.com/us/app/classloop-study-planner/id6762817263'
export const APP_STORE_MAC_URL = 'https://apps.apple.com/us/app/classloop-study-planner/id6762817263?platform=mac'
export const APPLE_EULA_URL = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'
export const SUPPORT_EMAIL = 'Pitbullgej@outlook.com'

const STOREFRONT_BY_LOCALE: Record<Locale, string> = {
  'zh-CN': 'us', // Overseas storefront (App is published outside Mainland China)
  'zh-Hant': 'tw',
  en: 'us',
  ja: 'jp',
  ko: 'kr',
  de: 'de',
  id: 'id',
  vi: 'vn',
}

export function getAppStoreUrl(locale: Locale, platform: 'ios' | 'mac' = 'ios'): string {
  const storefront = STOREFRONT_BY_LOCALE[locale] ?? 'us'
  const base = `https://apps.apple.com/${storefront}/app/classloop-study-planner/${APP_STORE_ID}`
  return platform === 'mac' ? `${base}?platform=mac` : base
}

export function getNativeAppStoreUrl(locale: Locale, platform: 'ios' | 'mac' = 'ios'): string {
  const storefront = STOREFRONT_BY_LOCALE[locale] ?? 'us'
  if (platform === 'mac') {
    return `macappstore://apps.apple.com/${storefront}/app/${APP_STORE_ID}`
  }
  return `itms-apps://apps.apple.com/${storefront}/app/${APP_STORE_ID}`
}

export function handleAppStoreClick(
  event: { preventDefault: () => void },
  locale: Locale,
  platform: 'ios' | 'mac' = 'ios',
): void {
  if (typeof navigator === 'undefined' || typeof window === 'undefined') return
  const ua = navigator.userAgent || ''
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const isMac = /Macintosh|Mac OS X/i.test(ua) && !isIOS
  if (isIOS) {
    event.preventDefault()
    window.location.href = getNativeAppStoreUrl(locale, 'ios')
    return
  }
  if (isMac) {
    event.preventDefault()
    window.location.href = getNativeAppStoreUrl(locale, platform === 'mac' ? 'mac' : 'ios')
  }
}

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
    ja: string
    ko: string
    de: string
    id: string
    vi: string
  }
  nav: {
    features: string
    packs: string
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
    heroPlatforms: string
    kicker: string
    h1Line1: string
    h1Line2: string
    intro: string
    heroFreeNote: string
    heroTryCta: string
    highlights: {
      badge: string
      title: string
      body: string
    }[]
    discoverPacks: {
      kicker: string
      formatBadge: string
      title: string
      subtitle: string
      catalogLinkLabel: string
      filterAria: string
      allCategories: string
      freeBadge: string
      proBadge: string
      cardsUnit: string
      minutesUnit: string
      downloadPackLabel: string
      licenseNote: string
    }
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
      ja: '日本語',
      ko: '한국어',
      de: 'Deutsch',
      id: 'Bahasa Indonesia',
      vi: 'Tiếng Việt',
    },
    nav: {
      features: '记忆曲线',
      packs: '兴趣卡包',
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
      title: '课灵 ClassLoop — 轻松有趣的 FSRS-5 记忆卡与个人学习助手',
      description:
        '课灵 ClassLoop 让学习变得轻松有趣：3 分钟无债感轻回合、探索兴趣卡包、桌面交互翻卡小组件与 70 天热力图、万卡级 SQLite 引擎及 Quizlet / Markdown / Anki .apkg 一键导入。支持 iPhone、iPad 与 Mac，Android 与跨平台云同步即将推出。',
      heroBadge: '3.1 · FSRS-5',
      heroPlatforms: 'iPhone · iPad · Mac · Android 与跨平台同步即将上线',
      kicker: '无债感个人学习助手',
      h1Line1: '每天 3 分钟，',
      h1Line2: '把好奇记牢。',
      intro: '告别红色积压欠债与繁琐制卡。3 秒领取趣味兴趣卡包，或在桌面小组件直接翻卡，配合万卡级 FSRS-5 引擎与一键导入，把想记的知识轻松留住。',
      heroFreeNote: '3 分钟轻回合、免费兴趣卡包、.apkg/Quizlet/Markdown 导入与基础小组件全部免费 · 无账号 · 无广告',
      heroTryCta: '在线试玩翻卡',
      highlights: [
        {
          badge: '无债感学习',
          title: '3 分钟轻回合',
          body: '拒绝冷冰冰的「积压 386 张」压迫感，拆成随时可完成的 3 分钟轻回合，凭好奇随时开启。',
        },
        {
          badge: '桌面直刷',
          title: '交互翻卡小组件 & 70 天热力图',
          body: '不打开 App 也能在主屏幕直接翻卡评分、指定卡组，锁屏进度环与 70 天打卡热力图一目了然。',
        },
        {
          badge: '万卡流畅',
          title: 'SQLite WAL + 万物一键导入',
          body: '底层升级 SQLite 索引引擎，上万张卡毫秒响应；支持 Anki .apkg、Quizlet、Markdown 与 CSV 极速导入。',
        },
        {
          badge: '全平台演进',
          title: '跨平台云同步即将推出',
          body: '现已原生支持 iPhone、iPad 与 Mac，原生 Android 版与全平台增量云同步正在推进，换设备无感续学。',
        },
      ],
      discoverPacks: {
        kicker: '探索兴趣卡包 · Discover',
        formatBadge: '.clpack 开放格式',
        title: '3 秒领取现成好卡，不用从零手敲。',
        subtitle: '精选原创无版权风险的趣味卡包，支持在 ClassLoop 3.2 与即将推出的 Android 端一键远程领取，后续内容升级无损保留你的复习进度。',
        catalogLinkLabel: '查看 catalog.json',
        filterAria: '按主题筛选兴趣卡包',
        allCategories: '全部卡包',
        freeBadge: '免费领取',
        proBadge: 'Pro 精选',
        cardsUnit: '张卡',
        minutesUnit: '分钟/天',
        downloadPackLabel: '下载 .clpack',
        licenseNote: '首批示例卡包均为 ClassLoop 原创撰稿（CC0 1.0 Universal），内置内容寻址封面与双语趣味注释。',
      },
      downloadGroupAria: '免费下载 ClassLoop',
      downloadIos: '下载 iPhone / iPad 版',
      downloadMac: '下载 Mac 版',
      heroHomeAlt: '新版 ClassLoop「今日」界面，集中显示今日复习、学习目标与番茄钟',
      heroCardAlt: 'ClassLoop 记忆卡复习页，翻面显示答案与四档主动回忆评分',
      heroCaption: 'ClassLoop 3.1 实机界面 · 今日与记忆卡',
      curveKicker: '万卡级 FSRS-5 引擎',
      curveTitleLine1: '每次轻松回想，',
      curveTitleLine2: '都在拉长记忆。',
      curveBody:
        '底层全面升级 SQLite3 WAL 与复合索引，哪怕导入上万张卡片依旧毫秒响应。内置 FSRS-5 算法与凌晨 4 点学习日切分，自由设定目标保持率（80%–97%）与每日轻回合配额。',
      retentionLabel: '目标记忆保持率',
      retentionHint: '拖动下方液态玻璃滑块，实时预览排程节奏变化',
      metricIntervalLabel: '三轮后预计间隔',
      metricLoadLabel: '复习节奏',
      metricLoadBalanced: '轻松持久',
      metricLoadSteady: '科学均衡',
      metricLoadIntensive: '考前高强度',
      metricDailyCapNote: '支持自定义每日新卡上限（0–999 张）、04:00 学习日切分与万卡毫秒级检索',
      chartHeadLeft: '记忆保持率',
      chartHeadRight: 'FSRS-5 实时曲线示意',
      chartCanvasAria: '示意图中，记忆随时间下降，每次复习后回升，不同目标保持率对应不同的复习时机与间隔。',
      chartTime: '时间',
      chartCaption: '虚线表示未复习时的自然遗忘；水平线为你设定的目标保持率阈值。',
      chartReviewLabel: '复习',
      workflowKicker: '轻松三步循环',
      workflowTitle: '告别制卡劝退，3 分钟开刷。',
      steps: [
        { title: '3 秒领卡包，或 10 秒一键导入', body: '直接从探索广场领取兴趣卡包，或一键导入 Anki .apkg、Quizlet、Markdown 与 CSV/TSV 资料。' },
        { title: '3 分钟无债感轻回合', body: '先在脑中回想再翻卡核对，拒绝红色积压焦虑；不进 App 也能在桌面小组件直接翻卡。' },
        { title: '四档自评动态排程', body: '点选「忘了 / 困难 / 记得 / 轻松」，FSRS-5 毫秒落盘并自动更新 70 天学习热力图。' },
      ],
      playground: {
        tabDemo: '在线试玩',
        tabScreens: 'App 实机',
        cardCounterLabel: '兴趣卡试玩',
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
        doneTitle: '3 张轻回合已完成',
        doneBody: '学习本来就该这么轻松——在 ClassLoop 里，你可以随时领取兴趣卡包，或在桌面小组件里顺手过几张。',
        restartLabel: '再来一轮',
        cards: [
          {
            id: 'zeigarnik',
            tag: '心理学效应',
            deck: '好奇与思维 · 1/3',
            question: '为什么没做完的事总在脑海里挥之不去，做完反而马上忘了？',
            answer: '蔡格尼克效应（Zeigarnik Effect）：未完成任务会产生轻微认知张力，让大脑保持高度激活直到它收尾。',
            hint: '彩蛋：蔡格尼克曾观察到服务员能倒背如流未结账菜单，结完账几秒就忘。',
          },
          {
            id: 'venus',
            tag: '宇宙冷知识',
            deck: '天文奇观 · 2/3',
            question: '太阳系哪颗行星的「一天」甚至比它的「一年」还要长？',
            answer: '金星（Venus）：自转一圈约 243 地球日，公转绕太阳一圈反而只要约 225 地球日。',
            hint: '彩蛋：金星还是反向自转，在金星上太阳会从西边升起。',
          },
          {
            id: 'english',
            tag: '地道英语',
            deck: '日常表达 · 3/3',
            question: '跟朋友说「先别定死，到时候看情况吧」，母语者怎么说最自然？',
            answer: 'Let’s play it by ear. — 源自不看乐谱、凭耳朵即兴演奏的音乐表达。',
            hint: '例句：Weather looks tricky, so let’s play it by ear.',
          },
        ],
      },
      reviewEnglishAlt: '新版 ClassLoop 复习工作台，显示今日待处理新卡与卡组列表',
      reviewCardAlt: '记忆卡翻面后的答案展示与四档评分按钮',
      reviewCaption: 'App 内复习工作台与翻卡评分实机截图',
      toolsKicker: '从桌面到专注的完整体验',
      toolsTitle: '轻快顺手，把注意力留给知识本身。',
      toolsIntro: '核心围绕「轻松刷卡、桌面直达、极速导入、专注当下」打磨，在校课表按需开关不打扰。',
      tools: [
        {
          title: '万卡复习工作台 & 一键导入',
          badge: '万卡流畅',
          body: 'SQLite3 WAL 引擎撑起万张卡片毫秒响应，流式导入 Anki .apkg、Quizlet、Markdown 与 CSV，清晰展示卡组掌握度。',
          image: '/assets/review-home.webp',
          alt: 'ClassLoop 复习工作台界面，展示新卡配额、开始复习按钮与卡组列表',
          width: 640,
          height: 1391,
        },
        {
          title: '桌面交互小组件 & 70 天热力图',
          badge: '桌面直刷',
          body: '主屏幕中/大号组件直接翻卡评分、长按指定卡组；免费开放小号到期与锁屏微组件，配合 70 天热力图见证节奏。',
          image: '/assets/today.webp',
          alt: 'ClassLoop 今日界面，展示学习目标、今日复习与番茄钟快捷入口',
          width: 640,
          height: 1391,
        },
        {
          title: '番茄钟专注计时',
          badge: '专注',
          body: '预设 15/25/45/60 分钟与平滑滑块自定义时长，沉浸记录每次专注投入。',
          image: '/assets/feature-focus.webp',
          alt: 'ClassLoop 番茄钟专注计时页面，展示 25 分钟倒计时圆环与滑块',
          width: 640,
          height: 1391,
        },
        {
          title: '按需开启的学生课表',
          badge: '可选',
          body: '非学生用户默认隐藏课表保持界面纯净；在校学生可在设置里一键开启周课表与分享码导入。',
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
      plansKicker: '免费优先 · 温和可选 Pro',
      plansTitle: '每天轻松刷卡，免费版就够爽。',
      plansIntro: '3 分钟轻回合、免费兴趣卡包、万卡级 FSRS-5 引擎、一键导入与锁屏小组件全部免费无上限；需要桌面直接翻卡、70 天热力图、进阶统计或即将上线的跨平台云同步时，再按需解锁 Pro。',
      freeFirstBadge: '无账号 · 无广告 · 万卡无上限',
      freeFirstCards: [
        { title: '核心刷卡与导入全免费', body: '无限卡组、免费兴趣卡包、Anki .apkg / Quizlet / Markdown / CSV 导入与完整 FSRS-5 排程。' },
        { title: '基础桌面 & 锁屏组件免费', body: '小号到期提醒与锁屏复习微组件直接可用，唤醒手机就能看见今天的轻松进度。' },
        { title: 'Pro 专注进阶体验', body: '解锁桌面直接翻卡与指定卡组小组件、70 天热力图、Pro 精选卡包、全部主题及即将推出的跨平台云同步。' },
      ],
      plansTableCaption: '免费版与 ClassLoop Pro 功能对照',
      plansHeaders: ['功能', '免费版', 'Pro'],
      plansRows: [
        ['兴趣卡包与一键导入', '领取免费兴趣卡包；支持 Anki .apkg、Quizlet、Markdown、CSV 导入与无限 FSRS-5 复习', '包含免费功能，另含 Pro 精选卡包、按标签筛选与薄弱卡强化'],
        ['桌面与锁屏小组件', '小号今日待复习组件 + 锁屏圆形 / 矩形 / 单行微组件', '中/大号桌面直接翻卡评分、指定单个卡组小组件与 70 天热力图小组件'],
        ['掌握统计与跨端演进', '到期统计、近 7 天趋势、本机无损备份与个人 iCloud 同步', '单卡/卡组掌握度分布、高阶统计，以及即将推出的全平台增量云同步'],
        ['主题与桌面图标', '经典陶土、清澈蓝主题 + 经典墨韵图标', '解锁紫罗兰 / 薄荷青 / 日落橙 / 墨白 + 6 款立体液态图标'],
      ],
      billingTitle: '如果你想支持 ClassLoop（可选 Pro）',
      billingIntro: '三种方式解锁相同的进阶体验、全部小组件与外观。',
      billingOptions: [
        { id: 'monthly', name: '月度支持', price: '¥8', period: '／月', note: '按月自动续订，随时可停' },
        { id: 'annual', name: '年度支持', price: '¥68', period: '／年', note: '折合约 ¥5.6/月' },
        { id: 'lifetime', name: '终身买断', price: '¥98', period: '／一次性', note: '一次购买，长期解锁全部 Pro' },
      ],
      billingFinePrintBefore: '以上金额以人民币显示，实际价格以 App Store 内购页为准。订阅管理方式见',
      billingFinePrintLink: '使用条款',
      billingFinePrintAfter: '。',
      devicesKicker: 'Apple 全家桶 · Android & 云同步演进中',
      devicesTitle: '手边有哪台，就用哪台学。',
      devicesBody: '现在就能在 iPhone 桌面顺手翻几张卡，回到桌前用 iPad 或 Mac 大屏批量整理万张卡组。接下来我们正在构建原生 Android 客户端与跨平台增量云同步，让 Apple、Android 与桌面端无缝续学。',
      devicesStoreHelp: '目前仅上架海外 App Store，可在海外区 App Store 搜索「课灵 ClassLoop」获取 iPhone / iPad / Mac 版本。',
      deviceMacAlt: 'Mac 上的 ClassLoop 今日与侧边栏界面',
      deviceIpadAlt: 'iPad 上的 ClassLoop 分栏今日界面',
      deviceIphoneAlt: 'iPhone 上的 ClassLoop 复习工作台界面',
      devicesCaption: 'ClassLoop for Mac、iPad 与 iPhone · 原生多端适配',
      faq: {
        kicker: '常见问题',
        title: '上手前你可能想了解的事',
        subtitle: '点击展开任意一条，查看更细致的说明。',
        items: [
          {
            id: 'scale-import',
            question: '导入几千上万张 Anki / Quizlet / Markdown 卡片会卡顿吗？',
            answer: '不会。3.1 起复习底层已全面升级为 SQLite3 WAL + 复合索引引擎，Anki .apkg 采用流式解压与后台事务导入，上万张卡片导入、检索与单卡评分均保持毫秒级流畅；同时支持 Quizlet、Markdown 与 CSV/TSV 极速导入。',
          },
          {
            id: 'widgets',
            question: '桌面交互翻卡小组件和 70 天热力图怎么用？',
            answer: '在 iPhone / iPad / Mac 主屏幕添加 ClassLoop 小组件即可：基础小号与锁屏微组件免费开放；升级 Pro 后可直接在桌面中/大号组件翻卡并评分（自动同步写回 FSRS-5 引擎）、长按指定单个卡组，并添加 70 天学习热力图小组件。',
          },
          {
            id: 'account',
            question: '需要注册账号吗？跨平台云同步什么时候来？',
            answer: '目前完全不需要注册账号，数据优先保存在你的设备本机，并支持个人 iCloud 同步与离线备份导出。原生 Android 版与全平台（Apple / Android / Web）增量云同步已在路线图中，上线后按需开启、依然坚持隐私优先。',
          },
          {
            id: 'schedule',
            question: '我不是在校学生，课程表会不会显得很杂乱？',
            answer: '不会。课程表默认对新用户关闭，首页专注于趣味记忆卡、3 分钟轻回合与专注计时；如果你需要校园周课表或同学分享码导入，随时可以在设置里一键开启。',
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
      ja: '日本語',
      ko: '한국어',
      de: 'Deutsch',
      id: 'Bahasa Indonesia',
      vi: 'Tiếng Việt',
    },
    nav: {
      features: '記憶曲線',
      packs: '興趣卡包',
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
      title: '課靈 ClassLoop — 輕鬆有趣的 FSRS-5 記憶卡與個人學習助手',
      description:
        '課靈 ClassLoop 讓學習變得輕鬆有趣：3 分鐘無債感輕回合、探索興趣卡包、桌面互動翻卡小工具與 70 天熱力圖、萬卡級 SQLite 引擎及 Quizlet / Markdown / Anki .apkg 一鍵匯入。支援 iPhone、iPad 與 Mac，Android 與跨平台雲同步即將推出。',
      heroBadge: '3.1 · FSRS-5',
      heroPlatforms: 'iPhone · iPad · Mac · Android 與跨平台同步即將上線',
      kicker: '無債感個人學習助手',
      h1Line1: '每天 3 分鐘，',
      h1Line2: '把好奇記牢。',
      intro: '告別紅色積壓欠債與繁瑣制卡。3 秒領取趣味興趣卡包，或在桌面小工具直接翻卡，配合萬卡級 FSRS-5 引擎與一鍵匯入，把想記的知識輕鬆留住。',
      heroFreeNote: '3 分鐘輕回合、免費興趣卡包、.apkg/Quizlet/Markdown 匯入與基礎小工具全部免費 · 無帳號 · 無廣告',
      heroTryCta: '線上試玩翻卡',
      highlights: [
        {
          badge: '無債感學習',
          title: '3 分鐘輕回合',
          body: '拒絕冷冰冰的「積壓 386 張」壓迫感，拆成隨時可完成的 3 分鐘輕回合，憑好奇隨時開啓。',
        },
        {
          badge: '桌面直刷',
          title: '互動翻卡小工具 & 70 天熱力圖',
          body: '不打開 App 也能在主畫面直接翻卡評分、指定卡組，鎖屏進度環與 70 天打卡熱力圖一目了然。',
        },
        {
          badge: '萬卡流暢',
          title: 'SQLite WAL + 萬物一鍵匯入',
          body: '底層升級 SQLite 索引引擎，上萬張卡毫秒回應；支援 Anki .apkg、Quizlet、Markdown 與 CSV 極速匯入。',
        },
        {
          badge: '全平台演進',
          title: '跨平台雲同步即將推出',
          body: '現已原生支援 iPhone、iPad 與 Mac，原生 Android 版與全平台增量雲同步正在推進，換裝置無感續學。',
        },
      ],
      discoverPacks: {
        kicker: '探索興趣卡包 · Discover',
        formatBadge: '.clpack 開放格式',
        title: '3 秒領取現成好卡，不用從零手敲。',
        subtitle: '精選原創無版權風險的趣味卡包，支援在 ClassLoop 3.2 與即將推出的 Android 端一鍵遠端領取，後續內容升級無損保留你的複習進度。',
        catalogLinkLabel: '查看 catalog.json',
        filterAria: '依主題篩選興趣卡包',
        allCategories: '全部卡包',
        freeBadge: '免費領取',
        proBadge: 'Pro 精選',
        cardsUnit: '張卡',
        minutesUnit: '分鐘/天',
        downloadPackLabel: '下載 .clpack',
        licenseNote: '首批範例卡包均為 ClassLoop 原創撰稿（CC0 1.0 Universal），內建內容定址封面與雙語趣味註釋。',
      },
      downloadGroupAria: '免費下載 ClassLoop',
      downloadIos: '下載 iPhone / iPad 版',
      downloadMac: '下載 Mac 版',
      heroHomeAlt: '新版 ClassLoop「今日」介面，集中顯示今日複習、學習目標與番茄鐘',
      heroCardAlt: 'ClassLoop 記憶卡複習頁，翻面顯示答案與四檔主動回憶評分',
      heroCaption: 'ClassLoop 3.1 實機介面 · 今日與記憶卡',
      curveKicker: '萬卡級 FSRS-5 引擎',
      curveTitleLine1: '每次輕鬆回想，',
      curveTitleLine2: '都在拉長記憶。',
      curveBody:
        '底層全面升級 SQLite3 WAL 與複合索引，哪怕匯入上萬張卡片依舊毫秒回應。內建 FSRS-5 演算法與凌晨 4 點學習日切分，自由設定目標保持率（80%–97%）與每日輕回合配額。',
      retentionLabel: '目標記憶保持率',
      retentionHint: '拖動下方液態玻璃滑塊，即時預覽排程節奏變化',
      metricIntervalLabel: '三輪後預計間隔',
      metricLoadLabel: '複習節奏',
      metricLoadBalanced: '輕鬆持久',
      metricLoadSteady: '科學均衡',
      metricLoadIntensive: '考前高強度',
      metricDailyCapNote: '支援自訂每日新卡上限（0–999 張）、04:00 學習日切分與萬卡毫秒級檢索',
      chartHeadLeft: '記憶保持率',
      chartHeadRight: 'FSRS-5 即時曲線示意',
      chartCanvasAria: '示意圖中，記憶隨時間下降，每次複習後回升，不同目標保持率對應不同的複習時機與間隔。',
      chartTime: '時間',
      chartCaption: '虛線表示未複習時的自然遺忘；水平線為你設定的目標保持率閾值。',
      chartReviewLabel: '複習',
      workflowKicker: '輕鬆三步循環',
      workflowTitle: '告別制卡勸退，3 分鐘開刷。',
      steps: [
        { title: '3 秒領卡包，或 10 秒一鍵匯入', body: '直接從探索廣場領取興趣卡包，或一鍵匯入 Anki .apkg、Quizlet、Markdown 與 CSV/TSV 資料。' },
        { title: '3 分鐘無債感輕回合', body: '先在腦中回想再翻卡核對，拒絕紅色積壓焦慮；不進 App 也能在桌面小工具直接翻卡。' },
        { title: '四檔自評動態排程', body: '點選「忘了 / 困難 / 記得 / 輕鬆」，FSRS-5 毫秒落盤並自動更新 70 天學習熱力圖。' },
      ],
      playground: {
        tabDemo: '線上試玩',
        tabScreens: 'App 實機',
        cardCounterLabel: '興趣卡試玩',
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
        doneTitle: '3 張輕回合已完成',
        doneBody: '學習本來就該這麼輕鬆——在 ClassLoop 裡，你可以隨時領取興趣卡包，或在桌面小工具裡順手過幾張。',
        restartLabel: '再來一輪',
        cards: [
          {
            id: 'zeigarnik',
            tag: '心理學效應',
            deck: '好奇與思維 · 1/3',
            question: '為什麼沒做完的事總在腦海裡揮之不去，做完反而馬上忘了？',
            answer: '蔡格尼克效應（Zeigarnik Effect）：未完成任務會產生輕微認知張力，讓大腦保持高度啟動直到它收尾。',
            hint: '彩蛋：蔡格尼克曾觀察到服務生能倒背如流未結帳點單，結完帳幾秒就忘。',
          },
          {
            id: 'venus',
            tag: '宇宙冷知識',
            deck: '天文奇觀 · 2/3',
            question: '太陽系哪顆行星的「一天」甚至比它的「一年」還要長？',
            answer: '金星（Venus）：自轉一圈約 243 地球日，公轉繞太陽一圈反而只要約 225 地球日。',
            hint: '彩蛋：金星還是反向自轉，在金星上太陽會從西邊升起。',
          },
          {
            id: 'english',
            tag: '道地英語',
            deck: '日常表達 · 3/3',
            question: '跟朋友說「先別定死，到時候看情況吧」，母語者怎麼說最自然？',
            answer: 'Let’s play it by ear. — 源自不看樂譜、憑耳朵即興演奏的音樂表達。',
            hint: '例句：Weather looks tricky, so let’s play it by ear.',
          },
        ],
      },
      reviewEnglishAlt: '新版 ClassLoop 複習工作台，顯示今日待處理新卡與卡組列表',
      reviewCardAlt: '記憶卡翻面後的答案展示與四檔評分按鈕',
      reviewCaption: 'App 內複習工作台與翻卡評分實機截圖',
      toolsKicker: '從桌面到專注的完整體驗',
      toolsTitle: '輕快順手，把注意力留給知識本身。',
      toolsIntro: '核心圍繞「輕鬆刷卡、桌面直達、極速匯入、專注當下」打磨，在校課表按需開關不打擾。',
      tools: [
        {
          title: '萬卡複習工作台 & 一鍵匯入',
          badge: '萬卡流暢',
          body: 'SQLite3 WAL 引擎撐起萬張卡片毫秒回應，流式匯入 Anki .apkg、Quizlet、Markdown 與 CSV，清晰展示卡組掌握度。',
          image: '/assets/review-home.webp',
          alt: 'ClassLoop 複習工作台介面，展示新卡配額、開始複習按鈕與卡組列表',
          width: 640,
          height: 1391,
        },
        {
          title: '桌面互動小工具 & 70 天熱力圖',
          badge: '桌面直刷',
          body: '主畫面中/大號小工具直接翻卡評分、長按指定卡組；免費開放小號到期與鎖屏微組件，配合 70 天熱力圖見證節奏。',
          image: '/assets/today.webp',
          alt: 'ClassLoop 今日介面，展示學習目標、今日複習與番茄鐘快捷入口',
          width: 640,
          height: 1391,
        },
        {
          title: '番茄鐘專注計時',
          badge: '專注',
          body: '預設 15/25/45/60 分鐘與平滑滑塊自訂時長，沉浸記錄每次專注投入。',
          image: '/assets/feature-focus.webp',
          alt: 'ClassLoop 番茄鐘專注計時頁面，展示 25 分鐘倒計時圓環與滑塊',
          width: 640,
          height: 1391,
        },
        {
          title: '按需開啓的學生課表',
          badge: '可選',
          body: '非學生用戶預設隱藏課表保持介面純淨；在校學生可在設置裡一鍵開啓週課表與分享碼匯入。',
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
      plansKicker: '免費優先 · 溫和可選 Pro',
      plansTitle: '每天輕鬆刷卡，免費版就夠爽。',
      plansIntro: '3 分鐘輕回合、免費興趣卡包、萬卡級 FSRS-5 引擎、一鍵匯入與鎖屏小工具全部免費無上限；需要桌面直接翻卡、70 天熱力圖、進階統計或即將上線的跨平台雲同步時，再按需解鎖 Pro。',
      freeFirstBadge: '無帳號 · 無廣告 · 萬卡無上限',
      freeFirstCards: [
        { title: '核心刷卡與匯入全免費', body: '無限卡組、免費興趣卡包、Anki .apkg / Quizlet / Markdown / CSV 匯入與完整 FSRS-5 排程。' },
        { title: '基礎桌面 & 鎖屏組件免費', body: '小號到期提醒與鎖屏複習微組件直接可用，喚醒手機就能看見今天的輕鬆進度。' },
        { title: 'Pro 專注進階體驗', body: '解鎖桌面直接翻卡與指定卡組小工具、70 天熱力圖、Pro 精選卡包、全部主題及即將推出的跨平台雲同步。' },
      ],
      plansTableCaption: '免費版與 ClassLoop Pro 功能對照',
      plansHeaders: ['功能', '免費版', 'Pro'],
      plansRows: [
        ['興趣卡包與一鍵匯入', '領取免費興趣卡包；支援 Anki .apkg、Quizlet、Markdown、CSV 匯入與無限 FSRS-5 複習', '包含免費功能，另含 Pro 精選卡包、依標籤篩選與薄弱卡強化'],
        ['桌面與鎖屏小工具', '小號今日待複習組件 + 鎖屏圓形 / 矩形 / 單行微組件', '中/大號桌面直接翻卡評分、指定單個卡組小工具與 70 天熱力圖小工具'],
        ['掌握統計與跨端演進', '到期統計、近 7 天趨勢、本機無損備份與個人 iCloud 同步', '單卡/卡組掌握度分佈、高階統計，以及即將推出的全平台增量雲同步'],
        ['主題與桌面圖示', '經典陶土、清澈藍主題 + 經典墨韻圖示', '解鎖紫羅蘭 / 薄荷青 / 日落橙 / 墨白 + 6 款立體液態圖示'],
      ],
      billingTitle: '如果你想支援 ClassLoop（可選 Pro）',
      billingIntro: '三種方式解鎖相同的進階體驗、全部小工具與外觀。',
      billingOptions: [
        { id: 'monthly', name: '月度支援', price: '¥8', period: '／月', note: '按月自動續訂，隨時可停' },
        { id: 'annual', name: '年度支援', price: '¥68', period: '／年', note: '折合約 ¥5.6/月' },
        { id: 'lifetime', name: '終身買斷', price: '¥98', period: '／一次性', note: '一次購買，長期解鎖全部 Pro' },
      ],
      billingFinePrintBefore: '以上金額以人民幣顯示，實際價格以 App Store 內購頁為準。訂閱管理方式見',
      billingFinePrintLink: '使用條款',
      billingFinePrintAfter: '。',
      devicesKicker: 'Apple 全家桶 · Android & 雲同步演進中',
      devicesTitle: '手邊有哪台，就用哪台學。',
      devicesBody: '現在就能在 iPhone 桌面順手翻幾張卡，回到桌前用 iPad 或 Mac 大屏批量整理萬張卡組。接下來我們正在建構原生 Android 客戶端與跨平台增量雲同步，讓 Apple、Android 與桌面端無縫續學。',
      devicesStoreHelp: '可在 App Store 搜索「課靈 ClassLoop」獲取 iPhone / iPad / Mac 版本。',
      deviceMacAlt: 'Mac 上的 ClassLoop 今日與側邊欄介面',
      deviceIpadAlt: 'iPad 上的 ClassLoop 分欄今日介面',
      deviceIphoneAlt: 'iPhone 上的 ClassLoop 複習工作台介面',
      devicesCaption: 'ClassLoop for Mac、iPad 與 iPhone · 原生多端適配',
      faq: {
        kicker: '常見問題',
        title: '上手前你可能想了解的事',
        subtitle: '點擊展開任意一條，查看更細緻的說明。',
        items: [
          {
            id: 'scale-import',
            question: '匯入幾千上萬張 Anki / Quizlet / Markdown 卡片會卡頓嗎？',
            answer: '不會。3.1 起複習底層已全面升級為 SQLite3 WAL + 複合索引引擎，Anki .apkg 採用流式解壓與後台事務匯入，上萬張卡片匯入、檢索與單卡評分均保持毫秒級流暢；同時支援 Quizlet、Markdown 與 CSV/TSV 極速匯入。',
          },
          {
            id: 'widgets',
            question: '桌面互動翻卡小工具和 70 天熱力圖怎麼用？',
            answer: '在 iPhone / iPad / Mac 主畫面新增 ClassLoop 小工具即可：基礎小號與鎖屏微組件免費開放；升級 Pro 後可直接在桌面中/大號組件翻卡並評分（自動同步寫回 FSRS-5 引擎）、長按指定單個卡組，並新增 70 天學習熱力圖小工具。',
          },
          {
            id: 'account',
            question: '需要註冊帳號嗎？跨平台雲同步什麼時候來？',
            answer: '目前完全不需要註冊帳號，資料優先保存在你的裝置本機，並支援個人 iCloud 同步與離線備份匯出。原生 Android 版與全平台（Apple / Android / Web）增量雲同步已在路線圖中，上線後按需開啓、依然堅持隱私優先。',
          },
          {
            id: 'schedule',
            question: '我不是在校學生，課程表會不會顯得很雜亂？',
            answer: '不會。課程表預設對新用戶關閉，首頁專注於趣味記憶卡、3 分鐘輕回合與專注計時；如果你需要校園週課表或同學分享碼匯入，隨時可以在設置裡一鍵開啓。',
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
      ja: '日本語',
      ko: '한국어',
      de: 'Deutsch',
      id: 'Bahasa Indonesia',
      vi: 'Tiếng Việt',
    },
    nav: {
      features: 'Memory',
      packs: 'Packs',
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
      title: 'ClassLoop — Playful FSRS-5 Flashcards & Personal Learning Assistant',
      description:
        'ClassLoop makes daily learning light and curiosity-driven: guilt-free 3-minute rounds, curated interest packs, interactive home-screen flashcard widgets & 70-day heatmaps, a 10k-card SQLite engine, and one-tap Quizlet / Markdown / Anki .apkg import. On iPhone, iPad & Mac—Android & cloud sync coming soon.',
      heroBadge: '3.1 · FSRS-5',
      heroPlatforms: 'iPhone · iPad · Mac · Android & Cloud Sync coming soon',
      kicker: 'Guilt-free personal learning assistant',
      h1Line1: 'Three minutes a day.',
      h1Line2: 'Keep what sparks curiosity.',
      intro: 'No red backlog guilt and no tedious card typing. Grab a curated interest pack in 3 seconds, flip flashcards straight from your Home Screen widget, or import Quizlet, Markdown, and Anki .apkg decks into a blazing-fast 10k-card FSRS-5 engine.',
      heroFreeNote: '3-min Gentle Flow, free interest packs, .apkg/Quizlet/Markdown import & basic widgets are free · No sign-up · No ads',
      heroTryCta: 'Try Interactive Flip',
      highlights: [
        {
          badge: 'Guilt-Free',
          title: '3-Minute Gentle Flow',
          body: 'Ditch intimidating “386 overdue” alerts. Review in calm, bite-sized 3-minute bursts driven by curiosity.',
        },
        {
          badge: 'Home Screen',
          title: 'Interactive Widgets & 70-Day Heatmap',
          body: 'Flip and rate due cards right on your Home Screen, pin any deck, and watch your 70-day streak heatmap light up.',
        },
        {
          badge: '10k-Card Speed',
          title: 'SQLite WAL + One-Tap Import',
          body: 'Millisecond response even with 10,000+ cards—with streaming Anki .apkg, Quizlet, Markdown, and CSV import.',
        },
        {
          badge: 'Cross-Platform',
          title: 'Android & Cloud Sync Coming Soon',
          body: 'Native on iPhone, iPad, and Mac today; native Android and incremental cross-platform cloud sync are underway.',
        },
      ],
      discoverPacks: {
        kicker: 'Discover Interest Packs',
        formatBadge: '.clpack Open Spec',
        title: 'Claim ready-made packs in 3 seconds.',
        subtitle: 'Original, copyright-free bilingual starter packs ready for one-tap remote import in ClassLoop 3.2 and upcoming Android—content updates preserve your FSRS progress.',
        catalogLinkLabel: 'Inspect catalog.json',
        filterAria: 'Filter interest packs by category',
        allCategories: 'All packs',
        freeBadge: 'Free',
        proBadge: 'Pro Sample',
        cardsUnit: 'cards',
        minutesUnit: 'min/day',
        downloadPackLabel: 'Download .clpack',
        licenseNote: 'All launch packs are original editorial decks authored by ClassLoop (CC0 1.0 Universal) with content-addressed covers.',
      },
      downloadGroupAria: 'Download ClassLoop for free',
      downloadIos: 'Download for iPhone / iPad',
      downloadMac: 'Download for Mac',
      heroHomeAlt: 'The ClassLoop Today view showing due review cards, study goals, and Pomodoro focus',
      heroCardAlt: 'A flashcard in ClassLoop revealing the answer and four recall rating buttons',
      heroCaption: 'ClassLoop 3.1 · Today & Flashcard Review',
      curveKicker: '10k-Card FSRS-5 Engine',
      curveTitleLine1: 'Every effortless recall',
      curveTitleLine2: 'stretches your memory.',
      curveBody:
        'Rebuilt on SQLite3 WAL with compound indexes so 10,000+ flashcards feel instantaneous. Powered by FSRS-5 with a 4:00 AM rollover, custom target retention (80%–97%), and gentle daily pacing.',
      retentionLabel: 'Target Memory Retention',
      retentionHint: 'Drag the Liquid Glass slider to preview how FSRS-5 adapts review spacing',
      metricIntervalLabel: 'Est. 3rd-review interval',
      metricLoadLabel: 'Study pace',
      metricLoadBalanced: 'Light & lasting',
      metricLoadSteady: 'Balanced pace',
      metricLoadIntensive: 'Exam intensive',
      metricDailyCapNote: 'Custom daily new-card caps (0–999), 4:00 AM rollover & millisecond 10k-card search',
      chartHeadLeft: 'Memory retention',
      chartHeadRight: 'Live FSRS-5 simulation',
      chartCanvasAria: 'Interactive memory curve showing retention decaying over time and bouncing higher at each FSRS-5 review.',
      chartTime: 'Time',
      chartCaption: 'Dashed curve shows memory fading without review; horizontal line marks your target retention.',
      chartReviewLabel: 'Review',
      workflowKicker: 'Effortless 3-step loop',
      workflowTitle: 'Skip the card-making wall.',
      steps: [
        { title: 'Claim a pack in 3s—or import in 10s', body: 'Grab a Discover interest pack or import Anki .apkg, Quizlet, Markdown, and CSV/TSV decks with zero lag.' },
        { title: 'Recall in guilt-free 3-minute bursts', body: 'Try recalling before flipping—in the app or straight on your Home Screen interactive widget.' },
        { title: 'Four ratings update FSRS-5 & heatmap', body: 'Rate Again, Hard, Good, or Easy for sub-millisecond SQLite commits and live 70-day heatmap progress.' },
      ],
      playground: {
        tabDemo: 'Interactive Demo',
        tabScreens: 'App Screens',
        cardCounterLabel: 'Pack Preview',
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
        doneTitle: '3-card Gentle Flow complete',
        doneBody: 'Learning should feel this light. Inside ClassLoop, claim curated packs or knock out a few cards right from your Home Screen widget.',
        restartLabel: 'Play again',
        cards: [
          {
            id: 'zeigarnik',
            tag: 'Psychology',
            deck: 'Curiosity & Mind · 1/3',
            question: 'Why do unfinished tasks keep looping in your mind much more than completed ones?',
            answer: 'The Zeigarnik Effect: incomplete tasks create gentle cognitive tension that keeps them active until closed.',
            hint: 'Fun fact: Waiters remembered unpaid orders vividly, then forgot them seconds after the check was paid.',
          },
          {
            id: 'venus',
            tag: 'Cosmos',
            deck: 'Astronomy Wonders · 2/3',
            question: 'Which planet in our Solar System has a single day longer than its entire year?',
            answer: 'Venus — it takes ~243 Earth days to spin once, yet only ~225 Earth days to orbit the Sun.',
            hint: 'Fun fact: Venus also spins backward, so the Sun rises in the west.',
          },
          {
            id: 'english',
            tag: 'Real-Life English',
            deck: 'Everyday Phrases · 3/3',
            question: 'How do native speakers casually say “Let’s decide later depending on how things go”?',
            answer: 'Let’s play it by ear. — Originally from playing music by listening instead of reading sheet music.',
            hint: 'Example: Weather looks unpredictable, so let’s play it by ear.',
          },
        ],
      },
      reviewEnglishAlt: 'ClassLoop Review Workbench showing due cards, new-card quota, and decks',
      reviewCardAlt: 'A flipped flashcard showing the answer and four rating pills',
      reviewCaption: 'ClassLoop Review Workbench and Flashcard Session',
      toolsKicker: 'Widgets, speed & calm focus',
      toolsTitle: 'Built to stay fast and stay out of your way.',
      toolsIntro: 'Centered around fast recall, interactive widgets, effortless imports, and Pomodoro focus—with an optional timetable when you need it.',
      tools: [
        {
          title: '10k-Card Workbench & One-Tap Import',
          badge: '10k Speed',
          body: 'SQLite3 WAL storage keeps huge decks snappy, with streaming Anki .apkg, Quizlet, Markdown, and CSV import.',
          image: '/assets/review-home.webp',
          alt: 'ClassLoop Review Workbench displaying new cards, due queue, and deck mastery',
          width: 640,
          height: 1391,
        },
        {
          title: 'Interactive Widgets & 70-Day Heatmap',
          badge: 'Widgets',
          body: 'Flip and rate cards right on your Home Screen, pick a specific deck, and track streaks with Lock Screen & 70-day heatmap widgets.',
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
          body: 'Off by default for self-learners to keep the app clean; students can turn on weekly schedules and share-link imports anytime.',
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
      plansKicker: 'Free-First · Calm Optional Pro',
      plansTitle: 'Daily curiosity & review are free.',
      plansIntro: '3-minute Gentle Flow, free interest packs, 10k-card FSRS-5 scheduling, one-tap imports, and Lock Screen widgets are free with no card caps. Upgrade to Pro for interactive desktop-flip widgets, 70-day heatmaps, deeper analytics, and upcoming cross-platform sync.',
      freeFirstBadge: 'No Account · No Ads · Unlimited Cards',
      freeFirstCards: [
        { title: 'Core recall & import are free', body: 'Unlimited decks, free Discover packs, Anki .apkg / Quizlet / Markdown / CSV import, and full FSRS-5.' },
        { title: 'Free Small & Lock Screen widgets', body: 'Glanceable Small due widget plus circular, rectangular, and inline Lock Screen review widgets included free.' },
        { title: 'Pro unlocks power & sync', body: 'Interactive Home Screen flip & per-deck widgets, 70-day heatmap, Pro packs, all themes, and upcoming cross-platform cloud sync.' },
      ],
      plansTableCaption: 'Compare Free and ClassLoop Pro',
      plansHeaders: ['Capabilities', 'Free', 'Pro'],
      plansRows: [
        ['Interest Packs & Import', 'Free Discover packs; Anki .apkg, Quizlet, Markdown & CSV import; unlimited FSRS-5', 'Includes Free, plus curated Pro packs, tag filters & weak-card cramming'],
        ['Home & Lock Widgets', 'Small due-count widget + Lock Screen circular / rectangular / inline widgets', 'Medium/Large interactive flip & rating widgets, deck picker & 70-day heatmap widget'],
        ['Analytics & Sync', 'Due counts, 7-day trend, local lossless backups & personal iCloud sync', 'Per-deck & per-card mastery stats, plus upcoming cross-platform cloud sync'],
        ['Themes & App Icons', 'Classic Clay & Clear Sky themes + Classic Ink icon', 'Violet, Mint, Sunset, Ink & Paper + 6 sculpted Liquid Glass icons'],
      ],
      billingTitle: 'Support ClassLoop with Pro (Optional)',
      billingIntro: 'All three options unlock the same interactive widgets, analytics, themes, and icons.',
      billingOptions: [
        { id: 'monthly', name: 'Monthly', price: '¥8', period: '/ month', note: 'Renews monthly, cancel anytime' },
        { id: 'annual', name: 'Annual', price: '¥68', period: '/ year', note: 'Save ~30% vs. monthly' },
        { id: 'lifetime', name: 'Lifetime', price: '¥98', period: 'once', note: 'One-time unlock for Pro' },
      ],
      billingFinePrintBefore: 'Prices shown are in CNY; check the App Store screen in your region for local currency. Manage subscriptions per the ',
      billingFinePrintLink: 'Terms of Use',
      billingFinePrintAfter: '.',
      devicesKicker: 'Apple Today · Android & Cloud Sync Next',
      devicesTitle: 'Study seamlessly across every screen.',
      devicesBody: 'Flip a few cards right from your iPhone Home Screen, or manage 10k-card decks on iPad and Mac. Native Android (Kotlin + Glance widgets) and incremental cross-platform cloud sync are actively in development so every device stays in step.',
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
            id: 'scale-import',
            question: 'Can ClassLoop handle 10,000+ cards from Anki, Quizlet, or Markdown without lagging?',
            answer: 'Yes. Starting in 3.1, the review engine runs on SQLite3 WAL with compound indexes and streaming .apkg decompression—so importing, searching, and rating across 10,000+ cards stays in the single-digit milliseconds.',
          },
          {
            id: 'widgets',
            question: 'How do interactive flashcard widgets and the 70-day heatmap work?',
            answer: 'Add ClassLoop widgets to your Home or Lock Screen. Small due counters and Lock Screen widgets are free; Pro unlocks Medium/Large interactive flip-and-rate widgets (synced straight back into FSRS-5), per-deck pinning, and the 70-day study heatmap.',
          },
          {
            id: 'account',
            question: 'Do I need an account, and when is cross-platform cloud sync arriving?',
            answer: 'No account is required today—your decks stay local on-device with optional personal iCloud sync and offline backup export. Native Android and optional cross-platform incremental cloud sync are on our near-term roadmap.',
          },
          {
            id: 'schedule',
            question: 'I am not a student—will the class schedule clutter the app?',
            answer: 'Not at all. The class timetable is off by default for new users so the app stays focused on flashcards, 3-minute Gentle Flow rounds, and Pomodoro focus—and students can enable it anytime in Settings.',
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
  ...EXTRA_LOCALES,
}
