import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react'

import { DiscoverPacksSection } from '@/components/DiscoverPacksSection'
import { FlashcardPlayground } from '@/components/FlashcardPlayground'
import { MemoryCurveCanvas } from '@/components/MemoryCurveCanvas'
import { ThemeIconStudio } from '@/components/ThemeIconStudio'
import { GlassButton, GlassCard, GlassSwap, GlassTabs, followGlass } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'
import { getAppStoreUrl, handleAppStoreClick, type LanguageMode, type Locale, type LocaleContent, type PageKind } from '@/data/locales'
import { type AppIconId, type ThemeId, getThemeConfig } from '@/data/themes'
import { buildPath } from '@/lib/router'

interface HomePageProps {
  content: LocaleContent
  locale: Locale
  mode: LanguageMode
  activeThemeId: ThemeId
  onSelectTheme: (id: ThemeId) => void
  onNavigate: (page: PageKind, hash?: string) => void
}

export function HomePage({ content, locale, mode, activeThemeId, onSelectTheme, onNavigate }: HomePageProps) {
  const { home } = content
  const mainRef = useRef<HTMLElement>(null)
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual' | 'lifetime'>('annual')
  const [targetRetention, setTargetRetention] = useState<number>(90)
  const [playgroundTab, setPlaygroundTab] = useState<'demo' | 'screens'>('demo')
  const [activeIconId, setActiveIconId] = useState<AppIconId>('default')
  const [iconDarkMode, setIconDarkMode] = useState<boolean>(false)
  const [prefersDark, setPrefersDark] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)').matches : false,
  )

  const activeTheme = getThemeConfig(activeThemeId)
  const paperAccentHex = prefersDark ? activeTheme.darkAccent : activeTheme.lightAccent
  const screenLang = locale === 'zh-CN' ? 'zh' : locale
  const toolScreenFiles = ['review-home.webp', 'widgets.webp', 'today.webp', 'plan.webp'] as const

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => setPrefersDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (mainRef.current) {
      followGlass(mainRef.current)
    }

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionPreference.matches || !('IntersectionObserver' in window)) return

    const targets = document.querySelectorAll('.reveal-target')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) {
            target.classList.add('reveal-visible')
            followGlass(target)
            observer.unobserve(target)
          }
        }
      },
      { threshold: 0.14 },
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [locale, activeThemeId, playgroundTab])

  const activePlan = home.billingOptions.find((o) => o.id === selectedPlan) ?? home.billingOptions[1]

  const curveMetrics = useMemo(() => {
    const t = (Math.min(97, Math.max(80, targetRetention)) - 80) / 17
    const estDays = Math.round(32 - t * 18) // 80% -> ~32d, 90% -> ~21d, 97% -> ~14d
    const daySuffix: Record<Locale, string> = {
      'zh-CN': ' 天',
      'zh-Hant': ' 天',
      en: ' days',
      ja: '日',
      ko: '일',
      de: ' Tage',
      id: ' hari',
      vi: ' ngày',
    }
    const intervalText = `${estDays}${daySuffix[locale]}`
    const paceText =
      targetRetention >= 93
        ? home.metricLoadIntensive
        : targetRetention >= 86
          ? home.metricLoadSteady
          : home.metricLoadBalanced
    return { intervalText, paceText }
  }, [targetRetention, locale, home])

  return (
    <main ref={mainRef} id="main">
      {/* 1. Hero section on dark warm charcoal with dynamic theme ambient orbs */}
      <section data-theme="dark" className="hero-band relative overflow-x-clip" aria-labelledby="hero-title">
        <div className="glass-grid-dark" aria-hidden="true" />
        <div className="hero-ambient" aria-hidden="true" />
        <div aria-hidden="true" className="glass-orb-clay absolute top-[46%] left-[12%] h-64 w-88 rounded-full" />
        <div aria-hidden="true" className="glass-orb-blue absolute top-[52%] left-[32%] h-52 w-72 rounded-full" />

        <div className="shell hero relative z-10">
          <div className="hero-copy">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <p className="kicker mb-0">{home.kicker}</p>
              <span
                className="inline-flex items-center rounded-full px-3 py-0.5 text-[11px] font-bold tracking-wide"
                style={{ backgroundColor: activeTheme.darkAccent, color: activeTheme.darkOnAccent }}
              >
                {home.heroBadge}
              </span>
              <span className="text-[12px] font-medium text-[var(--muted)]">{home.heroPlatforms}</span>
            </div>

            <h1 id="hero-title">
              {home.h1Line1}
              <br />
              <em>{home.h1Line2}</em>
            </h1>
            <p className="intro">{home.intro}</p>

            {/* Keep 8px gap between adjacent GlassButtons so WebGL2 cohesion melts smoothly */}
            <div className="hero-actions mt-7 flex flex-wrap items-center gap-2" id="download" role="group" aria-label={home.downloadGroupAria}>
              <GlassButton
                asChild
                data-glass-accent=""
                material="tinted"
                size="lg"
                icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
                style={{ backgroundColor: activeTheme.darkAccent, color: activeTheme.darkOnAccent }}
                className="no-underline hover:no-underline"
              >
                <a
                  href={getAppStoreUrl(locale, 'ios')}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => handleAppStoreClick(e, locale, 'ios')}
                >
                  {home.downloadIos}
                </a>
              </GlassButton>
              <GlassButton
                asChild
                material="clear"
                tint={0.28}
                size="lg"
                icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
                className="no-underline hover:no-underline"
              >
                <a
                  href={getAppStoreUrl(locale, 'mac')}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => handleAppStoreClick(e, locale, 'mac')}
                >
                  {home.downloadMac}
                </a>
              </GlassButton>
              <GlassButton
                asChild
                material="clear"
                tint={0.2}
                size="lg"
                icon={<Sparkles className="size-4" aria-hidden="true" />}
                className="no-underline hover:no-underline"
              >
                <a
                  href="#playground"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('home', '#playground')
                  }}
                >
                  {home.heroTryCta}
                </a>
              </GlassButton>
            </div>

            <p className="mt-4 text-[13px] text-[var(--muted)]">{home.heroFreeNote}</p>
          </div>

          <figure className="hero-visual">
            <div className="hero-stage">
              <div className="stage-line" aria-hidden="true" />
              <img
                className="hero-home"
                src={`/assets/screens/${screenLang}/widgets.webp`}
                width={660}
                height={1434}
                alt={home.heroHomeAlt}
                loading="eager"
              />
              <img
                className="hero-card"
                src={`/assets/screens/${screenLang}/review-card.webp`}
                width={660}
                height={1434}
                alt={home.heroCardAlt}
                loading="eager"
              />
            </div>
            <figcaption>{home.heroCaption}</figcaption>
          </figure>
        </div>

        {/* 1b. M1 Core Pillars Strip */}
        <div className="shell relative z-10 pb-12 sm:pb-14">
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {home.highlights.map((item) => (
              <GlassCard key={item.title} tint={0.48} blur={4} className="flex h-full flex-col rounded-[20px] p-4 sm:p-5">
                <span
                  className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                  style={{ backgroundColor: activeTheme.darkAccent, color: activeTheme.darkOnAccent }}
                >
                  {item.badge}
                </span>
                <h3 className="mt-3 text-[15px] leading-snug font-bold text-[var(--ink)]">{item.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--muted)]">{item.body}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <div className="review-content">
        {/* 2. Screen 2: Active Recall Workflow & Live Flashcard Playground — try flipping first */}
        <section className="playground-band relative overflow-x-clip" id="playground" aria-labelledby="workflow-title">
          <div className="glass-grid-paper opacity-75" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="glass-orb-clay absolute top-1/2 right-[12%] h-72 w-80 -translate-y-1/2 rounded-full"
          />
          <div className="shell workflow relative z-10">
            <div>
              <p className="kicker">{home.workflowKicker}</p>
              <h2 id="workflow-title">{home.workflowTitle}</h2>
              <ol className="steps">
                {home.steps.map((step) => (
                  <li key={step.title}>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex justify-center sm:justify-end">
                <GlassTabs
                  aria-label={home.workflowTitle}
                  value={playgroundTab}
                  onValueChange={(next) => setPlaygroundTab(next as 'demo' | 'screens')}
                  size="sm"
                  options={[
                    { value: 'demo', label: home.playground.tabDemo },
                    { value: 'screens', label: home.playground.tabScreens },
                  ]}
                />
              </div>

              {playgroundTab === 'demo' ? (
                <FlashcardPlayground
                  content={content}
                  locale={locale}
                  targetRetention={targetRetention}
                  accentHex={paperAccentHex}
                  onAccentHex={prefersDark ? activeTheme.darkOnAccent : '#fffaf5'}
                />
              ) : (
                <GlassCard tint={prefersDark ? 0.56 : 0.72} blur={4} className="review-screens rounded-[26px] p-4 sm:p-8">
                  <figure className="m-0">
                    <div className="review-screen-pair">
                      <img
                        src={`/assets/screens/${screenLang}/review-home.webp`}
                        width={660}
                        height={1434}
                        alt={home.reviewEnglishAlt}
                        loading="lazy"
                      />
                      <img
                        src={`/assets/screens/${screenLang}/review-card.webp`}
                        width={660}
                        height={1434}
                        alt={home.reviewCardAlt}
                        loading="lazy"
                      />
                    </div>
                    <figcaption>{home.reviewCaption}</figcaption>
                  </figure>
                </GlassCard>
              )}
            </div>
          </div>
        </section>

        {/* 3. Screen 3: The Science Behind It — Interactive FSRS-5 Memory Curve Lab */}
        <section className="curve-band relative overflow-x-clip" id="features" aria-labelledby="curve-title">
          <div className="glass-grid-paper" aria-hidden="true" />
          <div className="curve-ambient" aria-hidden="true" />
          <div className="shell curve-layout relative z-10">
            <div className="curve-header">
              <p className="kicker">{home.curveKicker}</p>
              <h2 id="curve-title">
                {home.curveTitleLine1}
                <br />
                {home.curveTitleLine2}
              </h2>
              <p>{home.curveBody}</p>
            </div>

            <div className="curve-grid">
              {/* RangeSlider sits OUTSIDE overflow-hidden so its held magnifying glass lens is never clipped */}
              <div className="flex h-full flex-col justify-between rounded-[24px] border border-[var(--line)] bg-[var(--surface)]/92 p-5 shadow-sm sm:p-6">
                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-[14px] font-bold text-[var(--ink)]">{home.retentionLabel}</span>
                    <span className="rounded-full bg-[var(--tint)] px-3 py-0.5 text-[14px] font-bold text-[var(--accent)] tabular-nums">
                      {`${targetRetention}%`}
                    </span>
                  </div>
                  <RangeSlider
                    value={targetRetention}
                    onChange={setTargetRetention}
                    min={80}
                    max={97}
                    step={1}
                    label=""
                    showValue={false}
                    theme={prefersDark ? 'dark' : 'light'}
                    color={paperAccentHex}
                    size="md"
                  />
                  <p className="mt-1.5 text-[12px] text-[var(--muted)]">{home.retentionHint}</p>
                </div>

                <div className="mt-5 border-t border-[var(--line)] pt-4">
                  <div className="grid grid-cols-2 gap-3 text-[13px]">
                    <div>
                      <span className="block text-[11px] text-[var(--muted)]">{home.metricIntervalLabel}</span>
                      <strong className="text-[17px] font-bold text-[var(--ink)] tabular-nums">
                        <GlassSwap>{curveMetrics.intervalText}</GlassSwap>
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[var(--muted)]">{home.metricLoadLabel}</span>
                      <strong className="text-[17px] font-bold text-[var(--accent)]">
                        <GlassSwap>{curveMetrics.paceText}</GlassSwap>
                      </strong>
                    </div>
                  </div>
                  <p className="mt-3 text-[12px] text-[var(--muted)]">{home.metricDailyCapNote}</p>
                </div>
              </div>

              <div className="curve-card reveal-target flex h-full flex-col justify-between rounded-[24px] p-5 sm:p-6">
                <figure className="m-0 flex h-full flex-col justify-between">
                  <div className="chart-head">
                    <span>{home.chartHeadLeft}</span>
                    <span>{home.chartHeadRight}</span>
                  </div>
                  <MemoryCurveCanvas
                    lang={locale}
                    reviewLabel={home.chartReviewLabel}
                    ariaLabel={home.chartCanvasAria}
                    targetRetention={targetRetention}
                    accentColor={activeTheme.darkAccent}
                  />
                  <div>
                    <div className="chart-time" aria-hidden="true">
                      {home.chartTime} <span aria-hidden="true">→</span>
                    </div>
                    <figcaption>{home.chartCaption}</figcaption>
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Focused Daily Loop — 2x2 balanced grid */}
        <section className="tools-band relative overflow-x-clip" aria-labelledby="tools-title">
          <div className="glass-grid-paper opacity-75" aria-hidden="true" />
          <div className="tools-ambient" aria-hidden="true" />
          <div className="shell relative z-10">
            <p className="kicker">{home.toolsKicker}</p>
            <h2 id="tools-title">{home.toolsTitle}</h2>
            <p className="section-intro">{home.toolsIntro}</p>
            <div className="tools-grid">
              {home.tools.map((tool, index) => (
                <GlassCard
                  key={tool.title}
                  tint={prefersDark ? 0.56 : 0.76}
                  blur={4}
                  className="tool-card h-full overflow-hidden rounded-[22px] p-0"
                >
                  <article className="flex h-full flex-col">
                    <figure className={`feature-media ${tool.mediaClass ?? ''}`}>
                      <img
                        src={`/assets/screens/${screenLang}/${toolScreenFiles[index] ?? 'today.webp'}`}
                        width={660}
                        height={1434}
                        alt={tool.alt}
                        loading="lazy"
                      />
                      <figcaption>{tool.badge}</figcaption>
                    </figure>
                    <div className="feature-copy">
                      <h3>{tool.title}</h3>
                      <p>{tool.body}</p>
                    </div>
                  </article>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 4b. Discover Interest Packs (.clpack catalog showcase) */}
      <DiscoverPacksSection
        content={content}
        locale={locale}
        accentHex={activeTheme.darkAccent}
        onAccentHex={activeTheme.darkOnAccent}
      />

      {/* 5. Interactive Theme & Independent App Icon Studio */}
      <section data-theme="dark" className="customize-band relative overflow-x-clip" id="customize" aria-labelledby="customize-title">
        <div className="glass-grid-dark" aria-hidden="true" />
        <div aria-hidden="true" className="glass-orb-clay absolute top-[18%] right-[10%] h-72 w-96 rounded-full" />
        <div aria-hidden="true" className="glass-orb-blue absolute bottom-[12%] left-[8%] h-64 w-80 rounded-full" />
        <div className="shell plans relative z-10">
          <p className="kicker">{home.customize.kicker}</p>
          <h2 id="customize-title">{home.customize.title}</h2>
          <p className="section-intro">{home.customize.subtitle}</p>

          <ThemeIconStudio
            content={content}
            locale={locale}
            activeThemeId={activeThemeId}
            onSelectTheme={onSelectTheme}
            activeIconId={activeIconId}
            onSelectIcon={setActiveIconId}
            iconDarkMode={iconDarkMode}
            onToggleIconDarkMode={setIconDarkMode}
          />
        </div>
      </section>

      {/* 6. Multi-device native adaptation (iPhone · iPad · Mac) */}
      <section data-theme="dark" className="devices-band relative overflow-x-clip" id="devices" aria-labelledby="devices-title">
        <div className="glass-grid-dark opacity-70" aria-hidden="true" />
        <div className="devices-ambient" aria-hidden="true" />
        <div className="shell devices relative z-10">
          <div className="devices-copy">
            <p className="kicker">{home.devicesKicker}</p>
            <h2 id="devices-title">{home.devicesTitle}</h2>
            <p>{home.devicesBody}</p>
            <p className="store-help">{home.devicesStoreHelp}</p>
          </div>
          <figure className="device-gallery reveal-target">
            <img
              className="device-mac"
              src={`/assets/screens/${screenLang}/mac.webp`}
              width={1440}
              height={900}
              alt={home.deviceMacAlt}
              loading="lazy"
            />
            <img
              className="device-ipad"
              src={`/assets/screens/${screenLang}/ipad.webp`}
              width={960}
              height={1280}
              alt={home.deviceIpadAlt}
              loading="lazy"
            />
            <img
              className="device-iphone"
              src={`/assets/screens/${screenLang}/review-home.webp`}
              width={660}
              height={1434}
              alt={home.deviceIphoneAlt}
              loading="lazy"
            />
            <figcaption>{home.devicesCaption}</figcaption>
          </figure>
        </div>
      </section>

      {/* 7. Free-first Philosophy & Calm Optional Pro */}
      <section data-theme="dark" className="plans-band relative overflow-x-clip" id="pro" aria-labelledby="pro-title">
        <div className="glass-grid-dark" aria-hidden="true" />
        <div className="plans-ambient" aria-hidden="true" />
        <div aria-hidden="true" className="glass-orb-clay absolute top-[22%] left-[10%] h-72 w-96 rounded-full" />
        <div aria-hidden="true" className="glass-orb-blue absolute right-[8%] bottom-[12%] h-64 w-80 rounded-full" />
        <div className="shell plans relative z-10">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <p className="kicker mb-0">{home.plansKicker}</p>
            <span
              className="rounded-full px-3 py-0.5 text-[11px] font-bold"
              style={{ backgroundColor: activeTheme.darkAccent, color: activeTheme.darkOnAccent }}
            >
              {home.freeFirstBadge}
            </span>
          </div>
          <h2 id="pro-title">{home.plansTitle}</h2>
          <p className="section-intro">{home.plansIntro}</p>

          <div className="mb-8 grid gap-4 md:grid-cols-3">
            {home.freeFirstCards.map((item) => (
              <GlassCard key={item.title} tint={0.46} blur={4} className="h-full rounded-[20px] p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <div>
                    <h3 className="text-[16px] font-bold text-[var(--ink)]">{item.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--muted)]">{item.body}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          <GlassCard tint={0.52} blur={5} className="reveal-target overflow-hidden rounded-[24px] p-2 sm:p-4">
            <div className="overflow-x-auto">
              <table>
                <caption className="sr-only">{home.plansTableCaption}</caption>
                <thead>
                  <tr>
                    <th scope="col">{home.plansHeaders[0]}</th>
                    <th scope="col">{home.plansHeaders[1]}</th>
                    <th scope="col">{home.plansHeaders[2]}</th>
                  </tr>
                </thead>
                <tbody>
                  {home.plansRows.map(([feature, free, pro]) => (
                    <tr key={feature}>
                      <th scope="row">{feature}</th>
                      <td>{free}</td>
                      <td>{pro}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>

          <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="billing-title mt-0">{home.billingTitle}</h3>
              <p className="billing-intro">{home.billingIntro}</p>
            </div>

            <GlassTabs
              aria-label={home.billingTitle}
              value={selectedPlan}
              onValueChange={(val) => setSelectedPlan(val as 'monthly' | 'annual' | 'lifetime')}
              size="md"
              highlightClassName="bg-white/15"
              className="border border-white/10 bg-white/[0.06]"
              options={home.billingOptions.map((opt) => ({
                value: opt.id,
                label: opt.name,
              }))}
            />
          </div>

          <div className="billing reveal-target mt-4">
            {home.billingOptions.map((opt) => {
              const isSelected = opt.id === selectedPlan
              return (
                <GlassCard
                  key={opt.id}
                  tint={isSelected ? 0.44 : 0.56}
                  blur={4}
                  onClick={() => setSelectedPlan(opt.id)}
                  className={`h-full cursor-pointer rounded-[20px] p-5 transition-colors ${
                    isSelected ? 'ring-1 ring-[var(--accent)]' : ''
                  }`}
                >
                  <article>
                    <h4>{opt.name}</h4>
                    <p className="plan-price">
                      <strong>{opt.price}</strong>
                      <span>{opt.period}</span>
                    </p>
                    <p>{opt.note}</p>
                  </article>
                </GlassCard>
              )
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="fine-print mt-0">
              {home.billingFinePrintBefore}
              <a
                href={buildPath(locale, 'terms', mode)}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate('terms')
                }}
              >
                {home.billingFinePrintLink}
              </a>
              {home.billingFinePrintAfter}
            </p>

            <GlassButton
              asChild
              data-glass-accent=""
              material="tinted"
              size="md"
              icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
              style={{ backgroundColor: activeTheme.darkAccent, color: activeTheme.darkOnAccent }}
              className="no-underline hover:no-underline"
            >
              <a
                href={getAppStoreUrl(locale, 'ios')}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => handleAppStoreClick(e, locale, 'ios')}
              >
                {`${activePlan.name} · ${activePlan.price}${activePlan.period}`}
              </a>
            </GlassButton>
          </div>
        </div>
      </section>

      {/* 8. FAQ Accordion */}
      <section className="review-content relative overflow-x-clip py-16 sm:py-20" id="faq" aria-labelledby="faq-title">
        <div className="glass-grid-paper opacity-65" aria-hidden="true" />
        <div className="shell relative z-10 max-w-[920px]">
          <p className="kicker">{home.faq.kicker}</p>
          <h2 id="faq-title">{home.faq.title}</h2>
          <p className="mt-3 text-[15px] text-[var(--muted)]">{home.faq.subtitle}</p>

          <div className="mt-8">
            <GlassAccordion variant="tiles" tempo="quick" defaultValue={[home.faq.items[0]?.id]}>
              {home.faq.items.map((item) => (
                <GlassAccordionItem key={item.id} value={item.id}>
                  <GlassAccordionTrigger className="text-left text-[15px] font-semibold text-[var(--ink)] sm:text-[16px]">
                    {item.question}
                  </GlassAccordionTrigger>
                  <GlassAccordionContent className="text-[14px] leading-relaxed text-[var(--muted)]">
                    {item.answer}
                  </GlassAccordionContent>
                </GlassAccordionItem>
              ))}
            </GlassAccordion>
          </div>
        </div>
      </section>
    </main>
  )
}
