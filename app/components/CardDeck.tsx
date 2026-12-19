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
    <div className="quiz-deck mx-auto flex w-full max-w-md flex-col items-center gap-5">
      <div className="progress-meta w-full">
        <p className="progress-count" aria-live="polite">
          {progressLabel}
        </p>
        <p>남은 카드 {remaining}장</p>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={index}
        aria-label="퀴즈 진행률"
      >
        <div
          className="progress-fill"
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
                <div className="quiz-card-back">
                  <div className="quiz-card-back-frame" aria-hidden />
                  <p className="quiz-card-back-kicker">MBTI</p>
                  <p className="quiz-card-back-title">성향 카드</p>
                  <p className="quiz-card-back-copy">카드를 뒤집어 답해 주세요</p>
                </div>

                <div className="quiz-card-face">
                  <div className="quiz-card-face-meta">
                    <span>{axisLabel(question.axis)}</span>
                    <span>
                      {cardIndex + 1} / {total}
                    </span>
                  </div>
                  <h2>{question.prompt}</h2>
                  <div className="choice-list">
                    {question.choices.map((choice) => (
                      <button
                        key={choice.id}
                        type="button"
                        disabled={!isTop || phase !== 'revealed' || busy}
                        onClick={() => handleChoice(choice.id)}
                        className="choice-btn"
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

      <p className="choice-hint">보기를 고르면 카드가 넘어가고 다음 장이 열립니다</p>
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
