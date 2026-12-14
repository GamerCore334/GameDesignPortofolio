import { bound, glide, releaseVelocity, stop } from './physics.js'

const arrows = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
}
const TAP_DISTANCE = 6

export function mountPlayLab(section, cutouts) {
  const desk = section.querySelector('.desk')
  const status = section.querySelector('[data-lab-status]')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const bodies = cutouts.map((item) => ({
    ...item,
    el: desk.querySelector(`[data-prop="${item.id}"]`),
    angle: item.angle * Math.PI / 180,
  }))

  let dimensions
  let grab
  let selected
  let placement
  let level = bodies.length
  let frame = 0
  let gliding
  let previousTime = 0

  function render(body) {
    body.el.style.setProperty('--x', `${body.x}px`)
    body.el.style.setProperty('--y', `${body.y}px`)
    body.el.style.setProperty('--angle', `${body.angle}rad`)
    body.el.style.zIndex = body.level
  }

  function place(body, x, y) {
    body.x = x
    body.y = y
    bound(body, dimensions)
    render(body)
  }

  function bringForward(body) {
    body.level = ++level
    render(body)
  }

  function select(body) {
    selected?.el.setAttribute('aria-pressed', 'false')
    selected = body
    if (!body) return
    body.el.setAttribute('aria-pressed', 'true')
    bringForward(body)
    status.textContent = `${body.name} selected. Tap an open spot to place it.`
  }

  function halt() {
    cancelAnimationFrame(frame)
    frame = 0
    previousTime = 0
    if (gliding) stop(gliding)
    gliding = null
  }

  function update(time) {
    frame = 0
    const dt = previousTime ? Math.min((time - previousTime) / 1000, .04) : 1 / 60
    previousTime = time
    const stillMoving = glide(gliding, dimensions, dt)
    render(gliding)
    if (stillMoving) frame = requestAnimationFrame(update)
    else halt()
  }

  function reset(announce = false) {
    finishGrab()
    halt()
    select(null)
    placement = null
    const layout = dimensions.width < 650 ? 'phone' : 'desktop'
    bodies.forEach((body, i) => {
      body.level = i + 1
      place(body, body[layout][0] * dimensions.width, body[layout][1] * dimensions.height)
    })
    level = bodies.length
    if (announce) status.textContent = 'Sticker Shelf reset.'
  }

  function measure() {
    const width = desk.clientWidth
    const height = desk.clientHeight
    if (!width || !height || (dimensions?.width === width && dimensions?.height === height)) return
    const previous = dimensions
    dimensions = { width, height }
    for (const body of bodies) {
      body.width = body.el.offsetWidth
      body.height = body.el.offsetHeight
    }
    if (!previous) {
      reset()
      return
    }
    finishGrab()
    halt()
    placement = null
    for (const body of bodies) place(body, body.x * width / previous.width, body.y * height / previous.height)
  }

  function point(event) {
    const rect = desk.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top, t: event.timeStamp }
  }

  function inside({ x, y }) {
    return x >= 0 && y >= 0 && x < dimensions.width && y < dimensions.height
  }

  function setCursor(event) {
    desk.toggleAttribute('data-mouse', event.pointerType === 'mouse' && inside(point(event)))
  }

  function beginGrab(event, body) {
    if (!dimensions || grab || event.button !== 0 || !event.isPrimary) return
    try {
      body.el.setPointerCapture(event.pointerId)
    } catch {
      return
    }
    halt()
    bringForward(body)
    const start = point(event)
    grab = {
      body, id: event.pointerId, start,
      offsetX: body.x - start.x,
      offsetY: body.y - start.y,
      samples: [{ x: body.x, y: body.y, t: start.t }],
      moved: false,
    }
    body.el.classList.add('is-held')
    desk.classList.add('is-grabbing')
    setCursor(event)
  }

  function moveGrab({ x, y, t }) {
    const { body, start, offsetX, offsetY, samples } = grab
    if (!grab.moved && Math.hypot(x - start.x, y - start.y) < TAP_DISTANCE) return
    grab.moved = true
    select(null)
    place(body, x + offsetX, y + offsetY)
    samples.push({ x: body.x, y: body.y, t })
    while (samples.length > 1 && t - samples[0].t > 125) samples.shift()
  }

  function drag(event) {
    if (!dimensions) return
    setCursor(event)
    if (!grab || grab.id !== event.pointerId) return
    if (!grab.body.el.hasPointerCapture(grab.id)) finishGrab()
    else moveGrab(point(event))
  }

  function finishGrab(event) {
    if (!grab || (event && event.pointerId !== grab.id)) return
    const { body, id, samples } = grab
    const released = event?.type === 'pointerup' && body.el.hasPointerCapture(id)
    if (released) {
      const current = point(event)
      const last = samples.at(-1)
      if (Math.hypot(current.x + grab.offsetX - last.x, current.y + grab.offsetY - last.y) > 1) moveGrab(current)
    }
    const moved = grab.moved
    grab = null
    body.el.classList.remove('is-held')
    desk.classList.remove('is-grabbing')
    if (body.el.hasPointerCapture(id)) body.el.releasePointerCapture(id)
    if (!released) return
    if (!moved) {
      select(selected === body ? null : body)
      return
    }
    if (!motion.matches) {
      Object.assign(body, releaseVelocity(samples, event.timeStamp))
      if (body.vx || body.vy) {
        gliding = body
        frame = requestAnimationFrame(update)
      }
    }
  }

  function nudge(event, body) {
    const direction = arrows[event.key]
    if (!direction || grab || !dimensions) return
    event.preventDefault()
    halt()
    bringForward(body)
    const distance = event.shiftKey ? 32 : 14
    place(body, body.x + direction[0] * distance, body.y + direction[1] * distance)
    status.textContent = `${body.name} at ${Math.round(100 * body.x / dimensions.width)}% across, ${Math.round(100 * body.y / dimensions.height)}% down.`
  }

  for (const body of bodies) {
    body.el.addEventListener('pointerdown', (event) => beginGrab(event, body))
    body.el.addEventListener('lostpointercapture', finishGrab)
    body.el.addEventListener('focus', () => {
      if (!grab && body.el.matches(':focus-visible') && dimensions) bringForward(body)
    })
    body.el.addEventListener('keydown', (event) => nudge(event, body))
    body.el.addEventListener('click', (event) => {
      if (event.detail === 0) select(selected === body ? null : body)
    })
  }

  desk.addEventListener('pointerenter', (event) => { if (dimensions) setCursor(event) })
  desk.addEventListener('pointermove', drag)
  desk.addEventListener('pointerleave', () => {
    desk.removeAttribute('data-mouse')
    if (grab && !grab.body.el.hasPointerCapture(grab.id)) finishGrab()
  })
  desk.addEventListener('pointerdown', (event) => {
    if (event.target === desk && selected && event.isPrimary && event.button === 0) {
      placement = { id: event.pointerId, body: selected, start: point(event) }
    }
  })
  window.addEventListener('pointerup', (event) => {
    finishGrab(event)
    if (placement?.id !== event.pointerId) return
    const { body, start } = placement
    placement = null
    const target = point(event)
    if (inside(target) && Math.hypot(target.x - start.x, target.y - start.y) < TAP_DISTANCE) {
      place(body, target.x, target.y)
      select(null)
      status.textContent = `${body.name} placed.`
    }
  })
  window.addEventListener('pointercancel', (event) => {
    finishGrab(event)
    if (placement?.id === event.pointerId) placement = null
    desk.removeAttribute('data-mouse')
  })
  window.addEventListener('blur', () => {
    finishGrab()
    placement = null
    desk.removeAttribute('data-mouse')
  })
  window.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return
    finishGrab()
    select(null)
    placement = null
  })
  motion.addEventListener('change', () => {
    finishGrab()
    halt()
  })
  section.querySelector('[data-reset]').addEventListener('click', () => { if (dimensions) reset(true) })
  measure()
  new ResizeObserver(measure).observe(desk)
}
