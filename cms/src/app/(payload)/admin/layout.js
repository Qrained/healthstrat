'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

function enhance(form, fields) {
  const setup = fields.length === 2
  const note = document.createElement('div')
  note.setAttribute('role', 'alert')
  note.style.cssText = 'margin:0 0 16px;border-inline-start:3px solid #ed846e;padding:10px 14px;background:#ed846e18;line-height:1.5'
  function report(message) {
    note.hidden = !message
    note.textContent = message
  }
  report('')
  form.prepend(note)
  const restore = fields.map((field, i) => {
    const parent = field.parentElement
    const position = parent.style.position
    const padding = field.style.paddingRight
    if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative'
    field.style.paddingRight = '52px'
    const button = document.createElement('button')
    button.type = 'button'
    button.style.cssText = 'position:absolute;display:grid;place-items:center;width:36px;height:36px;padding:0;background:transparent;border:0;color:inherit;cursor:pointer;z-index:2;border-radius:6px'
    function draw(visible) {
      field.type = visible ? 'text' : 'password'
      button.title = (visible ? 'Hide ' : 'Show ') + (i ? 'confirmation password' : 'password')
      button.setAttribute('aria-label', button.title)
      button.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M2 12Q12 -4 22 12Q12 28 2 12Z"/><circle cx="12" cy="12" r="3"/>' + (visible ? '<path d="M3 3L21 21"/>' : '') + '</svg>'
    }
    draw(false)
    button.onclick = () => draw(field.type === 'password')
    parent.append(button)
    const resize = new ResizeObserver(() => {
      button.style.left = field.offsetLeft + field.offsetWidth - 40 + 'px'
      button.style.top = field.offsetTop + field.offsetHeight / 2 - 18 + 'px'
    })
    resize.observe(field)
    resize.observe(parent)
    return () => {
      resize.disconnect()
      button.remove()
      field.type = 'password'
      field.style.paddingRight = padding
      parent.style.position = position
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
    if (start === Infinity || note.textContent) return
    for (const record of records) for (const node of record.addedNodes) {
      if (node.textContent?.includes('Something went wrong')) failure()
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
    const observer = new MutationObserver(attach)
    function attach() {
      const form = document.querySelector('input[type=password]')?.form
      const fields = Array.from(form?.querySelectorAll('input[type=password]') || [])
      if (fields.length !== (path.includes('create-first-user') ? 2 : 1)) return
      observer.disconnect()
      cleanup = enhance(form, fields)
    }
    observer.observe(document.body, {childList:true, subtree:true})
    attach()
    return () => {
      observer.disconnect()
      cleanup?.()
    }
  }, [path])
  return children
}
