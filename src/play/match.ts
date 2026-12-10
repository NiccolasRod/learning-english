export const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)

// Fração das palavras esperadas que aparecem, em ordem, na resposta (subsequência comum mais longa).
export function similarity(expected: string, answer: string) {
  const a = normalize(expected)
  const b = normalize(answer)
  if (!a.length) return 0
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1])
  // Palavras a mais também contam contra, para "a b c d e f" não passar como "a b".
  return dp[a.length][b.length] / Math.max(a.length, b.length)
}

export const isClose = (expected: string, answer: string) => similarity(expected, answer) >= 0.8

export function shuffle<T>(arr: readonly T[]): T[] {
  const out = [...arr]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}
