export function mountGameReel(reel, clips, media) {
  const stage = reel.querySelector('[data-reel-stage]')
  const name = reel.querySelector('[data-reel-name]')
  const position = reel.querySelector('[data-reel-position]')
  const status = reel.querySelector('[data-reel-status]')
  const hint = reel.querySelector('[data-reel-hint]')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const finePointer = matchMedia('(any-hover: hover) and (any-pointer: fine)')
  const template = document.createElement('template')
  template.innerHTML = `
    <figure class="reel-card">
      <video muted playsinline loop preload="none" aria-hidden="true"></video>
      <button class="reel-select" type="button" tabindex="-1"></button>
      <button class="reel-play" type="button">
        <span class="reel-play-icon" aria-hidden="true"></span>
        <span data-play-text></span>
      </button>
    </figure>`

  const cards = clips.map((clip) => {
    const el = template.content.firstElementChild.cloneNode(true)
    const video = el.querySelector('video')
    const select = el.querySelector('.reel-select')
    const play = el.querySelector('.reel-play')
    select.setAttribute('aria-label', `Show ${clip.title}`)
    video.poster = media(clip.poster)
    video.muted = true
    el.classList.add(`frame-${clip.color}`)
    stage.append(el)
    return { el, video, select, play, label: play.querySelector('[data-play-text]'), title: clip.title, videoFile: clip.video }
  })

  let active
  let playing
  let keyboardPlayback
  let hovered

  function paintPlayback(card, isPlaying) {
    card.el.classList.toggle('is-playing', isPlaying)
    card.label.textContent = isPlaying ? 'Pause' : 'Play'
    card.play.setAttribute('aria-label', `${card.label.textContent} ${card.title}`)
  }

  function pause() {
    if (!playing) return
    playing.video.pause()
    paintPlayback(playing, false)
    playing = null
    keyboardPlayback = null
  }

  function play(card, keyboard = false) {
    if (card !== cards[active] || playing === card || document.hidden) return
    pause()
    playing = card
    keyboardPlayback = keyboard ? card : null
    if (!card.video.hasAttribute('src')) card.video.src = media(card.videoFile)
    paintPlayback(card, true)
    card.video.play().catch(() => {
      if (playing !== card) return
      pause()
      status.textContent = 'Preview playback is unavailable. Try the Play button.'
    })
  }

  function show(index, announce = false) {
    const next = (index + cards.length) % cards.length
    if (active === next) return
    const focusWasOnCard = cards[active]?.el.contains(document.activeElement)
    pause()
    hovered = null
    active = next
    cards.forEach((card, i) => {
      const offset = (i - active + cards.length) % cards.length
      card.el.dataset.slot = offset === 0 ? 'center' : offset <= cards.length / 2 ? 'right' : 'left'
      card.play.hidden = i !== active
      card.select.hidden = i === active
    })
    name.textContent = cards[active].title
    position.textContent = `${active + 1} / ${cards.length}`
    if (focusWasOnCard) cards[active].play.focus({ preventScroll: true })
    if (announce) status.textContent = `Clip ${active + 1} of ${cards.length}. ${cards[active].title}.`
  }

  function updateHint() {
    hint.textContent = finePointer.matches && !reduced.matches
      ? 'Temporary clips · Hover to play'
      : 'Temporary clips · Press Play to preview'
  }

  cards.forEach((card, i) => {
    paintPlayback(card, false)
    card.el.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse' || reduced.matches || cards[active] !== card) return
      hovered = card
      play(card)
    })
    card.el.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'mouse') return
      if (hovered === card) hovered = null
      if (playing === card && keyboardPlayback !== card) pause()
    })
    card.select.addEventListener('click', () => show(i, true))
    card.play.addEventListener('click', (event) => {
      if (playing === card) pause()
      else play(card, event.detail === 0)
    })
    card.play.addEventListener('blur', () => {
      if (keyboardPlayback === card && hovered !== card) pause()
    })
  })

  reel.querySelectorAll('[data-reel-step]').forEach((button) => {
    button.addEventListener('click', () => show(active + Number(button.dataset.reelStep), true))
  })
  reduced.addEventListener('change', () => {
    pause()
    updateHint()
  })
  finePointer.addEventListener('change', updateHint)
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause() })
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) pause()
  }).observe(stage)
  updateHint()
  show(0)
}
