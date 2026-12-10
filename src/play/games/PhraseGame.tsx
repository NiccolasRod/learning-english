import { Mic, Snail, Volume2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { beep, speak, SpeechRec, type GameResult } from '../fx'
import { isClose, shuffle } from '../match'

type Props = { mode: 'listen' | 'speak'; pool: string[]; count: number; onFinish: (r: GameResult) => void }
type Status = { ok: boolean; heard: string } | null

export default function PhraseGame({ mode, pool, count, onFinish }: Props) {
  const [rounds] = useState(() => shuffle(pool).slice(0, count))
  const [i, setI] = useState(0)
  const [input, setInput] = useState('')
  const [status, setStatus] = useState<Status>(null)
  const [score, setScore] = useState(0)
  const [listening, setListening] = useState(false)
  const [micError, setMicError] = useState(false)

  const phrase = rounds[i]
  const xpOf = (n: number) => n * 15

  useEffect(() => {
    if (mode === 'listen') speak(rounds[i])
    return () => speechSynthesis.cancel()
  }, [mode, rounds, i])

  function check(heard: string) {
    const ok = isClose(phrase, heard)
    beep(ok)
    setStatus({ ok, heard })
    if (ok) setScore(score + 1)
  }

  function next() {
    if (i + 1 >= rounds.length)
      return onFinish({ score, xp: xpOf(score), summary: `${score} de ${rounds.length} frases certas` })
    setI(i + 1)
    setInput('')
    setStatus(null)
  }

  function listen() {
    if (!SpeechRec) return
    const rec = new SpeechRec()
    rec.lang = 'en-US'
    rec.onresult = (e) => check(e.results[0][0].transcript)
    rec.onerror = () => setMicError(true)
    rec.onend = () => setListening(false)
    setMicError(false)
    setStatus(null)
    setListening(true)
    rec.start()
  }

  return (
    <div>
      <div className="flex justify-between text-sm font-medium text-stone">
        <span>
          {i + 1} / {rounds.length}
        </span>
        <span className="text-mist">+{xpOf(score)} XP</span>
      </div>

      {mode === 'listen' ? (
        <>
          <p className="mt-8 text-silver">Ouça e escreva o que você entendeu:</p>
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => speak(phrase)}
              className="inline-flex items-center gap-2 rounded-full bg-mist px-5 py-3 font-medium text-ink transition-colors hover:bg-white"
            >
              <Volume2 className="size-5" aria-hidden /> Ouvir
            </button>
            <button
              type="button"
              onClick={() => speak(phrase, 0.55)}
              className="inline-flex items-center gap-2 rounded-full border border-stone/40 px-5 py-3 font-medium transition-colors hover:border-mist"
            >
              <Snail className="size-5" aria-hidden /> Devagar
            </button>
          </div>
          <form
            className="mt-6 flex gap-3"
            onSubmit={(e) => {
              e.preventDefault()
              if (status) next()
              else if (input.trim()) check(input)
            }}
          >
            <input
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value)}
              readOnly={!!status}
              aria-label="O que você ouviu"
              placeholder="Type what you hear…"
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 rounded-2xl border-2 border-stone/40 bg-transparent px-4 py-3 outline-none placeholder:text-stone focus:border-bronze"
            />
            <button type="submit" className="rounded-full bg-mist px-6 py-3 font-medium text-ink transition-colors hover:bg-white">
              {status ? 'Continuar' : 'Conferir'}
            </button>
          </form>
        </>
      ) : (
        <>
          <p className="mt-8 text-silver">Leia em voz alta:</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight">{phrase}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={listen}
              disabled={listening || !!status?.ok}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium disabled:opacity-50 ${
                listening ? 'animate-pulse bg-red-400 text-ink' : 'bg-mist text-ink hover:bg-white'
              }`}
            >
              <Mic className="size-5" aria-hidden /> {listening ? 'Ouvindo…' : status ? 'Tentar de novo' : 'Falar'}
            </button>
            <button
              type="button"
              onClick={() => speak(phrase)}
              className="inline-flex items-center gap-2 rounded-full border border-stone/40 px-5 py-3 font-medium transition-colors hover:border-mist"
            >
              <Volume2 className="size-5" aria-hidden /> Ouvir modelo
            </button>
            {status && (
              <button
                type="button"
                onClick={next}
                className="rounded-full bg-mist px-6 py-3 font-medium text-ink transition-colors hover:bg-white"
              >
                Continuar
              </button>
            )}
          </div>
          {micError && (
            <p className="mt-4 text-sm text-red-300">
              Não consegui ouvir. Confira a permissão do microfone e tente de novo.{' '}
              <button type="button" onClick={next} className="underline">
                Pular frase
              </button>
            </p>
          )}
        </>
      )}

      {status && (
        <div className={`mt-6 rounded-2xl p-4 ${status.ok ? 'bg-emerald-400/10 text-emerald-200' : 'bg-red-400/10 text-red-200'}`}>
          <p className="font-medium">{status.ok ? 'Mandou bem! 🎉' : 'Quase lá!'}</p>
          {mode === 'speak' && <p className="mt-1 text-sm">Entendi: “{status.heard}”</p>}
          {!status.ok && mode === 'listen' && <p className="mt-1 text-sm">Era: “{phrase}”</p>}
        </div>
      )}
    </div>
  )
}
