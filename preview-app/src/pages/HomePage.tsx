import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

import { GlassButton, GlassCard, GlassTabs, followGlass } from '@/components/liquid-glass'
import { MemoryCurveCanvas } from '@/components/MemoryCurveCanvas'
import { APP_STORE_MAC_URL, APP_STORE_URL, type LanguageMode, type Locale, type LocaleContent, type PageKind } from '@/data/locales'
import { buildPath } from '@/lib/router'

interface HomePageProps {
  content: LocaleContent
  locale: Locale
  mode: LanguageMode
  onNavigate: (page: PageKind, hash?: string) => void
}

export function HomePage({ content, locale, mode, onNavigate }: HomePageProps) {
  const { home } = content
  const mainRef = useRef<HTMLElement>(null)
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual' | 'lifetime'>('annual')
  const [prefersDark, setPrefersDark] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)').matches : false,
  )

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
  }, [locale])

  const activePlan = home.billingOptions.find((o) => o.id === selectedPlan) ?? home.billingOptions[1]

  return (
    <main ref={mainRef} id="main">
      {/* Hero section with enriched warm charcoal + Classic Clay & Clear Blue backdrop so WebGL2 glass refraction shines */}
      <section data-theme="dark" className="hero-band relative overflow-hidden" aria-labelledby="hero-title">
        <div className="glass-grid-dark" aria-hidden="true" />
        <div className="hero-ambient" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="glass-orb-clay absolute top-[48%] left-[15%] h-56 w-80 rounded-full"
        />
        <div
          aria-hidden="true"
          className="glass-orb-blue absolute top-[54%] left-[31%] h-48 w-68 rounded-full"
        />
        <div className="shell hero relative z-10">
          <div className="hero-copy">
            <p className="kicker">{home.kicker}</p>
            <h1 id="hero-title">
              {home.h1Line1}
              <br />
              <em>{home.h1Line2}</em>
            </h1>
            <p className="intro">{home.intro}</p>

            <div className="hero-actions mt-7 flex flex-wrap items-center gap-2" id="download" role="group" aria-label={home.downloadGroupAria}>
              <GlassButton
                asChild
                data-glass-accent=""
                material="tinted"
                size="lg"
                icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
                className="bg-[#e9c5a6] text-[#201d19] no-underline hover:no-underline"
              >
                <a href={APP_STORE_URL} target="_blank" rel="noreferrer">
                  {home.downloadIos}
                </a>
              </GlassButton>
              <GlassButton
                asChild
                material="clear"
                tint={0.26}
                size="lg"
                icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
                className="no-underline hover:no-underline"
              >
                <a href={APP_STORE_MAC_URL} target="_blank" rel="noreferrer">
                  {home.downloadMac}
                </a>
              </GlassButton>
            </div>
          </div>

          <figure className="hero-visual">
            <div className="hero-stage">
              <div className="stage-line" aria-hidden="true" />
              <img
                className="hero-home"
                src="/assets/review-english.webp"
                width={560}
                height={1218}
                alt={home.heroHomeAlt}
                loading="eager"
              />
              <img
                className="hero-card"
                src="/assets/review-card.webp"
                width={650}
                height={1413}
                alt={home.heroCardAlt}
                loading="eager"
              />
            </div>
            <figcaption>{home.heroCaption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Warm paper / charcoal review & features content */}
      <div data-theme={prefersDark ? 'dark' : 'light'} className="review-content relative" id="features">
        <section className="curve-band relative overflow-hidden" id="review" aria-labelledby="review-title">
          <div className="glass-grid-paper" aria-hidden="true" />
          <div className="curve-ambient" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="glass-orb-clay absolute top-[14%] right-[8%] h-64 w-80 rounded-full"
          />
          <div className="shell curve-layout relative z-10">
            <div>
              <p className="kicker">{home.curveKicker}</p>
              <h2 id="review-title">
                {home.curveTitleLine1}
                <br />
                {home.curveTitleLine2}
              </h2>
              <p>{home.curveBody}</p>
            </div>

            <GlassCard
              data-theme="dark"
              material="clear"
              tint={0.76}
              blur={6}
              optics={{
                tintColor: '#27221d',
                borderColor: '#e9c5a6',
                borderAlpha: 0.32,
                dark: {
                  tintColor: '#27221d',
                  tint: 0.76,
                  borderColor: '#e9c5a6',
                  borderAlpha: 0.32,
                },
              }}
              className="curve-card reveal-target rounded-[24px] p-5 !text-[#f6f2ea] sm:px-6"
            >
              <figure className="m-0">
                <div className="chart-head">
                  <span>{home.chartHeadLeft}</span>
                  <span>{home.chartHeadRight}</span>
                </div>
                <MemoryCurveCanvas
                  lang={locale}
                  reviewLabel={home.chartReviewLabel}
                  ariaLabel={home.chartCanvasAria}
                />
                <div className="chart-time">
                  {home.chartTime} <span aria-hidden="true">→</span>
                </div>
                <figcaption>{home.chartCaption}</figcaption>
              </figure>
            </GlassCard>
          </div>
        </section>

        <section className="relative overflow-hidden" aria-labelledby="workflow-title">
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

            <GlassCard tint={prefersDark ? 0.56 : 0.72} blur={4} className="review-screens reveal-target rounded-[26px] p-4 sm:p-8">
              <figure className="m-0">
                <div className="review-screen-pair">
                  <img
                    src="/assets/review-english.webp"
                    width={560}
                    height={1218}
                    alt={home.reviewEnglishAlt}
                    loading="lazy"
                  />
                  <img
                    src="/assets/review-card.webp"
                    width={650}
                    height={1413}
                    alt={home.reviewCardAlt}
                    loading="lazy"
                  />
                </div>
                <figcaption>{home.reviewCaption}</figcaption>
              </figure>
            </GlassCard>
          </div>
        </section>

        <section className="tools-band relative overflow-hidden" aria-labelledby="tools-title">
          <div className="glass-grid-paper opacity-75" aria-hidden="true" />
          <div className="tools-ambient" aria-hidden="true" />
          <div className="shell relative z-10">
            <h2 id="tools-title">{home.toolsTitle}</h2>
            <div className="tools-grid">
              {home.tools.map((tool) => (
                <GlassCard
                  key={tool.title}
                  tint={prefersDark ? 0.56 : 0.76}
                  blur={4}
                  className="tool-card overflow-hidden rounded-[22px] p-0"
                >
                  <article className="flex h-full flex-col">
                    <figure className={`feature-media ${tool.mediaClass ?? ''}`}>
                      <img
                        src={tool.image}
                        width={tool.width}
                        height={tool.height}
                        alt={tool.alt}
                        loading="lazy"
                      />
                      {tool.caption && <figcaption>{tool.caption}</figcaption>}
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

      {/* Plans & Pro section on dark charcoal with warm Classic Clay & Clear Blue glow behind frosted glass panels */}
      <section data-theme="dark" className="plans-band relative overflow-hidden" id="pro" aria-labelledby="pro-title">
        <div className="glass-grid-dark" aria-hidden="true" />
        <div className="plans-ambient" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="glass-orb-clay absolute top-[22%] left-[10%] h-72 w-96 rounded-full"
        />
        <div
          aria-hidden="true"
          className="glass-orb-blue absolute right-[8%] bottom-[12%] h-64 w-80 rounded-full"
        />
        <div className="shell plans relative z-10">
          <p className="kicker">{home.plansKicker}</p>
          <h2 id="pro-title">{home.plansTitle}</h2>
          <p className="section-intro">{home.plansIntro}</p>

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
              onValueChange={setSelectedPlan}
              size="md"
              highlightClassName="bg-[#e9c5a6]/25"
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
                  className={`cursor-pointer rounded-[20px] p-5 transition-colors ${
                    isSelected ? 'ring-1 ring-[#e9c5a6]/75' : ''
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
              className="bg-[#e9c5a6] text-[#201d19] no-underline hover:no-underline"
            >
              <a href={APP_STORE_URL} target="_blank" rel="noreferrer">
                {`${activePlan.name} · ${activePlan.price}${activePlan.period}`}
              </a>
            </GlassButton>
          </div>
        </div>
      </section>

      {/* Devices band */}
      <section data-theme="dark" className="devices-band relative overflow-hidden" id="devices" aria-labelledby="devices-title">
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
              src="/assets/mac.webp"
              width={1500}
              height={938}
              alt={home.deviceMacAlt}
              loading="lazy"
            />
            <img
              className="device-ipad"
              src="/assets/ipad.webp"
              width={900}
              height={1200}
              alt={home.deviceIpadAlt}
              loading="lazy"
            />
            <figcaption>{home.devicesCaption}</figcaption>
          </figure>
        </div>
      </section>
    </main>
  )
}
