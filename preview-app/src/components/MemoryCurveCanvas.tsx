import { useEffect, useRef } from 'react'

import type { Locale } from '@/data/locales'

interface MemoryCurveCanvasProps {
  lang: Locale
  reviewLabel: string
  ariaLabel: string
}

export function MemoryCurveCanvas({ lang, reviewLabel, ariaLabel }: MemoryCurveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const chart = canvasRef.current
    if (!chart) return
    const context = chart.getContext('2d')
    if (!context) return

    const drawCurve = () => {
      const palette = getComputedStyle(chart)
      const accent = palette.getPropertyValue('--accent').trim() || '#e9c5a6'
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

      context.strokeStyle = line
      context.lineWidth = 1.5
      for (const y of [34, 79, 124, 169, 212]) {
        context.beginPath()
        context.moveTo(12, y)
        context.lineTo(588, y)
        context.stroke()
      }

      context.strokeStyle = muted
      context.lineWidth = 2
      context.setLineDash([5, 7])
      context.beginPath()
      context.moveTo(16, 43)
      context.bezierCurveTo(75, 166, 146, 202, 586, 203)
      context.stroke()
      context.setLineDash([])

      const segments: {
        start: [number, number]
        control: [number, number, number, number]
        end: [number, number]
        reset?: number
      }[] = [
        { start: [16, 43], control: [52, 112, 76, 130], end: [121, 144], reset: 38 },
        { start: [121, 38], control: [161, 84, 202, 109], end: [273, 129], reset: 31 },
        { start: [273, 31], control: [334, 69, 399, 92], end: [484, 111], reset: 25 },
        { start: [484, 25], control: [510, 42, 550, 55], end: [586, 64] },
      ]

      context.strokeStyle = accent
      context.fillStyle = accent
      context.lineWidth = 3.5
      context.font = '20px system-ui, -apple-system, sans-serif'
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
          context.arc(x, y, 5, 0, Math.PI * 2)
          context.fill()
          context.fillText(reviewLabel, x, 190)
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
  }, [lang, reviewLabel])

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
