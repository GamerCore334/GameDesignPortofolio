import assert from 'node:assert/strict'
import test from 'node:test'
import { bound, glide, releaseVelocity } from '../src/physics.js'

const desk = { width: 800, height: 400 }

function prop(overrides = {}) {
  return { x: 100, y: 200, width: 150, height: 100, vx: 0, vy: 0, angle: 0, ...overrides }
}

test('rotated cutouts stay fully inside the shelf', () => {
  const lamp = prop({ x: 795, y: 8, width: 70, height: 170, angle: -Math.PI / 2 })
  bound(lamp, desk)
  assert.equal(lamp.x, 711)
  assert.ok(Math.abs(lamp.y - 39) < 1e-8)
})

test('a larger cutout stays centered on constrained axes', () => {
  const panda = prop({ x: 795, y: 8, width: 600, height: 400 })
  bound(panda, { width: 320, height: 250 })
  assert.equal(panda.x, 160)
  assert.equal(panda.y, 125)
})

test('only fast, recent drag samples produce a bounded glide', () => {
  const slow = [{ x: 10, y: 10, t: 5 }, { x: 16, y: 10, t: 65 }]
  const fast = [{ x: 10, y: 10, t: 1 }, { x: 140, y: 10, t: 25 }]
  assert.deepEqual(releaseVelocity(slow, 66), { vx: 0, vy: 0 })
  assert.deepEqual(releaseVelocity(fast, 125), { vx: 0, vy: 0 })
  assert.deepEqual(releaseVelocity(fast, 30), { vx: 400, vy: 0 })
})

test('a glide travels briefly and never bounces or moves other props', () => {
  const crystal = prop({ x: 100, vx: -400 })
  const panda = prop({ x: 160 })
  let moving
  for (let step = 0; step < 40; step++) {
    const oldX = crystal.x
    moving = glide(crystal, desk, 1 / 120)
    assert.ok(crystal.x <= oldX)
  }
  assert.equal(crystal.x, 79)
  assert.equal(moving, false)
  assert.equal(panda.x, 160)
})

test('unobstructed glide settles within 37 pixels at maximum speed', () => {
  const planet = prop({ x: 150, vx: 400 })
  let moving
  for (let step = 0; step < 70; step++) moving = glide(planet, desk, 1 / 120)
  assert.ok(planet.x > 177 && planet.x <= 187)
  assert.equal(moving, false)
})
