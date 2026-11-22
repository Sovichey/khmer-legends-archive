# Sprint 2 reflection

*A note on shape: I wrote this to match the three things the Sprint 2 rubric
explicitly checks for — specific answers about what the sprint actually
involved, an honest account of what I'd change, and a named worry with its
cost. If the Canvas prompt uses different wording, edit the section headings
to line the same answers up with the exact questions.*

## 1. What I built, and how ownership really works

This sprint turned the archive from a static page into a place people can
contribute to. Visitors can browse and search — Khmer included — and a
logged-in contributor can sign up, add an entry with a photo, and then edit
or delete only their own entries.

The "you own what you wrote" rule is enforced at three layers, not one:

1. On create, the entry's `owner` is read from the authenticated session and
   written to the database — it is never taken from a form field.
2. Every update and delete filters by *both* the entry id and the
   authenticated owner id, and the code checks that a row really came back, so
   a failed or unauthorized change never looks like it succeeded.
3. The database enforces the same rule independently, via Row Level Security
   in `supabase/migrations/0001_entries_and_storage.sql`: anyone may read the
   archive, but only the row's owner can update or delete it, and photo
   uploads can only land in the uploader's own folder.

I tested point 3 myself before submitting: I took the public anon key that the
live site ships to every browser and tried to update an entry directly through
the Supabase REST API — a "console attack" with no special access at all. The
database refused. That test is what convinced me the application-layer checks
are convenience, not a security boundary.

## 2. What went well, and what I would change

Two decisions I'm glad I made:

- **Khmer as a requirement, not an afterthought.** The Khmer title is the
  *required* field while the English title is optional, and validation checks
  the title against the Khmer Unicode ranges. Every label and error message in
  the contributor form is bilingual, the search covers the Khmer field, and
  even the empty search state explains itself in Khmer. I did this on purpose:
  a contributor typing in Khmer should feel the archive is theirs.
- **Honest attribution over invented names.** Three of my seed entries had
  generic "[Market Vendor]"-style contributor values left over from my earlier
  dataset. Instead of inventing people, the site displays "Contributor not
  recorded" for those, and the README explains why. A missing name is
  defensible in a code review; a fabricated one is not.

What I would change: **write the migration earlier.** The RLS policy existed
in the Supabase dashboard before it existed as a file in this repository, so
for most of the sprint the project's security could not be proven from the
repo itself. The README honestly said so. Commitment to keep the repo the
source of truth — schema included — would have saved me that hole.

## 3. My named worry, and what it cost

My worry is the free Supabase tier **going to sleep**. On that plan the
database pauses when nothing touches it, so the first click of the day — often
the grader's — can hit a cold start: the homepage loads while the entries
query waits, and the archive can briefly look broken even though nothing is
wrong.

The cost of this worry is in how I handled it. I verified the live URL and the
live entries API directly before submitting, and I made a habit of loading the
site before any checkpoint so the project is awake when a human first looks at
it. It is a manual step and it can be forgotten — and because the sleep is a
database property, not a code property, no commit can ever fully fix it. The
worry costs me a small ritual every time I hand this project over, and I
accept that; the alternative — pretending the archive never sleeps — is exactly
the kind of overconfidence that shows up as a blank page during grading.
---

# Final reflection — the four questions

**Links.**
- Live site: https://khmer-ricecakes-archive.vercel.app/
- Repository: https://github.com/Sovichey/khmer-ricecakes-archive.git

*A final reflection across all three sprints, written against the four
questions in the final brief. Shorter than the Sprint 2 reflection above; this
one looks at the whole semester rather than a single sprint.*

## 1. Across the three sprints, what did you decide that the briefs didn't decide for you, and why?

The briefs told me *what* to build — search, accounts, own-your-entries,
submit-review-publish — but left *where the authority lives* up to me. My
biggest decisions were about boundaries, not features. I decided ownership
belongs in the database, not just the app, so I stamped `owner` from the
session, filtered every update and delete by owner with a returned-row check,
and wrote RLS policies so the rule holds even against a direct API call — then
I proved it by "attacking" my own site with the anon key. I decided the
reviewer's Publish and Return must be a guarded `review_entry` RPC that only
touches `pending` rows, and that an entry's `status` is always derived by the
save flow, never trusted from a form input. And I decided the archive's read
access should match its promise: the public sees *published* entries only, each
contributor sees their own, and the reviewer sees everything — so nothing
half-finished ever leaks to a stranger. It was all the same instinct: when a
rule is important, the database is the last and best place to enforce it.

## 2. Across the semester, where did the AI get it wrong, and how did you catch it?

It got it wrong exactly where it couldn't see my database. The most dangerous
one was early: the AI built a complete contribution form but the database
INSERT silently omitted the `owner` column, which would have let anyone insert
rows outside the ownership locks. I caught it by stopping before accepting the
diff, checking the live schema, and forcing the insert to stamp `owner` from
`supabase.auth.getUser()`. Later it trusted a form-provided `status` (a
contributor could have published themselves), and its review action updated the
table directly and counted "no error" as success — so a `false` from the review
RPC would still look like it worked. I caught these the same way every time:
reading each diff line by line before accepting, tracing what the contributor,
the public, and the reviewer could each actually do, and testing against the
live Supabase instead of trusting that a button "looked right." The most recent
catch was simpler: the image I'd sourced for the bamboo rice cake pointed at an
unverified Blogger asset and described the wrong dish, so I renamed the entry
to *Num Krolan* (ក្រឡាន), rewrote it to match the real cake, and re-credited
the photo. The pattern was that the AI was confident and plausible, and the
only thing that ever caught it was checking against the real database and the
real culture.

## 3. Who is this archive for, in Cambodia, and what did you adapt for them?

It's for the people who actually make, sell, and eat these cakes — market
vendors, home cooks, families, and anyone who grew up with Khmer food and wants
it remembered rather than slipping away. Everything I adapted was for them.
Khmer comes first: the Khmer name is the required field while the English title
is optional, every label and error is bilingual, and search matches Khmer so
typing «នំអន្សម» finds the cake. The layout is built for the phones most
Cambodians actually use. I refused to invent contributor names and show
"Contributor not recorded" instead, because a trust that is fabricated is worse
than a gap that is honest. The review gate exists for them too: only credited,
real stories go public, so a community archive doesn't become a place where
anyone can post anything unverified. I even flipped the bamboo rice cake to the
everyday name — *krolan* — because that is what people say, not a borrowed
label.

## 4. If you started again, what would you do differently, and what's next for you?

I would write the migrations first and keep every schema decision in the repo
from day one — `status`, the reviewers table, `is_reviewer()`, `review_entry()`,
and the read policy were all created in the dashboard and only live in the
database, which meant my security and review claims couldn't be reproduced from
the repository for most of the semester. That one habit would have saved both
confusion and a grading risk. I'd also be more suspicious of the AI's
assumptions about anything that writes to the database or credits a source, and
I'd verify against the live project earlier instead of trusting the UI. As for
what's next: finish committing the missing review migration and the new image,
then grow the archive — more cakes from more provinces, with real voices from
family and the vendors behind some of these seeds, maybe even recorded
oral-history clips. And I'll keep one habit from this project no matter what I
build next: if I can't prove a rule holds from the database outward, I don't
ship it.