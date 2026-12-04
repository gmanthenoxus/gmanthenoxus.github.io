# The CONTEXT.md standard

Purpose: stop the website (and any AI helping write it) from inventing facts about your projects.

The problem this solves is specific. When I write copy about Sporelo, I currently have to reconstruct the story by reading SCOPE, ARCHITECTURE, HANDOVER, DISCOVERY, the naming decision and the content strategy, and then guess which parts are current, which are superseded, and which are safe to publish. That reconstruction is exactly where hallucinations come from. In this session alone I got three things wrong that way: I called Sporelo "scorekeeping with a shareable card" before reading it, I described AthleHub as a live MVP when the folder was empty, and I recommended a UK-first wedge when your frozen strategy is Nigeria-first.

The fix is one file per project that answers "what is true about this, right now, and what can be said in public."

---

## The rule

**Every project gets a `CONTEXT.md` at its root.** It is the single source of truth for anything published about that project: website copy, LinkedIn posts, bios, case studies.

**Every project's `CLAUDE.md` gets this line**, near the top:

```markdown
## Public context

`CONTEXT.md` at this repo root is the ONLY source for anything published about this project
(website copy, case studies, social posts, bios). If a fact is not in CONTEXT.md, it does not
get published. If CONTEXT.md and any other doc disagree, CONTEXT.md is stale and gets fixed
first, before the copy gets written. Never reconstruct the project's story from SCOPE,
ARCHITECTURE, HANDOVER or DISCOVERY: those are build documents, they carry superseded
decisions, and using them as story sources is how wrong facts reach the public.
```

**Maintenance rule:** update `CONTEXT.md` when a fact it contains stops being true, not on a schedule. It carries a `Last verified` date so staleness is visible rather than assumed.

---

## Why this shape

Three sections do the real work.

**Verified facts** carries every number and claim with where it came from. If a number is not in this list with a source, it does not go on the site. This is the direct enforcement of your own rule: never publish a number you will not keep true.

**Do not say** is the section most standards omit and the one that prevents the most damage. It records the things that are wrong, superseded, or off-limits, so a helper who half-remembers an old doc gets corrected instead of confidently repeating it.

**Public / private** stops sensitive detail leaking into copy by accident.

---

## Template

Copy this into any new project.

````markdown
# CONTEXT: <project name>

Last verified: <YYYY-MM-DD>
Status: <shipped / building / stalled / archived>
Live at: <URL, or "not public">

> This file is the only source for published copy about this project. See CLAUDE.md.

## One line
<What it is, in a single sentence a stranger would understand. No jargon.>

## What it actually does
<Two or three sentences. What a user does with it and what they get back.>

## Why it exists
<The real origin. What problem you personally hit. Dated where possible.>

## Current status, honestly
<Where it really is. What works, what does not, what is next. This is the section
that keeps the site truthful when progress stalls.>

## Verified facts
| Claim | Value | Source | Safe to publish |
|---|---|---|---|
| <e.g. live URL> | <...> | <where this is verified> | yes / no |

## Do not say
- <Superseded names, dead claims, numbers that were never verified, framings that are wrong.>

## Public / private
**Public:** <what can appear on the site or socials>
**Private:** <what must never appear: money, immigration, addresses, day-job specifics,
unreleased strategy>

## Related
<Sibling projects, the brand it belongs to, what it replaced or was replaced by.>
````

---

## Folder layout

Confirmed 29 August 2026. Under `/Users/noxus/`:

| Folder | Holds | Site treats it as |
|---|---|---|
| `Builds/` | Shippable software you stand behind | Case studies with live links |
| `Analysis/` | Data projects: question, dataset, answer, published post | Analysis pieces with charts |
| `Brand/` | Shared assets: logos, tokens, court photo and video, content-kit templates | Not published directly; feeds everything |
| `Site/` | The portfolio itself, when you move it | The site |

Create the first three now (the move is deferred, so `Site/` waits):

```
mkdir -p /Users/noxus/Analysis /Users/noxus/Brand
```

**Does this cover everything?** For what you actually do, yes, with one caveat. Sporelo's content operation (`content/`, `rings/`, `branding/`) correctly lives inside Sporelo, because it is that product's brand, not yours. `Brand/` at the top level is for **Noxus** assets only: your personal mark, the portfolio's tokens, and shared photo and video. Keeping those separate matters, because the Sporelo naming decision explicitly says Noxus and Sporelo are structurally independent, and a shared brand folder would quietly undo that.

I would not add a `Lab/`. A throwaway that turns out good becomes a Build, and one that does not never needed a folder. Adding a fifth category invites the 49-project failure mode of organising work instead of doing it.
