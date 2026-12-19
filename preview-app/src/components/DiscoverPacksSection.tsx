import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDownToLine, Clock, Code2, Crown, Layers, Sparkles } from 'lucide-react'

import { GlassButton, GlassCard, GlassTabs, followGlass } from '@/components/liquid-glass'
import type { Locale, LocaleContent } from '@/data/locales'

export interface CatalogLocalizedText {
  en: string
  'zh-Hans': string
  'zh-Hant'?: string
}

export interface CatalogCategory {
  id: string
  title: CatalogLocalizedText
}

export interface CatalogPack {
  pack_id: string
  version: number
  category: string
  download_url: string
  sha256: string
  size_bytes: number
  card_count: number
  estimated_daily_minutes: number
  is_pro: boolean
  title: CatalogLocalizedText
  subtitle: CatalogLocalizedText
}

interface PackCatalog {
  catalog_version: number
  updated_at: string
  categories: CatalogCategory[]
  packs: CatalogPack[]
}

const FALLBACK_CATALOG: PackCatalog = {
  catalog_version: 1,
  updated_at: '2026-12-19T16:00:00Z',
  categories: [
    { id: 'curiosity_mind', title: { en: 'Curiosity & Mind', 'zh-Hans': '好奇与思维', 'zh-Hant': '好奇與思維' } },
    { id: 'languages_real_life', title: { en: 'Real-Life Languages', 'zh-Hans': '地道外语', 'zh-Hant': '道地外語' } },
    { id: 'culture_art', title: { en: 'Art & Culture', 'zh-Hans': '美学与人文', 'zh-Hant': '美學與人文' } },
  ],
  packs: [
    {
      pack_id: 'curiosity-psychology-effects',
      version: 1,
      category: 'curiosity_mind',
      download_url: 'https://classloop.xindexin.top/packs/curiosity-psychology-effects-v1.clpack',
      sha256: 'bf1eb0082fdb20af2e089fdc06150da99e8ac1d657688588fcace32734c80477',
      size_bytes: 18990,
      card_count: 40,
      estimated_daily_minutes: 3,
      is_pro: false,
      title: {
        en: '40 Mind-Bending Psychology Effects',
        'zh-Hans': '40 个超有趣的心理学效应',
        'zh-Hant': '40 個超有趣的心理學效應',
      },
      subtitle: {
        en: 'Everyday brain quirks explained playfully in 3 min a day.',
        'zh-Hans': '每天 3 分钟，看懂生活中的认知彩蛋与心理直觉',
        'zh-Hant': '每天 3 分鐘，看懂生活中的認知彩蛋與心理直覺',
      },
    },
    {
      pack_id: 'curiosity-cosmos-facts',
      version: 1,
      category: 'curiosity_mind',
      download_url: 'https://classloop.xindexin.top/packs/curiosity-cosmos-facts-v1.clpack',
      sha256: '3d0bfec05774a84f9b159021358ad4e0fb43a38065249b579c04e57323b543a5',
      size_bytes: 14750,
      card_count: 30,
      estimated_daily_minutes: 3,
      is_pro: false,
      title: {
        en: '30 Cosmic & Astronomy Wonders',
        'zh-Hans': '30 个宇宙与天文冷知识',
        'zh-Hant': '30 個宇宙與天文冷知識',
      },
      subtitle: {
        en: 'Black holes, neutron stars & weird planetary physics.',
        'zh-Hans': '黑洞、中子星与太阳系里的奇妙物理常识',
        'zh-Hant': '黑洞、中子星與太陽系裡的奇妙物理常識',
      },
    },
    {
      pack_id: 'lang-everyday-english-50',
      version: 1,
      category: 'languages_real_life',
      download_url: 'https://classloop.xindexin.top/packs/lang-everyday-english-50-v1.clpack',
      sha256: 'f74dc952ebba1c367291524e2fc6494e3b8627d8a46ac684186e3c4a9e09e3a0',
      size_bytes: 18232,
      card_count: 50,
      estimated_daily_minutes: 3,
      is_pro: false,
      title: {
        en: '50 Real-Life Everyday English Expressions',
        'zh-Hans': '日常高频地道英语表达 50 句',
        'zh-Hant': '日常高頻道地英語表達 50 句',
      },
      subtitle: {
        en: 'Natural phrases native speakers actually use—not textbook lines.',
        'zh-Hans': '摆脱教科书味，每天 3 分钟记住母语者真正在说的地道表达',
        'zh-Hant': '擺脫教科書味，每天 3 分鐘記住母語者真正在說的道地表達',
      },
    },
    {
      pack_id: 'culture-art-movements-25',
      version: 1,
      category: 'culture_art',
      download_url: 'https://classloop.xindexin.top/packs/culture-art-movements-25-v1.clpack',
      sha256: '17de87d5e35441d85b56b869e5bbd7acd8d8f85cb62f43fbe614dd0c385afed2',
      size_bytes: 13349,
      card_count: 25,
      estimated_daily_minutes: 3,
      is_pro: true,
      title: {
        en: '25 Iconic Artworks & Movements',
        'zh-Hans': '名画与艺术流派速览 25 讲',
        'zh-Hant': '名畫與藝術流派速覽 25 講',
      },
      subtitle: {
        en: 'Recognize masterpieces, movements & hidden studio stories.',
        'zh-Hans': '快速认出经典名画、艺术流派与画布背后的隐秘彩蛋',
        'zh-Hant': '快速認出經典名畫、藝術流派與畫布背後的隱秘彩蛋',
      },
    },
  ],
}

const CATEGORY_GRADIENTS: Record<string, string> = {
  curiosity_mind: 'from-[#2f2347]/70 via-[#221c33]/60 to-[#18161a]/75',
  languages_real_life: 'from-[#163a31]/70 via-[#152823]/60 to-[#18161a]/75',
  culture_art: 'from-[#4f311f]/75 via-[#2c1e18]/65 to-[#18161a]/75',
  study_career: 'from-[#1d3452]/70 via-[#172335]/60 to-[#18161a]/75',
}

function pickLocalized(text: CatalogLocalizedText, locale: Locale): string {
  if (locale === 'en') return text.en
  if (locale === 'zh-Hant') return text['zh-Hant'] ?? text['zh-Hans'] ?? text.en
  return text['zh-Hans'] ?? text.en
}

function toLocalPackHref(pack: CatalogPack): string {
  const filename = `${pack.pack_id}-v${pack.version}.clpack`
  return `/packs/${filename}`
}

function formatKB(bytes: number): string {
  return `${Math.max(1, Math.round(bytes / 1024))} KB`
}

interface DiscoverPacksSectionProps {
  content: LocaleContent
  locale: Locale
  accentHex: string
  onAccentHex: string
}

export function DiscoverPacksSection({ content, locale, accentHex, onAccentHex }: DiscoverPacksSectionProps) {
  const { discoverPacks } = content.home
  const sectionRef = useRef<HTMLElement>(null)
  const [catalog, setCatalog] = useState<PackCatalog>(FALLBACK_CATALOG)
  const [activeCategory, setActiveCategory] = useState<string>('all')

  useEffect(() => {
    let cancelled = false
    fetch('/packs/catalog.json', { cache: 'no-cache' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: PackCatalog | null) => {
        if (!cancelled && data && Array.isArray(data.packs) && data.packs.length > 0) {
          setCatalog(data)
        }
      })
      .catch(() => {
        // Keep embedded M1 fallback catalog
      })
    return () => {
      cancelled = true
    }
  }, [])

  const categoryMap = useMemo(() => {
    const map = new Map<string, CatalogCategory>()
    for (const cat of catalog.categories) {
      map.set(cat.id, cat)
    }
    return map
  }, [catalog.categories])

  const filterOptions = useMemo(() => {
    const presentIds = new Set(catalog.packs.map((p) => p.category))
    const dynamicCats = catalog.categories
      .filter((c) => presentIds.has(c.id))
      .map((c) => ({ value: c.id, label: pickLocalized(c.title, locale) }))
    return [{ value: 'all', label: discoverPacks.allCategories }, ...dynamicCats]
  }, [catalog, locale, discoverPacks.allCategories])

  const visiblePacks = useMemo(() => {
    if (activeCategory === 'all') return catalog.packs
    return catalog.packs.filter((p) => p.category === activeCategory)
  }, [catalog.packs, activeCategory])

  useEffect(() => {
    if (sectionRef.current) {
      followGlass(sectionRef.current)
    }
  }, [activeCategory, locale, catalog])

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      className="plans-band relative overflow-x-clip border-b border-[var(--line)]"
      id="packs"
      aria-labelledby="packs-title"
    >
      <div className="glass-grid-dark opacity-80" aria-hidden="true" />
      <div aria-hidden="true" className="glass-orb-clay absolute top-[14%] left-[8%] h-72 w-96 rounded-full" />
      <div aria-hidden="true" className="glass-orb-blue absolute right-[10%] bottom-[12%] h-64 w-84 rounded-full" />

      <div className="shell plans relative z-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-[42em]">
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <p className="kicker mb-0">{discoverPacks.kicker}</p>
              <span
                className="rounded-full px-3 py-0.5 text-[11px] font-bold"
                style={{ backgroundColor: accentHex, color: onAccentHex }}
              >
                {discoverPacks.formatBadge}
              </span>
            </div>
            <h2 id="packs-title">{discoverPacks.title}</h2>
            <p className="section-intro mb-0">{discoverPacks.subtitle}</p>
          </div>

          <GlassButton
            asChild
            material="clear"
            tint={0.28}
            size="sm"
            icon={<Code2 className="size-3.5" aria-hidden="true" />}
            className="no-underline hover:no-underline"
          >
            <a href="/packs/catalog.json" target="_blank" rel="noreferrer">
              {discoverPacks.catalogLinkLabel}
            </a>
          </GlassButton>
        </div>

        <div className="mt-7 overflow-x-auto pb-1">
          <GlassTabs
            aria-label={discoverPacks.filterAria}
            value={activeCategory}
            onValueChange={setActiveCategory}
            size="sm"
            highlightClassName="bg-white/15"
            className="w-fit border border-white/10 bg-white/[0.06]"
            options={filterOptions}
          />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {visiblePacks.map((pack) => {
            const cat = categoryMap.get(pack.category)
            const catTitle = cat ? pickLocalized(cat.title, locale) : pack.category
            const grad = CATEGORY_GRADIENTS[pack.category] ?? CATEGORY_GRADIENTS.curiosity_mind
            return (
              <GlassCard
                key={pack.pack_id}
                tint={0.48}
                blur={5}
                className={`flex h-full flex-col justify-between rounded-[22px] bg-gradient-to-br p-5 sm:p-6 ${grad}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-0.5 font-medium text-[var(--ink)]">
                      <Sparkles className="size-3" style={{ color: accentHex }} aria-hidden="true" />
                      {catTitle}
                    </span>

                    {pack.is_pro ? (
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                        style={{ backgroundColor: accentHex, color: onAccentHex }}
                      >
                        <Crown className="size-3" aria-hidden="true" />
                        {discoverPacks.proBadge}
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full border border-emerald-400/35 bg-emerald-400/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">
                        {discoverPacks.freeBadge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-[20px] leading-snug font-bold tracking-tight text-[var(--ink)]">
                    {pickLocalized(pack.title, locale)}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--muted)]">
                    {pickLocalized(pack.subtitle, locale)}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap items-center gap-3 text-[12px] text-[var(--muted)] tabular-nums">
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--ink)]">
                      <Layers className="size-3.5 opacity-80" aria-hidden="true" />
                      {`${pack.card_count} ${discoverPacks.cardsUnit}`}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5 opacity-80" aria-hidden="true" />
                      {`${pack.estimated_daily_minutes} ${discoverPacks.minutesUnit}`}
                    </span>
                    <span className="opacity-75">{formatKB(pack.size_bytes)}</span>
                  </div>

                  <GlassButton
                    asChild
                    material="clear"
                    tint={0.3}
                    size="sm"
                    icon={<ArrowDownToLine className="size-3.5" aria-hidden="true" />}
                    className="no-underline hover:no-underline"
                  >
                    <a href={toLocalPackHref(pack)} download>
                      {discoverPacks.downloadPackLabel}
                    </a>
                  </GlassButton>
                </div>
              </GlassCard>
            )
          })}
        </div>

        <p className="mt-5 text-[12px] text-[var(--muted)]">{discoverPacks.licenseNote}</p>
      </div>
    </section>
  )
}
