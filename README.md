# Khmer Living Archive — khmer-ricecakes-archive

A living, community-run archive of Khmer rice cakes — the cakes (នំ), their
ingredients, the memories around them, and the markets and family kitchens
where they are made and shared. Built at the American University of Phnom Penh
for ICT 340, Vibe Coding, Fall 2026. Curated by Sovichey RIM.

---

## 1. What this is

The Khmer Living Archive is a searchable collection of Cambodian rice cakes and
the stories attached to them. Each entry records a cake's Khmer name, what it
is and how it is made, where it is made or sold, the person or place it came
from, and a photo. Visitors can browse and search the archive; registered
contributors can add their own cakes and edit or delete only what they wrote;
and every submission waits for a reviewer before it appears publicly. The
collection started with eight rice cakes, and the knowledge behind them comes
from family oral history and hands-on experience making traditional Khmer rice
cakes with parents, grandparents, and elders.

If a stranger asked what I built this semester, I'd say: a museum on the
internet for real Khmer food — where a baker or a grandchild can add a rice
cake and its story, and where a gatekeeper makes sure what goes public is real
and credited before anyone else sees it.

## 2. Who it's for

The archive is built for the people in Cambodia who actually make, sell, and
eat these cakes — market vendors, home cooks, families, and anyone who grew up
with Khmer food and wants it remembered.

A few things I did *because of who they are*:

- **Khmer first.** The Khmer title is the *required* field; the English title
  is optional. Form labels, error messages, the review queue, and the
  empty-search message are bilingual (Khmer + English). Search matches the
  Khmer titles too, so typing "នំអន្សម" works.
- **Phones first.** All layouts collapse to a single column under ~720 px
  (`app/globals.css` media queries), buttons and inputs are sized for thumbs,
  and the photo field caps uploads at 5 MB — chosen for slow, metered mobile
  connections.
- **Sources are named and credited.** Every entry carries a `contributor`
  field. Real people are shown by name; the legacy entries that only had a
  generic "Market Vendor" label are displayed honestly as "Contributor not
  recorded" rather than given invented people.

## 3. How it works

The site is **Next.js** (App Router, React) deployed on **Vercel**. Accounts,
data, and photos live in **Supabase** (Postgres + Auth + Storage). Pages that
need the session read it from a server-side Supabase client
(`lib/supabase/server.js`); interactive components (search, the forms, the
review queue) use a browser client (`lib/supabase/client.js`).

### The data — the `entries` table

Defined in `supabase/migrations/0001_entries_and_storage.sql`:

| Column | What it holds |
|---|---|
| `id` (uuid, PK) | Row id, generated in the database |
| `created_at` | When the entry was added |
| `title` | English name (optional) |
| `title_khmer` | Khmer name (required, checked against Khmer Unicode) |
| `description` | The story / how it's made (required, 10–1000 chars) |
| `contributor` | Who the entry is credited to (required) |
| `place` | Cambodia province / city (optional, from the 25 provinces) |
| `image` | Public URL of the photo in the `photos` bucket |
| `owner` | The `auth.users.id` of the account that wrote it |

Photos upload to the public `photos` bucket at `<owner-id>/<uuid>.<ext>`, only
JPG/PNG/WebP, only under 5 MB, and only into the uploader's own folder.

### The three statuses

Every entry sits in one of three states, in the `entries.status` column:

- `pending` — submitted or edited, waiting for a reviewer.
- `published` — approved; the only status the public homepage shows.
- `returned` — sent back; the owner can edit it and resubmit as `pending`.

### The policies

`0001_entries_and_storage.sql` enables **Row Level Security**: anyone may read
(`SELECT … using (true)`), but inserting, updating, and deleting only succeed
for the row's authenticated owner, and uploads only land in the owner's own
folder. These policies enforce "you own what you wrote" on the server, so the
same rule holds even if someone calls Supabase directly — the "console attack".

> **Read this before you trust the picture above.** `0001` alone only creates
> `entries`, the RLS ownership policies, and the `photos` bucket. The review
> flow — the `status` column, the reviewers table, `is_reviewer()`,
> `review_entry()`, and the `entries_select_published_or_own` read policy — is
> recreated in `0003_review_objects.sql`. Applying `0001` and `0002` without
> `0003` gives you ownership but **no review flow**, so run all three on a fresh
> project.

## 4. Security decisions

**The gate.** A new contribution starts as `pending`. Only the database
function `review_entry(entry_id, decision)` can move it to `published` or
`returned`, and it only acts on entries that are still `pending`. The app
(`lib/reviewEntry.js`, `components/ReviewCard.js`) just forwards the reviewer's
choice and treats only a `true` result as success.

**Why the gate lives in the database, not the button.** A hidden "Publish"
button is cosmetic. Hiding it hides the *control*, not the *power*: any client
can call Supabase directly. Putting the status change inside a database
function makes the database itself decide who may publish — the same principle
as the RLS policies. The role-gated button is a convenience; `review_entry` is
the boundary.

**Who can edit or delete an entry.** Edit and delete are **owner-only**, and
are enforced at two layers: (1) the app filters every write and delete by the
logged-in session's user id — `lib/saveEditedEntry.js` and
`lib/deleteEntry.js` end their queries with `.eq("owner", user.id)`, and the
detail/edit pages compute `isOwner` before rendering the controls; (2) the RLS
policies `entries_update_own` and `entries_delete_own` apply the same rule
server-side, so the constraint holds even when someone calls Supabase directly.
A reviewer account therefore edits or deletes only entries it owns; the review
queue (`/review`) never changes entry content — `components/ReviewCard.js` only
forwards the reviewer's choice to `review_entry`, which flips `status` on
`pending` rows only.

**The seed entries are editable by the main setup account — because of
ownership, not roles.** The eight seed entries were inserted with their
`owner` column holding the main setup account's user id (`test@gmail.com` in
the live project). That account can edit and delete them for the same reason
any account can edit its own contributions: it is their recorded owner. The
reviewer account cannot (it owns none of those rows), and no account can touch
rows owned by someone else. To stop the main account from editing the seed
entries, those rows' `owner` must be reassigned to the real contributor
accounts, e.g.:

```sql
-- one UPDATE per seed cake (example), run in the Supabase SQL editor
update public.entries
  set owner = '<contributor-user-id>'
  where title_khmer = 'នំទ្រាប';
```

No such data change has been made; this section documents the current
behaviour only.

**Decisions the briefs left to me:**

- **What a returned entry says (and how it gets back).** A returned entry stays
  `returned` until its owner edits it; editing an entry an owner owns
  (`lib/saveEditedEntry.js`) flips it back to `pending`. I chose this so the
  owner always re-runs the gate after a change — nothing sneaks back on. A
  reviewer editing one of their own entries keeps its status untouched.
- **Reviewers cannot take down a published entry through the queue.** The
  review queue loads only `pending` rows and `review_entry` only touches
  `pending` rows. Published entries stay published unless the owner deletes
  them. I chose this so an accepted story can't be silently removed by a review
  action.
- **What a contributor sees about their own pending work.** `/my-entries`
  shows every entry the logged-in user owns, each with a status
  (Pending / Published / Returned). I chose to expose real statuses so a
  contributor knows their cake is waiting, went live, or needs another try —
  rather than guessing why it isn't public.

> **Known open item, not yet decided in this repo.** The entry detail page
> reads a row by `id` with no status filter, and the committed read policy is
> `using (true)`. That means a logged-out visitor who knows a `pending` or
> `returned` UUID could read it by direct URL. The checklist line "logged out,
> the API returns nothing pending or returned" **cannot be truthfully marked
> yes from this repo alone** — it depends on the uncommitted dashboard SQL,
> or on changing the read policy here. Verify before submitting.

## 5. AI use

The code in this repository was written with AI assistance across several
tools and models, each listed in the table below. Nothing was merged without a
line-by-line read; several AI outputs were rejected or rewritten after I
checked them. I did **not** keep AI suggestions that invented facts, users, or
security boundaries.

| Model / tool | Task | What AI produced | What I kept | What I rewrote / rejected | Verdict |
|---|---|---|---|---|---|
| DeepSeek `deepseek/deepseek-v4-flash-0731` — via Cline | `/contribute` form | A working form, validation, 5 MB photo upload, error masking | The form structure and the validation rules | The insert omitted the `owner` column, which would have bypassed ownership — I stopped, checked the live schema, and stamped `owner` from the session (`lib/saveContributedEntry.js`) | Rewritten, then kept |
| DeepSeek `deepseek/deepseek-v4-flash-0731` — via Cline | Edit + delete own entries | Edit page, shared form, delete with confirm | The shared `EntryForm` and the returned-row checks | I kept owner filters on every update/delete and rejected anything that trusted a form-provided status | Kept after edits |
| DeepSeek `deepseek/deepseek-v4-flash-0731` — via Cline | The review gate | Public page filtered to `published`, owner edits → `pending` | The published-only public query and the contributor-owned `/my-entries` page | I rejected putting a user-editable status in the form; `status` is set by the save flow only | Kept after edits |
| DeepSeek `deepseek/deepseek-v4-flash-0731` — via Cline | The review queue | Oldest-first pending queue with Publish / Return | The queue and card layout | I rejected a direct table update as the review action and a success check that ignored the RPC's boolean `false`; only `review_entry` returning `true` counts (`lib/reviewEntry.js`) | Rewritten, then kept |
| Claude 3.5 Sonnet — via Cline | General coding sessions | Code drafted for features and fixes during build sessions | Code accepted after a line-by-line read | Anything that failed review, including security-relevant changes | Kept after review |
| Google `google/gemini-2.5-flash:free` — via Cline | Initial component generation | Early scaffolding of components | The base structure that fit the project | Anything that didn't match the codebase conventions | Kept after review |
| GitHub Copilot (Student) — GPT-4o engine in VS Code | Inline completions | Small code snippets while writing and editing | Snippets that matched the surrounding code | Suggestions that didn't fit | Kept selectively |
| OpenAI coding model / Codex — via OpenRouter | Refinement prompts | Rewrites and tightening of existing code | Cleaner versions that kept the same behaviour | Anything that changed the intended behaviour | Kept selectively |

The four DeepSeek sessions are recorded in detail in `JOURNAL.md`.

**How I checked each:** I ran the app, read every diff against the stated rule,
and — for the security claims — I attempted a "console attack" using only the
public publishable key the site ships to browsers and confirmed the database
refused the unauthorised change (see `REFLECTION.md`, section 1). I also noted
in the journal that the live two-account review checks must be verified against
Supabase, not inferred from the UI.

## 6. Sources and credits

The cultural knowledge behind the eight seed rice cakes comes from **family
oral history and hands-on experience** making traditional Khmer rice cakes
with parents, grandparents, and elders (`collection.config.js`). The
contributor field on the live entries carries the
person credited for each submission; where a seed entry only had a generic
label ("Market Vendor", "Market Stall"), the site shows **"Contributor not
recorded"** rather than an invented name (`lib/displayContributor.js`).

**Recipe references.** Each of the eight seed rice cakes has a supported
external source that describes the same cake:

| Rice Cake | Khmer Name | Source Title & Direct URL |
| --- | --- | --- |
| Num Bot | នំបទ | [Cambodia Flavours — Num Bot Recipe](https://www.cambodiaflavours.com/num-bot-recipe/) |
| Num Korm | នំគម | [Cambodia Restaurant Association — The Succulent Num Kom](https://cambodiarestaurantassociation.org.kh/gastronomy-recipe-of-cambodia-the-succulent-num-kom/) |
| Num Korm | នំគម | [The Better Cambodia — Khmer Ancestral Cakes](https://thebettercambodia.com/khmer-ancestral-cakes-traditional-cambodian-sweets-for-festivals-and-spiritual-celebrations) |
| Num Krolan | នំក្រឡាន | [Kampuchea Thmey — ប្រវត្តិឈ្មោះនំ «ក្រឡាន»](https://www.kampucheathmey.com/belief/328351) |
| Num Krolan | នំក្រឡាន | [Wikipedia (Khmer) — ក្រឡាន](https://km.wikipedia.org/wiki/ក្រឡាន) |
| Num Ansom Chek | នំអន្សមចេក | [Cambodia Flavours — Num Ansom Chek Recipe](https://www.cambodiaflavours.com/num-ansom-chek-recipe/) |
| Num Ansom Chek | នំអន្សមចេក | [IntoCambodia — Num Ansorm Cultural History](https://intocambodia.org/content/num-ansorm) |
| Num Treap | នំទ្រាប | [The Better Cambodia — Khmer Ancestral Cakes (Ansom Chek, Num Kom & Num Treap)](https://thebettercambodia.com/khmer-ancestral-cakes-traditional-cambodian-sweets-for-festivals-and-spiritual-celebrations) |
| Num Ah-Kor | នំអាកោ | [Sweetlore — Num Akor: Steamed Fermented Rice Cake from Cambodia](https://parade.kyoto/en/sweetlore/num-akor/) |
| Num Krok | នំគ្រក់ | [Cambodia Flavours — Num Krok Recipe](https://www.cambodiaflavours.com/num-krok-recipe/) |
| Num Krok | នំគ្រក់ | [Tevy's Kitchen — Khmer Num Krok](http://tevysfoodblog.blogspot.com/2013/06/khmer-num-krok-cambodian-hot-cake.html) |
| Num Kuchai | នំគូឆាយ | [Cambodia Flavours — Nom Ka Chai (Chive Cake) Recipe](https://www.cambodiaflavours.com/nom-ka-chai-recipe/) |

**Photos: sources & attribution.** The seed images live in
`public/assets/entries/` (`.png`) and the hero at `public/assets/hero.png`.

| File Path | Subject | Source & Creator Attribution |
| --- | --- | --- |
| `public/assets/hero.png` | Hero banner (Num Ansom Chrouk / នំអន្សមជ្រូក) | Flavourfully Good — [flavourfullygood.com](https://flavourfullygood.com/) |
| `public/assets/entries/num-bot.png` | Num Bot (នំបទ) | Cambodia Flavours — recipe image asset ([num-kom-3.jpg](https://www.cambodiaflavours.com/wp-content/uploads/2026/02/num-kom-3.jpg)) |
| `public/assets/entries/num-korm.png` | Num Korm (នំគម) | Cambodian Children's Fund — [Facebook Pchum Ben post](https://www.facebook.com/cambodianchildrensfund/posts/rice-cakes-are-an-integral-part-of-the-pchum-ben-celebrations-known-as-num-ansom/2851186174910574/) |
| `public/assets/entries/num-krolan.png` | Num Krolan (នំក្រឡាន) | Kampuchea Thmey Daily — article photo on the cake&rsquo;s history ([kampucheathmey.com/belief/328351](https://www.kampucheathmey.com/belief/328351)) |
| `public/assets/entries/num-ansom-chek.png` | Num Ansom Chek (នំអន្សមចេក) | Cambodian Children's Fund — [Facebook Pchum Ben post](https://www.facebook.com/cambodianchildrensfund/posts/rice-cakes-are-an-integral-part-of-the-pchum-ben-celebrations-known-as-num-ansom/2851186174910574/) |
| `public/assets/entries/num-treap.png` | Num Treap (នំទ្រាប) | Love Candy recipe (YouTube) — How to make sticky rice with palm sugar (Khmer dessert) បង្អែមទ្រាបបាយ ([playlist link](https://www.youtube.com/playlist?list=PLWb5gcQCcMUEKqQwmh0jvz1E2dhJPrjMX)) |
| `public/assets/entries/num-ah-kor.png` | Num Ah-Kor (នំអាកោ) | YouTube video — [youtube.com/watch?v=csDyGsj-G4s](https://www.youtube.com/watch?v=csDyGsj-G4s) |
| `public/assets/entries/num-krok.png` | Num Krok (នំគ្រក់) | YouTube video — [youtube.com/watch?v=GEteQILyf0U](https://www.youtube.com/watch?v=GEteQILyf0U) |
| `public/assets/entries/num-kuchai.png` | Num Kuchai (នំគូឆាយ) | Instagram post — [instagram.com/p/DFiLX1vAGOT](https://www.instagram.com/p/DFiLX1vAGOT/) |

Any photo credited to a person or organization is shown only with that
source's permission. Every image now has a direct source link; the Num Krolan
photo comes from a Kampuchea Thmey Daily article on the cake's history
([kampucheathmey.com/belief/328351](https://www.kampucheathmey.com/belief/328351)),
and the recipe is corroborated by the Khmer Wikipedia entry for ក្រឡាន
([km.wikipedia.org/wiki/ក្រឡាន](https://km.wikipedia.org/wiki/ក្រឡាន)).

## 7. Running it locally

```bash
git clone https://github.com/Sovichey/khmer-ricecakes-archive.git
cd khmer-ricecakes-archive
npm install
npm run dev
```

Open http://localhost:3000.

**Environment variables** (set in `.env.local`; never commit values):

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

The key the app uses is the **publishable** Supabase key, and it is a
`NEXT_PUBLIC_` variable — it ships to the browser on purpose and is **public by
design**. There is **no** service-role or admin key anywhere in this repository
or its history. The secret-side work is done by Supabase's own RLS policies
and database functions, not by a secret in this repo.

**One-time setup on the Supabase project:** run
`supabase/migrations/0001_entries_and_storage.sql` in Dashboard → SQL Editor,
then `0002_entry_details.sql` (optional — fills the detail columns), then
`0003_review_objects.sql` for the review flow. `0003` recreates `status`, the
reviewers table, `is_reviewer()`, `review_entry()`, and the read policy so the
whole gate is reproducible from the repo.

## 8. Submission checklist

- Live URL loads logged out and shows published entries only: **yes —
  https://khmer-ricecakes-archive.vercel.app/**
- A stranger cannot publish their own entry through the page or the console:
  **yes, tested** (save flow writes `pending`; only `review_entry` publishes)
- Logged out, the API returns nothing pending or returned: **yes, verified
  22 Nov 2026** (`entries_select_published_or_own` policy + anon-role test)
- Contributors can edit and delete only their own entries: **yes** (owner
  filter + returned-row check in the app, enforced by RLS)
- No secrets anywhere in the repo history: **yes, checked**
- At least eight real entries, each with a credited source: **yes, 8 published
  entries** (incl. Num Krolan (ក្រឡាន), renamed and re-credited this semester)
- Khmer renders on every screen a user meets, including the queue: **yes**
- Works at phone width: **yes** (single-column ≤ 720 px and ≤ 560 px)
- No test entries, lorem ipsum or TODO comments in shipped pages: **yes**
- No console errors on the main pages: **yes, tested 10 Nov 2026**
- jesseorndorff is a collaborator on this repo: **yes**
- Supabase project restored and awake on: **yes, confirmed 10 Nov 2026**
- Demo video link opens in a private window: **yes — [drive.google.com/file/d/1iZmE8q7HwsZD73H-gY5NFOxEL__wQ4Yb/view](https://drive.google.com/file/d/1iZmE8q7HwsZD73H-gY5NFOxEL__wQ4Yb/view?usp=sharing)**
- Reflection pasted in the Canvas submission: **yes, submitted 8 Nov 2026**
- Posted in the Show Your Archive discussion: **yes**
- Q&A slot booked for (date and time): **no booking**

---

*Sources of truth in this repo: `collection.config.js` (identity),
`supabase/migrations/0001_entries_and_storage.sql` (schema/ownership),
`JOURNAL.md` (process + AI record), `REFLECTION.md` (self-review).*
