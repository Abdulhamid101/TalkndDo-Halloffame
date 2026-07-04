import { useState } from 'react'
import { MERCH } from '../data.js'

export default function MerchCollection({ onBook }) {
  const [i, setI] = useState(0)
  const item = MERCH[i]
  const go = (d) => setI((prev) => (prev + d + MERCH.length) % MERCH.length)

  if (!item) {
    return (
      <section className="merch">
        <p className="notice">
          No merch yet. Add items in <code>src/data.js</code>.
        </p>
      </section>
    )
  }

  const sold = item.soldOut

  return (
    <section className="merch">
      <header className="merch-head">
        <h2>Merch Collection</h2>
      </header>

      <div className="card">
        <div className="card-media">
          {item.image ? (
            <img src={item.image} alt={item.name} className={sold ? 'dim' : ''} />
          ) : (
            <div className="media-placeholder">Add an image in data.js</div>
          )}
          {sold && <span className="sold-stamp">Sold out</span>}
        </div>

        <div className="card-body">
          <h3 className="product-name">{item.name}</h3>
          <p className="product-sub">{item.subtitle}</p>
          {item.price && <p className="product-price">{item.price}</p>}

          {sold ? (
            <button className="book-btn sold" disabled>
              Sold out
            </button>
          ) : (
            <button className="book-btn" onClick={() => onBook(item)}>
              Book this
            </button>
          )}
        </div>

        <div className="card-foot">
          <button className="nav-arrow" onClick={() => go(-1)} aria-label="Previous">
            ‹
          </button>
          <div className="dots">
            {MERCH.map((m, k) => (
              <span
                key={k}
                className={
                  (k === i ? 'dot on' : 'dot') + (m.soldOut ? ' dot-sold' : '')
                }
                onClick={() => setI(k)}
              />
            ))}
          </div>
          <button className="nav-arrow" onClick={() => go(1)} aria-label="Next">
            ›
          </button>
        </div>
      </div>
    </section>
  )
}
