import { test } from 'node:test'
import assert from 'node:assert/strict'
import { claudeResult, geminiResult, parseVariants } from './ai.js'
import { HttpError } from './core.js'

const variantsJson = JSON.stringify({ variants: [
  { label: 'sert', content: 'Birinci taslak.' },
  { label: 'uzlasmaci', content: 'İkinci taslak.' },
  { label: 'espriyle', content: 'Üçüncü taslak.' },
] })
const rejects = (fn: () => unknown, status: number, pattern: RegExp) =>
  assert.throws(fn, (e: unknown) => e instanceof HttpError && e.status === status && pattern.test(e.message))

test('parseVariants accepts three distinct tones, also inside a code fence', () => {
  assert.equal(parseVariants(variantsJson).length, 3)
  assert.equal(parseVariants('```json\n' + variantsJson + '\n```')[2].label, 'espriyle')
})
test('parseVariants maps JSON null to a format error, not a TypeError', () => {
  rejects(() => parseVariants('null'), 502, /biçimi geçersiz/)
})
test('parseVariants reports out-of-scope news as 409', () => {
  rejects(() => parseVariants('{"out_of_scope":true,"reason":"dış politika"}'), 409, /kapsamı dışında/)
})

const usage = { input_tokens: 2500, output_tokens: 900 } as never
const text = [{ type: 'text', text: variantsJson, citations: null }] as never
test('claudeResult returns text and token counts on end_turn', () => {
  const result = claudeResult({ stop_reason: 'end_turn', content: text, usage })
  assert.deepEqual([result.raw, result.inputTokens, result.outputTokens], [variantsJson, 2500, 900])
})
test('claudeResult reports truncation instead of a JSON error', () => {
  rejects(() => claudeResult({ stop_reason: 'max_tokens', content: text, usage }), 502, /kesildi/)
})
test('claudeResult reports a refusal', () => {
  rejects(() => claudeResult({ stop_reason: 'refusal', content: [], usage }), 502, /reddetti/)
})

const parts = { content: { parts: [{ text: variantsJson }] } }
test('geminiResult returns text on STOP', () => {
  assert.equal(geminiResult({ candidates: [{ finishReason: 'STOP', ...parts }] }).raw, variantsJson)
})
test('geminiResult reports MAX_TOKENS truncation and safety blocks', () => {
  rejects(() => geminiResult({ candidates: [{ finishReason: 'MAX_TOKENS', ...parts }] }), 502, /kesildi/)
  rejects(() => geminiResult({ candidates: [{ finishReason: 'SAFETY' }] }), 502, /reddetti/)
  rejects(() => geminiResult({ promptFeedback: { blockReason: 'OTHER' } }), 502, /reddetti/)
})
