const KEY = 'englishboost_play'

export type Progress = {
  xp: number
  streak: number
  lastDay: string | null
  level: string | null
  best: Record<string, number>
}

const EMPTY: Progress = { xp: 0, streak: 0, lastDay: null, level: null, best: {} }

export function load(): Progress {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return EMPTY
  }
}

export function save(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p))
  } catch {
    // modo privado ou cota cheia: o jogo segue, só não persiste
  }
}

// Mesma regra do protótipo: estudou ontem soma 1, pulou um dia volta para 1
function streakFor(p: Progress) {
  const today = new Date().toDateString()
  if (p.lastDay === today) return p.streak
  const diff = p.lastDay ? Math.round((+new Date(today) - +new Date(p.lastDay)) / 86400000) : 0
  return diff === 1 ? p.streak + 1 : 1
}

// best guarda o maior XP feito numa rodada de cada jogo
export function finishGame(p: Progress, game: string, xp: number): Progress {
  return {
    ...p,
    xp: p.xp + xp,
    streak: streakFor(p),
    lastDay: new Date().toDateString(),
    best: { ...p.best, [game]: Math.max(p.best[game] ?? 0, xp) },
  }
}

export const levelOf = (xp: number) => Math.floor(xp / 100) + 1
