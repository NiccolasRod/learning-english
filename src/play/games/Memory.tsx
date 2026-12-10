import { motion } from 'motion/react'
import { useState } from 'react'
import { vocab } from '../data'
import { beep, type GameResult } from '../fx'
import { shuffle } from '../match'

const PAIRS = 6

export default function Memory({ onFinish }: { onFinish: (r: GameResult) => void }) {
  const [cards] = useState(() =>
    shuffle(
      shuffle(vocab)
        .slice(0, PAIRS)
        .flatMap(([en, pt], pair) => [
          { pair, text: en, en: true },
          { pair, text: pt, en: false },
        ]),
    ),
  )
  const [open, setOpen] = useState<number[]>([])
  const [matched, setMatched] = useState<number[]>([])
  const [moves, setMoves] = useState(0)

  function flip(k: number) {
    if (open.length === 2 || open.includes(k) || matched.includes(cards[k].pair)) return
    const now = [...open, k]
    setOpen(now)
    if (now.length < 2) return
    const m = moves + 1
    setMoves(m)
    if (cards[now[0]].pair === cards[k].pair) {
      beep(true)
      const all = [...matched, cards[k].pair]
      setMatched(all)
      setOpen([])
      if (all.length === PAIRS) {
        const xp = Math.max(20, 90 - (m - PAIRS) * 5)
        setTimeout(() => onFinish({ score: PAIRS, xp, summary: `${PAIRS} pares em ${m} jogadas` }), 700)
      }
    } else {
      beep(false)
      setTimeout(() => setOpen([]), 900)
    }
  }

  return (
    <div>
      <div className="flex justify-between text-sm font-medium text-stone">
        <span>
          {matched.length} / {PAIRS} pares
        </span>
        <span>{moves} jogadas</span>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4">
        {cards.map((c, k) => {
          const done = matched.includes(c.pair)
          const shown = done || open.includes(k)
          return (
            <motion.button
              key={k}
              type="button"
              onClick={() => flip(k)}
              animate={{ rotateY: shown ? 0 : 180, scale: done ? 0.95 : 1 }}
              transition={{ duration: 0.3 }}
              aria-label={shown ? c.text : 'Carta virada'}
              className={`flex aspect-[4/3] items-center justify-center rounded-2xl border-2 p-2 text-center text-sm font-medium sm:text-base ${
                done
                  ? 'border-emerald-400/70 bg-emerald-400/10 text-emerald-200'
                  : shown
                    ? c.en
                      ? 'border-bronze bg-bronze/15 text-mist'
                      : 'border-mist/60 bg-white/10 text-mist'
                    : 'border-stone/30 bg-white/[0.04] text-transparent hover:border-stone/60'
              }`}
            >
              {shown ? c.text : '?'}
            </motion.button>
          )
        })}
      </div>
      <p className="mt-6 text-sm text-stone">
        Junte cada palavra em <span className="font-medium text-bronze">inglês</span> com a{' '}
        <span className="font-medium text-bronze">tradução</span>. Menos jogadas, mais XP.
      </p>
    </div>
  )
}
