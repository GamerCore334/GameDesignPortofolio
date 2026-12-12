import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/dm-sans'
import './styles.css'
import { archive, projects } from './content.js'
import { mountPlayLab } from './play-lab.js'

const media = (file) => `${import.meta.env.BASE_URL}media/${file}`

function renderProjects(container) {
  const template = document.createElement('template')
  template.innerHTML = `
    <article class="project-card">
      <figure class="project-media">
        <img width="1080" height="630" loading="lazy">
        <figcaption class="media-label"></figcaption>
      </figure>
      <div class="project-copy">
        <p class="eyebrow project-kind"></p>
        <h3></h3>
        <p class="project-role"></p>
        <dl class="project-notes">
          <div><dt>Design decision</dt><dd></dd></div>
          <div><dt>Next test</dt><dd></dd></div>
        </dl>
      </div>
    </article>`
  for (const [index, project] of projects.entries()) {
    const card = template.content.firstElementChild.cloneNode(true)
    card.style.setProperty('--index', index)
    const img = card.querySelector('img')
    img.src = media(project.image)
    img.alt = project.alt
    card.querySelector('figcaption').textContent = project.caption
    card.querySelector('.project-kind').textContent = project.kind
    card.querySelector('h3').textContent = project.title
    card.querySelector('.project-role').textContent = project.role
    const [decision, next] = card.querySelectorAll('dd')
    decision.textContent = project.decision
    next.textContent = project.next
    if (project.action) {
      const { href, label, accessibleLabel } = project.action
      const external = !href.startsWith('#')
      const link = document.createElement('a')
      const icon = document.createElement('span')
      link.className = 'text-link project-link'
      link.href = href
      link.textContent = label
      icon.className = `arrow-icon ${external ? 'arrow-up-right' : 'arrow-down-right'}`
      icon.setAttribute('aria-hidden', 'true')
      link.append(icon)
      if (external) {
        link.target = '_blank'
        link.rel = 'noopener'
      }
      if (accessibleLabel) link.setAttribute('aria-label', accessibleLabel)
      card.querySelector('.project-copy').append(link)
    }
    container.append(card)
  }

  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('in-view')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.22 })
    container.querySelectorAll('.project-media').forEach((frame) => observer.observe(frame))
  }
}

function renderArchive(container) {
  const template = document.createElement('template')
  template.innerHTML = `
    <article class="archive-card">
      <img width="1280" height="720" loading="lazy">
      <div><h3></h3><p></p></div>
    </article>`
  for (const [index, item] of archive.entries()) {
    const card = template.content.firstElementChild.cloneNode(true)
    card.classList.toggle('archive-featured', index < 2)
    const img = card.querySelector('img')
    img.src = media(item.image)
    img.alt = item.alt
    card.querySelector('h3').textContent = item.name
    card.querySelector('p').textContent = item.description
    container.append(card)
  }
}

renderProjects(document.querySelector('[data-projects]'))
renderArchive(document.querySelector('[data-archive]'))
mountPlayLab(document.querySelector('#play-lab'))
