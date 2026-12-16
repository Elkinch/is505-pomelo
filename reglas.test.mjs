import {test} from 'node:test'
import assert from 'node:assert/strict'
import {example, validate} from './server/domain.mjs'

const conMinutos = minutes => ({...example, sessions: [{...example.sessions[0], minutes}]})

test('Una sesión debe durar entre 1 y 1440 minutos', () => {
  assert.equal(validate(conMinutos(1)), undefined)
  assert.equal(validate(conMinutos(1440)), undefined)
  assert.equal(validate(conMinutos(0)), undefined)
  assert.ok(validate(conMinutos(1441)))
})
