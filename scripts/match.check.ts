// Autoverificação da comparação usada no Ditado e na Pronúncia: node scripts/match.check.ts
import assert from 'node:assert/strict'
import { isClose, shuffle, similarity } from '../src/play/match.ts'

assert.equal(similarity('Where is the gate?', 'where is the gate'), 1)
assert.equal(similarity("I'd like a window seat.", 'Id like a window seat'), 1)
assert.ok(isClose('Could you send me the report today?', 'could you send me the report')) // 6/7
assert.ok(!isClose('Could you send me the report today?', 'send report today'))
assert.ok(!isClose('Nice to meet you', 'nice to meet you all right now'))
assert.equal(similarity('', 'anything'), 0)
assert.deepEqual(shuffle([3, 1, 2]).sort(), [1, 2, 3])

console.log('match.check: ok')
