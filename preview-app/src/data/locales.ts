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
      features: '记忆原理',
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
      title: '课灵 ClassLoop — 看书容易忘？把重点变成随时能翻的记忆卡',
      description:
        '课灵 ClassLoop 是面向 iPhone、iPad 与 Mac 的记忆卡与桌面背诵工具。导入现成卡包或自己的笔记，在手机桌面点一下就能翻面自测，只在你快忘的时候提醒你，比反复干看书省一半时间。',
      heroBadge: 'iOS & Mac 3.1 现已上架',
      heroPlatforms: 'iPhone · iPad · Mac · Android 与云同步即将推出',
      kicker: '记忆卡与桌面背诵工具',
      h1Line1: '看书容易忘？',
      h1Line2: '把重点变成随时能翻的记忆卡。',
      intro: '不管是学外语、备考还是记读书笔记——导入现成卡包或自己的笔记，在手机桌面点一下就能翻面自测，只在你快忘的时候提醒你，比反复干看书省一半时间。',
      heroFreeNote: '基础背诵、.apkg/CSV 导入、基础与锁屏小组件免费 · 无需注册 · 无广告',
      heroTryCta: '立即试玩翻卡',
      highlights: [
        {
          badge: '记忆翻倍',
          title: '比干看书记得牢',
          body: '看书容易产生「好像看懂了」的错觉；翻卡合上书自测，只在你快忘的时候提醒复习，记忆效率翻倍。',
        },
        {
          badge: '桌面直背',
          title: '桌面点一下就能背',
          body: '等车、排队的 30 秒也能在主屏幕直接翻卡评分，锁屏进度环与 70 天打卡一目了然，不用专门腾时间。',
        },
        {
          badge: '万卡不卡',
          title: '现成卡包直接导，万卡不卡',
          body: '3.1 现已支持导入 Anki .apkg、CSV 与粘贴文本，底层万卡级引擎搜索与翻卡都流畅跟手。',
        },
        {
          badge: '轻松坚持',
          title: '每天 3 分钟无压力',
          body: '拒绝令人崩溃的红色积压欠债，按轻松节奏推进；需要时还可在设置里开启课表与专注计时。',
        },
      ],
      discoverPacks: {
        kicker: '探索兴趣卡包 · 3.2 即将推出 App 内一键领取',
        formatBadge: '3.2 抢先预览 · .clpack',
        title: '现成好卡包抢先看，3.2 支持 App 内一键领取。',
        subtitle: '以下为首批原创无版权风险示例卡包，当前可在官网预览并下载 .clpack 文件；ClassLoop 3.2 与即将推出的 Android 版上线后将支持 App 内 3 秒一键领取，且后续内容更新不丢复习进度。',
        catalogLinkLabel: '查看 catalog.json',
        filterAria: '按主题筛选兴趣卡包',
        allCategories: '全部卡包',
        freeBadge: '免费',
        proBadge: 'Pro 精选',
        cardsUnit: '张卡',
        minutesUnit: '分钟/天',
        downloadPackLabel: '下载 .clpack',
        licenseNote: '首批示例卡包均为 ClassLoop 原创撰稿（CC0 1.0 Universal），供 3.2 与 Android 联调及提前预览；当前 3.1 版本可直接通过 .apkg / CSV / 粘贴文本导入卡片。',
      },
      downloadGroupAria: '免费下载 ClassLoop',
      downloadIos: '下载 iPhone / iPad 版',
      downloadMac: '下载 Mac 版',
      heroHomeAlt: 'ClassLoop 3.1 桌面交互翻卡小组件、70 天打卡热力图与锁屏进度组件实机界面',
      heroCardAlt: 'ClassLoop 3.1 记忆卡复习界面，翻面显示答案与四档主动回忆评分',
      heroCaption: 'ClassLoop 3.1 实机界面 · 桌面交互翻卡小组件与记忆卡复习',
      curveKicker: '背后的科学原理 · FSRS-5 引擎',
      curveTitleLine1: '只在快忘的时候提醒，',
      curveTitleLine2: '每次回想都在拉长记忆。',
      curveBody:
        '3.1 底层全面升级 SQLite3 WAL 与复合索引，导入上万张卡片依然毫秒响应。内置 FSRS-5 间隔记忆算法与凌晨 4 点学习日切分，自由设定目标保持率（80%–97%）与每日配额。',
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
      workflowKicker: '马上亲手试一张',
      workflowTitle: '合上书想一下，比反复看书记得牢得多。',
      steps: [
        { title: '把重点导进卡组（3.1 现已支持）', body: '直接导入 Anki .apkg、CSV/TSV 或粘贴文本建卡，万张卡片不卡顿；3.2 将新增 Quizlet/Markdown 预设与 App 内兴趣卡包一键领取。' },
        { title: '先回想，再翻面核对', body: '不要被动通读——先在脑中试着回答，再点一下翻面核对；不进 App 也能在桌面小组件里直接翻卡。' },
        { title: '四档自评，算法自动算好下次时间', body: '点选「忘了 / 困难 / 记得 / 轻松」，记牢的隔更久再见，易忘的更早回来，并自动点亮 70 天热力图。' },
      ],
      playground: {
        tabDemo: '在线试玩',
        tabScreens: 'App 实机',
        cardCounterLabel: '互动体验',
        promptLabel: '先试着回想',
        answerLabel: '翻面核对答案',
        flipHint: '先在脑中想一下，再点击卡片或按钮翻面',
        revealButton: '翻面看答案',
        ratePrompt: '刚才回想起来有多费力？点一下自动安排下次复习：',
        ratings: [
          { id: 'again', label: '忘了', accent: '#ef4444' },
          { id: 'hard', label: '困难', accent: '#f59e0b' },
          { id: 'good', label: '记得', accent: '#9c6b49' },
          { id: 'easy', label: '轻松', accent: '#10b981' },
        ],
        doneTitle: '3 张卡翻完了，是不是很轻松？',
        doneBody: '这就是主动回忆 + 间隔复习的威力。在 ClassLoop 3.1 里，你可以直接把这套卡片放到手机桌面小组件里随时翻。',
        restartLabel: '再来一轮',
        cards: [
          {
            id: 'testing-effect',
            tag: '为什么不干看书',
            deck: '记忆效率 · 1/3',
            question: '为什么反复通读笔记或划线，往往合上书就忘，而「先想再翻卡」记得牢得多？',
            answer: '提取练习效应（Testing Effect）：反复看书会制造「眼熟即学会」的错觉；强迫大脑主动回想一次，哪怕答错再纠正，记忆留存率也远高于被动重读。',
            hint: '这正是 ClassLoop 帮你省一半复习时间的核心原因。',
          },
          {
            id: 'zeigarnik',
            tag: '心理学彩蛋',
            deck: '好奇与思维 · 2/3',
            question: '为什么没做完的事总在脑海里挥之不去，做完反而马上忘了？',
            answer: '蔡格尼克效应（Zeigarnik Effect）：未完成任务会产生轻微认知张力，让大脑保持高度激活直到它收尾。',
            hint: '彩蛋：蔡格尼克观察到服务员能倒背如流未结账菜单，结完账几秒就忘。',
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
      reviewEnglishAlt: 'ClassLoop 3.1 复习工作台，显示今日待复习卡片与卡组列表',
      reviewCardAlt: '记忆卡翻面后的答案展示与四档评分按钮',
      reviewCaption: 'ClassLoop 3.1 复习工作台与翻卡评分实机截图',
      toolsKicker: '3.1 现已上线核心功能',
      toolsTitle: '从桌面小组件到万卡词库，打开就能用。',
      toolsIntro: '以下功能已在 iPhone / iPad / Mac 3.1 版本正式上线；课表与专注计时按需开启，不打扰纯背诵体验。',
      tools: [
        {
          title: '万卡复习工作台 & .apkg/CSV 导入',
          badge: '3.1 现已可用',
          body: 'SQLite3 WAL 引擎撑起上万张卡片毫秒响应，现已支持流式导入 Anki .apkg、CSV/TSV 与粘贴文本；3.2 将新增 Quizlet/Markdown 预设与点选挖空。',
          image: '/assets/review-home.webp',
          alt: 'ClassLoop 复习工作台界面，展示新卡配额、开始复习按钮与卡组列表',
          width: 640,
          height: 1391,
        },
        {
          title: '桌面交互小组件 & 70 天热力图',
          badge: '3.1 现已可用',
          body: '主屏幕中/大号组件直接翻卡评分、长按指定卡组；免费开放小号到期与锁屏微组件，配合 70 天热力图见证连续打卡。',
          image: '/assets/today.webp',
          alt: 'ClassLoop 桌面交互小组件与 70 天热力图界面',
          width: 640,
          height: 1391,
        },
        {
          title: '今日总览 & 番茄钟专注',
          badge: '3.1 现已可用',
          body: '把今日待复习、学习目标与番茄钟专注放在一处，想专心背 15 或 25 分钟一键开跑。',
          image: '/assets/feature-focus.webp',
          alt: 'ClassLoop 今日界面与专注入口',
          width: 640,
          height: 1391,
        },
        {
          title: '按需开启的学生课表',
          badge: '3.1 可选模块',
          body: '非学生用户可保持关闭让界面更纯净；在校学生可在设置里一键开启周课表与同学分享码导入。',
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
      plansTitle: '每天轻松背卡，免费版就够用。',
      plansIntro: '3.1 现已开放无限卡组、.apkg/CSV/粘贴导入、FSRS-5 排程以及小号/锁屏小组件全部免费；需要桌面直接翻卡、70 天热力图、单卡掌握统计或后续推出的跨平台云同步时，再按需解锁 Pro。',
      freeFirstBadge: '无账号 · 无广告 · 万卡无上限',
      freeFirstCards: [
        { title: '核心背诵与导入全免费', body: '无限卡组、Anki .apkg / CSV / 粘贴文本导入与完整 FSRS-5 排程，3.1 现已免费可用（3.2 将新增免费兴趣卡包与 Quizlet/Markdown 导入）。' },
        { title: '基础桌面 & 锁屏组件免费', body: '小号到期提醒与锁屏复习微组件 3.1 直接免费开放，抬手亮屏就能看见今天还剩几张。' },
        { title: 'Pro 解锁桌面直翻与进阶能力', body: '3.1 解锁桌面中/大号直接翻卡与指定卡组、70 天热力图、单卡统计与全部主题；后续还将涵盖跨平台云同步与 Pro 精选卡包。' },
      ],
      plansTableCaption: '免费版与 ClassLoop Pro 功能对照',
      plansHeaders: ['功能', '免费版', 'Pro'],
      plansRows: [
        ['背诵与卡片导入', '3.1 现已可用：无限卡组、Anki .apkg / CSV / 粘贴导入与 FSRS-5 排程（3.2 将增免费兴趣卡包与 Quizlet/Markdown）', '包含免费功能，另含按标签筛选、薄弱卡强化及 3.2 Pro 精选卡包'],
        ['桌面与锁屏小组件', '3.1 现已可用：小号今日待复习组件 + 锁屏圆形 / 矩形 / 单行微组件', '3.1 现已可用：中/大号桌面直接翻卡评分、指定单个卡组与 70 天热力图小组件'],
        ['统计与多端同步', '3.1 现已可用：到期统计、近 7 天趋势、本地无损备份与个人 iCloud 同步', '3.1 现已可用：单卡/卡组掌握度分布；即将推出：全平台增量云同步'],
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
      devicesKicker: '3.1 已上架 Apple · 3.2/Android 演进中',
      devicesTitle: '手边有哪台，就用哪台背。',
      devicesBody: '3.1 现已原生上架 iPhone、iPad 与 Mac：通勤时在 iPhone 桌面小组件顺手翻几张，回桌前在 iPad 或 Mac 大屏整理万张卡组。下一阶段我们将陆续推出 3.2 探索卡包领取、原生 Android 客户端与全平台增量云同步。',
      devicesStoreHelp: '目前仅上架海外 App Store，可在海外区 App Store 搜索「课灵 ClassLoop」获取 iPhone / iPad / Mac 版本。',
      deviceMacAlt: 'Mac 上的 ClassLoop 今日与侧边栏界面',
      deviceIpadAlt: 'iPad 上的 ClassLoop 分栏今日界面',
      deviceIphoneAlt: 'iPhone 上的 ClassLoop 复习工作台界面',
      devicesCaption: 'ClassLoop 3.1 for Mac、iPad 与 iPhone · 原生多端适配',
      faq: {
        kicker: '常见问题',
        title: '上手前你可能想了解的事',
        subtitle: '点击展开任意一条，查看更细致的说明。',
        items: [
          {
            id: 'why-not-book',
            question: '如果我要复习，为什么不直接看书或翻笔记？',
            answer: '反复看书很容易产生「看懂了」的熟悉感错觉，合上书却回忆不出来。ClassLoop 用「先回想、再翻面核对」的主动回忆机制，并只在你快忘记的节点安排复习，熟卡自动拉长间隔、生卡更早巩固，通常能省下一半无效重读时间。',
          },
          {
            id: 'scale-import',
            question: '3.1 现在支持哪些导入方式？导入上万张卡会卡吗？',
            answer: '3.1 现已支持直接导入 Anki .apkg、CSV/TSV 与粘贴文本建卡，底层采用 SQLite3 WAL + 复合索引与流式解压，导入上万张卡与单卡评分均保持毫秒级流畅。Quizlet/Markdown 智能预设、点选挖空与 App 内一键领取 .clpack 兴趣卡包将在 3.2 推出。',
          },
          {
            id: 'widgets',
            question: '桌面交互翻卡小组件和 70 天热力图怎么用？',
            answer: '在 iPhone / iPad / Mac 主屏幕添加 ClassLoop 小组件即可：基础小号与锁屏微组件 3.1 免费开放；升级 Pro 后可直接在桌面中/大号组件翻卡并评分（自动同步写回 FSRS-5 引擎）、长按指定单个卡组，并添加 70 天学习热力图小组件。',
          },
          {
            id: 'account',
            question: '需要注册账号吗？Android 和跨平台云同步什么时候来？',
            answer: '3.1 完全无需注册账号，数据优先保存在设备本地，支持个人 iCloud 同步与离线备份导出。原生 Android 版与全平台（Apple / Android / Web）增量云同步正在推进中，属于下一阶段即将推出功能。',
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
      features: '記憶原理',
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
      title: '課靈 ClassLoop — 看書容易忘？把重點變成隨時能翻的記憶卡',
      description:
        '課靈 ClassLoop 是面向 iPhone、iPad 與 Mac 的記憶卡與桌面背誦工具。匯入現成卡包或自己的筆記，在手機桌面點一下就能翻面自測，只在你快忘的時候提醒你，比反覆乾看書省一半時間。',
      heroBadge: 'iOS & Mac 3.1 現已上架',
      heroPlatforms: 'iPhone · iPad · Mac · Android 與雲同步即將推出',
      kicker: '記憶卡與桌面背誦工具',
      h1Line1: '看書容易忘？',
      h1Line2: '把重點變成隨時能翻的記憶卡。',
      intro: '不管是學外語、備考還是記讀書筆記——匯入現成卡包或自己的筆記，在手機桌面點一下就能翻面自測，只在你快忘的時候提醒你，比反覆乾看書省一半時間。',
      heroFreeNote: '基礎背誦、.apkg/CSV 匯入、基礎與鎖屏小工具免費 · 無需註冊 · 無廣告',
      heroTryCta: '立即試玩翻卡',
      highlights: [
        {
          badge: '記憶翻倍',
          title: '比乾看書記得牢',
          body: '看書容易產生「好像看懂了」的錯覺；翻卡合上書自測，只在你快忘的時候提醒複習，記憶效率翻倍。',
        },
        {
          badge: '桌面直背',
          title: '桌面點一下就能背',
          body: '等車、排隊的 30 秒也能在主畫面直接翻卡評分，鎖屏進度環與 70 天打卡一目了然，不用專門騰時間。',
        },
        {
          badge: '萬卡不卡',
          title: '現成卡包直接導，萬卡不卡',
          body: '3.1 現已支援匯入 Anki .apkg、CSV 與貼上文字，底層萬卡級引擎檢索與翻卡都流暢跟手。',
        },
        {
          badge: '輕鬆堅持',
          title: '每天 3 分鐘無壓力',
          body: '拒絕令人崩潰的紅色積壓欠債，按輕鬆節奏推進；需要時還可在設定裡開啓課表與專注計時。',
        },
      ],
      discoverPacks: {
        kicker: '探索興趣卡包 · 3.2 即將推出 App 內一鍵領取',
        formatBadge: '3.2 搶先預覽 · .clpack',
        title: '現成好卡包搶先看，3.2 支援 App 內一鍵領取。',
        subtitle: '以下為首批原創無版權風險範例卡包，目前可在官網預覽並下載 .clpack 檔案；ClassLoop 3.2 與即將推出的 Android 版上線後將支援 App 內 3 秒一鍵領取，且後續內容更新不丟複習進度。',
        catalogLinkLabel: '查看 catalog.json',
        filterAria: '依主題篩選興趣卡包',
        allCategories: '全部卡包',
        freeBadge: '免費',
        proBadge: 'Pro 精選',
        cardsUnit: '張卡',
        minutesUnit: '分鐘/天',
        downloadPackLabel: '下載 .clpack',
        licenseNote: '首批範例卡包均為 ClassLoop 原創撰稿（CC0 1.0 Universal），供 3.2 與 Android 聯調及提前預覽；目前 3.1 版本可直接透過 .apkg / CSV / 貼上文字匯入卡片。',
      },
      downloadGroupAria: '免費下載 ClassLoop',
      downloadIos: '下載 iPhone / iPad 版',
      downloadMac: '下載 Mac 版',
      heroHomeAlt: 'ClassLoop 3.1 桌面互動翻卡小工具、70 天打卡熱力圖與鎖屏進度組件實機介面',
      heroCardAlt: 'ClassLoop 3.1 記憶卡複習介面，翻面顯示答案與四檔主動回憶評分',
      heroCaption: 'ClassLoop 3.1 實機介面 · 桌面互動翻卡小工具與記憶卡複習',
      curveKicker: '背後的科學原理 · FSRS-5 引擎',
      curveTitleLine1: '只在快忘的時候提醒，',
      curveTitleLine2: '每次回想都在拉長記憶。',
      curveBody:
        '3.1 底層全面升級 SQLite3 WAL 與複合索引，匯入上萬張卡片依舊毫秒回應。內建 FSRS-5 間隔記憶演算法與凌晨 4 點學習日切分，自由設定目標保持率（80%–97%）與每日配額。',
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
      workflowKicker: '馬上親手試一張',
      workflowTitle: '合上書想一下，比反覆看書記得牢得多。',
      steps: [
        { title: '把重點導進卡組（3.1 現已支援）', body: '直接匯入 Anki .apkg、CSV/TSV 或貼上文字建卡，萬張卡片不卡頓；3.2 將新增 Quizlet/Markdown 預設與 App 內興趣卡包一鍵領取。' },
        { title: '先回想，再翻面核對', body: '不要被動通讀——先在腦中試著回答，再點一下翻面核對；不進 App 也能在桌面小工具裡直接翻卡。' },
        { title: '四檔自評，演算法自動算好下次時間', body: '點選「忘了 / 困難 / 記得 / 輕鬆」，記牢的隔更久再見，易忘的更早回來，並自動點亮 70 天熱力圖。' },
      ],
      playground: {
        tabDemo: '線上試玩',
        tabScreens: 'App 實機',
        cardCounterLabel: '互動體驗',
        promptLabel: '先試著回想',
        answerLabel: '翻面核對答案',
        flipHint: '先在腦中想一下，再點擊卡片或按鈕翻面',
        revealButton: '翻面看答案',
        ratePrompt: '剛才回想起來有多費力？點一下自動安排下次複習：',
        ratings: [
          { id: 'again', label: '忘了', accent: '#ef4444' },
          { id: 'hard', label: '困難', accent: '#f59e0b' },
          { id: 'good', label: '記得', accent: '#9c6b49' },
          { id: 'easy', label: '輕鬆', accent: '#10b981' },
        ],
        doneTitle: '3 張卡翻完了，是不是很輕鬆？',
        doneBody: '這就是主動回憶 + 間隔複習的威力。在 ClassLoop 3.1 裡，你可以直接把這套卡片放到手機桌面小工具裡隨時翻。',
        restartLabel: '再來一輪',
        cards: [
          {
            id: 'testing-effect',
            tag: '為什麼不乾看書',
            deck: '記憶效率 · 1/3',
            question: '為什麼反覆通讀筆記或畫線，往往合上書就忘，而「先想再翻卡」記得牢得多？',
            answer: '提取練習效應（Testing Effect）：反覆看書會製造「眼熟即學會」的錯覺；強迫大腦主動回想一次，哪怕答錯再糾正，記憶留存率也遠高於被動重讀。',
            hint: '這正是 ClassLoop 幫你省一半複習時間的核心原因。',
          },
          {
            id: 'zeigarnik',
            tag: '心理學彩蛋',
            deck: '好奇與思維 · 2/3',
            question: '為什麼沒做完的事總在腦海裡揮之不去，做完反而馬上忘了？',
            answer: '蔡格尼克效應（Zeigarnik Effect）：未完成任務會產生輕微認知張力，讓大腦保持高度啟動直到它收尾。',
            hint: '彩蛋：蔡格尼克曾觀察到服務生能倒背如流未結帳點單，結完帳幾秒就忘。',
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
      reviewEnglishAlt: 'ClassLoop 3.1 複習工作台，顯示今日待複習卡片與卡組列表',
      reviewCardAlt: '記憶卡翻面後的答案展示與四檔評分按鈕',
      reviewCaption: 'ClassLoop 3.1 複習工作台與翻卡評分實機截圖',
      toolsKicker: '3.1 現已上線核心功能',
      toolsTitle: '從桌面小工具到萬卡詞庫，打開就能用。',
      toolsIntro: '以下功能已在 iPhone / iPad / Mac 3.1 版本正式上線；課表與專注計時按需開啓，不打擾純背誦體驗。',
      tools: [
        {
          title: '萬卡複習工作台 & .apkg/CSV 匯入',
          badge: '3.1 現已可用',
          body: 'SQLite3 WAL 引擎撐起上萬張卡片毫秒回應，現已支援流式匯入 Anki .apkg、CSV/TSV 與貼上文字；3.2 將新增 Quizlet/Markdown 預設與點選挖空。',
          image: '/assets/review-home.webp',
          alt: 'ClassLoop 複習工作台介面，展示新卡配額、開始複習按鈕與卡組列表',
          width: 640,
          height: 1391,
        },
        {
          title: '桌面互動小工具 & 70 天熱力圖',
          badge: '3.1 現已可用',
          body: '主畫面中/大號小工具直接翻卡評分、長按指定卡組；免費開放小號到期與鎖屏微組件，配合 70 天熱力圖見證連續打卡。',
          image: '/assets/today.webp',
          alt: 'ClassLoop 桌面互動小工具與 70 天熱力圖介面',
          width: 640,
          height: 1391,
        },
        {
          title: '今日總覽 & 番茄鐘專注',
          badge: '3.1 現已可用',
          body: '把今日待複習、學習目標與番茄鐘專注放在一處，想專心背 15 或 25 分鐘一鍵開跑。',
          image: '/assets/feature-focus.webp',
          alt: 'ClassLoop 今日介面與專注入口',
          width: 640,
          height: 1391,
        },
        {
          title: '按需開啓的學生課表',
          badge: '3.1 可選模組',
          body: '非學生用戶可保持關閉讓介面更純淨；在校學生可在設定裡一鍵開啓週課表與同學分享碼匯入。',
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
      plansTitle: '每天輕鬆背卡，免費版就夠用。',
      plansIntro: '3.1 現已開放無限卡組、.apkg/CSV/貼上匯入、FSRS-5 排程以及小號/鎖屏小工具全部免費；需要桌面直接翻卡、70 天熱力圖、單卡掌握統計或後續推出的跨平台雲同步時，再按需解鎖 Pro。',
      freeFirstBadge: '無帳號 · 無廣告 · 萬卡無上限',
      freeFirstCards: [
        { title: '核心背誦與匯入全免費', body: '無限卡組、Anki .apkg / CSV / 貼上文字匯入與完整 FSRS-5 排程，3.1 現已免費可用（3.2 將新增免費興趣卡包與 Quizlet/Markdown 匯入）。' },
        { title: '基礎桌面 & 鎖屏組件免費', body: '小號到期提醒與鎖屏複習微組件 3.1 直接免費開放，抬手亮屏就能看見今天還剩幾張。' },
        { title: 'Pro 解鎖桌面直翻與進階能力', body: '3.1 解鎖桌面中/大號直接翻卡與指定卡組、70 天熱力圖、單卡統計與全部主題；後續還將涵蓋跨平台雲同步與 Pro 精選卡包。' },
      ],
      plansTableCaption: '免費版與 ClassLoop Pro 功能對照',
      plansHeaders: ['功能', '免費版', 'Pro'],
      plansRows: [
        ['背誦與卡片匯入', '3.1 現已可用：無限卡組、Anki .apkg / CSV / 貼上匯入與 FSRS-5 排程（3.2 將增免費興趣卡包與 Quizlet/Markdown）', '包含免費功能，另含依標籤篩選、薄弱卡強化及 3.2 Pro 精選卡包'],
        ['桌面與鎖屏小工具', '3.1 現已可用：小號今日待複習組件 + 鎖屏圓形 / 矩形 / 單行微組件', '3.1 現已可用：中/大號桌面直接翻卡評分、指定單個卡組與 70 天熱力圖小工具'],
        ['統計與多端同步', '3.1 現已可用：到期統計、近 7 天趨勢、本機無損備份與個人 iCloud 同步', '3.1 現已可用：單卡/卡組掌握度分佈；即將推出：全平台增量雲同步'],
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
      devicesKicker: '3.1 已上架 Apple · 3.2/Android 演進中',
      devicesTitle: '手邊有哪台，就用哪台背。',
      devicesBody: '3.1 現已原生上架 iPhone、iPad 與 Mac：通勤時在 iPhone 桌面小工具順手翻幾張，回桌前在 iPad 或 Mac 大屏整理萬張卡組。下一階段我們將陸續推出 3.2 探索卡包領取、原生 Android 客戶端與全平台增量雲同步。',
      devicesStoreHelp: '可在 App Store 搜尋「課靈 ClassLoop」獲取 iPhone / iPad / Mac 版本。',
      deviceMacAlt: 'Mac 上的 ClassLoop 今日與側邊欄介面',
      deviceIpadAlt: 'iPad 上的 ClassLoop 分欄今日介面',
      deviceIphoneAlt: 'iPhone 上的 ClassLoop 複習工作台介面',
      devicesCaption: 'ClassLoop 3.1 for Mac、iPad 與 iPhone · 原生多端適配',
      faq: {
        kicker: '常見問題',
        title: '上手前你可能想了解的事',
        subtitle: '點擊展開任意一條，查看更細緻的說明。',
        items: [
          {
            id: 'why-not-book',
            question: '如果我要複習，為什麼不直接看書或翻筆記？',
            answer: '反覆看書很容易產生「看懂了」的熟悉感錯覺，合上書卻回憶不出來。ClassLoop 用「先回想、再翻面核對」的主動回憶機制，並只在你快忘記的節點安排複習，熟卡自動拉長間隔、生卡更早鞏固，通常能省下一半無效重讀時間。',
          },
          {
            id: 'scale-import',
            question: '3.1 現在支援哪些匯入方式？匯入上萬張卡會卡嗎？',
            answer: '3.1 現已支援直接匯入 Anki .apkg、CSV/TSV 與貼上文字建卡，底層採用 SQLite3 WAL + 複合索引與流式解壓，匯入上萬張卡與單卡評分均保持毫秒級流暢。Quizlet/Markdown 智能預設、點選挖空與 App 內一鍵領取 .clpack 興趣卡包將在 3.2 推出。',
          },
          {
            id: 'widgets',
            question: '桌面互動翻卡小工具和 70 天熱力圖怎麼用？',
            answer: '在 iPhone / iPad / Mac 主畫面新增 ClassLoop 小工具即可：基礎小號與鎖屏微組件 3.1 免費開放；升級 Pro 後可直接在桌面中/大號組件翻卡並評分（自動同步寫回 FSRS-5 引擎）、長按指定單個卡組，並新增 70 天學習熱力圖小工具。',
          },
          {
            id: 'account',
            question: '需要註冊帳號嗎？Android 和跨平台雲同步什麼時候來？',
            answer: '3.1 完全無需註冊帳號，資料優先保存在裝置本機，支援個人 iCloud 同步與離線備份匯出。原生 Android 版與全平台（Apple / Android / Web）增量雲同步正在推進中，屬於下一階段即將推出功能。',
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
      features: 'How It Works',
      packs: 'Packs',
      experience: 'Try Flip',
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
      title: 'ClassLoop — Reading isn’t remembering. Turn notes into Home Screen flashcards.',
      description:
        'Effortless flashcards for iPhone, iPad & Mac. For languages, exams, and book notes—import ready-made decks, flip cards right on your Home Screen widget, and review right before you forget.',
      heroBadge: '3.1 Live on App Store',
      heroPlatforms: 'iPhone · iPad · Mac · Android & Cloud Sync coming soon',
      kicker: 'Effortless Flashcards for iPhone, iPad & Mac',
      h1Line1: 'Reading isn’t remembering.',
      h1Line2: 'Turn what matters into flashcards you’ll actually keep.',
      intro: 'For languages, exams, and book notes—import ready-made decks, flip cards right on your Home Screen widget, and review right before you forget.',
      heroFreeNote: 'Core flashcards, .apkg/CSV import & basic/Lock Screen widgets are free · No sign-up · No ads',
      heroTryCta: 'Try Flipping a Card',
      highlights: [
        {
          badge: 'Active Recall',
          title: 'Beats Passive Re-Reading',
          body: 'Re-reading feels familiar until you close the book. Testing yourself with quick card flips—right before you forget—doubles retention in half the time.',
        },
        {
          badge: 'Home Screen',
          title: 'Flip Right on Your Home Screen',
          body: 'Use 30 seconds in line to flip and rate cards directly on your Home Screen widget, with Lock Screen progress rings and a 70-day heatmap.',
        },
        {
          badge: '10k-Card Smooth',
          title: 'Import Ready Decks, 10k-Card Smooth',
          body: 'Live in 3.1: import Anki .apkg, CSV/TSV, or pasted text into a fast 10k-card engine where search and flipping stay instant.',
        },
        {
          badge: 'Calm Daily Pace',
          title: 'Calm 3-Minute Daily Rhythm',
          body: 'No overwhelming red backlog walls—just a calm daily pace, with an optional class timetable and Pomodoro timer whenever you want them.',
        },
      ],
      discoverPacks: {
        kicker: 'Discover Packs · In-App Claiming Coming in 3.2',
        formatBadge: '3.2 Preview · .clpack',
        title: 'Preview starter decks now—one-tap in-app claiming arrives in 3.2.',
        subtitle: 'Browse and download our original, copyright-free .clpack sample decks right here on the web. One-tap remote claiming in-app (with non-destructive updates) launches in ClassLoop 3.2 and upcoming Android.',
        catalogLinkLabel: 'Inspect catalog.json',
        filterAria: 'Filter interest packs by category',
        allCategories: 'All packs',
        freeBadge: 'Free',
        proBadge: 'Pro Sample',
        cardsUnit: 'cards',
        minutesUnit: 'min/day',
        downloadPackLabel: 'Download .clpack',
        licenseNote: 'All starter packs are original ClassLoop decks (CC0 1.0 Universal) for 3.2/Android testing and web preview. In 3.1 today, import decks directly via Anki .apkg, CSV/TSV, or pasted text.',
      },
      downloadGroupAria: 'Download ClassLoop for free',
      downloadIos: 'Download for iPhone / iPad',
      downloadMac: 'Download for Mac',
      heroHomeAlt: 'ClassLoop 3.1 interactive Home Screen flip widgets, 70-day study heatmap, and Lock Screen widgets',
      heroCardAlt: 'ClassLoop 3.1 flashcard review screen showing the revealed answer and four recall ratings',
      heroCaption: 'ClassLoop 3.1 · Interactive Home Screen Widgets & Flashcard Review',
      curveKicker: 'The Science Behind It · FSRS-5 Engine',
      curveTitleLine1: 'Review right before you forget,',
      curveTitleLine2: 'and every recall lasts longer.',
      curveBody:
        'Live in 3.1 on SQLite3 WAL with compound indexes so 10,000+ flashcards feel instantaneous. Powered by FSRS-5 spaced repetition with a 4:00 AM study rollover and custom target retention (80%–97%).',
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
      workflowKicker: 'Try One Card Right Now',
      workflowTitle: 'Close the book and recall—it sticks far better than re-reading.',
      steps: [
        { title: 'Bring in what you want to remember (Live in 3.1)', body: 'Import Anki .apkg, CSV/TSV, or pasted text with zero lag on 10k+ cards. Quizlet/Markdown presets and in-app Discover packs arrive in 3.2.' },
        { title: 'Recall first, then tap to flip', body: 'Skip passive skimming—think of the answer first, then flip to check, in the app or right on your Home Screen widget.' },
        { title: 'Rate recall and let the schedule adapt', body: 'Tap Again, Hard, Good, or Easy—easy cards space out further, tricky ones return sooner, and your 70-day heatmap lights up.' },
      ],
      playground: {
        tabDemo: 'Interactive Demo',
        tabScreens: 'App Screens',
        cardCounterLabel: 'Live Card Flip',
        promptLabel: 'Try to recall first',
        answerLabel: 'Flip to check',
        flipHint: 'Think of the answer first, then tap the card or button to flip',
        revealButton: 'Flip & Check Answer',
        ratePrompt: 'How easy was the recall? Tap to schedule the next review:',
        ratings: [
          { id: 'again', label: 'Again', accent: '#ef4444' },
          { id: 'hard', label: 'Hard', accent: '#f59e0b' },
          { id: 'good', label: 'Good', accent: '#9c6b49' },
          { id: 'easy', label: 'Easy', accent: '#10b981' },
        ],
        doneTitle: '3 cards flipped—notice how light that felt?',
        doneBody: 'That’s active recall plus spaced repetition in action. In ClassLoop 3.1, pin decks right to your Home Screen widget and flip anytime.',
        restartLabel: 'Flip again',
        cards: [
          {
            id: 'testing-effect',
            tag: 'Why Not Just Re-Read',
            deck: 'Memory Science · 1/3',
            question: 'Why does highlighting or re-reading notes fade fast, while “recall first, then flip” sticks far longer?',
            answer: 'The Testing Effect: re-reading creates an illusion of familiarity. Forcing your brain to retrieve an answer—even if you miss and correct it—builds far stronger memory traces.',
            hint: 'That’s why ClassLoop cuts passive review time roughly in half.',
          },
          {
            id: 'zeigarnik',
            tag: 'Psychology',
            deck: 'Curiosity & Mind · 2/3',
            question: 'Why do unfinished tasks keep looping in your mind much more than completed ones?',
            answer: 'The Zeigarnik Effect: incomplete tasks create gentle cognitive tension that keeps them active until closed.',
            hint: 'Fun fact: Waiters remembered unpaid orders vividly, then forgot them seconds after the check was paid.',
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
      reviewEnglishAlt: 'ClassLoop 3.1 Review Workbench showing due cards, new-card quota, and decks',
      reviewCardAlt: 'A flipped flashcard showing the answer and four rating pills',
      reviewCaption: 'ClassLoop 3.1 Review Workbench and Flashcard Session',
      toolsKicker: 'Live Now in Version 3.1',
      toolsTitle: 'From Home Screen widgets to 10k-card decks, ready today.',
      toolsIntro: 'Everything below is live today on iPhone, iPad, and Mac in 3.1—with an optional class timetable and Pomodoro focus timer when you need them.',
      tools: [
        {
          title: '10k-Card Workbench & .apkg/CSV Import',
          badge: 'Live in 3.1',
          body: 'SQLite3 WAL keeps huge decks snappy with streaming Anki .apkg, CSV/TSV, and pasted-text import today. Quizlet/Markdown presets & tap-to-cloze arrive in 3.2.',
          image: '/assets/review-home.webp',
          alt: 'ClassLoop Review Workbench displaying new cards, due queue, and deck mastery',
          width: 640,
          height: 1391,
        },
        {
          title: 'Interactive Widgets & 70-Day Heatmap',
          badge: 'Live in 3.1',
          body: 'Flip and rate cards right on your Home Screen, pin a specific deck, and track streaks with free Small/Lock Screen widgets and the 70-day heatmap.',
          image: '/assets/today.webp',
          alt: 'ClassLoop interactive Home Screen widgets and 70-day study heatmap',
          width: 640,
          height: 1391,
        },
        {
          title: 'Today Overview & Pomodoro Focus',
          badge: 'Live in 3.1',
          body: 'Keep today’s due reviews, study targets, and a 15/25-minute Pomodoro timer together in one calm view.',
          image: '/assets/feature-focus.webp',
          alt: 'ClassLoop Today overview with study summary and Pomodoro focus entry',
          width: 640,
          height: 1391,
        },
        {
          title: 'Optional Class Timetable',
          badge: 'Optional in 3.1',
          body: 'Off by default for self-learners to keep the app clean; students can turn on weekly schedules and share-code imports anytime in Settings.',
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
      plansTitle: 'Daily flashcard study is free.',
      plansIntro: 'In 3.1 today, unlimited decks, Anki .apkg/CSV/text import, full FSRS-5 scheduling, and Small/Lock Screen widgets are completely free. Upgrade to Pro when you want interactive Home Screen flip widgets, the 70-day heatmap, per-card stats, or upcoming cross-platform cloud sync.',
      freeFirstBadge: 'No Account · No Ads · Unlimited Cards',
      freeFirstCards: [
        { title: 'Core recall & import are free', body: 'Live in 3.1: unlimited decks, Anki .apkg / CSV / pasted-text import, and full FSRS-5 scheduling (free Discover packs & Quizlet/Markdown import arrive in 3.2).' },
        { title: 'Free Small & Lock Screen widgets', body: 'Live in 3.1: Small due-count widget plus circular, rectangular, and inline Lock Screen review widgets included free.' },
        { title: 'Pro unlocks widgets & deeper tools', body: 'Live in 3.1: interactive Medium/Large flip & per-deck widgets, 70-day heatmap, per-card stats, and all themes; upcoming Pro packs & cross-platform sync included.' },
      ],
      plansTableCaption: 'Compare Free and ClassLoop Pro',
      plansHeaders: ['Capabilities', 'Free', 'Pro'],
      plansRows: [
        ['Study & Deck Import', 'Live in 3.1: unlimited decks, Anki .apkg / CSV / text import & FSRS-5 (3.2 adds free Discover packs & Quizlet/Markdown)', 'Includes Free, plus tag filters, weak-card focus & upcoming 3.2 Pro packs'],
        ['Home & Lock Widgets', 'Live in 3.1: Small due-count widget + 3 Lock Screen widgets', 'Live in 3.1: Medium/Large interactive flip & rating widgets, deck picker & 70-day heatmap'],
        ['Stats & Multi-Device Sync', 'Live in 3.1: due counts, 7-day trend, local backups & personal iCloud sync', 'Live in 3.1: per-deck & per-card mastery stats · Coming soon: cross-platform cloud sync'],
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
      devicesKicker: '3.1 Live on Apple · 3.2 & Android Next',
      devicesTitle: 'Study on whichever screen is in your hand.',
      devicesBody: 'Live today in 3.1 on iPhone, iPad, and Mac: flip a few cards right on your iPhone Home Screen in transit, or organize 10k-card decks on iPad and Mac. Next up: 3.2 in-app Discover packs, native Android, and cross-platform incremental cloud sync.',
      devicesStoreHelp: 'Search “ClassLoop” in the App Store on iPhone, iPad, or Mac.',
      deviceMacAlt: 'ClassLoop Today and sidebar view on Mac',
      deviceIpadAlt: 'ClassLoop split-view Today layout on iPad',
      deviceIphoneAlt: 'ClassLoop Review Workbench on iPhone',
      devicesCaption: 'ClassLoop 3.1 native layouts for Mac, iPad, and iPhone',
      faq: {
        kicker: 'FAQ',
        title: 'Quick answers before you start',
        subtitle: 'Select any question to expand details.',
        items: [
          {
            id: 'why-not-book',
            question: 'If I want to review, why not just re-read my book or notes?',
            answer: 'Re-reading feels smooth because your eyes recognize the text, yet it often vanishes the moment you close the book. ClassLoop uses active recall—testing yourself before flipping—and brings each card back right before you forget, cutting wasted re-reading time roughly in half.',
          },
          {
            id: 'scale-import',
            question: 'Which imports work in 3.1 today, and can it handle 10,000+ cards?',
            answer: 'In 3.1 today, you can import Anki .apkg, CSV/TSV, and pasted text directly. Built on SQLite3 WAL with compound indexes and streaming .apkg decompression, 10,000+ cards stay millisecond-fast. Quizlet/Markdown presets, tap-to-cloze, and in-app .clpack Discover claiming arrive in 3.2.',
          },
          {
            id: 'widgets',
            question: 'How do interactive flashcard widgets and the 70-day heatmap work?',
            answer: 'Add ClassLoop widgets to your iPhone, iPad, or Mac Home/Lock Screen. Small due counters and Lock Screen widgets are free in 3.1; Pro unlocks Medium/Large interactive flip-and-rate widgets (synced straight back into FSRS-5), per-deck pinning, and the 70-day heatmap.',
          },
          {
            id: 'account',
            question: 'Do I need an account, and when are Android and cloud sync arriving?',
            answer: 'No account is required in 3.1—your decks stay local on-device with optional personal iCloud sync and offline backup export. Native Android and optional cross-platform incremental cloud sync are in active development for the next phase.',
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
