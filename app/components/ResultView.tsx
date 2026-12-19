'use client'

import { PERSONALITY_TYPES } from '@/lib/types'
import type { AxisScore, MbtiResult } from '@/lib/types'

type ResultViewProps = {
  result: MbtiResult
  onRestart: () => void
}

const AXIS_ORDER: AxisScore['axis'][] = ['EI', 'SN', 'TF', 'JP']

function clampPercent(value: number) {
  if (!Number.isFinite(value)) return 0
  return Math.min(100, Math.max(0, Math.round(value)))
}

function lookupPersonality(type: string) {
  return PERSONALITY_TYPES[type] ?? PERSONALITY_TYPES[type.toUpperCase()]
}

function orderedScores(scores: AxisScore[]) {
  return [...scores].sort((a, b) => {
    const aIndex = AXIS_ORDER.indexOf(a.axis)
    const bIndex = AXIS_ORDER.indexOf(b.axis)
    return (aIndex === -1 ? 99 : aIndex) - (bIndex === -1 ? 99 : bIndex)
  })
}

export default function ResultView({ result, onRestart }: ResultViewProps) {
  const personality = lookupPersonality(result.type)
  const scores = orderedScores(result.scores)

  return (
    <section
      className="result-view mx-auto flex w-full max-w-lg flex-col gap-6 px-4 py-6 sm:gap-8 sm:px-6 sm:py-10"
      aria-labelledby="result-heading"
    >
      <header className="flex flex-col items-center gap-2 text-center">
        <p className="text-sm font-medium tracking-wide text-zinc-500">
          당신의 MBTI 결과
        </p>
        <h1
          id="result-heading"
          className="result-type text-5xl font-black tracking-[0.18em] text-zinc-900 sm:text-6xl"
        >
          {result.type}
        </h1>
        {personality?.name ? (
          <p className="result-type-name text-xl font-semibold text-zinc-800 sm:text-2xl">
            {personality.name}
          </p>
        ) : null}
        {personality?.description ? (
          <p className="result-type-description max-w-md text-sm leading-6 text-zinc-600 sm:text-base sm:leading-7">
            {personality.description}
          </p>
        ) : null}
      </header>

      <div className="axis-list flex flex-col gap-4 sm:gap-5" role="list">
        {scores.map((score) => {
          const leftPercent = clampPercent(score.leftPercent)
          const rightPercent = clampPercent(score.rightPercent)
          const leftWins = score.winner === score.left || leftPercent > rightPercent
          const rightWins =
            score.winner === score.right || rightPercent > leftPercent

          return (
            <article
              key={score.axis}
              className="axis-row flex flex-col gap-2 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-zinc-200 sm:p-4"
              role="listitem"
            >
              <div className="axis-meta flex flex-col gap-1">
                <div className="flex items-end justify-between gap-3">
                  <div
                    className={`axis-side axis-side-left flex min-w-0 flex-col ${
                      leftWins ? 'font-bold text-zinc-900' : 'font-medium text-zinc-500'
                    }`}
                  >
                    <span className="axis-letter text-lg sm:text-xl">{score.left}</span>
                    {score.leftLabel ? (
                      <span className="axis-label truncate text-xs sm:text-sm">
                        {score.leftLabel}
                      </span>
                    ) : null}
                  </div>
                  <div
                    className={`axis-side axis-side-right flex min-w-0 flex-col items-end text-right ${
                      rightWins ? 'font-bold text-zinc-900' : 'font-medium text-zinc-500'
                    }`}
                  >
                    <span className="axis-letter text-lg sm:text-xl">{score.right}</span>
                    {score.rightLabel ? (
                      <span className="axis-label truncate text-xs sm:text-sm">
                        {score.rightLabel}
                      </span>
                    ) : null}
                  </div>
                </div>
                <p className="axis-percent text-center text-sm font-semibold text-zinc-700 sm:text-base">
                  {score.left} {leftPercent}% | {score.right} {rightPercent}%
                </p>
              </div>

              <div
                className="axis-bar flex h-3 w-full overflow-hidden rounded-full bg-zinc-200 sm:h-3.5"
                role="img"
                aria-label={`${score.left} ${leftPercent}%, ${score.right} ${rightPercent}%`}
              >
                <div
                  className={`axis-bar-left h-full ${
                    leftWins ? 'bg-indigo-600' : 'bg-indigo-300'
                  }`}
                  style={{ width: `${leftPercent}%` }}
                />
                <div
                  className={`axis-bar-right h-full ${
                    rightWins ? 'bg-amber-500' : 'bg-amber-200'
                  }`}
                  style={{ width: `${rightPercent}%` }}
                />
              </div>
            </article>
          )
        })}
      </div>

      <button
        type="button"
        className="result-restart mt-2 inline-flex h-12 w-full items-center justify-center rounded-full bg-zinc-900 px-6 text-base font-semibold text-white transition-colors hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        onClick={onRestart}
      >
        다시 하기
      </button>
    </section>
  )
}
