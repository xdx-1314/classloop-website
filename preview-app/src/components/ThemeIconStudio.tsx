import { useEffect, useRef } from 'react'
import { Check, Crown } from 'lucide-react'

import { GlassButton, GlassCard, GlassSwap, followGlass } from '@/components/liquid-glass'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import type { Locale, LocaleContent } from '@/data/locales'
import { APP_ICONS, APP_THEMES, type AppIconId, type ThemeId, getAppIconConfig, getThemeConfig } from '@/data/themes'

interface ThemeIconStudioProps {
  content: LocaleContent
  locale: Locale
  activeThemeId: ThemeId
  onSelectTheme: (id: ThemeId) => void
  activeIconId: AppIconId
  onSelectIcon: (id: AppIconId) => void
  iconDarkMode: boolean
  onToggleIconDarkMode: (dark: boolean) => void
}

export function ThemeIconStudio({
  content,
  locale,
  activeThemeId,
  onSelectTheme,
  activeIconId,
  onSelectIcon,
  iconDarkMode,
  onToggleIconDarkMode,
}: ThemeIconStudioProps) {
  const { customize } = content.home
  const studioRef = useRef<HTMLDivElement>(null)
  const activeTheme = getThemeConfig(activeThemeId)
  const activeIcon = getAppIconConfig(activeIconId)
  const screenLang = locale === 'zh-CN' ? 'zh' : locale
  const localizedThemeScreens: Record<ThemeId, string> =
    locale === 'zh-CN'
      ? {
          clay: '/assets/screens/zh/today.webp',
          sky: '/assets/plan-sky.webp',
          violet: '/assets/review-violet.webp',
          mint: '/assets/screens/zh/widgets.webp',
          sunset: '/assets/feature-focus.webp',
          obsidian: '/assets/screens/zh/review-card.webp',
        }
      : {
          clay: `/assets/screens/${screenLang}/today.webp`,
          sky: `/assets/screens/${screenLang}/plan.webp`,
          violet: `/assets/screens/${screenLang}/review-home.webp`,
          mint: `/assets/screens/${screenLang}/widgets.webp`,
          sunset: `/assets/screens/${screenLang}/review-card.webp`,
          obsidian: `/assets/screens/${screenLang}/review-card.webp`,
        }
  const previewScreenSrc = localizedThemeScreens[activeThemeId] ?? activeTheme.previewScreen

  useEffect(() => {
    if (studioRef.current) {
      followGlass(studioRef.current)
    }
  }, [activeThemeId, activeIconId, iconDarkMode, locale])

  return (
    <div ref={studioRef} className="studio-grid mt-9">
      {/* Important: keep overflow visible around Switch so its glass lens canvas is never clipped */}
      <GlassCard tint={0.52} blur={5} className="flex h-full flex-col justify-between rounded-[26px] p-5 sm:p-7">
        <div className="flex h-full flex-col justify-between gap-7">
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[13px] font-bold tracking-wide text-[var(--ink)]">{customize.themesLabel}</span>
              <span className="text-[12px] text-[var(--muted)]">
                <GlassSwap>{activeTheme.tagline[locale]}</GlassSwap>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {APP_THEMES.map((theme) => {
                const selected = theme.id === activeThemeId
                return (
                  <GlassButton
                    key={theme.id}
                    type="button"
                    material={selected ? 'tinted' : 'clear'}
                    tint={selected ? 0.5 : 0.24}
                    size="md"
                    aria-pressed={selected}
                    onClick={() => onSelectTheme(theme.id)}
                    style={
                      selected
                        ? {
                            backgroundColor: theme.darkAccent,
                            color: theme.darkOnAccent,
                          }
                        : undefined
                    }
                    className={`h-auto w-full justify-between px-3 py-2.5 text-left ${
                      selected ? 'ring-1 ring-white/40' : ''
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className="size-3 shrink-0 rounded-full ring-1 ring-white/40"
                        style={{ backgroundColor: theme.swatch }}
                        aria-hidden="true"
                      />
                      <span className="truncate text-[13px] font-semibold">{theme.name[locale]}</span>
                    </span>
                    <span className="ml-1 shrink-0 text-[10px] opacity-75">
                      {selected ? (
                        <Check className="size-3.5" aria-hidden="true" />
                      ) : theme.isPro ? (
                        <Crown className="size-3" aria-hidden="true" />
                      ) : (
                        customize.freeTag
                      )}
                    </span>
                  </GlassButton>
                )
              })}
            </div>
          </div>

          <div className="border-t border-white/10 pt-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-[14px] font-bold text-[var(--ink)]">{customize.iconsLabel}</h3>
                <p className="mt-0.5 text-[12px] text-[var(--muted)]">{activeIcon.subtitle[locale]}</p>
              </div>
              <Switch
                checked={iconDarkMode}
                onChange={onToggleIconDarkMode}
                label={customize.iconDarkModeLabel}
                theme="dark"
                color={activeTheme.darkAccent}
                size="sm"
                labelSide="left"
              />
            </div>

            <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-7">
              {APP_ICONS.map((icon) => {
                const selected = icon.id === activeIconId
                const src = iconDarkMode ? icon.darkSrc : icon.lightSrc
                return (
                  <button
                    key={icon.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onSelectIcon(icon.id)}
                    className={`group flex cursor-pointer flex-col items-center gap-1.5 rounded-[16px] border p-2 transition-all ${
                      selected
                        ? 'border-white/55 bg-white/14 shadow-md'
                        : 'border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.08]'
                    }`}
                  >
                    <img
                      src={src}
                      width={52}
                      height={52}
                      alt={icon.name[locale]}
                      className="size-12 rounded-[12px] shadow-sm transition-transform group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="max-w-full truncate text-[11px] font-medium text-[var(--ink)]">
                      {icon.name[locale]}
                    </span>
                  </button>
                )
              })}
            </div>

            <p className="mt-4 text-[12px] text-[var(--muted)]">{customize.independentNote}</p>
          </div>
        </div>
      </GlassCard>

      <GlassCard tint={0.48} blur={5} className="flex h-full flex-col justify-between overflow-hidden rounded-[26px] p-5 sm:p-6">
        <div className="flex h-full flex-col justify-between gap-5">
          <div className="flex items-center justify-between gap-3 rounded-[18px] border border-white/12 bg-black/25 px-4 py-3">
            <div className="flex items-center gap-3.5">
              <img
                src={iconDarkMode ? activeIcon.darkSrc : activeIcon.lightSrc}
                width={56}
                height={56}
                alt={activeIcon.name[locale]}
                className="size-14 rounded-[14px] shadow-lg"
              />
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-[var(--muted)] uppercase">
                  {customize.previewDockLabel}
                </p>
                <p className="text-[15px] font-bold text-[var(--ink)]">
                  <GlassSwap>
                    {`${activeIcon.name[locale]} · ${
                      ({
                        'zh-CN': iconDarkMode ? '深色' : '浅色',
                        'zh-Hant': iconDarkMode ? '深色' : '淺色',
                        en: iconDarkMode ? 'Dark' : 'Light',
                        ja: iconDarkMode ? 'ダーク' : 'ライト',
                        ko: iconDarkMode ? '다크' : '라이트',
                        de: iconDarkMode ? 'Dunkel' : 'Hell',
                        id: iconDarkMode ? 'Gelap' : 'Terang',
                        vi: iconDarkMode ? 'Tối' : 'Sáng',
                      })[locale]
                    }`}
                  </GlassSwap>
                </p>
              </div>
            </div>
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
              style={{ backgroundColor: activeTheme.darkAccent, color: activeTheme.darkOnAccent }}
            >
              {activeIcon.isPro ? customize.proTag : customize.freeTag}
            </span>
          </div>

          <div className="flex flex-col items-center">
            <div className="mb-2 flex w-full items-center justify-between text-[12px] text-[var(--muted)]">
              <span>{customize.previewScreenLabel}</span>
              <span className="font-semibold text-[var(--accent)]">
                <GlassSwap>{activeTheme.name[locale]}</GlassSwap>
              </span>
            </div>
            <div className="studio-phone-frame">
              <img
                src={previewScreenSrc}
                width={660}
                height={1434}
                alt={`${activeTheme.name[locale]} UI`}
                style={{ borderColor: activeTheme.darkAccent }}
                className="w-full rounded-[22px] border-[3px] shadow-2xl transition-colors duration-300"
              />
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
