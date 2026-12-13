import { useCallback, useEffect, useState, type CSSProperties } from 'react'

import { GlassStyles } from '@/components/liquid-glass'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { LOCALES, type LanguageMode, type PageKind } from '@/data/locales'
import { type ThemeId, getThemeConfig } from '@/data/themes'
import { buildPath, detectDeviceLanguage, parseLocation, saveLanguageMode, type RouteState } from '@/lib/router'
import { HomePage } from '@/pages/HomePage'
import { InfoPage } from '@/pages/InfoPages'

export function App() {
  const [route, setRoute] = useState<RouteState>(() => parseLocation())
  const [activeThemeId, setActiveThemeId] = useState<ThemeId>('clay')

  useEffect(() => {
    const onPopState = () => setRoute(parseLocation())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  // Mirror original language.js redirect behavior when root path resolves to a non-default device/saved locale.
  useEffect(() => {
    const url = new URL(window.location.href)
    const explicit = url.searchParams.has('lang')
    const expectedPath = buildPath(route.locale, route.page, explicit ? route.mode : undefined, window.location.hash)
    const currentNormalized = `${window.location.pathname.replace(/\/index\.html$/, '/')}${window.location.search}${window.location.hash}`
    if (currentNormalized !== expectedPath && !window.location.pathname.endsWith('.html')) {
      window.history.replaceState(null, '', expectedPath)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const content = LOCALES[route.locale]
  const activeTheme = getThemeConfig(activeThemeId)

  useEffect(() => {
    document.documentElement.lang = route.locale
    document.title =
      route.page === 'home'
        ? content.home.title
        : route.page === 'support'
          ? content.support.title
          : route.page === 'privacy'
            ? content.privacy.title
            : content.terms.title

    const descMeta = document.querySelector('meta[name="description"]')
    if (descMeta) {
      descMeta.setAttribute('content', content.home.description)
    }

    const iconLink = document.querySelector('link[rel="icon"]')
    if (iconLink) {
      iconLink.setAttribute('href', '/assets/classloop-icon.webp')
    }
  }, [route.locale, route.page, content])

  const handleNavigate = useCallback(
    (page: PageKind, hash = '') => {
      const nextUrl = buildPath(route.locale, page, route.mode, hash)
      window.history.pushState(null, '', nextUrl)
      setRoute((prev) => ({ ...prev, page }))

      if (hash) {
        requestAnimationFrame(() => {
          const target = document.querySelector(hash)
          target?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
        })
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    },
    [route.locale, route.mode],
  )

  const handleSelectLanguage = useCallback(
    (nextMode: LanguageMode) => {
      saveLanguageMode(nextMode)
      const nextLocale = nextMode === 'auto' ? detectDeviceLanguage() : nextMode
      const nextUrl = buildPath(nextLocale, route.page, nextMode, window.location.hash)
      window.history.pushState(null, '', nextUrl)
      setRoute({ locale: nextLocale, mode: nextMode, page: route.page })
    },
    [route.page],
  )

  const themeVars = {
    '--theme-dark-accent': activeTheme.darkAccent,
    '--theme-dark-on-accent': activeTheme.darkOnAccent,
    '--theme-light-accent': activeTheme.lightAccent,
    '--accent': activeTheme.darkAccent,
    '--on-accent': activeTheme.darkOnAccent,
    '--orb-primary': activeTheme.orbPrimary,
    '--orb-secondary': activeTheme.orbSecondary,
  } as CSSProperties

  return (
    <div style={themeVars} className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <GlassStyles />
      <a className="skip" href="#main">
        {content.skipToContent}
      </a>

      <SiteHeader
        content={content}
        locale={route.locale}
        mode={route.mode}
        page={route.page}
        onNavigate={handleNavigate}
        onSelectLanguage={handleSelectLanguage}
      />

      {route.page === 'home' ? (
        <HomePage
          content={content}
          locale={route.locale}
          mode={route.mode}
          activeThemeId={activeThemeId}
          onSelectTheme={setActiveThemeId}
          onNavigate={handleNavigate}
        />
      ) : (
        <InfoPage content={content} locale={route.locale} mode={route.mode} page={route.page} onNavigate={handleNavigate} />
      )}

      <SiteFooter
        content={content}
        locale={route.locale}
        mode={route.mode}
        page={route.page}
        onNavigate={(p) => handleNavigate(p)}
      />
    </div>
  )
}

export default App
