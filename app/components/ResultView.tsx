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
    <section className="result-view" aria-labelledby="result-heading">
      <header className="result-header">
        <p className="eyebrow">Your Result</p>
        <h1 id="result-heading" className="result-type">
          {result.type}
        </h1>
        {personality?.name ? (
          <p className="result-type-name">{personality.name}</p>
        ) : null}
        {personality?.description ? (
          <p className="result-type-description">{personality.description}</p>
        ) : null}
      </header>

      <div className="axis-list" role="list">
        {scores.map((score) => {
          const leftPercent = clampPercent(score.leftPercent)
          const rightPercent = clampPercent(score.rightPercent)
          const leftWins = score.winner === score.left || leftPercent > rightPercent
          const rightWins =
            score.winner === score.right || rightPercent > leftPercent

          return (
            <article key={score.axis} className="axis-row" role="listitem">
              <div className="axis-sides">
                <div className={`axis-side ${leftWins ? 'is-winner' : ''}`}>
                  <span className="axis-letter">{score.left}</span>
                  {score.leftLabel ? (
                    <span className="axis-label">{score.leftLabel}</span>
                  ) : null}
                </div>
                <div
                  className={`axis-side axis-side-right ${rightWins ? 'is-winner' : ''}`}
                >
                  <span className="axis-letter">{score.right}</span>
                  {score.rightLabel ? (
                    <span className="axis-label">{score.rightLabel}</span>
                  ) : null}
                </div>
              </div>
              <p className="axis-percent">
                {score.left} {leftPercent}% · {score.right} {rightPercent}%
              </p>
              <div
                className="axis-bar"
                role="img"
                aria-label={`${score.left} ${leftPercent}%, ${score.right} ${rightPercent}%`}
              >
                <div
                  className={`axis-bar-left ${leftWins ? '' : 'is-muted'}`}
                  style={{ width: `${leftPercent}%` }}
                />
                <div
                  className={`axis-bar-right ${rightWins ? '' : 'is-muted'}`}
                  style={{ width: `${rightPercent}%` }}
                />
              </div>
            </article>
          )
        })}
      </div>

      <button type="button" className="btn-primary result-restart" onClick={onRestart}>
        다시 하기
      </button>
    </section>
  )
}
