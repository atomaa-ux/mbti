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
      <main className="flex w-full max-w-lg flex-1 flex-col px-4 py-8 sm:py-12">
        {screen === 'intro' && (
          <section className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-6">
            <p className="text-sm font-medium tracking-wide text-indigo-600">
              카드 뒤집기 MBTI
            </p>
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
              나의 성향을
              <br />
              카드로 알아보기
            </h1>
            <p className="text-base leading-7 text-zinc-600">
              준비된 30개 문항 중 10문항이 무작위로 나옵니다. 쌓인 카드를
              뒤집으며 네 가지 보기 중 하나를 고르면, 마지막 카드가 사라진 뒤
              결과를 확인할 수 있습니다.
            </p>
            <ul className="space-y-2 text-sm leading-6 text-zinc-600">
              <li>한 번에 한 장씩, 카드를 뒤집으며 답합니다.</li>
              <li>정답은 없습니다. 나와 더 가까운 쪽을 고르면 됩니다.</li>
              <li>약 2~3분이면 충분합니다.</li>
            </ul>
            <button
              type="button"
              onClick={startQuiz}
              className="mt-2 min-h-12 w-full rounded-full bg-indigo-600 px-5 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-indigo-500"
            >
              시작하기
            </button>
          </section>
        )}

        {screen === 'quiz' && (
          <section className="flex flex-1 flex-col">
            <header className="mb-4 text-center">
              <p className="text-sm font-medium text-indigo-600">MBTI 카드 퀴즈</p>
              <h1 className="mt-1 text-xl font-semibold">카드를 뒤집고 답해 주세요</h1>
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
