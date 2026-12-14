import assert from 'node:assert/strict'
import test from 'node:test'
import { emailDraft } from '../src/contact.js'

test('email draft preserves the message and reply address', () => {
  const draft = new URL(emailDraft('saad@example.com', {
    name: ' Avery Chen ',
    email: 'avery+design@example.com ',
    message: 'Hi Saad,\n\nCan we discuss an adventure & puzzle prototype? #Level1',
  }))
  assert.equal(draft.protocol, 'mailto:')
  assert.equal(draft.pathname, 'saad@example.com')
  assert.equal(draft.searchParams.get('subject'), 'Portfolio inquiry from Avery Chen')
  assert.equal(draft.searchParams.get('body'), 'Hi Saad,\n\nCan we discuss an adventure & puzzle prototype? #Level1\r\n\r\nFrom: Avery Chen\r\nReply to: avery+design@example.com')
})

test('a name containing a newline stays inside the encoded subject', () => {
  const draft = new URL(emailDraft('saad@example.com', {
    name: 'Avery\nChen',
    email: 'avery@example.com',
    message: 'Hello',
  }))
  assert.equal(draft.searchParams.get('subject'), 'Portfolio inquiry from Avery Chen')
  assert.deepEqual([...draft.searchParams.keys()], ['subject', 'body'])
})
