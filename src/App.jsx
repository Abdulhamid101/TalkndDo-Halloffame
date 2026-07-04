import { useEffect, useState, useCallback } from 'react'
import { store } from './store.js'
import { BRAND } from './data.js'
import HallOfFame from './components/HallOfFame.jsx'
import MerchCollection from './components/MerchCollection.jsx'
import BookModal from './components/BookModal.jsx'
import QRView from './components/QRView.jsx'
import Admin from './components/Admin.jsx'

// If the URL ends with #hall (what the QR code points to), open the
// Hall of Fame first. Otherwise start on the Merch Collection.
function initialTab() {
  return window.location.hash.replace('#', '') === 'hall' ? 'hall' : 'merch'
}

export default function App() {
  const [tab, setTab] = useState(initialTab)
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [bookingItem, setBookingItem] = useState(null) // merch item being booked
  const [adminOpen, setAdminOpen] = useState(false)
  const [justAddedId, setJustAddedId] = useState(null)

  const refresh = useCallback(async () => {
    try {
      setError('')
      const list = await store.list()
      setBookings(list)
    } catch (e) {
      setError('Could not load the list. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  async function handleBook({ name, item, contact }) {
    const entry = await store.add({ name, item, contact })
    setBookingItem(null)
    setJustAddedId(entry.id)
    await refresh()
    setTab('hall') // send them straight to their spot
    setTimeout(() => setJustAddedId(null), 2500)
  }

  return (
    <div className="app">
      <main className="stage">
        {tab === 'hall' && (
          <HallOfFame
            bookings={bookings}
            loading={loading}
            error={error}
            slots={BRAND.slots}
            justAddedId={justAddedId}
            onOpenAdmin={() => setAdminOpen(true)}
          />
        )}
        {tab === 'merch' && <MerchCollection onBook={(item) => setBookingItem(item)} />}
        {tab === 'qr' && <QRView />}
      </main>

      <nav className="dock" aria-label="Sections">
        <button
          className={tab === 'hall' ? 'dock-btn active' : 'dock-btn'}
          onClick={() => setTab('hall')}
          aria-pressed={tab === 'hall'}
          title="Hall of Fame"
        >
          🏆
        </button>
        <button
          className={tab === 'merch' ? 'dock-btn active' : 'dock-btn'}
          onClick={() => setTab('merch')}
          aria-pressed={tab === 'merch'}
          title="Merch"
        >
          🛍️
        </button>
        <button
          className={tab === 'qr' ? 'dock-btn active' : 'dock-btn'}
          onClick={() => setTab('qr')}
          aria-pressed={tab === 'qr'}
          title="Share QR"
        >
          🔗
        </button>
      </nav>

      {bookingItem && (
        <BookModal
          item={bookingItem}
          onClose={() => setBookingItem(null)}
          onSubmit={handleBook}
        />
      )}

      {adminOpen && (
        <Admin
          bookings={bookings}
          onClose={() => setAdminOpen(false)}
          onChanged={refresh}
        />
      )}
    </div>
  )
}
