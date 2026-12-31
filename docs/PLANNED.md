# PLANNED

The single backlog. Site work, the seven "Have a go" interactions, and the project
pipeline in one place, so there is one list to argue with rather than three.

Updated 31 December 2026: section 1 is finished, see `FINISH.md`. The rest is as it was on 30 August.

> Rule this list runs on: nothing here is a promise, and nothing here gets a date until
> it is being worked on. This file is not published to the site. The 49 Project Quest
> died from publishing a roadmap as though it were progress, and a public version of
> this list would be the same mistake wearing a different name.

---

## 1. The seven "Have a go" interactions

One per lane. The rule for all of them: local only, no account, no server, and the
result must be worth having rather than just a thing that moves. If an interaction does
not teach the visitor something or hand them something, it is decoration and gets cut.

| Lane | Interaction | Status | Note |
|---|---|---|---|
| Anime | Isekai coverage check | **Built** | Works. The title list is a placeholder and needs Moses to curate it: the curation is the product. |
| Sports | Rate a court | Planned | Needs Moses' real court ratings, which exist on Instagram. Do not invent courts. |
| Games | Monday night decider | Planned | Genuinely his Monday. Small, cheap, could be first after anime. |
| Music | Not designed | Planned | Spotify's audio-features API is closed to new apps, so anything that needed it is dead. Needs a different idea. |
| Tech | Not designed | Planned | Candidate: something from the how-I-work process, since that is the differentiator. |
| Fitness | Not designed | Planned | Lowest priority. Nothing obvious that is not already saturated. |
| Sneakers | Not designed | Planned | Candidate: the closet tracker from the audit, kept personal rather than market-priced. |

**Recommended order:** games (cheap, true to him), then sports (best content, needs his
data), then decide whether the last four need one at all. Four honest empty states is a
defensible permanent answer, not a failure.

**Open question worth settling early:** whether any interaction is allowed to persist
anything. Right now none do. A court rating nobody else can see is a diary, and the
moment one of these wants to be shared, the site needs storage it does not have.

---

## 2. Remaining site work

In build order.

1. **Writing layout and the anchor post.** In progress.
2. **`/about`, leading with how I work.** The frozen scope, the architecture doc, the
   adversarial QA pass, the parking lot. This is the highest-leverage unbuilt thing on
   the site: it is the most convincing evidence for a paying visitor and it currently
   exists only inside repos.
3. **The share-card takeaway.** Answer a few questions, get a Titan-styled card worth
   posting. The only engagement idea that leaves the site.
4. **Sports and games interactions.** See above.
5. **`/contact`.** Currently a dead nav link, same problem the lanes and builds links had.
6. **`/analysis`.** Waits until the first analysis piece exists. Not before.
7. **A real mobile pass.** Nothing has been opened on a phone yet.

**Known debt:** the seven superseded components in `src/components/` are still present
and unreferenced. Listed in `PROGRESS.md`.

---

## 3. Project pipeline

From `docs/PROJECT-PIPELINE.md`, in the recommended order. Verdicts there, not repeated
here.

1. **Finish the portfolio.** In progress. Everything else needs somewhere to be shown.
2. **UK grassroots facility gap analysis.** Days of work, publishable, and the answer
   feeds targeting. First thing into `/Users/noxus/Analysis`.
   **Blocked on:** checking the Active Places licence permits redistribution.
3. **Sporelo R2, venue records, seeded from Active Places.** Continues shipped work.
   Same licence check blocks it.
4. **Court rating layer.** Cheap, differentiated, and the content already exists.
   Feeds the sports interaction above.
5. **Isekai completionist.** Partly done as the site interaction. Standalone version
   only if the site one proves it is worth more.
6. **Security pay analysis.** When a piece with a real peer audience is wanted.

**Folded, not built:** SIA renewal and top-up costs, which belongs inside Evenweek as a
refinement rather than as its own app.

**Killed:** the visa or immigration deadline tracker. Unregulated immigration advice is
a criminal offence in the UK. This one does not come back.

---

## 4. Decisions still open

- **@_athlee**: rename, retire, or leave off the site. Currently omitted from the footer.
- **The 5.6k-view figure**: confirm it or drop it. Currently held out of all published copy.
- **Whether four lanes stay permanently stubbed.** Worth deciding on purpose rather than
  letting it happen by default.
- **Whether the site ever gets storage.** See the interactions question above.
