import type { Axis, AxisScore, Letter, MbtiResult, Question } from './types'

const AXIS_ORDER: Axis[] = ['EI', 'SN', 'TF', 'JP']

const AXIS_META: Record<
  Axis,
  { left: Letter; right: Letter; leftLabel: string; rightLabel: string; tieWinner: Letter }
> = {
  EI: { left: 'E', right: 'I', leftLabel: '외향', rightLabel: '내향', tieWinner: 'E' },
  SN: { left: 'N', right: 'S', leftLabel: '직관', rightLabel: '감각', tieWinner: 'S' },
  TF: { left: 'T', right: 'F', leftLabel: '사고', rightLabel: '감정', tieWinner: 'T' },
  JP: { left: 'J', right: 'P', leftLabel: '판단', rightLabel: '인지', tieWinner: 'J' },
}

function scoreAxis(
  axis: Axis,
  answers: { question: Question; choiceId: string }[],
): AxisScore {
  const meta = AXIS_META[axis]
  let leftScore = 0
  let rightScore = 0

  for (const answer of answers) {
    if (answer.question.axis !== axis) continue
    const choice = answer.question.choices.find((item) => item.id === answer.choiceId)
    if (!choice) continue
    if (choice.letter === meta.left) leftScore += choice.weight
    if (choice.letter === meta.right) rightScore += choice.weight
  }

  const total = leftScore + rightScore
  const leftPercent = total === 0 ? 50 : Math.round((leftScore / total) * 100)
  const rightPercent = 100 - leftPercent

  let winner: Letter
  if (leftScore > rightScore) winner = meta.left
  else if (rightScore > leftScore) winner = meta.right
  else winner = meta.tieWinner

  return {
    axis,
    left: meta.left,
    right: meta.right,
    leftLabel: meta.leftLabel,
    rightLabel: meta.rightLabel,
    leftPercent,
    rightPercent,
    winner,
  }
}

export function scoreAnswers(
  answers: { question: Question; choiceId: string }[],
): MbtiResult {
  const scores = AXIS_ORDER.map((axis) => scoreAxis(axis, answers))
  return {
    type: scores.map((score) => score.winner).join(''),
    scores,
  }
}
