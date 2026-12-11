import { useEffect, useRef } from 'react'

import { GlassButtonGroup, GlassButtonGroupItem, GlassSwap, followGlass } from '@/components/liquid-glass'
import type { LanguageMode, Locale, LocaleContent, PageKind } from '@/data/locales'
import { buildPath } from '@/lib/router'

interface SiteFooterProps {
  content: LocaleContent
  locale: Locale
  mode: LanguageMode
  page: PageKind
  onNavigate: (page: PageKind) => void
}

export function SiteFooter({ content, locale, mode, page, onNavigate }: SiteFooterProps) {
  const footerRef = useRef<HTMLElement>(null)
  const isHome = page === 'home'

  useEffect(() => {
    if (footerRef.current) {
      followGlass(footerRef.current)
    }
  }, [locale, page])

  return (
    <footer
      ref={footerRef}
      data-theme="dark"
      className="relative overflow-hidden border-t border-[var(--line)] bg-[#171614]"
    >
      <div className="glass-grid-dark opacity-70" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="glass-orb-clay absolute -top-16 right-[10%] h-44 w-68 rounded-full"
      />
      <div className="shell relative z-10 flex min-h-[88px] flex-wrap items-center justify-between gap-4 py-5 text-[13px] text-[var(--muted)]">
        <div className="flex flex-col gap-1">
          <span>{isHome ? content.footer.copyright : content.footer.copyrightInfo}</span>
          <span className="text-[11px] opacity-75">{content.footer.glassCredit}</span>
        </div>

        <nav aria-label={content.footerNavAriaLabel}>
          <GlassButtonGroup size="sm" material="clear" tint={0.28} aria-label={content.footerNavAriaLabel}>
            <GlassButtonGroupItem asChild>
              <a
                href={buildPath(locale, 'privacy', mode)}
                aria-current={page === 'privacy' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate('privacy')
                }}
                className="no-underline hover:no-underline"
              >
                <GlassSwap>{content.footer.privacy}</GlassSwap>
              </a>
            </GlassButtonGroupItem>
            <GlassButtonGroupItem asChild>
              <a
                href={buildPath(locale, 'terms', mode)}
                aria-current={page === 'terms' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate('terms')
                }}
                className="no-underline hover:no-underline"
              >
                <GlassSwap>{content.footer.terms}</GlassSwap>
              </a>
            </GlassButtonGroupItem>
            <GlassButtonGroupItem asChild>
              <a
                href={buildPath(locale, 'support', mode)}
                aria-current={page === 'support' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate('support')
                }}
                className="no-underline hover:no-underline"
              >
                <GlassSwap>{content.footer.support}</GlassSwap>
              </a>
            </GlassButtonGroupItem>
          </GlassButtonGroup>
        </nav>
      </div>
    </footer>
  )
}
