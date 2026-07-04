// ============================================================
//  STORE — where bookings are saved.
//
//  DEFAULT (now): saves to this browser (localStorage). Works
//  instantly with zero setup. Each visitor sees the list saved
//  on THEIR OWN device — it does not sync between phones.
//
//  UPGRADE (for a real shared list): create a free Supabase
//  project and fill in the two values below. Nothing else
//  changes — the app auto-switches to shared mode.
//  Full click-by-click steps are in README.md.
// ============================================================

const LS_KEY = 'hof_bookings_v2'

// ---------- SUPABASE (leave blank to stay local) ----------
const SUPABASE_URL = 'https://uplhkfywdsjdsbyrejwo.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_HKEdzm_Kv169dYND_iAAXw_0Fs10WT-'
// ----------------------------------------------------------

const useSupabase = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)

// -------- localStorage implementation --------
function localGet() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY)) || []
  } catch {
    return []
  }
}
function localSet(list) {
  localStorage.setItem(LS_KEY, JSON.stringify(list))
}

// -------- Supabase REST helpers (no extra library needed) --------
function sbHeaders() {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
  }
}

export const store = {
  shared: useSupabase,

  async list() {
    if (!useSupabase) return localGet()
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/bookings?select=*&order=created_at.asc`,
      { headers: sbHeaders() },
    )
    if (!res.ok) throw new Error('Could not load list')
    return res.json()
  },

  async add({ name, item, contact }) {
    if (!useSupabase) {
      const list = localGet()
      const entry = {
        id: Date.now(),
        name,
        item,
        contact: contact || '',
        created_at: new Date().toISOString(),
      }
      list.push(entry)
      localSet(list)
      return entry
    }
    const res = await fetch(`${SUPABASE_URL}/rest/v1/bookings`, {
      method: 'POST',
      headers: { ...sbHeaders(), Prefer: 'return=representation' },
      body: JSON.stringify({ name, item, contact: contact || '' }),
    })
    if (!res.ok) throw new Error('Could not save booking')
    const [entry] = await res.json()
    return entry
  },

  async update(id, { name, item, contact }) {
    if (!useSupabase) {
      const list = localGet().map((e) =>
        e.id === id ? { ...e, name, item, contact: contact ?? e.contact } : e,
      )
      localSet(list)
      return
    }
    await fetch(`${SUPABASE_URL}/rest/v1/bookings?id=eq.${id}`, {
      method: 'PATCH',
      headers: sbHeaders(),
      body: JSON.stringify({ name, item, contact }),
    })
  },

  async remove(id) {
    if (!useSupabase) {
      localSet(localGet().filter((e) => e.id !== id))
      return
    }
    await fetch(`${SUPABASE_URL}/rest/v1/bookings?id=eq.${id}`, {
      method: 'DELETE',
      headers: sbHeaders(),
    })
  },
}
