'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { Question } from '@/lib/types'

export type CardDeckAnswer = { question: Question; choiceId: string }

export type CardDeckProps = {
  questions: Question[]
  onComplete: (answers: CardDeckAnswer[]) => void
}

const FLIP_MS = 620
const LEAVE_MS = 560
const REVEAL_DELAY_MS = 180

type Phase = 'waiting' | 'revealed' | 'leaving'

export default function CardDeck({ questions, onComplete }: CardDeckProps) {
  const total = questions.length
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<Phase>('waiting')
  const [answers, setAnswers] = useState<CardDeckAnswer[]>([])
  const [busy, setBusy] = useState(true)
  const answersRef = useRef<CardDeckAnswer[]>([])
  const completedRef = useRef(false)
  const timersRef = useRef<number[]>([])

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id)
    timersRef.current = []
  }, [])

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timersRef.current.push(id)
  }, [])

  useEffect(() => {
    return () => clearTimers()
  }, [clearTimers])

  useEffect(() => {
    if (total === 0) return
    schedule(() => {
      setPhase('revealed')
      setBusy(false)
    }, REVEAL_DELAY_MS + 80)
    return () => clearTimers()
  }, [total, schedule, clearTimers])

  const remaining = Math.max(total - index, 0)
  const progressLabel = `${Math.min(index + 1, total)} / ${total}`

  function handleChoice(choiceId: string) {
    if (busy || phase !== 'revealed') return
    const question = questions[index]
    if (!question) return

    setBusy(true)
    const nextAnswers = [...answersRef.current, { question, choiceId }]
    answersRef.current = nextAnswers
    setAnswers(nextAnswers)
    setPhase('leaving')

    schedule(() => {
      const nextIndex = index + 1
      if (nextIndex >= total) {
        if (!completedRef.current) {
          completedRef.current = true
          onComplete(nextAnswers)
        }
        return
      }

      setIndex(nextIndex)
      setPhase('waiting')
      schedule(() => {
        setPhase('revealed')
        setBusy(false)
      }, REVEAL_DELAY_MS + FLIP_MS)
    }, LEAVE_MS)
  }

  return (
    <div className="quiz-deck mx-auto flex w-full max-w-md flex-col items-center gap-5 px-4 py-2">
      <div className="flex w-full items-center justify-between gap-3 text-sm text-zinc-600">
        <p className="text-base font-semibold text-zinc-800" aria-live="polite">
          {progressLabel}
        </p>
        <p>남은 카드 {remaining}장</p>
      </div>

      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={index}
        aria-label="퀴즈 진행률"
      >
        <div
          className="progress-fill h-full rounded-full bg-indigo-600 transition-[width] duration-300"
          style={{ width: `${total === 0 ? 0 : (index / total) * 100}%` }}
        />
      </div>

      <div className="card-stack relative w-full">
        {questions.map((question, cardIndex) => {
          if (cardIndex < index) return null

          const depth = cardIndex - index
          const isTop = depth === 0
          const isFlipped = isTop && (phase === 'revealed' || phase === 'leaving')
          const isLeaving = isTop && phase === 'leaving'

          return (
            <article
              key={question.id}
              className={[
                'quiz-card absolute inset-x-0 top-0 mx-auto',
                isTop ? 'is-top' : '',
                isLeaving ? 'is-leaving' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              style={{
                zIndex: total - cardIndex,
                ['--depth' as string]: String(depth),
                pointerEvents: isTop && phase === 'revealed' && !busy ? 'auto' : 'none',
              }}
              aria-hidden={!isTop}
            >
              <div
                className={[
                  'quiz-card-inner',
                  isFlipped ? 'is-flipped' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <div className="quiz-card-back absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-indigo-200/40 shadow-xl">
                  <div
                    className="absolute inset-3 rounded-2xl border border-white/20"
                    aria-hidden
                  />
                  <p className="text-xs tracking-[0.35em] text-indigo-100/80">MBTI</p>
                  <p className="mt-3 text-2xl font-semibold">성향 카드</p>
                  <p className="mt-2 text-sm text-indigo-100/80">카드를 뒤집어 답해 주세요</p>
                </div>

                <div className="quiz-card-face absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl">
                  <div className="flex items-center justify-between px-5 pt-5 text-xs font-medium text-indigo-600">
                    <span>{axisLabel(question.axis)}</span>
                    <span>
                      {cardIndex + 1} / {total}
                    </span>
                  </div>
                  <h2 className="px-5 pt-3 text-lg font-semibold leading-7 text-zinc-900 sm:text-xl">
                    {question.prompt}
                  </h2>
                  <div className="mt-4 flex flex-1 flex-col gap-2.5 overflow-y-auto px-4 pb-5">
                    {question.choices.map((choice) => (
                      <button
                        key={choice.id}
                        type="button"
                        disabled={!isTop || phase !== 'revealed' || busy}
                        onClick={() => handleChoice(choice.id)}
                        className="min-h-12 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-left text-[15px] leading-6 text-zinc-800 transition hover:border-indigo-300 hover:bg-indigo-50 disabled:cursor-default"
                        style={{ touchAction: 'manipulation' }}
                      >
                        {choice.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <p className="text-center text-xs text-zinc-500">
        보기를 고르면 카드가 날아가고 다음 장이 뒤집힙니다
      </p>
      <span className="sr-only">{answers.length}문항 응답 완료</span>
    </div>
  )
}

function axisLabel(axis: Question['axis']) {
  switch (axis) {
    case 'EI':
      return '에너지 방향'
    case 'SN':
      return '인식 방식'
    case 'TF':
      return '판단 기준'
    case 'JP':
      return '생활 양식'
  }
}
