import { Mail } from 'lucide-react'

import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { APPLE_EULA_URL, SUPPORT_EMAIL, type LanguageMode, type Locale, type LocaleContent, type PageKind } from '@/data/locales'
import { buildPath } from '@/lib/router'

interface InfoPageProps {
  content: LocaleContent
  locale: Locale
  mode: LanguageMode
  page: Exclude<PageKind, 'home'>
  onNavigate: (page: PageKind) => void
}

export function InfoPage({ content, locale, mode, page, onNavigate }: InfoPageProps) {
  return (
    <main id="main" data-theme="dark" className="info-band relative overflow-hidden py-14 sm:py-20">
      <div className="glass-grid-dark" aria-hidden="true" />
      <div className="hero-ambient" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="glass-orb-clay absolute top-[14%] right-[14%] h-64 w-80 rounded-full"
      />
      <div
        aria-hidden="true"
        className="glass-orb-blue absolute bottom-[12%] left-[12%] h-60 w-72 rounded-full"
      />
      <div className="shell relative z-10">
        <GlassCard tint={0.54} blur={5} className="mx-auto max-w-[820px] rounded-[28px] p-6 sm:p-10">
          {page === 'support' && (
            <article className="info-document">
              <p className="kicker">{content.support.eyebrow}</p>
              <h1>{content.support.heading}</h1>
              <p className="info-lead">{content.support.lead}</p>

              <GlassCard tint={0.44} blur={4} className="my-8 rounded-[22px] p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-medium text-[var(--muted)]">{content.support.emailLabel}</span>
                    <strong className="text-[22px] font-bold tracking-tight text-[var(--accent)]">
                      {SUPPORT_EMAIL}
                    </strong>
                    <small className="text-[13px] text-[var(--muted)]">{content.support.emailNote}</small>
                  </div>
                  <GlassButton
                    asChild
                    data-glass-accent=""
                    material="tinted"
                    size="md"
                    icon={<Mail className="size-4" aria-hidden="true" />}
                    className="bg-[#e9c5a6] text-[#201d19] no-underline hover:no-underline"
                  >
                    <a href={`mailto:${SUPPORT_EMAIL}`}>{content.support.emailLabel}</a>
                  </GlassButton>
                </div>
              </GlassCard>

              <section className="mt-8">
                <h2>{content.support.purchasesHeading}</h2>
                <p>{content.support.purchasesBody}</p>
              </section>
              <section className="mt-7">
                <h2>{content.support.privacyHeading}</h2>
                <p>
                  <a
                    href={buildPath(locale, 'privacy', mode)}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate('privacy')
                    }}
                  >
                    {content.support.privacyLinkText}
                  </a>
                  {content.support.privacyAfter}
                </p>
              </section>
            </article>
          )}

          {page === 'privacy' && (
            <article className="info-document">
              <p className="kicker">{content.privacy.eyebrow}</p>
              <h1>{content.privacy.heading}</h1>
              <p className="info-lead">{content.privacy.lead}</p>

              {content.privacy.sections.map((section) => (
                <section key={section.heading} className="mt-7">
                  <h2>{section.heading}</h2>
                  <p>{section.body}</p>
                </section>
              ))}

              <section className="mt-7">
                <h2>{content.privacy.contactHeading}</h2>
                <p>
                  {content.privacy.contactBefore}
                  <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
                  {content.privacy.contactAfter}
                </p>
              </section>
            </article>
          )}

          {page === 'terms' && (
            <article className="info-document">
              <p className="kicker">{content.terms.eyebrow}</p>
              <h1>{content.terms.heading}</h1>
              <p className="info-lead">{content.terms.lead}</p>

              <section className="mt-7">
                <h2>{content.terms.licenseHeading}</h2>
                <p>
                  {content.terms.licenseBefore}
                  <a href={APPLE_EULA_URL} target="_blank" rel="noreferrer">
                    {content.terms.licenseLinkText}
                  </a>
                  {content.terms.licenseAfter}
                </p>
              </section>

              <section className="mt-7">
                <h2>{content.terms.subsHeading}</h2>
                {content.terms.subsParagraphs.map((paragraph, i) => (
                  <p key={i} className={i > 0 ? 'mt-3' : undefined}>
                    {paragraph}
                  </p>
                ))}
              </section>

              <section className="mt-7">
                <h2>{content.terms.restoreHeading}</h2>
                <p>{content.terms.restoreBody}</p>
              </section>

              <section className="mt-7">
                <h2>{content.terms.privacySupportHeading}</h2>
                <p>
                  {content.terms.privacySupportBefore}
                  <a
                    href={buildPath(locale, 'privacy', mode)}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate('privacy')
                    }}
                  >
                    {content.terms.privacyLinkText}
                  </a>
                  {content.terms.privacySupportMiddle}
                  <a
                    href={buildPath(locale, 'support', mode)}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate('support')
                    }}
                  >
                    {content.terms.supportLinkText}
                  </a>
                  {content.terms.privacySupportAfter}
                </p>
              </section>
            </article>
          )}
        </GlassCard>
      </div>
    </main>
  )
}
