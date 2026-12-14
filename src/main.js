import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/dm-sans'
import './styles.css'
import { archive, cutouts, portfolio, projects } from './content.js'
import { mountPlayLab } from './play-lab.js'

const media = (file) => `${import.meta.env.BASE_URL}media/${file}`

function make(tag, className, content) {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (content) node.textContent = content
  return node
}

function picture(item, alt = item.alt) {
  const node = make('img')
  node.src = media(item.image)
  node.alt = alt
  node.loading = 'lazy'
  node.decoding = 'async'
  return node
}

function arrow(direction = '') {
  const icon = make('span', `arrow ${direction}`)
  icon.setAttribute('aria-hidden', 'true')
  return icon
}

function applyPortfolio() {
  for (const node of document.querySelectorAll('[data-copy]')) {
    node.textContent = portfolio[node.dataset.copy]
  }
  const resume = document.querySelector('[data-resume]')
  if (portfolio.resume) resume.href = portfolio.resume
  else resume.remove()

  document.querySelector('[data-email]').href = `mailto:${portfolio.email}`
  document.querySelectorAll('[data-linkedin]').forEach((link) => { link.href = portfolio.linkedin })
  document.querySelector('[data-skills]').append(...portfolio.skills.map((skill) => make('li', '', skill)))
}

function renderShowcase() {
  const fan = document.querySelector('[data-fan]')
  const index = document.querySelector('[data-project-index]')
  const status = document.querySelector('[data-fan-status]')
  const cards = []
  const indexLinks = []

  for (const project of projects) {
    const href = `#${project.id}`
    const card = make('a', `fan-card frame-${project.color}`)
    card.href = href
    const caption = make('span', 'fan-caption', project.title)
    caption.append(arrow('diagonal'))
    card.append(picture(project, ''), caption)
    const link = make('a', '', project.title)
    link.href = href
    link.append(arrow('diagonal'))
    cards.push(card)
    indexLinks.push(link)
    fan.append(card)
    index.append(link)
  }

  let active = 0

  function show(projectIndex, announce = false) {
    active = (projectIndex + cards.length) % cards.length
    cards.forEach((card, i) => {
      card.dataset.slot = (i - active + cards.length) % cards.length
      indexLinks[i].classList.toggle('is-current', i === active)
    })
    if (announce) status.textContent = `Featured project: ${projects[active].title}.`
  }

  document.querySelectorAll('[data-fan-step]').forEach((button) => {
    button.addEventListener('click', () => show(active + Number(button.dataset.fanStep), true))
  })
  cards.forEach((card, i) => card.addEventListener('focus', () => show(i)))
  show(0)
}

function renderProjects() {
  const target = document.querySelector('[data-projects]')
  for (const project of projects) {
    const detail = make('article', 'project-detail')
    detail.id = project.id
    const figure = make('figure', 'detail-figure')
    figure.append(picture(project), make('figcaption', '', project.caption))
    const copy = make('div', 'project-copy')
    const heading = make('h3', '', project.title)
    heading.id = `${project.id}-title`
    detail.setAttribute('aria-labelledby', heading.id)
    copy.append(heading, make('p', 'project-role', project.role))

    const notes = make('dl', 'project-notes')
    for (const [label, text] of [['What I designed', project.design], ['Why', project.reason], ['Next test', project.next]]) {
      const block = make('div')
      block.append(make('dt', '', label), make('dd', '', text))
      notes.append(block)
    }
    copy.append(notes)
    if (project.action) {
      const { href, label } = project.action
      const link = make('a', 'text-link', label)
      link.href = href
      const internal = href.startsWith('#')
      if (!internal) {
        link.target = '_blank'
        link.rel = 'noopener'
      }
      link.append(arrow(internal ? 'down' : 'diagonal'))
      copy.append(link)
    }
    detail.append(figure, copy)
    target.append(detail)
  }
}

function renderArchive() {
  const target = document.querySelector('[data-archive]')
  for (const [index, item] of archive.entries()) {
    const card = make('article', index < 2 ? 'archive-card archive-featured' : 'archive-card')
    card.append(picture(item), make('h3', '', item.name), make('p', '', item.description))
    target.append(card)
  }
}

function renderCutouts() {
  const target = document.querySelector('[data-cutouts]')
  for (const item of cutouts) {
    const prop = make('button', 'prop')
    prop.type = 'button'
    prop.dataset.prop = item.id
    prop.setAttribute('aria-label', item.name)
    prop.setAttribute('aria-pressed', 'false')
    prop.style.aspectRatio = `${item.width} / ${item.height}`
    const art = picture(item, '')
    art.width = item.width
    art.height = item.height
    art.draggable = false
    prop.append(art, make('span', 'prop-hit'))
    target.append(prop)
  }
}

applyPortfolio()
renderShowcase()
renderProjects()
renderArchive()
renderCutouts()
mountPlayLab(document.querySelector('#play-lab'), cutouts)
