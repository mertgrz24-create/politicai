import { test } from 'node:test'
import assert from 'node:assert/strict'
import { claudeResult, generateVariants, geminiResult, parseVariants } from './ai.js'
import { buildPrompt } from './prompt.js'
import type { NewsItem, Persona } from '../src/types/index.js'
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

const persona = { identity: 'Belediye başkanı', ideology: 'liberal', voice_examples: [], themes: [], banned_topics: [], max_chars: 280 } as unknown as Persona
const news = { title: 'Gazze için yardım çağrısı', description: 'Kış koşulları ağırlaşıyor.', source_name: 'Test', published_at: null } as unknown as NewsItem

test('the prompt accepts foreign news instead of returning out_of_scope', () => {
  const prompt = buildPrompt(persona, news)
  assert.doesNotMatch(prompt, /out_of_scope|Yalnızca Türkiye iç gündemi/)
  assert.match(prompt, /dış gündem/i)
})

// Gemini answers 500/503 when the model is overloaded; no output is produced or billed, so one retry is safe.
const geminiOk = { candidates: [{ finishReason: 'STOP', content: { parts: [{ text: variantsJson }] } }] }
function stubFetch(statuses: number[]) {
  const urls: string[] = []
  globalThis.fetch = (async (url: string) => {
    urls.push(url)
    const status = statuses[urls.length - 1]
    return new Response(status === 200 ? JSON.stringify(geminiOk) : '{}', { status })
  }) as typeof fetch
  return urls
}
const gemini = { provider: 'gemini', model: 'main-model', key: 'test-key', fallbackModel: 'backup-model' }

test('Gemini 503 is retried once, on the fallback model', async () => {
  const urls = stubFetch([503, 200])
  const result = await generateVariants(persona, news, gemini)
  assert.equal(result.variants.length, 3)
  assert.deepEqual(urls.map(u => u.match(/models\/([^:]+)/)?.[1]), ['main-model', 'backup-model'])
})
test('Gemini stops after one retry and reports the overload', async () => {
  const urls = stubFetch([503, 503, 200])
  await assert.rejects(generateVariants(persona, news, gemini), (e: unknown) => e instanceof HttpError && /yoğun/.test(e.message))
  assert.equal(urls.length, 2)
})
test('Gemini quota errors are not retried', async () => {
  const urls = stubFetch([429, 200])
  await assert.rejects(generateVariants(persona, news, gemini), (e: unknown) => e instanceof HttpError && /kota/.test(e.message))
  assert.equal(urls.length, 1)
})
