# Hall of Fame — Merch

A merch showcase with a live Hall of Fame of buyers, self-service booking,
sold-out handling, a private contact capture, and a QR code that opens the
site straight on the Hall of Fame.

---

## Run it locally

```bash
npm install
npm run dev
```

Open the URL it prints (usually http://localhost:5173).

---

## ✅ Before you deploy — checklist

Work top to bottom. Items 1–4 are in `src/data.js`.

1. **Brand** — set `name` and `tagline` (the gothic title + subtitle).
2. **Slots** — set how many Hall of Fame places you want (default 50).
3. **Admin passcode** — change `changeme` to your own.
4. **Merch** — replace the 4 placeholders with your real items:
   - `name`, `subtitle`, `price`
   - `image` — a URL, or put a file in `/public` and use `./file.png`
   - `soldOut` — `false` normally; set `true` when an item is finished
     (shows a SOLD OUT stamp, disables booking, hides it from the dropdown).
5. **Share preview** — in `index.html`, replace the `og:url` placeholder with
   your live address after you have it. (Title, description, favicon, and a
   preview image `og.png` are already set.)
6. **Database** — see the next section (only needed for a shared list).
7. **QR** — generate after deploying (last section).

---

## The list: local vs shared (the database)

Out of the box, bookings save to **each visitor's own browser** — good for a
demo, but people don't see each other's bookings.

Since you want **customers to book themselves and everyone to see the same
list**, do this one-time Supabase setup (free, no server):

1. Go to **supabase.com**, sign up, create a new project (any name).
2. In the left menu open **SQL Editor**, paste this, and click **Run**:

   ```sql
   create table if not exists bookings (
     id bigint generated always as identity primary key,
     name text not null,
     item text,
     contact text,
     created_at timestamptz default now()
   );

   alter table bookings enable row level security;

   create policy "public access" on bookings
     for all using (true) with check (true);
   ```

3. Open **Project Settings → API**. Copy the **Project URL** and the
   **anon public** key.
4. Paste both into the SUPABASE block near the top of **`src/store.js`**:

   ```js
   const SUPABASE_URL = 'https://xxxx.supabase.co'
   const SUPABASE_ANON_KEY = 'eyJ....'
   ```

That's it — the app detects the keys and switches to the shared list. The
booking form, sold-out logic, and admin panel all keep working unchanged.

> Note: the policy above lets anyone read/add/edit/delete, which is fine for a
> low-stakes merch list. To lock it down, keep only `for select` and
> `for insert` policies and manage edits/deletes from the Supabase dashboard.

---

## How booking works

1. Merch tab → **Book this** on an in-stock item.
2. Buyer enters **name + WhatsApp/handle** and confirms the item.
3. Their **name + item** appears on the public Hall of Fame.
   Their **contact stays private** — only you see it in the admin panel.

Open admin by tapping the small **✦** at the top-right of the Hall of Fame,
then enter your passcode. You can **edit or delete** any entry, and tap a
buyer's number to **message them on WhatsApp**.

---

## Deploy to GitHub Pages

```bash
npm run build       # builds into /dist
```

Then publish `/dist`. Easiest way, using the included script:

1. Create a GitHub repo and push this project to it.
2. Run:
   ```bash
   npm run deploy    # pushes /dist to a gh-pages branch
   ```
3. On GitHub: **Settings → Pages → Source → branch: `gh-pages` / root**.
4. Wait ~1 min; GitHub shows your live URL.

(`base: './'` is already set so it works on the project subpath.)

---

## Generate the QR code

1. Open your **live** site → the **🔗** tab.
2. Paste your live URL in the box, keeping **`#hall`** on the end
   (so scanning opens the Hall of Fame).
3. Tap **Download QR** and print/share it.
