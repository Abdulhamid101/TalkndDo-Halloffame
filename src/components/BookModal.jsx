import { useState } from 'react'
import { MERCH } from '../data.js'

export default function BookModal({ item, onClose, onSubmit }) {
  const available = MERCH.filter((m) => !m.soldOut)
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [chosen, setChosen] = useState(item?.name || available[0]?.name || '')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  async function submit() {
    if (!name.trim()) {
      setErr('Enter the name to put on the Hall of Fame.')
      return
    }
    if (!contact.trim()) {
      setErr('Add a WhatsApp number or handle so you can be reached.')
      return
    }
    setBusy(true)
    setErr('')
    try {
      await onSubmit({ name: name.trim(), item: chosen, contact: contact.trim() })
    } catch {
      setErr('Something went wrong saving that. Try again.')
      setBusy(false)
    }
  }

  return (
    <div className="modal-scrim" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>Claim your spot</h3>
          <button className="x" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <label className="field">
          <span>Name for the Hall of Fame</span>
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. TalkndDo"
            onKeyDown={(e) => e.key === 'Enter' && submit()}
          />
        </label>

        <label className="field">
          <span>WhatsApp / phone / IG handle</span>
          <input
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="e.g. 0803… or @TalkndDo"
            onKeyDown={(e) => e.key === 'Enter' && submit()}
          />
        </label>

        <label className="field">
          <span>Which item</span>
          <select value={chosen} onChange={(e) => setChosen(e.target.value)}>
            {available.map((m) => (
              <option key={m.id} value={m.name}>
                {m.name}
              </option>
            ))}
          </select>
        </label>

        {err && <p className="notice error">{err}</p>}

        <button className="book-btn wide" onClick={submit} disabled={busy}>
          {busy ? 'Adding you…' : 'Add me to the Hall of Fame'}
        </button>
        <p className="qr-tip">Your contact stays private — only the owner sees it.</p>
      </div>
    </div>
  )
}
