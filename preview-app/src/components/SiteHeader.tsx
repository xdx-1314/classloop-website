import { useEffect, useRef } from 'react'
import { Check, ChevronDown, Globe, Menu } from 'lucide-react'

import { GlassButton, GlassButtonGroup, GlassButtonGroupItem, GlassSwap, followGlass } from '@/components/liquid-glass'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu'
import { getAppStoreUrl, handleAppStoreClick, type LanguageMode, type Locale, type LocaleContent, type PageKind } from '@/data/locales'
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
    { value: 'ja', label: content.languageOptions.ja, langAttr: 'ja' },
    { value: 'ko', label: content.languageOptions.ko, langAttr: 'ko' },
    { value: 'de', label: content.languageOptions.de, langAttr: 'de' },
    { value: 'id', label: content.languageOptions.id, langAttr: 'id' },
    { value: 'vi', label: content.languageOptions.vi, langAttr: 'vi' },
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
      className="site-header sticky top-0 z-30 border-b border-white/[0.07] bg-gradient-to-b from-[#171614]/92 via-[#171614]/68 to-[#171614]/35"
    >
      <div className="shell flex min-h-[64px] items-center justify-between gap-2 py-2 md:min-h-[76px]">
        <a
          href={buildPath(locale, 'home', mode)}
          onClick={(e) => {
            e.preventDefault()
            onNavigate('home')
          }}
          className="brand inline-flex shrink-0 items-center gap-2.5 text-[16px] font-bold tracking-tight whitespace-nowrap text-[var(--ink)] no-underline hover:no-underline md:text-[18px]"
        >
          <img
            src="/assets/classloop-icon.webp"
            width={34}
            height={34}
            alt=""
            loading="eager"
            decoding="sync"
            className="rounded-[9px] shadow-sm"
          />
          <GlassSwap>{isHome ? content.brand : content.brandInfo}</GlassSwap>
        </a>

        {/* Desktop & iPad navigation */}
        <nav aria-label={content.navAriaLabel} className="hidden items-center gap-2 md:flex">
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
                    href="#packs"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate('home', '#packs')
                    }}
                    className="no-underline hover:no-underline"
                  >
                    <GlassSwap>{content.nav.packs}</GlassSwap>
                  </a>
                </GlassButtonGroupItem>
                <GlassButtonGroupItem asChild>
                  <a
                    href="#playground"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate('home', '#playground')
                    }}
                    className="no-underline hover:no-underline"
                  >
                    <GlassSwap>{content.nav.experience}</GlassSwap>
                  </a>
                </GlassButtonGroupItem>
                <GlassButtonGroupItem asChild>
                  <a
                    href="#customize"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate('home', '#customize')
                    }}
                    className="no-underline hover:no-underline"
                  >
                    <GlassSwap>{content.nav.customize}</GlassSwap>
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
                material="clear"
                tint={0.28}
                size="md"
                className="no-underline hover:no-underline"
              >
                <a
                  href={getAppStoreUrl(locale, 'ios')}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => handleAppStoreClick(e, locale, 'ios')}
                >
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
            <GlassDropdownMenuContent align="end" className="min-w-48 language-menu-panel">
              <GlassDropdownMenuItem onSelect={() => onSelectLanguage('auto')} className="h-9 justify-between text-[14px]">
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
                    className="h-9 justify-between text-[14px]"
                  >
                    <span>{item.label}</span>
                    {active && <Check className="size-4 opacity-80" />}
                  </GlassDropdownMenuItem>
                )
              })}
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>
        </nav>

        {/* Mobile single-row navigation (< 768px): separate Globe language menu & Nav menu so neither overflows */}
        <nav aria-label={content.navAriaLabel} className="flex shrink-0 items-center gap-1.5 md:hidden">
          {isHome ? (
            <GlassButton
              asChild
              material="clear"
              tint={0.28}
              size="sm"
              className="no-underline hover:no-underline"
            >
              <a
                href={getAppStoreUrl(locale, 'ios')}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => handleAppStoreClick(e, locale, 'ios')}
              >
                {content.nav.download}
              </a>
            </GlassButton>
          ) : (
            <GlassButton asChild material="clear" tint={0.28} size="sm" className="no-underline hover:no-underline">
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
              className="h-8 gap-1 px-2.5 text-[13px] font-medium"
            >
              <Globe className="size-4 opacity-85" />
            </GlassDropdownMenuTrigger>
            <GlassDropdownMenuContent align="end" className="min-w-44 language-menu-panel">
              <GlassDropdownMenuItem onSelect={() => onSelectLanguage('auto')} className="h-9 justify-between text-[14px]">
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
                    className="h-9 justify-between text-[14px]"
                  >
                    <span>{item.label}</span>
                    {active && <Check className="size-4 opacity-80" />}
                  </GlassDropdownMenuItem>
                )
              })}
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>

          {isHome && (
            <GlassDropdownMenu>
              <GlassDropdownMenuTrigger
                aria-label={content.nav.menu}
                className="h-8 gap-1.5 px-2.5 text-[13px] font-medium"
              >
                <Menu className="size-4 opacity-85" />
                <span>{content.nav.menu}</span>
              </GlassDropdownMenuTrigger>
              <GlassDropdownMenuContent align="end" className="min-w-44 language-menu-panel">
                <GlassDropdownMenuItem onSelect={() => onNavigate('home', '#features')} className="h-9 text-[14px]">
                  {content.nav.features}
                </GlassDropdownMenuItem>
                <GlassDropdownMenuItem onSelect={() => onNavigate('home', '#packs')} className="h-9 text-[14px]">
                  {content.nav.packs}
                </GlassDropdownMenuItem>
                <GlassDropdownMenuItem onSelect={() => onNavigate('home', '#playground')} className="h-9 text-[14px]">
                  {content.nav.experience}
                </GlassDropdownMenuItem>
                <GlassDropdownMenuItem onSelect={() => onNavigate('home', '#customize')} className="h-9 text-[14px]">
                  {content.nav.customize}
                </GlassDropdownMenuItem>
                <GlassDropdownMenuItem onSelect={() => onNavigate('home', '#pro')} className="h-9 text-[14px]">
                  {content.nav.plans}
                </GlassDropdownMenuItem>
                <GlassDropdownMenuItem onSelect={() => onNavigate('home', '#faq')} className="h-9 text-[14px]">
                  {content.nav.faq}
                </GlassDropdownMenuItem>
                <GlassDropdownMenuItem onSelect={() => onNavigate('support')} className="h-9 text-[14px]">
                  {content.nav.support}
                </GlassDropdownMenuItem>
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>
          )}
        </nav>
      </div>
    </header>
  )
}
