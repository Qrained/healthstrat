'use client'

import { createElement, useRef, useState } from 'react'
import { useDocumentInfo, useFormModified } from '@payloadcms/ui'

function changes(current, previous, path = '', lines = []) {
  if (current === previous) return lines
  if (current && previous && typeof current === 'object' && typeof previous === 'object') {
    for (const key of new Set([...Object.keys(current), ...Object.keys(previous)])) {
      if (['updatedAt', 'createdAt', 'id', '_status', 'globalType'].includes(key)) continue
      const label = key.replace(/([A-Z])/g, ' $1').trim()
      changes(current[key], previous[key], path ? path + ' / ' + label : label, lines)
    }
  } else {
    const show = v => {
      const text = typeof v === 'object' && v ? '[group of fields]' : String(v ?? '(empty)')
      return text || '(empty)'
    }
    lines.push({ path, current: show(current), previous: show(previous) })
  }
  return lines
}


// Native dialog keeps keyboard focus inside the review, including in the admin toolbar.
function review(title, message, preview, success = false) {
  return new Promise(resolve => {
    const dialog = document.createElement('dialog')
    dialog.className = 'hs-review'
    dialog.setAttribute('aria-labelledby', 'hs-review-title')
    const add = (parent, tag, value, cls) => {
      const node = document.createElement(tag)
      if (cls) node.className = cls
      if (value) node.textContent = value
      parent.append(node)
      return node
    }
    add(dialog, 'style', `
      dialog.hs-review{--line:var(--theme-elevation-150,#383b40);--accent:#087762;
        position:fixed;inset:0;margin:auto;width:min(460px,94vw);max-height:88dvh;
        background:var(--theme-bg,#191b1e);color:var(--theme-text,#fafafa);
        border:1px solid var(--line);border-radius:18px;padding:0;
        box-shadow:0 28px 100px #0005;font:14px/1.5 system-ui;text-align:left;white-space:normal}
      .hs-review[open]{display:flex;flex-direction:column}
      .hs-review::backdrop{background:#070c16a6;backdrop-filter:blur(4px)}
      dialog.hs-review.wide{width:min(656px,94vw)}
      .hs-review article{padding:26px;overflow:auto;overflow-wrap:anywhere}
      .hs-review .mark{display:grid;place-items:center;width:44px;height:44px;border-radius:14px;
        background:#80ddc52b;color:var(--accent);font:600 26px system-ui}
      [data-theme=dark] .hs-review{--accent:#83e6c9}
      .hs-review h2{font:600 23px/1.25 system-ui;letter-spacing:-.6px;margin:16px 0 8px}
      .hs-review p{margin:0;opacity:.8}
      .hs-review section{margin-top:22px}
      .hs-review .pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:8px}
      .hs-review .cell{border:1px solid var(--line);border-radius:10px;padding:14px;white-space:pre-wrap}
      .hs-review .after{background:#59cfac15;border-color:#39b99677}
      .hs-review strong,.hs-review small{display:block}
      .hs-review small{font-size:12px;opacity:.75;margin:2px 0 12px}
      .hs-review .after strong{color:var(--accent)}
      .hs-review footer{display:flex;justify-content:flex-end;flex-wrap:wrap;gap:10px;
        border-top:1px solid var(--line);padding:16px 24px}
      .hs-review button{font:600 14px system-ui;cursor:pointer;border-radius:8px;
        padding:10px 16px;border:1px solid var(--line);background:transparent;color:inherit}
      .hs-review button.primary{background:#96e6cd;color:#083831;border-color:transparent}
      .hs-review button:hover{box-shadow:inset 0 0 0 2px #55897e}
      @media(max-width:540px){.hs-review .pair{grid-template-columns:1fr}.hs-review article{padding:18px}.hs-review footer{padding:14px}}
    `)
    const body = add(dialog, 'article')
    add(body, 'div', success ? '✓' : preview ? '↶' : 'i', 'mark').setAttribute('aria-hidden','true')
    add(body, 'h2', title).id = 'hs-review-title'
    add(body, 'p', message)
    if (preview) {
      dialog.classList.add('wide')
      const stamp = row => new Date(row.updatedAt).toLocaleString('en-GB', {
        dateStyle: 'medium', timeStyle: 'medium'
      })
      for (const field of preview.diff) {
        const group = add(body, 'section')
        add(group, 'strong', field.path.replace(/(^|\/ )(\w)/g, s => s.toUpperCase()))
        const pair = add(group, 'div', '', 'pair')
        for (const after of [false,true]) {
          const cell = add(pair, 'div', '', after ? 'cell after' : 'cell')
          add(cell, 'strong', after ? 'After restore' : 'Current')
          add(cell, 'small', stamp(after ? preview.old : preview.now))
          add(cell, 'div', after ? field.previous : field.current)
        }
      }
    }
    const footer = add(dialog, 'footer')
    function button(label, value, cls) {
      const btn = add(footer, 'button', label, cls)
      btn.type = 'button'
      btn.onclick = () => dialog.close(value)
    }
    if (preview) button('Cancel', 'cancel')
    button(preview ? 'Restore & publish' : success ? 'Done' : 'Close', 'accept', 'primary')
    dialog.onclose = () => {
      dialog.remove()
      resolve(dialog.returnValue === 'accept')
    }
    document.body.append(dialog)
    dialog.showModal()
  })
}

async function history(url) {
  const response = await fetch(url + '?depth=0&limit=2&sort=-updatedAt', { cache: 'no-store' })
  if (!response.ok) throw Error()
  const { docs } = await response.json()
  if (!Array.isArray(docs)) throw Error()
  return docs.filter(row => row.version?._status === 'published' && !row.autosave && !row.snapshot)
}

export default function UndoLastChange() {
  const { globalSlug, hasSavePermission, hasPublishPermission } = useDocumentInfo()
  const modified = useFormModified()
  const [busy, setBusy] = useState(false)
  const blocked = useRef(false)
  blocked.current = modified || hasSavePermission === false || hasPublishPermission === false
  if (!globalSlug || hasSavePermission === false || hasPublishPermission === false) return null

  async function undo() {
    if (busy) return
    if (blocked.current) return await review('Check version history', 'Save or discard your edits before restoring a version.')
    setBusy(true)
    const url = '/api/globals/' + encodeURIComponent(globalSlug) + '/versions'
    let sent = false
    try {
      const [now, old] = await history(url)
      if (!old) return await review('Check version history', 'Restoring requires two consecutive published versions. Check Versions for earlier content or a saved draft.')
      const diff = changes(now.version, old.version)
      if (!diff.length) return await review('Check version history', 'No content changes found. Check Versions for earlier content.')
      const name = globalSlug.replaceAll('-', ' ').replace(/\b\w/g, c => c.toUpperCase())
      if (blocked.current || !await review('Restore ' + name + '?',
        'This will publish the entire previous version in the CMS. Review the changes below.',
        { now, old, diff })) return
      const [latest, target] = await history(url)
      if (blocked.current || latest?.id !== now.id || target?.id !== old.id ||
          latest.updatedAt !== now.updatedAt || target.updatedAt !== old.updatedAt) {
        return await review('Check version history', 'The content changed. Refresh and check Versions before trying again.')
      }
      sent = true
      const response = await fetch(url + '/' + encodeURIComponent(old.id), {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}'
      })
      if (!response.ok) throw Error('HTTP ' + response.status)
      const [saved] = await history(url)
      if (!saved || saved.id === now.id || changes(saved.version, old.version).length) {
        throw Error('Published content could not be confirmed')
      }
      await review(name + ' restored', 'The previous version is published in the CMS. Rebuild the website to show it there.', null, true)
      window.location.reload()
    } catch (error) {
      console.error('Undo verification', error)
      await review('Check version history', sent
        ? 'The restore may already have worked. Refresh and check the page before restoring again.'
        : 'Could not check page history. No restore was requested.')
    } finally {
      setBusy(false)
    }
  }

  return createElement('button', {
    type: 'button', onClick: undo, disabled: busy,
    style: { color: 'inherit', background: 'transparent', border: '1px solid var(--theme-elevation-250)', borderRadius: 4, padding: '7px 10px', cursor: busy ? 'wait' : 'pointer' }
  }, busy ? 'Reviewing…' : 'Restore Previous Version')
}
