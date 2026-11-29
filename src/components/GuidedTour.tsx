import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import type { TourStep } from './tourSteps'

interface GuidedTourProps {
  index: number
  steps: TourStep[]
  onPrevious: () => void
  onNext: () => void
  onClose: () => void
}

interface Spotlight {
  top: number
  left: number
  right: number
  bottom: number
  width: number
  height: number
}

export default function GuidedTour({ index, steps, onPrevious, onNext, onClose }: GuidedTourProps) {
  const [spotlight, setSpotlight] = useState<Spotlight | null>(null)
  const panelRef = useRef<HTMLElement>(null)
  const step = steps[index]

  useEffect(() => {
    let frame: number
    let focusedTarget: HTMLElement | null = null
    let scrolledTarget: HTMLElement | null = null

    const updateSpotlight = () => {
      const target = Array.from(document.querySelectorAll<HTMLElement>(`[data-tour="${step.target}"]`))
        .find((element) => element.getClientRects().length > 0)

      if (target) {
        if (target !== scrolledTarget) {
          target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
          scrolledTarget = target
        }
        const rect = target.getBoundingClientRect()
        if (rect.bottom <= 0 || rect.top >= window.innerHeight || rect.right <= 0 || rect.left >= window.innerWidth) {
          setSpotlight(null)
          return
        }
        const next = {
          top: Math.max(0, rect.top - 5),
          left: Math.max(0, rect.left - 5),
          right: Math.min(window.innerWidth, rect.right + 5),
          bottom: Math.min(window.innerHeight, rect.bottom + 5),
          width: window.innerWidth,
          height: window.innerHeight,
        }
        setSpotlight((current) =>
          current && current.top === next.top && current.left === next.left &&
          current.right === next.right && current.bottom === next.bottom &&
          current.width === next.width && current.height === next.height
            ? current
            : next,
        )
        if (step.interactive && target !== focusedTarget) {
          target.focus({ preventScroll: true })
          focusedTarget = target
        }
      } else {
        setSpotlight(null)
      }
    }

    updateSpotlight()
    if (!step.interactive) panelRef.current?.focus({ preventScroll: true })
    const followTarget = () => {
      updateSpotlight()
      frame = requestAnimationFrame(followTarget)
    }
    frame = requestAnimationFrame(followTarget)
    window.addEventListener('resize', updateSpotlight)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', updateSpotlight)
    }
  }, [step])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'Tab') {
        const buttons = Array.from(panelRef.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? [])
        const target = step.interactive
          ? Array.from(document.querySelectorAll<HTMLElement>(`[data-tour="${step.target}"]`))
              .find((element) => element.getClientRects().length > 0)
          : undefined
        const focusable = target ? [target, ...buttons] : buttons
        if (focusable.length) {
          event.preventDefault()
          const current = focusable.indexOf(document.activeElement as HTMLElement)
          const next = event.shiftKey
            ? (current <= 0 ? focusable.length - 1 : current - 1)
            : (current + 1) % focusable.length
          focusable[next].focus()
        }
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [step, onClose])

  if (!spotlight) return null

  const isMobile = spotlight.width < 768
  const title = isMobile && step.mobileTitle ? step.mobileTitle : step.title
  const description = isMobile && step.mobileDescription
    ? step.mobileDescription
    : step.description
  const panelClass = 'fixed z-[100] bg-slate-950/60'
  const tooltipWidth = Math.min(320, spotlight.width - 32)
  const tooltipLeft = Math.max(16, Math.min(spotlight.left, spotlight.width - tooltipWidth - 16))
  const spaceAbove = spotlight.top - 16
  const spaceBelow = spotlight.height - spotlight.bottom - 16
  const placeAbove = spaceBelow < 260 && spaceAbove > spaceBelow

  return createPortal(
    <>
      <div aria-hidden="true" className={panelClass} style={{ inset: '0 0 auto 0', height: spotlight.top }} />
      <div aria-hidden="true" className={panelClass} style={{ top: spotlight.top, left: 0, width: spotlight.left, height: spotlight.bottom - spotlight.top }} />
      <div aria-hidden="true" className={panelClass} style={{ top: spotlight.top, left: spotlight.right, right: 0, height: spotlight.bottom - spotlight.top }} />
      <div aria-hidden="true" className={panelClass} style={{ top: spotlight.bottom, right: 0, bottom: 0, left: 0 }} />
      <div
        aria-hidden="true"
        className={`fixed z-[101] rounded-xl border-2 border-blue-400 ${step.interactive ? 'pointer-events-none' : ''}`}
        style={{ top: spotlight.top, left: spotlight.left, width: spotlight.right - spotlight.left, height: spotlight.bottom - spotlight.top }}
      />
      <section
        ref={panelRef}
        tabIndex={-1}
        className="fixed z-[102] rounded-xl bg-white dark:bg-gray-900 p-5 shadow-2xl border border-gray-200 dark:border-gray-700 overflow-y-auto"
        style={{
          ...(placeAbove ? { bottom: spotlight.height - spotlight.top + 16 } : { top: spotlight.bottom + 16 }),
          left: tooltipLeft,
          width: tooltipWidth,
          maxHeight: Math.max(0, (placeAbove ? spaceAbove : spaceBelow) - 16),
        }}
        aria-live="polite"
        aria-label="Guided tour"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
              Step {index + 1} of {steps.length}
            </p>
            <h2 className="mt-1 text-base font-semibold text-gray-900 dark:text-white">{title}</h2>
          </div>
          <button onClick={onClose} aria-label="Exit guided tour" className="rounded-md p-1 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800">
            <X className="h-5 w-5" />
          </button>
        </div>
        <p id="tour-description" className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{description}</p>
        {step.interactive && <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">Select the highlighted button to continue, or use Next.</p>}
        <div className="mt-4 flex items-center justify-between gap-3">
          <button onClick={onPrevious} disabled={index === 0} className="rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 disabled:opacity-40 dark:text-gray-300 dark:hover:bg-gray-800">
            Back
          </button>
          <button onClick={onNext} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
            {index === steps.length - 1 ? 'Finish' : 'Next'}
          </button>
        </div>
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Press Esc to exit.</p>
      </section>
    </>,
    document.body,
  )
}
