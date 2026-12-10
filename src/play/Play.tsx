import {
  Blocks,
  Brain,
  Flame,
  Gauge,
  Headphones,
  type LucideIcon,
  Mic,
  Plane,
  Shuffle,
  Theater,
  X,
  Zap,
} from 'lucide-react'
import { motion } from 'motion/react'
import { Logo } from '../components/Header'
import { ease } from '../motion'
import { type ReactNode, useEffect, useState } from 'react'
import {
  dictation,
  falseFriends,
  levelFor,
  placement,
  pronunciation,
  scenarios,
  sentences,
  vocabQuestions,
} from './data'
import { type GameResult, SpeechRec } from './fx'
import BuildSentence from './games/BuildSentence'
import ChoiceQuiz from './games/ChoiceQuiz'
import Memory from './games/Memory'
import PhraseGame from './games/PhraseGame'
import { finishGame, levelOf, load, save } from './progress'

type Game = {
  id: string
  name: string
  desc: string
  icon: LucideIcon
  off?: string
  render: (done: (r: GameResult) => void) => ReactNode
}

const PLACEMENT_XP = 50

const games: Game[] = [
  {
    id: 'placement',
    name: 'Teste de Nível',
    desc: '8 perguntas para descobrir seu nível, do A1 ao C1.',
    icon: Gauge,
    render: (done) => <ChoiceQuiz make={() => placement} onFinish={done} />,
  },
  {
    id: 'speed',
    name: 'Corrida de 60s',
    desc: 'Quantas palavras você traduz em 1 minuto? Acerte em sequência e ganhe combo.',
    icon: Zap,
    render: (done) => <ChoiceQuiz make={vocabQuestions} seconds={60} onFinish={done} />,
  },
  {
    id: 'false',
    name: 'Falsos Amigos',
    desc: '"Pretend" é pretender? Fuja das pegadinhas. Você tem 3 vidas.',
    icon: Theater,
    render: (done) => <ChoiceQuiz make={falseFriends} lives={3} onFinish={done} />,
  },
  {
    id: 'scenes',
    name: 'Situações Reais',
    desc: 'Aeroporto, hotel, reunião: escolha a resposta que um nativo daria.',
    icon: Plane,
    render: (done) => <ChoiceQuiz make={scenarios} onFinish={done} />,
  },
  {
    id: 'build',
    name: 'Monte a Frase',
    desc: 'Coloque as palavras embaralhadas na ordem certa.',
    icon: Blocks,
    render: (done) => <BuildSentence pool={sentences} count={6} onFinish={done} />,
  },
  {
    id: 'memory',
    name: 'Jogo da Memória',
    desc: 'Encontre os pares de palavra e tradução com o mínimo de jogadas.',
    icon: Brain,
    render: (done) => <Memory onFinish={done} />,
  },
  {
    id: 'dictation',
    name: 'Ditado',
    desc: 'Ouça frases do dia a dia e escreva o que entendeu.',
    icon: Headphones,
    render: (done) => <PhraseGame mode="listen" pool={dictation} count={5} onFinish={done} />,
  },
  {
    id: 'speak',
    name: 'Pronúncia',
    desc: 'Leia em voz alta e veja se o app entende você.',
    icon: Mic,
    off: SpeechRec ? undefined : 'Use Chrome ou Edge para jogar',
    render: (done) => <PhraseGame mode="speak" pool={pronunciation} count={5} onFinish={done} />,
  },
]

type Result = { game: Game; xp: number; summary: string; level?: string }

export default function Play() {
  const [p, setP] = useState(load)
  const [game, setGame] = useState<Game | null>(() => (p.level ? null : games[0]))
  const [result, setResult] = useState<Result | null>(null)

  useEffect(() => window.scrollTo(0, 0), [game, result])

  function start(g: Game) {
    setResult(null)
    setGame(g)
  }

  function done(g: Game, r: GameResult) {
    const isPlacement = g.id === 'placement'
    const xp = isPlacement ? PLACEMENT_XP : r.xp
    const level = isPlacement ? levelFor(r.score) : undefined
    const next = { ...finishGame(p, g.id, xp), ...(level && { level }) }
    save(next)
    setP(next)
    setGame(null)
    setResult({ game: g, xp, summary: r.summary, level })
  }

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-10 border-b border-stone/20 bg-ink/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-4 px-6">
          {game ? (
            <button
              type="button"
              onClick={() => setGame(null)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-silver transition-colors hover:text-mist"
            >
              <X className="size-4" aria-hidden /> Sair
            </button>
          ) : (
            <Logo />
          )}
          <div className="flex items-center gap-4 text-sm font-semibold">
            <span className="inline-flex items-center gap-1 text-bronze" title="Dias seguidos">
              <Flame className="size-4" aria-hidden /> {p.streak}
            </span>
            <span className="inline-flex items-center gap-1 text-mist">
              <Zap className="size-4" aria-hidden /> {p.xp} XP
            </span>
            <span className="rounded-full border border-stone/40 px-2.5 py-1 text-xs text-mist">Nv. {levelOf(p.xp)}</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">
        {game ? (
          <section>
            <p className="text-sm font-semibold text-bronze">{game.name}</p>
            <p className="mt-1 text-sm text-stone">{game.desc}</p>
            <div className="mt-6 rounded-3xl border border-stone/20 bg-white/[0.02] p-6 sm:p-8">
              {game.render((r) => done(game, r))}
            </div>
          </section>
        ) : result ? (
          <ResultCard result={result} onAgain={() => start(result.game)} onHub={() => setResult(null)} />
        ) : (
          <Hub level={p.level} best={p.best} onPick={start} />
        )}
      </main>
    </div>
  )
}

function Hub({ level, best, onPick }: { level: string | null; best: Record<string, number>; onPick: (g: Game) => void }) {
  return (
    <section>
      <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">
        Escolha seu <em>jogo.</em>
      </h1>
      <p className="mt-2 text-silver">
        {level ? (
          <>
            Seu nível: <span className="font-medium text-bronze">{level}</span>. Cada partida leva 2 a 3 minutos.
          </>
        ) : (
          'Cada partida leva 2 a 3 minutos.'
        )}
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {games.map((g, k) => (
          <motion.button
            key={g.id}
            type="button"
            disabled={!!g.off}
            onClick={() => onPick(g)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: k * 0.05, duration: 0.6, ease }}
            whileHover={g.off ? undefined : { y: -3 }}
            className="rounded-2xl border border-stone/20 bg-white/[0.02] p-6 text-left transition-colors duration-300 hover:border-stone/50 hover:bg-white/[0.04] disabled:opacity-40 disabled:hover:border-stone/20"
          >
            <div className="flex items-start justify-between">
              <span className="flex size-11 items-center justify-center rounded-xl border border-stone/30 text-bronze">
                <g.icon className="size-5" aria-hidden />
              </span>
              {best[g.id] ? (
                <span className="rounded-full border border-stone/30 px-2.5 py-1 text-xs text-silver">
                  Recorde {best[g.id]} XP
                </span>
              ) : null}
            </div>
            <h2 className="mt-5 font-medium">{g.id === 'placement' && level ? 'Refazer Teste de Nível' : g.name}</h2>
            <p className="mt-1 text-sm leading-relaxed text-silver">{g.off ?? g.desc}</p>
          </motion.button>
        ))}
      </div>
    </section>
  )
}

function ResultCard({ result, onAgain, onHub }: { result: Result; onAgain: () => void; onHub: () => void }) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-stone/20 bg-white/[0.02] px-6 py-16 text-center">
      <Confetti />
      <p className="text-sm font-semibold text-bronze">{result.game.name}</p>
      {result.level ? (
        <>
          <h1 className="mt-3 text-5xl font-medium tracking-tight sm:text-7xl">
            Você é <em>{result.level}</em>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-silver">
            {result.summary}. Agora escolha um jogo e comece a subir de nível.
          </p>
        </>
      ) : (
        <>
          <h1 className="mt-3 text-5xl font-medium tracking-tight sm:text-7xl">
            Mandou <em>bem!</em>
          </h1>
          <p className="mt-4 text-silver">{result.summary}</p>
        </>
      )}
      <motion.p
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', delay: 0.2 }}
        className="mt-8 font-display text-6xl text-mist"
      >
        +{result.xp} XP
      </motion.p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          autoFocus
          onClick={onHub}
          className="rounded-full bg-mist px-6 py-3 font-medium text-ink transition-colors hover:bg-white"
        >
          {result.level ? 'Ver os jogos' : 'Outros jogos'}
        </button>
        <button type="button" onClick={onAgain} className="inline-flex items-center gap-2 rounded-full border border-stone/40 px-6 py-3 font-medium transition-colors hover:border-mist">
          <Shuffle className="size-4" aria-hidden /> Jogar de novo
        </button>
      </div>
    </section>
  )
}

const COLORS = ['#8e6d4a', '#d4d5d7', '#b7b7b7', '#c9a27a', '#10b981', '#7a7673']

function Confetti() {
  const [bits] = useState(() =>
    Array.from({ length: 48 }, (_, k) => ({
      x: (Math.random() - 0.5) * 700,
      y: 150 + Math.random() * 350,
      r: Math.random() * 720 - 360,
      d: 1.2 + Math.random(),
      c: COLORS[k % COLORS.length],
    })),
  )
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 flex justify-center">
      {bits.map((b, k) => (
        <motion.span
          key={k}
          className="absolute size-2.5 rounded-sm"
          style={{ background: b.c }}
          initial={{ x: 0, y: -10, opacity: 1, rotate: 0 }}
          animate={{ x: b.x, y: b.y, opacity: 0, rotate: b.r }}
          transition={{ duration: b.d, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}
