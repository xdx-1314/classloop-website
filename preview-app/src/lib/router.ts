import { SUPPORTED_LOCALES, type LanguageMode, type Locale, type PageKind } from '@/data/locales'

const STORAGE_KEY = 'classloop-language'

export function detectDeviceLanguage(): Locale {
  if (typeof navigator === 'undefined') return 'zh-CN'
  const prefs = navigator.languages?.length ? navigator.languages : [navigator.language || 'en']
  for (const preference of prefs) {
    const tag = preference.toLowerCase()
    if (/^zh(?:-|$)/.test(tag)) {
      if (/(?:^|-)hans(?:-|$)/.test(tag)) return 'zh-CN'
      return /(?:^|-)(?:hant|tw|hk|mo)(?:-|$)/.test(tag) ? 'zh-Hant' : 'zh-CN'
    }
    if (/^ja(?:-|$)/.test(tag)) return 'ja'
    if (/^ko(?:-|$)/.test(tag)) return 'ko'
    if (/^de(?:-|$)/.test(tag)) return 'de'
    if (/^(?:id|in)(?:-|$)/.test(tag)) return 'id'
    if (/^vi(?:-|$)/.test(tag)) return 'vi'
    if (/^en(?:-|$)/.test(tag)) return 'en'
  }
  return 'en'
}

export function getSavedLanguage(): Locale | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && SUPPORTED_LOCALES.includes(saved as Locale)) {
      return saved as Locale
    }
  } catch {
    // Storage may be unavailable
  }
  return null
}

export function saveLanguageMode(mode: LanguageMode): void {
  try {
    if (mode === 'auto') localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, mode)
  } catch {
    // Ignore storage errors
  }
}

export interface RouteState {
  locale: Locale
  mode: LanguageMode
  page: PageKind
}

export function parseLocation(loc: Location = window.location): RouteState {
  const segments = loc.pathname
    .replace(/\/index\.html$/, '')
    .split('/')
    .filter(Boolean)

  let pathLocale: Locale | null = null
  let rest = segments

  const nonDefaultLocales = SUPPORTED_LOCALES.filter((l): l is Exclude<Locale, 'zh-CN'> => l !== 'zh-CN')
  if (segments[0] && (nonDefaultLocales as readonly string[]).includes(segments[0])) {
    pathLocale = segments[0] as Locale
    rest = segments.slice(1)
  }

  let page: PageKind = 'home'
  if (rest[0] === 'support') page = 'support'
  else if (rest[0] === 'privacy') page = 'privacy'
  else if (rest[0] === 'terms') page = 'terms'

  const url = new URL(loc.href)
  const requested = url.searchParams.get('lang')
  const explicit = requested === 'auto' || SUPPORTED_LOCALES.includes(requested as Locale)
  const saved = getSavedLanguage()
  const mode: LanguageMode = explicit ? (requested as LanguageMode) : saved ?? 'auto'
  const automatic = detectDeviceLanguage()

  const locale: Locale =
    pathLocale !== null
      ? explicit
        ? mode === 'auto'
          ? automatic
          : mode
        : pathLocale
      : mode === 'auto'
        ? automatic
        : mode

  return { locale, mode, page }
}

export function buildPath(locale: Locale, page: PageKind, mode?: LanguageMode, hash = ''): string {
  const localePrefix = locale === 'zh-CN' ? '' : `/${locale}`
  const pagePart = page === 'home' ? '/' : `/${page}/`
  const path = `${localePrefix}${pagePart}`
  const search = mode && mode !== 'auto' ? `?lang=${encodeURIComponent(mode)}` : ''
  return `${path}${search}${hash}`
}
