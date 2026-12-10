import { motion } from 'motion/react'
import { useState } from 'react'
import { beep, type GameResult } from '../fx'
import { shuffle } from '../match'

type Props = { pool: string[]; count: number; onFinish: (r: GameResult) => void }

const scramble = (sentence: string) => {
  const words = sentence.split(' ')
  let tiles = shuffle(words)
  for (let n = 0; n < 5 && tiles.join(' ') === sentence; n++) tiles = shuffle(words)
  return tiles
}

export default function BuildSentence({ pool, count, onFinish }: Props) {
  const [rounds] = useState(() => shuffle(pool).slice(0, count))
  const [i, setI] = useState(0)
  const [tiles, setTiles] = useState(() => scramble(rounds[0]))
  const [placed, setPlaced] = useState<number[]>([])
  const [status, setStatus] = useState<'play' | 'ok' | 'bad'>('play')
  const [score, setScore] = useState(0)

  const sentence = rounds[i]
  const xpOf = (n: number) => n * 15

  function next(sc: number) {
    if (i + 1 >= rounds.length) return onFinish({ score: sc, xp: xpOf(sc), summary: `${sc} de ${rounds.length} frases certas` })
    setI(i + 1)
    setTiles(scramble(rounds[i + 1]))
    setPlaced([])
    setStatus('play')
  }

  function place(k: number) {
    if (status !== 'play') return
    const now = [...placed, k]
    setPlaced(now)
    if (now.length < tiles.length) return
    const ok = now.map((t) => tiles[t]).join(' ') === sentence
    beep(ok)
    setStatus(ok ? 'ok' : 'bad')
    if (ok) {
      setScore(score + 1)
      setTimeout(() => next(score + 1), 900)
    }
  }

  return (
    <div>
      <div className="flex justify-between text-sm font-medium text-stone">
        <span>
          {i + 1} / {rounds.length}
        </span>
        <span className="text-mist">+{xpOf(score)} XP</span>
      </div>
      <p className="mt-8 text-silver">Toque nas palavras na ordem certa:</p>

      <motion.div
        key={`${i}-${status}`}
        animate={status === 'bad' ? { x: [0, -8, 8, -5, 5, 0] } : status === 'ok' ? { scale: [1, 1.03, 1] } : {}}
        className={`mt-3 flex min-h-20 flex-wrap content-start gap-2 rounded-2xl border-2 border-dashed p-4 ${
          status === 'ok' ? 'border-emerald-400/70 bg-emerald-400/10' : status === 'bad' ? 'border-red-400/70 bg-red-400/10' : 'border-stone/40'
        }`}
      >
        {placed.map((t, n) => (
          <button
            key={t}
            type="button"
            onClick={() => status === 'play' && setPlaced(placed.filter((_, m) => m !== n))}
            className="rounded-xl bg-mist px-3 py-2 font-medium text-ink"
          >
            {tiles[t]}
          </button>
        ))}
      </motion.div>

      <div className="mt-6 flex flex-wrap gap-2">
        {tiles.map((w, k) =>
          placed.includes(k) ? (
            <span key={k} className="rounded-xl bg-white/5 px-3 py-2 font-medium text-transparent">
              {w}
            </span>
          ) : (
            <motion.button
              key={k}
              type="button"
              layout
              onClick={() => place(k)}
              className="rounded-xl border-2 border-stone/40 px-3 py-2 font-medium transition-colors hover:border-mist"
            >
              {w}
            </motion.button>
          ),
        )}
      </div>

      {status === 'ok' && <p className="mt-6 font-medium text-emerald-300">Perfeito! 🎯</p>}
      {status === 'bad' && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-silver">
            Ordem certa: <span className="font-medium text-mist">{sentence}</span>
          </p>
          <button
            type="button"
            autoFocus
            onClick={() => next(score)}
            className="rounded-full bg-mist px-6 py-3 font-medium text-ink transition-colors hover:bg-white"
          >
            Continuar
          </button>
        </div>
      )}
    </div>
  )
}
