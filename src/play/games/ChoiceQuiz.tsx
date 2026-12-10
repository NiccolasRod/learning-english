import { Heart, Timer } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import type { ChoiceQ } from '../data'
import { beep, type GameResult } from '../fx'

type Props = {
  make: () => ChoiceQ[]
  seconds?: number // modo corrida: acaba no tempo e avança sozinho
  lives?: number
  onFinish: (r: GameResult) => void
}

export default function ChoiceQuiz({ make, seconds, lives, onFinish }: Props) {
  const [questions] = useState(make)
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [s, setS] = useState({ score: 0, answered: 0, xp: 0, combo: 0, lives: lives ?? Infinity })
  const [left, setLeft] = useState(seconds ?? 0)
  const done = useRef(false)

  const finish = (st: typeof s) => {
    if (done.current) return
    done.current = true
    onFinish({ score: st.score, xp: st.xp, summary: `${st.score} de ${st.answered} certas` })
  }

  useEffect(() => {
    if (!seconds) return
    const id = setInterval(() => setLeft((l) => l - 1), 1000)
    return () => clearInterval(id)
  }, [seconds])

  // Sem deps de propósito: roda a cada render com o placar atual; `done` impede finalizar duas vezes
  useEffect(() => {
    if (seconds && left <= 0) finish(s)
  })

  const q = questions[i]
  const mult = Math.min(3, 1 + Math.floor(s.combo / 3))

  function next(st: typeof s) {
    if (st.lives <= 0 || i + 1 >= questions.length) return finish(st)
    setI(i + 1)
    setPicked(null)
  }

  function pick(k: number) {
    if (picked !== null || done.current) return
    const ok = k === q.answer
    beep(ok)
    const combo = ok ? s.combo + 1 : 0
    const st = {
      score: s.score + (ok ? 1 : 0),
      answered: s.answered + 1,
      xp: s.xp + (ok ? 10 * Math.min(3, 1 + Math.floor(combo / 3)) : 0),
      combo,
      lives: ok ? s.lives : s.lives - 1,
    }
    setS(st)
    setPicked(k)
    if (seconds) setTimeout(() => next(st), ok ? 350 : 800)
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4 text-sm font-medium text-stone">
        {seconds ? (
          <span className={`inline-flex items-center gap-1.5 tabular-nums ${left <= 10 ? 'text-red-400' : ''}`}>
            <Timer className="size-4" aria-hidden /> {Math.max(0, left)}s
          </span>
        ) : (
          <span>
            {i + 1} / {questions.length}
          </span>
        )}
        <div className="flex items-center gap-3">
          {s.combo >= 3 && (
            <motion.span
              key={s.combo}
              initial={{ scale: 1.6 }}
              animate={{ scale: 1 }}
              className="rounded-full bg-bronze/15 px-2.5 py-0.5 text-bronze"
            >
              🔥 combo x{mult}
            </motion.span>
          )}
          {lives !== undefined && (
            <span className="flex gap-0.5" aria-label={`${s.lives} vidas`}>
              {Array.from({ length: lives }, (_, k) => (
                <Heart
                  key={k}
                  className={`size-4 ${k < s.lives ? 'fill-red-400 text-red-400' : 'text-stone/50'}`}
                  aria-hidden
                />
              ))}
            </span>
          )}
          <span className="text-mist">+{s.xp} XP</span>
        </div>
      </div>
      <div className="mt-3 h-1.5 rounded-full bg-stone/20">
        <div
          className="h-1.5 rounded-full bg-bronze transition-all duration-1000 ease-linear"
          style={{ width: `${seconds ? (left / seconds) * 100 : (i / questions.length) * 100}%` }}
        />
      </div>

      <motion.div key={i} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className="mt-8">
        {q.context && <p className="text-sm font-medium text-bronze">{q.context}</p>}
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{q.prompt}</h2>
        <div className="mt-6 grid gap-3">
          {q.options.map((opt, k) => {
            const state =
              picked === null ? '' : k === q.answer ? 'correct' : k === picked ? 'wrong' : 'dim'
            return (
              <motion.button
                key={opt}
                type="button"
                onClick={() => pick(k)}
                disabled={picked !== null}
                animate={state === 'wrong' ? { x: [0, -8, 8, -5, 5, 0] } : state === 'correct' ? { scale: [1, 1.03, 1] } : {}}
                transition={{ duration: 0.35 }}
                className={`rounded-2xl border-2 px-5 py-4 text-left font-medium transition-colors ${
                  state === 'correct'
                    ? 'border-emerald-400/70 bg-emerald-400/10 text-emerald-200'
                    : state === 'wrong'
                      ? 'border-red-400/70 bg-red-400/10 text-red-200'
                      : state === 'dim'
                        ? 'border-stone/20 text-stone'
                        : 'border-stone/30 hover:border-mist hover:bg-white/5'
                }`}
              >
                {opt}
              </motion.button>
            )
          })}
        </div>
        {picked !== null && !seconds && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className={`font-medium ${picked === q.answer ? 'text-emerald-300' : 'text-red-300'}`}>
              {picked === q.answer ? 'Isso aí! ' : 'Quase! '}
              <span className="font-normal text-silver">{q.explain}</span>
            </p>
            <button
              type="button"
              autoFocus
              onClick={() => next(s)}
              className="rounded-full bg-mist px-6 py-3 font-medium text-ink transition-colors hover:bg-white"
            >
              Continuar
            </button>
          </div>
        )}
      </motion.div>
    </div>
  )
}
