import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDownToLine, Clock, Code2, Crown, Layers, Sparkles } from 'lucide-react'

import { GlassButton, GlassCard, GlassTabs, followGlass } from '@/components/liquid-glass'
import type { Locale, LocaleContent } from '@/data/locales'

export interface CatalogLocalizedText {
  en: string
  'zh-Hans': string
  'zh-Hant'?: string
  ja?: string
  ko?: string
  de?: string
  id?: string
  vi?: string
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
    {
      id: 'curiosity_mind',
      title: {
        en: 'Curiosity & Mind',
        'zh-Hans': '好奇与思维',
        'zh-Hant': '好奇與思維',
        ja: '好奇心と思考',
        ko: '호기심과 사고',
        de: 'Neugier & Geist',
        id: 'Rasa Ingin Tahu & Pikiran',
        vi: 'Tò Mò & Tư Duy',
      },
    },
    {
      id: 'languages_real_life',
      title: {
        en: 'Real-Life Languages',
        'zh-Hans': '地道外语',
        'zh-Hant': '道地外語',
        ja: '生きた外国語',
        ko: '실전 외국어',
        de: 'Alltagssprachen',
        id: 'Bahasa Sehari-hari',
        vi: 'Ngoại Ngữ Thực Tế',
      },
    },
    {
      id: 'culture_art',
      title: {
        en: 'Art & Culture',
        'zh-Hans': '美学与人文',
        'zh-Hant': '美學與人文',
        ja: 'アートと教養',
        ko: '예술과 인문',
        de: 'Kunst & Kultur',
        id: 'Seni & Budaya',
        vi: 'Nghệ Thuật & Văn Hóa',
      },
    },
  ],
  packs: [
    {
      pack_id: 'curiosity-psychology-effects',
      version: 1,
      category: 'curiosity_mind',
      download_url: 'https://classloop.xindexin.top/packs/curiosity-psychology-effects-v1.clpack',
      sha256: '3e5881da23402b8248b38c4887008031b3ccfe784bfb86b18f2aea98009b48c5',
      size_bytes: 19429,
      card_count: 40,
      estimated_daily_minutes: 3,
      is_pro: false,
      title: {
        en: '40 Mind-Bending Psychology Effects',
        'zh-Hans': '40 个超有趣的心理学效应',
        'zh-Hant': '40 個超有趣的心理學效應',
        ja: '面白い心理学効果 40 選',
        ko: '흥미로운 심리학 효과 40선',
        de: '40 verblüffende Psychologie-Effekte',
        id: '40 Efek Psikologi yang Menarik',
        vi: '40 Hiệu Ứng Tâm Lý Thú Vị',
      },
      subtitle: {
        en: 'Everyday brain quirks explained playfully in 3 min a day.',
        'zh-Hans': '每天 3 分钟，看懂生活中的认知彩蛋与心理直觉',
        'zh-Hant': '每天 3 分鐘，看懂生活中的認知彩蛋與心理直覺',
        ja: '1日3分で日常の認知バイアスと心のクセを楽しく理解',
        ko: '하루 3분, 일상 속 인지 편향과 심리 직관을 가볍게 이해하기',
        de: 'Alltägliche Denkfehler spielerisch in 3 Minuten pro Tag verstehen.',
        id: 'Pahami bias kognitif sehari-hari dengan santai dalam 3 menit/hari.',
        vi: 'Hiểu những thiên kiến nhận thức hằng ngày chỉ với 3 phút mỗi ngày.',
      },
    },
    {
      pack_id: 'curiosity-cosmos-facts',
      version: 1,
      category: 'curiosity_mind',
      download_url: 'https://classloop.xindexin.top/packs/curiosity-cosmos-facts-v1.clpack',
      sha256: '33d63868702c625384ff652ab59c596a487159de58bd7d3b928962b762f1e237',
      size_bytes: 15153,
      card_count: 30,
      estimated_daily_minutes: 3,
      is_pro: false,
      title: {
        en: '30 Cosmic & Astronomy Wonders',
        'zh-Hans': '30 个宇宙与天文冷知识',
        'zh-Hant': '30 個宇宙與天文冷知識',
        ja: '宇宙と天文のトリビア 30 選',
        ko: '우주와 천문학 상식 30선',
        de: '30 Wunder aus Kosmos & Astronomie',
        id: '30 Fakta Menarik Kosmos & Astronomi',
        vi: '30 Kỳ Quan Vũ Trụ & Thiên Văn',
      },
      subtitle: {
        en: 'Black holes, neutron stars & weird planetary physics.',
        'zh-Hans': '黑洞、中子星与太阳系里的奇妙物理常识',
        'zh-Hant': '黑洞、中子星與太陽系裡的奇妙物理常識',
        ja: 'ブラックホール・中性子星・太陽系のふしぎな物理',
        ko: '블랙홀, 중성자별, 태양계의 신비로운 물리 이야기',
        de: 'Schwarze Löcher, Neutronensterne & verblüffende Planetenphysik.',
        id: 'Lubang hitam, bintang neutron & fisika planet yang menakjubkan.',
        vi: 'Hố đen, sao neutron và vật lý hành tinh kỳ thú.',
      },
    },
    {
      pack_id: 'lang-everyday-english-50',
      version: 1,
      category: 'languages_real_life',
      download_url: 'https://classloop.xindexin.top/packs/lang-everyday-english-50-v1.clpack',
      sha256: 'dc931e135b4c09291f60ecd30faa527f83e23437eebdb233c207dbf018a6ee7f',
      size_bytes: 18716,
      card_count: 50,
      estimated_daily_minutes: 3,
      is_pro: false,
      title: {
        en: '50 Real-Life Everyday English Expressions',
        'zh-Hans': '日常高频地道英语表达 50 句',
        'zh-Hant': '日常高頻道地英語表達 50 句',
        ja: 'ネイティブが使う日常英語フレーズ 50',
        ko: '원어민이 자주 쓰는 일상 영어 표현 50',
        de: '50 authentische englische Alltagsausdrücke',
        id: '50 Ungkapan Bahasa Inggris Sehari-hari',
        vi: '50 Cách Diễn Đạt Tiếng Anh Đời Thường',
      },
      subtitle: {
        en: 'Natural phrases native speakers actually use—not textbook lines.',
        'zh-Hans': '摆脱教科书味，每天 3 分钟记住母语者真正在说的地道表达',
        'zh-Hant': '擺脫教科書味，每天 3 分鐘記住母語者真正在說的道地表達',
        ja: '教科書には載っていない自然な英語表現を1日3分で習得',
        ko: '교과서 대신 실제 회화에서 통하는 자연스러운 표현',
        de: 'Natürliche Redewendungen statt steifem Schulbuch-Englisch.',
        id: 'Frasa alami yang benar-benar dipakai penutur asli, bukan buku teks.',
        vi: 'Cụm từ tự nhiên người bản xứ dùng hằng ngày, không khô khan sách vở.',
      },
    },
    {
      pack_id: 'culture-art-movements-25',
      version: 1,
      category: 'culture_art',
      download_url: 'https://classloop.xindexin.top/packs/culture-art-movements-25-v1.clpack',
      sha256: 'a5c04a7e60d1d0d49af2b1b2d5314ccaa13ea339194c23a6baa4636e0fb890a5',
      size_bytes: 13763,
      card_count: 25,
      estimated_daily_minutes: 3,
      is_pro: true,
      title: {
        en: '25 Iconic Artworks & Movements',
        'zh-Hans': '名画与艺术流派速览 25 讲',
        'zh-Hant': '名畫與藝術流派速覽 25 講',
        ja: '名画と美術様式 25 の物語',
        ko: '명화와 미술 사조 25선',
        de: '25 ikonische Kunstwerke & Epochen',
        id: '25 Karya Seni & Aliran Ikonis',
        vi: '25 Kiệt Tác & Trường Phái Hội Họa',
      },
      subtitle: {
        en: 'Recognize masterpieces, movements & hidden studio stories.',
        'zh-Hans': '快速认出经典名画、艺术流派与画布背后的隐秘彩蛋',
        'zh-Hant': '快速認出經典名畫、藝術流派與畫布背後的隱秘彩蛋',
        ja: '名画・流派・アトリエの裏話をサクッと見分ける',
        ko: '대표작과 미술 사조, 캔버스 뒤 숨은 이야기를 한눈에',
        de: 'Meisterwerke, Stilrichtungen und verborgene Geschichten erkennen.',
        id: 'Kenali mahakarya, aliran seni & kisah menarik di balik kanvas.',
        vi: 'Nhận diện kiệt tác, trường phái và câu chuyện ẩn sau khung tranh.',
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
  if (locale === 'zh-CN') return text['zh-Hans'] ?? text.en
  if (locale === 'zh-Hant') return text['zh-Hant'] ?? text['zh-Hans'] ?? text.en
  return text[locale] ?? text.en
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
