import { BRAND } from '../data.js'

export default function HallOfFame({
  bookings,
  loading,
  error,
  slots,
  justAddedId,
  onOpenAdmin,
}) {
  const rows = Array.from({ length: slots }, (_, i) => bookings[i] || null)
  const left = rows.slice(0, Math.ceil(slots / 2))
  const right = rows.slice(Math.ceil(slots / 2))
  const filled = bookings.length

  return (
    <section className="hall">
      <header className="hall-head">
        <button
          className="crest"
          onClick={onOpenAdmin}
          title="Admin"
          aria-label="Open admin"
        >
          ✦
        </button>
        <h1 className="wordmark">{BRAND.name}</h1>
        <p className="hall-sub">{BRAND.tagline}</p>
      </header>

      <div className="plaque">
        <div className="plaque-inner">
          <div className="plaque-title">Those who copped the merch</div>
          <div className="plaque-count">
            {filled} / {slots} claimed
          </div>

          {error && <p className="notice error">{error}</p>}
          {loading && !error && <p className="notice">Loading the roll of honour…</p>}

          {!loading && !error && (
            <div className="columns">
              <ol className="col" start={1}>
                {left.map((b, i) => (
                  <Row key={i} index={i + 1} entry={b} hot={b && b.id === justAddedId} />
                ))}
              </ol>
              <ol className="col" start={left.length + 1}>
                {right.map((b, i) => (
                  <Row
                    key={i}
                    index={left.length + i + 1}
                    entry={b}
                    hot={b && b.id === justAddedId}
                  />
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function Row({ index, entry, hot }) {
  return (
    <li className={hot ? 'row hot' : 'row'}>
      <span className="num">{index}.</span>
      {entry ? (
        <span className="name">
          {entry.name}
          {entry.item ? <em className="item"> — {entry.item}</em> : null}
        </span>
      ) : (
        <span className="blank" aria-hidden="true" />
      )}
    </li>
  )
}
