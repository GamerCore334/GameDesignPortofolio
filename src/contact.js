export function emailDraft(to, { name, email, message }) {
  const subject = `Portfolio inquiry from ${name.trim().replace(/[\r\n]+/g, ' ')}`
  const body = `${message.trim()}\r\n\r\nFrom: ${name.trim()}\r\nReply to: ${email.trim()}`
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function mountContact(form, email) {
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const fields = Object.fromEntries(new FormData(form))
    form.querySelector('#contact-help').textContent = 'If your email app didn’t open, use the direct email address.'
    window.location.href = emailDraft(email, fields)
  })
}
