import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash, randomUUID } from 'node:crypto'
import { SignJWT } from 'jose'
import { authenticate } from './auth.js'
import { HttpError } from './core.js'

// Dummy values only; authenticate() reads configuration from the environment and touches no database.
process.env.JWT_SECRET = 'test-secret-that-is-at-least-32-bytes-long'
process.env.CLIENT_ID = randomUUID()
process.env.AUTH_EMAIL = 'editor@example.test'
process.env.AUTH_PASSWORD_HASH = `scrypt:${'a'.repeat(32)}:${'b'.repeat(128)}`

async function cookieFor(passwordHash: string) {
  const pv = createHash('sha256').update(passwordHash).digest('hex').slice(0, 16)
  const token = await new SignJWT({ email: process.env.AUTH_EMAIL, client_id: process.env.CLIENT_ID, pv })
    .setProtectedHeader({ alg: 'HS256' }).setSubject(process.env.AUTH_EMAIL!).setIssuedAt().setExpirationTime('1h')
    .setIssuer('politicai').setAudience('politicai-web').sign(new TextEncoder().encode(process.env.JWT_SECRET))
  return new Request('http://localhost/api/auth/me', { headers: { cookie: `politicai_session=${token}` } })
}

test('a session signed for the current password hash is accepted', async () => {
  const session = await authenticate(await cookieFor(process.env.AUTH_PASSWORD_HASH!))
  assert.equal(session.email, process.env.AUTH_EMAIL)
})
test('changing the password hash ends sessions issued before the change', async () => {
  const request = await cookieFor(process.env.AUTH_PASSWORD_HASH!)
  process.env.AUTH_PASSWORD_HASH = `scrypt:${'c'.repeat(32)}:${'d'.repeat(128)}`
  await assert.rejects(authenticate(request), (e: unknown) => e instanceof HttpError && e.status === 401)
})
