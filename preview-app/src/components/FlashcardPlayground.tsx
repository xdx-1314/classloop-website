import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Eye, RotateCcw, Sparkles } from 'lucide-react'

import { GlassButton, GlassCard, GlassSwap, followGlass } from '@/components/liquid-glass'
import type { Locale, LocaleContent } from '@/data/locales'

interface FlashcardPlaygroundProps {
  content: LocaleContent
  locale: Locale
  targetRetention: number
  accentHex: string
  onAccentHex: string
}

const MINUTE_UNIT: Record<Locale, string> = {
  'zh-CN': ' 分钟',
  'zh-Hant': ' 分鐘',
  en: ' min',
  ja: '分',
  ko: '분',
  de: ' Min.',
  id: ' mnt',
  vi: ' phút',
}

const DAY_UNIT: Record<Locale, string> = {
  'zh-CN': ' 天',
  'zh-Hant': ' 天',
  en: 'd',
  ja: '日',
  ko: '일',
  de: ' T.',
  id: ' hr',
  vi: ' ngày',
}

function formatInterval(
  ratingId: 'again' | 'hard' | 'good' | 'easy',
  retention: number,
  locale: Locale,
): string {
  // Higher retention yields tighter FSRS intervals; lower retention stretches them
  const scale = 1.35 - ((Math.min(97, Math.max(80, retention)) - 80) / 17) * 0.55
  if (ratingId === 'again') {
    return `1${MINUTE_UNIT[locale]}`
  }
  if (ratingId === 'hard') {
    const mins = Math.max(6, Math.round(10 * scale))
    return `${mins}${MINUTE_UNIT[locale]}`
  }
  if (ratingId === 'good') {
    const days = Math.max(2, Math.round(4 * scale))
    return `${days}${DAY_UNIT[locale]}`
  }
  const days = Math.max(5, Math.round(9 * scale))
  return `${days}${DAY_UNIT[locale]}`
}

export function FlashcardPlayground({
  content,
  locale,
  targetRetention,
  accentHex,
  onAccentHex,
}: FlashcardPlaygroundProps) {
  const { playground } = content.home
  const containerRef = useRef<HTMLDivElement>(null)
  const [cardIndex, setCardIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    setCardIndex(0)
    setRevealed(false)
    setCompleted(false)
  }, [locale])

  useEffect(() => {
    if (containerRef.current) {
      followGlass(containerRef.current)
    }
  }, [cardIndex, revealed, completed, locale])

  const cards = playground.cards
  const currentCard = cards[cardIndex] ?? cards[0]

  const handleRate = () => {
    if (cardIndex + 1 >= cards.length) {
      setCompleted(true)
    } else {
      setRevealed(false)
      setCardIndex((prev) => prev + 1)
    }
  }

  const handleRestart = () => {
    setCardIndex(0)
    setRevealed(false)
    setCompleted(false)
  }

  return (
    <div ref={containerRef} className="flashcard-playground-wrap">
      <GlassCard tint={0.62} blur={5} className="flashcard-stage-card rounded-[26px] p-5 sm:p-7">
        {completed ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center gap-4 text-center">
            <div
              className="flex size-14 items-center justify-center rounded-full"
              style={{ backgroundColor: accentHex, color: onAccentHex }}
            >
              <CheckCircle2 className="size-7" aria-hidden="true" />
            </div>
            <h3 className="text-[22px] font-bold tracking-tight text-[var(--ink)]">{playground.doneTitle}</h3>
            <p className="max-w-md text-[14px] leading-relaxed text-[var(--muted)]">{playground.doneBody}</p>
            <GlassButton
              type="button"
              data-glass-accent=""
              material="tinted"
              size="md"
              icon={<RotateCcw className="size-4" aria-hidden="true" />}
              style={{ backgroundColor: accentHex, color: onAccentHex }}
              onClick={handleRestart}
            >
              {playground.restartLabel}
            </GlassButton>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/15 px-3 py-1 text-[var(--ink)] dark:bg-white/10">
                <Sparkles className="size-3.5" style={{ color: accentHex }} aria-hidden="true" />
                <GlassSwap>{currentCard.tag}</GlassSwap>
              </span>
              <span className="tabular-nums text-[var(--muted)]">
                {`${playground.cardCounterLabel} · ${currentCard.deck}`}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setRevealed((prev) => !prev)}
              aria-expanded={revealed}
              className={`flashcard-surface group relative flex min-h-[198px] w-full cursor-pointer flex-col justify-between rounded-[20px] border p-5 text-left transition-all duration-300 ${
                revealed
                  ? 'flashcard-revealed border-white/25 bg-black/25 shadow-lg'
                  : 'border-white/15 bg-black/15 hover:border-white/25'
              }`}
            >
              <span className="text-[11px] font-bold tracking-wider uppercase" style={{ color: accentHex }}>
                {revealed ? playground.answerLabel : playground.promptLabel}
              </span>

              <div className="my-3 flex flex-col gap-2.5">
                <p className="text-[18px] leading-snug font-semibold text-[var(--ink)] sm:text-[20px]">
                  {revealed ? currentCard.answer : currentCard.question}
                </p>
                {revealed && (
                  <p className="border-t border-white/10 pt-2.5 text-[13px] text-[var(--muted)]">
                    {currentCard.question}
                  </p>
                )}
              </div>

              <span className="text-[12px] text-[var(--muted)]">
                {revealed ? currentCard.hint : playground.flipHint}
              </span>
            </button>

            {!revealed ? (
              <div className="flex items-center justify-between gap-3">
                <span className="text-[12px] text-[var(--muted)]">{playground.flipHint}</span>
                <GlassButton
                  type="button"
                  data-glass-accent=""
                  material="tinted"
                  size="md"
                  icon={<Eye className="size-4" aria-hidden="true" />}
                  style={{ backgroundColor: accentHex, color: onAccentHex }}
                  onClick={() => setRevealed(true)}
                >
                  {playground.revealButton}
                </GlassButton>
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                <p className="text-[12px] font-medium text-[var(--muted)]">{playground.ratePrompt}</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {playground.ratings.map((rating) => (
                    <GlassButton
                      key={rating.id}
                      type="button"
                      material="clear"
                      tint={0.34}
                      size="md"
                      onClick={handleRate}
                      className="h-auto w-full flex-col gap-0.5 py-2"
                    >
                      <span className="flex items-center gap-1.5 text-[13px] font-bold">
                        <span
                          className="inline-block size-2 rounded-full"
                          style={{ backgroundColor: rating.accent }}
                          aria-hidden="true"
                        />
                        {rating.label}
                      </span>
                      <span className="text-[11px] font-medium opacity-75 tabular-nums">
                        {formatInterval(rating.id, targetRetention, locale)}
                      </span>
                    </GlassButton>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </GlassCard>
    </div>
  )
}
