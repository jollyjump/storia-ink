# storia.ink

Steffen's stories, thoughts and visions, and the things that grow out of them.

```
/            home - the voice, the vision, the stories
/map/        Smash the Trash - the living map of Sofia
/map/?filter=project   the board for projects looking for hands
/impact/     what came of it - not built yet, see ARCHITEKTUR-VISION-SCHICHT.md
```

One repo, one domain, one deploy. Frontend is plain HTML/CSS/JS with no build
step. Only the map talks to a database (Supabase). The home page is static.

---

## Setup (about 15 minutes, once)

### 1. Create the Supabase project

1. Go to supabase.com, sign up, click **New project**.
2. Name it `storia-ink`, pick a region close to Bulgaria (Frankfurt is fine),
   set a database password and save it somewhere.
3. Wait about two minutes while it provisions.

### 2. Create the database

1. In the Supabase dashboard open **SQL Editor** > **New query**.
2. Paste the entire contents of `schema.sql` and hit **Run**.
3. "Success. No rows returned" is the correct result.

This creates the `spots` table, the security policies, the `mark_done` function
and the public `photos` storage bucket.

### 3. Get your two keys

1. Dashboard > **Project Settings** > **API**.
2. Copy **Project URL** and the **anon public** key.
3. Open `js/config.js` and paste both in:

```js
export const SUPABASE_URL = "https://abcdefgh.supabase.co";
export const SUPABASE_ANON_KEY = "eyJhbGciOi...";
```

> Both values are public by design. Security comes from the row level security
> policies in `schema.sql`, not from hiding the key.
>
> **Never** put the `service_role` key in this file. That one bypasses all
> security policies. It belongs on a server, never in a browser.

### 4. Put it on GitHub

1. Create a new **public** repository, e.g. `storia-ink`.
2. Upload everything, keeping the folder structure exactly as it is:

```
index.html
schema.sql
README.md
ARCHITEKTUR-VISION-SCHICHT.md
css/base.css
css/home.css
css/map.css
js/config.js
js/i18n.js
js/stories.js
js/home.js
js/api.js
js/app.js
map/index.html
```

3. Settings > **Pages** > Source: **Deploy from a branch**, branch `main`,
   folder `/ (root)`, Save.
4. After a minute it is live at
   `https://<your-username>.github.io/storia-ink/`

All internal links are relative, so the site works both in that subfolder and
later at the root of a real domain. Nothing needs changing when you switch.

### 5. Point storia.ink at it

1. In the repo, create a file named `CNAME` (no extension) containing exactly:
   `storia.ink`
2. At your domain registrar, add these DNS records:

```
A     @    185.199.108.153
A     @    185.199.109.153
A     @    185.199.110.153
A     @    185.199.111.153
CNAME www  <your-username>.github.io
```

3. Settings > Pages > Custom domain: enter `storia.ink`, save, then tick
   **Enforce HTTPS** once the certificate is issued (can take up to an hour).

---

## Publishing a story

Open `js/stories.js`, copy the commented example block, fill in `date`, and an
`en` and a `bg` version. Save and push. Newest appears on top automatically.

A story missing one language is simply hidden in that language, not shown broken.

---

## Before you make it public

**Seed the map.** An empty map looks like a dead project. Aim for 20 to 30 real
spots in one district before sharing the link with anyone. Walking around with a
phone and pinning them is the single most useful first thing to do.

**Get the Bulgarian proofread.** The `bg` strings in `js/i18n.js` were written
carefully but not by a native speaker. Have someone in Sofia read through them.
It is a plain list of text, no coding needed.

**Steffen has to approve the home page text.** The vision paragraph on the front
page (`heroTitle`, `heroLede`, `heroSignature` in `js/i18n.js`) is a draft based
on his own interview answers. It is his voice, so it needs his sign-off or his
rewrite before anyone else reads it.

---

## Running it locally

The site uses ES modules, so double-clicking `index.html` will not work. Serve it:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

---

## Moderating

There is deliberately no delete button in the app. To remove junk entries, go to
the Supabase dashboard > **Table Editor** > `spots` and delete the row.

To wipe test data:

```sql
delete from public.spots;
```

---

## What is intentionally not built yet

- **User accounts.** Login would kill adoption for a neighbourhood project.
  Everything is anonymous. The trade-off: anyone can mark any spot as cleaned.
  The required "after" photo is a decent deterrent, and anything can be reversed
  from the dashboard. See the architecture note for the one identity decision
  that cannot be postponed.
- **The impact page.** Parked on purpose until there is data worth aggregating.
  Thresholds are in `ARCHITEKTUR-VISION-SCHICHT.md`.
- **Marker clustering.** Needed from roughly 300 pins onward.
- **Notifications.** None. Add once people actually use it.

## Stack

- Leaflet 1.9 + OpenStreetMap tiles (no API key, free)
- Supabase (Postgres, Storage, free tier)
- No build step, no framework, no npm
