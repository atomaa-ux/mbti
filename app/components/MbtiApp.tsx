'use client'

import { useState } from 'react'
import { pickQuizQuestions } from '@/lib/questions'
import { scoreAnswers } from '@/lib/score'
import type { MbtiResult, Question } from '@/lib/types'
import ResultView from './ResultView'
import CardDeck from './CardDeck'

type Screen = 'intro' | 'quiz' | 'result'
type Answer = { question: Question; choiceId: string }

export default function MbtiApp() {
  const [screen, setScreen] = useState<Screen>('intro')
  const [questions, setQuestions] = useState<Question[]>([])
  const [result, setResult] = useState<MbtiResult | null>(null)
  const [quizKey, setQuizKey] = useState(0)

  function startQuiz() {
    setQuestions(pickQuizQuestions())
    setResult(null)
    setQuizKey((key) => key + 1)
    setScreen('quiz')
  }

  function handleComplete(answers: Answer[]) {
    setResult(scoreAnswers(answers))
    setScreen('result')
  }

  function handleRestart() {
    startQuiz()
  }

  return (
    <div className="flex min-h-full w-full flex-1 flex-col items-center">
      <main className="flex w-full max-w-lg flex-1 flex-col px-5 py-8 sm:py-12">
        <header className="masthead">
          <p className="masthead-kicker">MBTI Card Test</p>
          <p className="masthead-meta">10 Questions</p>
        </header>

        {screen === 'intro' && (
          <section className="intro-panel">
            <p className="eyebrow">Personality Issue</p>
            <h1 className="intro-title">
              나의 성향을
              <br />
              카드로 읽다
            </h1>
            <p className="intro-lead">
              준비된 30개 문항 중 10문항이 무작위로 나옵니다. 쌓인 카드를
              뒤집으며 네 가지 보기 중 하나를 고르면, 마지막 카드가 사라진 뒤
              결과를 확인할 수 있습니다.
            </p>
            <ul className="intro-notes">
              <li>
                <span>01</span>
                한 번에 한 장씩, 카드를 뒤집으며 답합니다.
              </li>
              <li>
                <span>02</span>
                정답은 없습니다. 나와 더 가까운 쪽을 고르면 됩니다.
              </li>
              <li>
                <span>03</span>
                약 2~3분이면 충분합니다.
              </li>
            </ul>
            <button type="button" onClick={startQuiz} className="btn-primary">
              테스트 시작
            </button>
          </section>
        )}

        {screen === 'quiz' && (
          <section className="quiz-panel">
            <header className="quiz-header">
              <p className="eyebrow">In Progress</p>
              <h1 className="quiz-title">카드를 뒤집고 답해 주세요</h1>
            </header>
            <CardDeck
              key={quizKey}
              questions={questions}
              onComplete={handleComplete}
            />
          </section>
        )}

        {screen === 'result' && result && (
          <ResultView result={result} onRestart={handleRestart} />
        )}
      </main>
    </div>
  )
}
