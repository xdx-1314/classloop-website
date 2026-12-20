import { useEffect, useRef } from 'react'

import type { Locale } from '@/data/locales'

interface MemoryCurveCanvasProps {
  lang: Locale
  reviewLabel: string
  ariaLabel: string
  targetRetention: number
  accentColor?: string
}

export function MemoryCurveCanvas({
  lang,
  reviewLabel,
  ariaLabel,
  targetRetention,
  accentColor,
}: MemoryCurveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const chart = canvasRef.current
    if (!chart) return
    const context = chart.getContext('2d')
    if (!context) return

    const drawCurve = () => {
      const palette = getComputedStyle(chart)
      const accent = accentColor || palette.getPropertyValue('--accent').trim() || '#e9c5a6'
      const muted = palette.getPropertyValue('--muted').trim() || '#ccc4b8'
      const line = palette.getPropertyValue('--chart-grid').trim() || '#4e4238'
      const pixelRatio = Math.max(1, window.devicePixelRatio || 1)
      const width = 600
      const height = 225

      chart.width = width * pixelRatio
      chart.height = height * pixelRatio
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      context.clearRect(0, 0, width, height)
      context.lineCap = 'round'

      // Background horizontal grid
      context.strokeStyle = line
      context.lineWidth = 1.25
      for (const y of [34, 79, 124, 169, 212]) {
        context.beginPath()
        context.moveTo(12, y)
        context.lineTo(588, y)
        context.stroke()
      }

      // Compute threshold Y coordinate from targetRetention (80..97%)
      // Top chart range (34..212) maps roughly 100% -> 28, 80% -> 148, 0% -> 212
      const clamped = Math.min(97, Math.max(80, targetRetention))
      const t = (clamped - 80) / 17 // 0 at 80%, 1 at 97%
      const thresholdY = 148 - t * 94 // 148 at 80%, 54 at 97%

      // Target retention horizontal guide line
      context.save()
      context.strokeStyle = accent
      context.globalAlpha = 0.45
      context.lineWidth = 1.5
      context.setLineDash([6, 6])
      context.beginPath()
      context.moveTo(12, thresholdY)
      context.lineTo(588, thresholdY)
      context.stroke()
      context.setLineDash([])
      context.globalAlpha = 1
      context.fillStyle = '#221e1a'
      const labelY = Math.max(20, thresholdY - 8)
      context.fillRect(14, labelY - 12, 36, 15)
      context.fillStyle = accent
      context.font = '700 12px system-ui, -apple-system, sans-serif'
      context.textAlign = 'left'
      context.fillText(`${clamped}%`, 16, labelY)
      context.restore()

      // Dashed unreviewed decay baseline
      context.strokeStyle = muted
      context.globalAlpha = 0.6
      context.lineWidth = 2
      context.setLineDash([5, 7])
      context.beginPath()
      context.moveTo(16, 40)
      context.bezierCurveTo(75, 162, 150, 200, 586, 203)
      context.stroke()
      context.setLineDash([])
      context.globalAlpha = 1

      // Dynamic FSRS-5 review points driven by targetRetention:
      // higher retention -> triggers reviews sooner (closer x) & higher floor
      const factor = 1.18 - t * 0.42 // 1.18 at 80%, 0.76 at 97%
      const x1 = Math.round(16 + 102 * factor)
      const x2 = Math.round(x1 + 150 * factor)
      const x3 = Math.min(542, Math.round(x2 + 195 * factor))

      const y1 = thresholdY
      const y2 = Math.max(thresholdY - 12, thresholdY * 0.9)
      const y3 = Math.max(thresholdY - 24, thresholdY * 0.8)

      const segments: {
        start: [number, number]
        control: [number, number, number, number]
        end: [number, number]
        reset?: number
      }[] = [
        {
          start: [16, 40],
          control: [16 + (x1 - 16) * 0.34, 40 + (y1 - 40) * 0.68, 16 + (x1 - 16) * 0.62, y1 - 8],
          end: [x1, y1],
          reset: 35,
        },
        {
          start: [x1, 35],
          control: [x1 + (x2 - x1) * 0.3, 35 + (y2 - 35) * 0.56, x1 + (x2 - x1) * 0.62, y2 - 12],
          end: [x2, y2],
          reset: 29,
        },
        {
          start: [x2, 29],
          control: [x2 + (x3 - x2) * 0.34, 29 + (y3 - 29) * 0.52, x2 + (x3 - x2) * 0.64, y3 - 12],
          end: [x3, y3],
          reset: 24,
        },
        {
          start: [x3, 24],
          control: [x3 + (586 - x3) * 0.35, 34, x3 + (586 - x3) * 0.7, 46 + (1 - t) * 26],
          end: [586, 52 + (1 - t) * 30],
        },
      ]

      context.strokeStyle = accent
      context.fillStyle = accent
      context.lineWidth = 3.25
      context.font = '600 13px system-ui, -apple-system, sans-serif'
      context.textAlign = 'center'

      for (const { start, control, end, reset } of segments) {
        context.beginPath()
        context.moveTo(...start)
        context.bezierCurveTo(...control, ...end)
        context.stroke()

        if (reset !== undefined) {
          const [x, y] = end
          context.setLineDash([4, 5])
          context.beginPath()
          context.moveTo(x, y)
          context.lineTo(x, reset)
          context.stroke()
          context.setLineDash([])
          context.beginPath()
          context.arc(x, y, 4.8, 0, Math.PI * 2)
          context.fill()
          context.fillText(reviewLabel, x, Math.min(204, y + 22))
        }
      }
    }

    drawCurve()
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', drawCurve)
    window.addEventListener('resize', drawCurve)
    return () => {
      mq.removeEventListener('change', drawCurve)
      window.removeEventListener('resize', drawCurve)
    }
  }, [lang, reviewLabel, targetRetention, accentColor])

  return (
    <canvas
      ref={canvasRef}
      id="memory-curve"
      width={600}
      height={225}
      role="img"
      aria-label={ariaLabel}
      className="mt-2 block h-auto w-full"
    />
  )
}
