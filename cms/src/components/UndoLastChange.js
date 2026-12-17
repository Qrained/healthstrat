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
      return text.length > 80 ? text.slice(0, 77) + '…' : text
    }
    lines.push(path + '\n' + show(current) + ' → ' + show(previous))
  }
  return lines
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
    if (blocked.current) return window.alert('Save or discard your edits before using Undo.')
    setBusy(true)
    const url = '/api/globals/' + encodeURIComponent(globalSlug) + '/versions'
    let sent = false
    try {
      const [now, old] = await history(url)
      if (!old) return window.alert('Undo needs two consecutive published versions. Check Versions for earlier content or a saved draft.')
      const diff = changes(now.version, old.version)
      if (!diff.length) return window.alert('No content changes found. Check Versions for earlier content.')
      const stamp = row => new Date(row.updatedAt).toLocaleString()
      const prompt = [
        'Restore the entire ' + globalSlug.replaceAll('-', ' ') + '?',
        'Current: ' + stamp(now) + '\nRestore: ' + stamp(old),
        'Now → After restore', ...diff.slice(0, 3),
        ...(diff.length > 3 ? ['Plus ' + (diff.length - 3) + ' more changes.'] : []),
        'OK restores and publishes the previous version in the CMS. Cancel keeps the current version.'
      ].join('\n\n')
      if (blocked.current || !window.confirm(prompt)) return
      const [latest, target] = await history(url)
      if (blocked.current || latest?.id !== now.id || target?.id !== old.id ||
          latest.updatedAt !== now.updatedAt || target.updatedAt !== old.updatedAt) {
        return window.alert('The content changed. Refresh and check Versions before trying again.')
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
      window.alert('Previous version restored in the CMS. Rebuild the website to show the change.')
      window.location.reload()
    } catch (error) {
      console.error('Undo verification', error)
      window.alert(sent
        ? 'The restore may already have worked. Refresh and check the page before using Undo again.'
        : 'Could not check page history. No restore was requested.')
    } finally {
      setBusy(false)
    }
  }

  return createElement('button', {
    type: 'button', onClick: undo, disabled: busy,
    style: { color: 'inherit', background: 'transparent', border: '1px solid var(--theme-elevation-250)', borderRadius: 4, padding: '7px 10px', cursor: busy ? 'wait' : 'pointer' }
  }, busy ? 'Checking…' : 'Restore Previous Version')
}
