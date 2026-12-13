import type { Locale } from './locales'

export type ThemeId = 'clay' | 'sky' | 'violet' | 'mint' | 'sunset' | 'obsidian'
export type AppIconId = 'default' | 'clay' | 'sky' | 'violet' | 'mint' | 'sunset' | 'obsidian'

export interface AppThemeConfig {
  id: ThemeId
  darkAccent: string
  darkOnAccent: string
  lightAccent: string
  swatch: string
  orbPrimary: string
  orbSecondary: string
  previewScreen: string
  isPro: boolean
  name: Record<Locale, string>
  tagline: Record<Locale, string>
}

export interface AppIconConfig {
  id: AppIconId
  lightSrc: string
  darkSrc: string
  isPro: boolean
  name: Record<Locale, string>
  subtitle: Record<Locale, string>
}

export const APP_THEMES: readonly AppThemeConfig[] = [
  {
    id: 'clay',
    darkAccent: '#e9c5a6',
    darkOnAccent: '#201d19',
    lightAccent: '#855a3e',
    swatch: '#9c6b49',
    orbPrimary: 'rgba(206, 139, 94, 0.34)',
    orbSecondary: 'rgba(100, 138, 176, 0.30)',
    previewScreen: '/assets/today.webp',
    isPro: false,
    name: { 'zh-CN': '经典陶土', 'zh-Hant': '經典陶土', en: 'Classic Clay' },
    tagline: {
      'zh-CN': '温暖克制，久看护眼',
      'zh-Hant': '溫暖克制，久看護眼',
      en: 'Warm, calm paper contrast',
    },
  },
  {
    id: 'sky',
    darkAccent: '#8ac8ff',
    darkOnAccent: '#0f1c29',
    lightAccent: '#2b6ea6',
    swatch: '#3a86c8',
    orbPrimary: 'rgba(72, 152, 224, 0.34)',
    orbSecondary: 'rgba(124, 198, 255, 0.24)',
    previewScreen: '/assets/plan-sky.webp',
    isPro: false,
    name: { 'zh-CN': '清澈蓝', 'zh-Hant': '清澈藍', en: 'Clear Sky' },
    tagline: {
      'zh-CN': '通透清爽，信息分层利落',
      'zh-Hant': '通透清爽，資訊分層俐落',
      en: 'Crisp blue with clear hierarchy',
    },
  },
  {
    id: 'violet',
    darkAccent: '#c4adff',
    darkOnAccent: '#1b1430',
    lightAccent: '#6c4ec8',
    swatch: '#8062db',
    orbPrimary: 'rgba(136, 102, 232, 0.34)',
    orbSecondary: 'rgba(196, 173, 255, 0.24)',
    previewScreen: '/assets/review-violet.webp',
    isPro: true,
    name: { 'zh-CN': '紫罗兰', 'zh-Hant': '紫羅蘭', en: 'Violet' },
    tagline: {
      'zh-CN': '柔润专注，适合夜间沉浸学习',
      'zh-Hant': '柔潤專注，適合夜間沉浸學習',
      en: 'Soft dusk focus for night study',
    },
  },
  {
    id: 'mint',
    darkAccent: '#7ce8cb',
    darkOnAccent: '#0d241d',
    lightAccent: '#1f8a70',
    swatch: '#2aa385',
    orbPrimary: 'rgba(52, 186, 150, 0.32)',
    orbSecondary: 'rgba(124, 232, 203, 0.24)',
    previewScreen: '/assets/review-home.webp',
    isPro: true,
    name: { 'zh-CN': '薄荷青', 'zh-Hant': '薄荷青', en: 'Mint' },
    tagline: {
      'zh-CN': '轻盈安静，舒缓长时间刷题压力',
      'zh-Hant': '輕盈安靜，舒緩長時間複習壓力',
      en: 'Light and tranquil visual calm',
    },
  },
  {
    id: 'sunset',
    darkAccent: '#ffb38e',
    darkOnAccent: '#2a150c',
    lightAccent: '#c95b34',
    swatch: '#df6b42',
    orbPrimary: 'rgba(232, 120, 76, 0.34)',
    orbSecondary: 'rgba(255, 186, 134, 0.24)',
    previewScreen: '/assets/feature-focus.webp',
    isPro: true,
    name: { 'zh-CN': '日落橙', 'zh-Hant': '日落橙', en: 'Sunset' },
    tagline: {
      'zh-CN': '明亮有活力，重要目标一眼突出',
      'zh-Hant': '明亮有活力，重要目標一眼突出',
      en: 'Vibrant coral highlight for focus',
    },
  },
  {
    id: 'obsidian',
    darkAccent: '#e4e2dc',
    darkOnAccent: '#181817',
    lightAccent: '#2e2d2b',
    swatch: '#4a4946',
    orbPrimary: 'rgba(180, 178, 170, 0.24)',
    orbSecondary: 'rgba(120, 126, 134, 0.22)',
    previewScreen: '/assets/review-card.webp',
    isPro: true,
    name: { 'zh-CN': '墨白', 'zh-Hant': '墨白', en: 'Ink & Paper' },
    tagline: {
      'zh-CN': '极简素雅，让记忆卡片成为主角',
      'zh-Hant': '極簡素雅，讓記憶卡片成為主角',
      en: 'Monochrome restraint for cards',
    },
  },
] as const

export const APP_ICONS: readonly AppIconConfig[] = [
  {
    id: 'default',
    lightSrc: '/assets/icons/icon-default.webp',
    darkSrc: '/assets/icons/icon-default-dark.webp',
    isPro: false,
    name: { 'zh-CN': '经典墨韵', 'zh-Hant': '經典墨韻', en: 'Classic Ink' },
    subtitle: { 'zh-CN': '极简黑白立体环（默认）', 'zh-Hant': '極簡黑白立體環（預設）', en: 'Monochrome sculpted loop' },
  },
  {
    id: 'clay',
    lightSrc: '/assets/icons/icon-clay.webp',
    darkSrc: '/assets/icons/icon-clay-dark.webp',
    isPro: true,
    name: { 'zh-CN': '经典陶土', 'zh-Hant': '經典陶土', en: 'Warm Clay' },
    subtitle: { 'zh-CN': '温润陶土质感', 'zh-Hant': '溫潤陶土質感', en: 'Warm terracotta finish' },
  },
  {
    id: 'sky',
    lightSrc: '/assets/icons/icon-sky.webp',
    darkSrc: '/assets/icons/icon-sky-dark.webp',
    isPro: true,
    name: { 'zh-CN': '清澈蓝', 'zh-Hant': '清澈藍', en: 'Clear Sky' },
    subtitle: { 'zh-CN': '通透晴空蓝', 'zh-Hant': '通透晴空藍', en: 'Translucent sky blue' },
  },
  {
    id: 'violet',
    lightSrc: '/assets/icons/icon-violet.webp',
    darkSrc: '/assets/icons/icon-violet-dark.webp',
    isPro: true,
    name: { 'zh-CN': '紫罗兰', 'zh-Hant': '紫羅蘭', en: 'Violet Dusk' },
    subtitle: { 'zh-CN': '沉静夜幕紫', 'zh-Hant': '沉靜夜幕紫', en: 'Calm twilight violet' },
  },
  {
    id: 'mint',
    lightSrc: '/assets/icons/icon-mint.webp',
    darkSrc: '/assets/icons/icon-mint-dark.webp',
    isPro: true,
    name: { 'zh-CN': '薄荷青', 'zh-Hant': '薄荷青', en: 'Mint Leaf' },
    subtitle: { 'zh-CN': '清透薄荷青', 'zh-Hant': '清透薄荷青', en: 'Fresh mint sheen' },
  },
  {
    id: 'sunset',
    lightSrc: '/assets/icons/icon-sunset.webp',
    darkSrc: '/assets/icons/icon-sunset-dark.webp',
    isPro: true,
    name: { 'zh-CN': '日落橙', 'zh-Hant': '日落橙', en: 'Sunset Coral' },
    subtitle: { 'zh-CN': '活力日落珊瑚', 'zh-Hant': '活力日落珊瑚', en: 'Warm sunset gradient' },
  },
  {
    id: 'obsidian',
    lightSrc: '/assets/icons/icon-obsidian.webp',
    darkSrc: '/assets/icons/icon-obsidian-dark.webp',
    isPro: true,
    name: { 'zh-CN': '深空黑', 'zh-Hant': '深空黑', en: 'Obsidian' },
    subtitle: { 'zh-CN': '深邃银曜黑', 'zh-Hant': '深邃銀曜黑', en: 'Deep metallic dark' },
  },
] as const

export function getThemeConfig(id: ThemeId): AppThemeConfig {
  return APP_THEMES.find((item) => item.id === id) ?? APP_THEMES[0]
}

export function getAppIconConfig(id: AppIconId): AppIconConfig {
  return APP_ICONS.find((item) => item.id === id) ?? APP_ICONS[0]
}
