import { useState } from 'react'
import { store } from '../store.js'
import { ADMIN_PASSCODE } from '../data.js'

function waLink(contact) {
  if (!contact) return null
  const digits = contact.replace(/[^\d]/g, '')
  if (digits.length < 7) return null
  const intl = digits.startsWith('0') ? '234' + digits.slice(1) : digits
  return `https://wa.me/${intl}`
}

export default function Admin({ bookings, onClose, onChanged }) {
  const [ok, setOk] = useState(false)
  const [pass, setPass] = useState('')
  const [editId, setEditId] = useState(null)
  const [draft, setDraft] = useState({ name: '', item: '', contact: '' })

  function unlock() {
    if (pass === ADMIN_PASSCODE) setOk(true)
  }

  async function save(id) {
    await store.update(id, draft)
    setEditId(null)
    await onChanged()
  }

  async function del(id) {
    if (!confirm('Remove this entry from the Hall of Fame?')) return
    await store.remove(id)
    await onChanged()
  }

  return (
    <div className="modal-scrim" onClick={onClose}>
      <div className="modal admin" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>Admin</h3>
          <button className="x" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        {!ok ? (
          <>
            <label className="field">
              <span>Passcode</span>
              <input
                type="password"
                autoFocus
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && unlock()}
                placeholder="Enter admin passcode"
              />
            </label>
            <button className="book-btn wide" onClick={unlock}>
              Unlock
            </button>
            <p className="qr-tip">
              Change this passcode in <code>src/data.js</code>.
            </p>
          </>
        ) : (
          <div className="admin-list">
            {bookings.length === 0 && <p className="notice">No entries yet.</p>}
            {bookings.map((b, i) => (
              <div className="admin-row" key={b.id}>
                <span className="admin-num">{i + 1}.</span>
                {editId === b.id ? (
                  <div className="admin-edit">
                    <input
                      value={draft.name}
                      onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                      placeholder="Name"
                    />
                    <input
                      value={draft.item}
                      onChange={(e) => setDraft({ ...draft, item: e.target.value })}
                      placeholder="Item"
                    />
                    <input
                      value={draft.contact}
                      onChange={(e) => setDraft({ ...draft, contact: e.target.value })}
                      placeholder="Contact"
                    />
                    <button className="mini" onClick={() => save(b.id)}>
                      Save
                    </button>
                    <button className="mini ghost" onClick={() => setEditId(null)}>
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    <span className="admin-name">
                      <strong>{b.name}</strong>
                      {b.item ? <em> — {b.item}</em> : null}
                      {b.contact ? (
                        <span className="admin-contact">
                          {waLink(b.contact) ? (
                            <a href={waLink(b.contact)} target="_blank" rel="noreferrer">
                              {b.contact} · message
                            </a>
                          ) : (
                            b.contact
                          )}
                        </span>
                      ) : null}
                    </span>
                    <button
                      className="mini"
                      onClick={() => {
                        setEditId(b.id)
                        setDraft({
                          name: b.name,
                          item: b.item || '',
                          contact: b.contact || '',
                        })
                      }}
                    >
                      Edit
                    </button>
                    <button className="mini danger" onClick={() => del(b.id)}>
                      Delete
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
