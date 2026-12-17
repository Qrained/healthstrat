'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

function enhance(form, fields) {
  const setup = fields.length === 2
  const placements = []
  const note = document.createElement('div')
  note.setAttribute('role', 'alert')
  note.style.cssText = 'margin:0 0 16px;border-inline-start:3px solid #ed846e;padding:10px 14px;background:#ed846e18;line-height:1.5'
  function report(message) {
    note.hidden = !message
    note.textContent = message
    requestAnimationFrame(() => placements.forEach(place => place()))
  }
  report('')
  fields[0].parentElement.before(note)
  const restore = fields.map((field, i) => {
    const parent = field.parentElement
    field.dataset.hsPassword = 'true'
    const padding = field.style.paddingRight
    field.style.paddingRight = '52px'
    const button = document.createElement('button')
    button.type = 'button'
    button.style.cssText = 'position:fixed;display:grid;place-items:center;width:36px;height:36px;padding:0;background:transparent;border:0;color:var(--theme-text, #888);cursor:pointer;z-index:2147483000;border-radius:6px'
    function draw(visible) {
      field.type = visible ? 'text' : 'password'
      button.title = (visible ? 'Hide ' : 'Show ') + (i ? 'confirmation password' : 'password')
      button.setAttribute('aria-label', button.title)
      button.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M2 12Q12 -4 22 12Q12 28 2 12Z"/><circle cx="12" cy="12" r="3"/>' + (visible ? '<path d="M3 3L21 21"/>' : '') + '</svg>'
    }
    draw(false)
    button.onclick = () => draw(field.type === 'password')
    document.body.append(button)
    function place() {
      const rect = field.getBoundingClientRect()
      button.style.display = rect.width && rect.height ? 'grid' : 'none'
      button.style.left = rect.right - 40 + 'px'
      button.style.top = rect.top + rect.height / 2 - 18 + 'px'
    }
    placements.push(place)
    const resize = new ResizeObserver(place)
    place()
    window.addEventListener('scroll', place, true)
    window.addEventListener('resize', place)
    resize.observe(field)
    resize.observe(parent)
    return () => {
      placements.splice(placements.indexOf(place), 1)
      resize.disconnect()
      button.remove()
      field.type = 'password'
      field.style.paddingRight = padding
      delete field.dataset.hsPassword
      window.removeEventListener('scroll', place, true)
      window.removeEventListener('resize', place)
    }
  })

  let start = Infinity
  function validate(submit) {
    const email = form.querySelector('input[type=email],input[name=email]')
    if (submit && email && (!email.value.trim() || email.validity.typeMismatch)) return 'Enter a valid email address.'
    if (submit && fields.some(f => !f.value)) return setup ? 'Fill in both password fields.' : 'Enter your password.'
    if (setup && fields[1].value && fields[0].value !== fields[1].value) return 'Passwords do not match. Use the eye icons to compare both entries.'
    return ''
  }
  function edit() {
    start = Infinity
    report(validate(false))
  }
  function submit(event) {
    const error = validate(true)
    report(error)
    if (error) {
      event.preventDefault()
      event.stopPropagation()
    } else start = performance.now()
  }
  function failure(status) {
    if (start === Infinity) return
    const action = setup ? 'Account creation' : 'Sign-in'
    const reason = {
      400: 'Check the email and password fields.',
      401: 'Check your sign-in details or reload the page.',
      403: 'Access denied. Refresh the page and check your session.',
      404: 'The authentication endpoint was not found.',
      409: 'A record conflicts with this request. Check whether setup is already complete.',
      422: 'Check the highlighted fields.',
      429: 'Too many attempts. Wait before trying again.',
    }[status] || (status >= 500 ? 'The server encountered an error. Check the Wrangler log.' : 'Check your connection and the Wrangler log before retrying.')
    report(action + (status ? ' (HTTP ' + status + ')' : '') + ' could not be confirmed. ' + reason)
  }
  const requests = new PerformanceObserver(list => {
    for (const entry of list.getEntries()) {
      if (entry.startTime < start) continue
      const url = new URL(entry.name)
      if (url.origin === location.origin && /^\/api\/users\/(first-register|login)\/?$/.test(url.pathname) && entry.responseStatus >= 400) failure(entry.responseStatus)
    }
  })
  requests.observe({entryTypes:['resource']})
  const alerts = new MutationObserver(records => {
    if (note.textContent) return
    for (const record of records) for (const node of record.addedNodes) {
      if (node.textContent?.trim() === 'Something went wrong.') {
        if (start === Infinity) start = performance.now()
        failure()
      }
    }
  })
  alerts.observe(document.body, {childList:true, subtree:true})
  form.addEventListener('input', edit)
  form.addEventListener('submit', submit, true)
  return () => {
    alerts.disconnect()
    requests.disconnect()
    form.removeEventListener('input', edit)
    form.removeEventListener('submit', submit, true)
    note.remove()
    restore.reverse().forEach(fn => fn())
  }
}

export default function AdminLayout({children}) {
  const path = usePathname()
  useEffect(() => {
    if (!/^\/admin\/(create-first-user|login)\/?$/.test(path)) return
    let cleanup
    let current = []
    const observer = new MutationObserver(attach)
    function attach() {
      const fields = Array.from(document.querySelectorAll('input[type=password],input[data-hs-password]'))
        .filter(input => input.getBoundingClientRect().width > 0 && getComputedStyle(input).visibility !== 'hidden')
        .slice(0, path.includes('create-first-user') ? 2 : 1)
      if (current.length === fields.length && fields.every((field, i) => current[i] === field)) return
      cleanup?.()
      cleanup = undefined
      current = fields
      if (!fields.length) return
      const form = fields[0].closest('form') || document.body
      cleanup = enhance(form, fields)
    }
    observer.observe(document.body, {childList:true, subtree:true, attributes:true, attributeFilter:['type','class','hidden']})
    window.addEventListener('load', attach)
    attach()
    return () => {
      window.removeEventListener('load', attach)
      observer.disconnect()
      cleanup?.()
    }
  }, [path])
  return children
}
