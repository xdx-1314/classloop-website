import { useEffect, useRef } from 'react'
import { Check, ChevronDown, Globe } from 'lucide-react'

import { GlassButton, GlassButtonGroup, GlassButtonGroupItem, GlassSwap, followGlass } from '@/components/liquid-glass'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu'
import { APP_STORE_URL, type LanguageMode, type Locale, type LocaleContent, type PageKind } from '@/data/locales'
import { buildPath, detectDeviceLanguage } from '@/lib/router'

interface SiteHeaderProps {
  content: LocaleContent
  locale: Locale
  mode: LanguageMode
  page: PageKind
  onNavigate: (page: PageKind, hash?: string) => void
  onSelectLanguage: (mode: LanguageMode) => void
}

export function SiteHeader({ content, locale, mode, page, onNavigate, onSelectLanguage }: SiteHeaderProps) {
  const headerRef = useRef<HTMLElement>(null)
  const isHome = page === 'home'
  const selectedMode: LanguageMode = mode === 'auto' && locale === detectDeviceLanguage() ? 'auto' : locale
  const currentLangLabel = content.languageOptions[selectedMode]

  const langItems: { value: LanguageMode; label: string; langAttr?: string }[] = [
    { value: 'auto', label: content.languageOptions.auto },
    { value: 'zh-CN', label: content.languageOptions['zh-CN'], langAttr: 'zh-CN' },
    { value: 'zh-Hant', label: content.languageOptions['zh-Hant'], langAttr: 'zh-Hant' },
    { value: 'en', label: content.languageOptions.en, langAttr: 'en' },
  ]

  useEffect(() => {
    if (headerRef.current) {
      followGlass(headerRef.current)
    }
  }, [locale, mode, page])

  return (
    <header
      ref={headerRef}
      data-theme="dark"
      className="site-header sticky top-0 z-30 border-b border-white/[0.07] bg-gradient-to-b from-[#171614]/92 via-[#171614]/62 to-[#171614]/25"
    >
      <div className="shell flex min-h-[78px] flex-wrap items-center justify-between gap-3 py-2.5">
        <a
          href={buildPath(locale, 'home', mode)}
          onClick={(e) => {
            e.preventDefault()
            onNavigate('home')
          }}
          className="brand inline-flex items-center gap-2.5 text-[18px] font-bold tracking-tight whitespace-nowrap text-[var(--ink)] no-underline hover:no-underline"
        >
          <img
            src={isHome ? '/assets/classloop-icon.webp' : '/assets/icon.webp'}
            width={36}
            height={36}
            alt=""
            loading="eager"
            decoding="sync"
            className="rounded-[9px] shadow-sm"
          />
          <GlassSwap>{isHome ? content.brand : content.brandInfo}</GlassSwap>
        </a>

        <nav aria-label={content.navAriaLabel} className="flex flex-wrap items-center gap-2">
          {isHome ? (
            <>
              <GlassButtonGroup size="md" material="clear" tint={0.28} aria-label={content.navAriaLabel}>
                <GlassButtonGroupItem asChild>
                  <a
                    href="#features"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate('home', '#features')
                    }}
                    className="no-underline hover:no-underline"
                  >
                    <GlassSwap>{content.nav.features}</GlassSwap>
                  </a>
                </GlassButtonGroupItem>
                <GlassButtonGroupItem asChild>
                  <a
                    href="#pro"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate('home', '#pro')
                    }}
                    className="no-underline hover:no-underline"
                  >
                    <GlassSwap>{content.nav.plans}</GlassSwap>
                  </a>
                </GlassButtonGroupItem>
                <GlassButtonGroupItem asChild>
                  <a
                    href={buildPath(locale, 'support', mode)}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate('support')
                    }}
                    className="no-underline hover:no-underline"
                  >
                    <GlassSwap>{content.nav.support}</GlassSwap>
                  </a>
                </GlassButtonGroupItem>
              </GlassButtonGroup>

              <GlassButton
                asChild
                data-glass-accent=""
                material="tinted"
                size="md"
                className="bg-[#e9c5a6] text-[#201d19] no-underline hover:no-underline"
              >
                <a href={APP_STORE_URL} target="_blank" rel="noreferrer">
                  {content.nav.download}
                </a>
              </GlassButton>
            </>
          ) : (
            <GlassButton asChild material="clear" tint={0.28} size="md" className="no-underline hover:no-underline">
              <a
                href={buildPath(locale, 'home', mode)}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate('home')
                }}
              >
                {content.nav.backHome}
              </a>
            </GlassButton>
          )}

          <GlassDropdownMenu>
            <GlassDropdownMenuTrigger
              aria-label={content.languageAriaLabel}
              className="h-10 gap-1.5 px-3.5 text-[13px] font-medium"
            >
              <Globe className="size-4 opacity-80" />
              <GlassSwap>{currentLangLabel}</GlassSwap>
              <ChevronDown className="size-3.5 opacity-65" />
            </GlassDropdownMenuTrigger>
            <GlassDropdownMenuContent align="end" className="min-w-44">
              <GlassDropdownMenuItem
                onSelect={() => onSelectLanguage('auto')}
                className="justify-between"
              >
                <span>{content.languageOptions.auto}</span>
                {selectedMode === 'auto' && <Check className="size-4 opacity-80" />}
              </GlassDropdownMenuItem>
              <GlassDropdownMenuSeparator />
              {langItems.slice(1).map((item) => {
                const active = selectedMode === item.value
                return (
                  <GlassDropdownMenuItem
                    key={item.value}
                    lang={item.langAttr}
                    onSelect={() => onSelectLanguage(item.value)}
                    className="justify-between"
                  >
                    <span>{item.label}</span>
                    {active && <Check className="size-4 opacity-80" />}
                  </GlassDropdownMenuItem>
                )
              })}
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>
        </nav>
      </div>
    </header>
  )
}
