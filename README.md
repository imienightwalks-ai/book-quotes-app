# 📚 Jemico's Book Quotes Library v2

A fully persistent, shareable personal book quotes library.
Data lives in **Supabase** (real database) — no more data loss across devices.

---

## ✅ What's New in v2

| Feature | v1 | v2 |
|---|---|---|
| Data storage | localStorage (lost on other devices) | Supabase (real database, shared globally) |
| Book covers | Manual upload | Auto-fetched from Google Books API |
| Authentication | None | Google login + Email login |
| Editor vs Viewer | Toggle button (anyone could edit) | Role-based (only your email can edit) |
| Image quotes | Base64 in localStorage | Uploaded to Supabase Storage (CDN) |

---

## 🛠️ SETUP GUIDE (Step by Step)

### STEP 1 — Create a Supabase Project (Free)

1. Go to [supabase.com](https://supabase.com) → **Start your project**
2. Sign up with GitHub or email
3. Click **New Project**
4. Fill in:
   - **Name:** `jemico-library`
   - **Database Password:** (save this somewhere)
   - **Region:** pick the closest to you
5. Click **Create new project** → wait ~1 minute

---

### STEP 2 — Set Up the Database

1. In your Supabase project, click **SQL Editor** (left sidebar)
2. Click **New Query**
3. Open the file `supabase-schema.sql` (included in this project)
4. Copy ALL its contents → paste into the SQL Editor
5. Click **Run** (green button)
6. You should see: "Success. No rows returned."

---

### STEP 3 — Create Storage Bucket (for image quotes)

1. In Supabase, click **Storage** (left sidebar)
2. Click **New bucket**
3. Name it exactly: `quote-images`
4. Toggle **Public bucket** → ON
5. Click **Save**

---

### STEP 4 — Enable Google Login (optional but recommended)

1. In Supabase → **Authentication** → **Providers**
2. Find **Google** → toggle it ON
3. You'll need a Google OAuth Client ID and Secret:
   - Go to [console.cloud.google.com](https://console.cloud.google.com)
   - Create a project → APIs & Services → Credentials → Create OAuth Client ID
   - Application type: **Web application**
   - Authorized redirect URI: `https://your-project-id.supabase.co/auth/v1/callback`
   - Copy the Client ID and Secret back into Supabase
4. Click **Save**

> **Simpler option:** Skip Google login and use Email/Password.
> In Supabase → Authentication → Providers → Email → make sure it's enabled.
> Then just sign up at your deployed site and you're in.

---

### STEP 5 — Get Your API Keys

1. In Supabase → **Settings** (gear icon, bottom left) → **API**
2. Copy:
   - **Project URL** (looks like `https://abcxyz.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)

---

### STEP 6 — Configure Environment Variables

In your project folder, create a file called `.env`:

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJyour-anon-key-here
VITE_EDITOR_EMAIL=your@email.com
```

⚠️ Replace:
- `your-project-id` with your actual Supabase project ID
- `eyJyour-anon-key-here` with your actual anon key
- `your@email.com` with **your email** (this is the ONLY account that can edit)

---

### STEP 7 — Run Locally

```bash
cd jemico-v2
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

### STEP 8 — Deploy to Vercel

```bash
npm install -g vercel
vercel
```

**IMPORTANT:** After deploying, add your environment variables in Vercel:

1. Go to [vercel.com](https://vercel.com) → your project → **Settings** → **Environment Variables**
2. Add these three variables:
   - `VITE_SUPABASE_URL` → your Supabase URL
   - `VITE_SUPABASE_ANON_KEY` → your Supabase anon key
   - `VITE_EDITOR_EMAIL` → your email
3. Click **Save** → go to **Deployments** → **Redeploy**

---

### STEP 9 — Sign In as Editor

1. Open your live site
2. Click the **user icon** (top right)
3. Sign in with your email
4. If your email matches `VITE_EDITOR_EMAIL`, you'll see **"Editor"** badge
5. Now you can add books and quotes!

---

## 🔐 How Role System Works

| Action | Visitor | Signed-in (wrong email) | You (editor email) |
|---|---|---|---|
| View books | ✅ | ✅ | ✅ |
| View quotes | ✅ | ✅ | ✅ |
| Add/edit/delete | ❌ | ❌ | ✅ |

The editor check happens in `src/lib/supabase.js`:
```js
export function isEditor(user) {
  return user?.email === EDITOR_EMAIL
}
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx        — Top nav: search, dark mode, auth
│   ├── BookCard.jsx      — Book grid tile with auto-cover
│   ├── BookView.jsx      — Inside a book: all quotes
│   ├── QuoteCard.jsx     — Text/image quote with actions
│   ├── BookModal.jsx     — Add/edit book with Google Books search
│   ├── AddQuoteModal.jsx — Add text or image quote
│   ├── AuthModal.jsx     — Google/email sign in
│   ├── Modal.jsx         — Reusable modal base
│   ├── Lightbox.jsx      — Full-screen image viewer
│   └── Spinner.jsx       — Loading indicator
├── hooks/
│   └── useAuth.js        — Auth state management
├── lib/
│   ├── supabase.js       — Supabase client + auth helpers
│   ├── db.js             — All database operations
│   └── googleBooks.js    — Google Books API search
├── App.jsx               — Main app
├── main.jsx              — Entry point
└── index.css             — Tailwind + custom styles
```

---

## ❓ Troubleshooting

**"Data is missing on other devices"**
→ Make sure you added env vars in Vercel Settings and redeployed.

**"I can't edit anything"**
→ Make sure `VITE_EDITOR_EMAIL` exactly matches your login email (case-sensitive).

**"Image quotes aren't uploading"**
→ Make sure you created the `quote-images` bucket in Supabase Storage and set it to Public.

**"Google login not working"**
→ Check that your redirect URI in Google Console matches your Supabase callback URL exactly.

---

*Made with care by Jemico* 📖
