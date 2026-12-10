let ctx: AudioContext | undefined

// Bipe curto sintetizado: agudo subindo no acerto, grave no erro. Sem arquivos de áudio.
export function beep(ok: boolean) {
  try {
    ctx ??= new AudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const t = ctx.currentTime
    osc.type = ok ? 'triangle' : 'sawtooth'
    osc.frequency.setValueAtTime(ok ? 660 : 200, t)
    if (ok) osc.frequency.setValueAtTime(880, t + 0.08)
    gain.gain.setValueAtTime(0.08, t)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.25)
    osc.connect(gain).connect(ctx.destination)
    osc.start(t)
    osc.stop(t + 0.25)
  } catch {
    // sem Web Audio: segue em silêncio
  }
}

export function speak(text: string, rate = 0.9) {
  speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-US'
  u.rate = rate
  speechSynthesis.speak(u)
}

export type GameResult = { score: number; xp: number; summary: string }

// SpeechRecognition ainda não tem tipos no lib.dom; só o que o jogo de pronúncia usa
export type Recognition = {
  lang: string
  start(): void
  abort(): void
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
}
const w = window as unknown as Record<string, (new () => Recognition) | undefined>
export const SpeechRec = w.SpeechRecognition ?? w.webkitSpeechRecognition
