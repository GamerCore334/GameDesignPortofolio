const EDGE_MARGIN = 4

export const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

export function stop(body) {
  body.vx = 0
  body.vy = 0
}

export function bound(body, desk) {
  const cos = Math.abs(Math.cos(body.angle))
  const sin = Math.abs(Math.sin(body.angle))
  const halfWidth = Math.min(desk.width / 2, (cos * body.width + sin * body.height) / 2 + EDGE_MARGIN)
  const halfHeight = Math.min(desk.height / 2, (cos * body.height + sin * body.width) / 2 + EDGE_MARGIN)
  body.x = clamp(body.x, halfWidth, desk.width - halfWidth)
  body.y = clamp(body.y, halfHeight, desk.height - halfHeight)
}

export function releaseVelocity(samples, releasedAt) {
  const last = samples.at(-1)
  if (!last || releasedAt - last.t > 65) return { vx: 0, vy: 0 }
  const first = samples.find(({ t }) => last.t - t <= 105) ?? last
  const elapsed = last.t - first.t
  if (elapsed < 8) return { vx: 0, vy: 0 }
  const vx = 1000 * (last.x - first.x) / elapsed
  const vy = 1000 * (last.y - first.y) / elapsed
  const speed = Math.hypot(vx, vy)
  if (speed < 440) return { vx: 0, vy: 0 }
  const scale = Math.min(.28, 400 / speed)
  return { vx: vx * scale, vy: vy * scale }
}

export function glide(body, desk, seconds) {
  const decay = Math.exp(-11 * seconds)
  const distance = (1 - decay) / 11
  const nextX = body.x + body.vx * distance
  const nextY = body.y + body.vy * distance
  body.x = nextX
  body.y = nextY
  bound(body, desk)
  body.vx = body.x === nextX ? body.vx * decay : 0
  body.vy = body.y === nextY ? body.vy * decay : 0
  if (Math.hypot(body.vx, body.vy) >= 8) return true
  stop(body)
  return false
}
