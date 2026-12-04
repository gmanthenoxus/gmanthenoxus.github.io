# Project Pipeline: what to build next

Written 29 August 2026, after reading the actual code in `/Users/noxus/Builds`. This supersedes the forward-looking half of `PROJECT-AUDIT.md`, which was written before I could see what you had really shipped and got one important thing wrong.

---

## Correction to the audit

`PROJECT-AUDIT.md` called AthleHub "the only real business bet" and treated it as the thing with a live MVP. The code says otherwise.

`/Users/noxus/Builds/Athlehub` is an **empty folder**. Sporelo's SCOPE opens with "clean start. Athlehub_ag is not read, salvaged, or imported." So the AthleHub codebase was abandoned and restarted as **Sporelo**, which is live at `gmanthenoxus.github.io/sporelo-app` with 194 tests, an event-sourced record layer, and a basketball module.

That is not a downgrade, it is a better position than the audit assumed. The audit thought you had a semi-functional MVP and a plan. You actually have a shipped, tested, offline-first record layer, and Sporelo's own SCOPE says the venue records, player records, passport and bridge all rest on it. The ecosystem is being built bottom-up from a working foundation instead of top-down from a pitch. Also worth fixing on the site and in `ME.md`: the live-game test was Sporelo's lineage, and calling the current product "AthleHub" points at an empty directory.

**Evenweek** (repo still named `shift-planner`, deliberately) is live at `gmanthenoxus.github.io/shift-planner`. Two questions produce an after-tax hours-per-week figure, nine country tax models, no account, no server, no network requests at all.

---

## Your actual shipping pattern

This matters more than any idea list, because it is the filter every idea below is judged against. Both shipped things are the same animal:

React and Vite, single page or PWA, **localStorage only, no server, no account, no analytics**, GitHub Pages, works offline, answers one sharp question fast, and governed by frozen SCOPE plus ARCHITECTURE plus QA docs with a parking lot for good ideas. Both solve a problem you personally have: scoring your own runs, working out your own hours.

**What this buys you:** near-zero running cost, no infrastructure to maintain, a real privacy story, and a genuinely fast path from idea to shipped. Two finished products in a year alongside a night job is evidence the process works.

**What it costs you:** no network effects, no recurring revenue, and a hard ceiling on anything that needs shared state between people. Sporelo's records live on one phone. That is fine for a record layer and fatal for a discovery marketplace, which is the tension the Athlee roadmap eventually has to resolve.

**The filter:** an idea that fits this template can be shipped. An idea that needs a backend, accounts, or two-sided liquidity is a different kind of project and should be labelled as such rather than smuggled in.

---

## The finding that changes Athlee

Two open datasets exist that the audit did not account for.

**Active Places** (Sport England): roughly **115,000 sports facilities across 41,000 sites**, 15 facility types, 200+ attributes, updated daily, published openly.

**OpenActive**: a national standard for "opportunity data", meaning where and when activities actually happen, with times, prices, locations and availability, published as real-time RPDE feeds. Some feeds are bookable.

The audit's UK recommendation was "validate the discovery wedge in person before writing code" because it assumed you would have to build the supply side by hand. You do not. In England, **the venue layer and a large part of the session layer are already free and machine-readable.** You can seed Athlee's UK supply from open data on day one and spend your effort on the demand side and on the part nobody covers.

The part nobody covers is the informal one: pickup runs, court culture, who actually shows up on a Tuesday. OpenActive lists the organised leisure-centre session. It does not list the run at your local court. That gap is exactly where your Instagram work already lives, and it is a much sharper wedge than "grassroots sport is fragmented."

This does not apply to Nigeria, where no equivalent dataset exists. The Nigeria plan in the audit stands unchanged and still needs the phone calls.

---

## The shortlist

Verdicts: **BUILD** (do it), **FOLD** (real, but belongs inside something you already have), **KILL** (do not).

### Sports and Athlee

**1. Sporelo R2 with Active Places seeding — BUILD, first**

R2 is already planned and venue records are the next layer. Seed the venue list from Active Places instead of typing venues by hand. It is a continuation of shipped, tested work, it uses the open dataset above, and it moves the ecosystem forward without opening a new front. Effort: weeks, inside an existing codebase you know.

*Kills it:* Active Places licensing turning out to restrict redistribution. Check the licence before you build on it.

**2. Court rating layer — BUILD, small**

You already go to courts, shoot the runs, and rate them. That content exists and is currently only on Instagram. Publish it as structured data: surface, rims, lighting after 6pm, who actually shows up. It fits the localStorage template if it starts as your own curated dataset rather than user submissions, it feeds the passion page on the new site, and it is the informal layer that OpenActive cannot give you. This is the cheapest thing on this list that is genuinely differentiated, because the data is yours and nobody else has it.

*Kills it:* nothing, honestly. Worst case it is a good site section.

**3. "Where's the game" session finder — BUILD, later, and it breaks the template**

The full UK discovery wedge on top of OpenActive feeds and Active Places. Real, and now much cheaper than the audit thought. But it needs a server, it needs shared state, and it is the first thing you would build that cannot be a local-only PWA. Do not start it until R2 and the court layer are done, and go in knowing you are changing your architecture, not extending it.

*Kills it:* Spond or a leisure-centre aggregator shipping a decent consumer discovery app first.

### Data analysis, for the portfolio and the credibility

**4. UK grassroots facility gap analysis — BUILD, do this one soon**

Active Places is a real national dataset with a real question attached: which areas have the fewest courts and pitches per head, what is closing, where is provision worst relative to population. This is the single best data project on the list because it does three jobs at once. It is a publishable analysis piece for the site, it is proof you can handle real data rather than a Kaggle toy, and the answer directly serves Athlee by telling you where demand is most underserved. Effort: days, not weeks.

*Kills it:* Sport England having already published the same analysis. Check first, and if they have, ask a narrower question they have not.

**5. UK security industry pay analysis — BUILD, medium priority**

Door supervisor versus guard rates by region and shift type, using job posting data or ONS ASHE. You are in this industry, which gives you domain credibility no outsider has, and the audience is your peers, which is a real and reachable audience rather than a hypothetical one. It also pairs naturally with Evenweek: the analysis tells people what the market pays, Evenweek tells them what that means for their week.

*Kills it:* nothing serious. Be careful with scraping terms of service and prefer official statistics where they exist.

**6. Nigeria versus UK, what an hour actually buys — CONTENT**

Interesting, ties Evenweek to the Nigeria thread, but it is a post rather than a project, and the risk of it reading as generic is high. Write it if you want it, do not build anything.

### Life and utility

**7. SIA renewal and top-up cost planner — FOLD into Evenweek**

The pain is real: three-year licences, top-up training including physical intervention and first aid, renewal windows opening 16 weeks out. But the SIA already emails and texts reminders around 12 weeks before expiry, and Guard Checker already does compliance tracking for security companies. A standalone reminder app is competing with an email you already get.

The version that is not redundant is the money version, and it belongs inside Evenweek: what renewal and top-up training cost, and how many shifts at your rate that is. That is a natural refinement of a tool you have already shipped, aimed at users you already have, rather than a new product.

**8. Shift recovery and sleep-debt tracker — FOLD or park**

Your actual life: home at 1am, up between 5 and 8. Mainstream sleep apps handle regular schedules badly and irregular shift patterns worse. There is a real gap. But the category is enormous, the differentiation is thin, and it does not move any of your stated priorities. Park it.

**9. Visa or immigration deadline tracker — KILL**

Do not build this, and this is the one item on the list where the reason is legal rather than commercial. In the UK, giving immigration advice or services without being regulated by the relevant body is a criminal offence, not a civil risk. A tool that tells someone what to file and when is very hard to keep on the right side of that line, and "it is just a tracker" is exactly the framing that gets people in trouble. Your own visa pressure makes this idea attractive, which is precisely why it needs a flat no rather than a careful yes.

### Hobby and fun

**10. Isekai completionist — BUILD, small, and it is the best fit for a passion page**

You have seen roughly 85% of the genre. A tool that takes a MyAnimeList or AniList export and tells you which isekai you have missed, ranked, with your coverage percentage. The Jikan API is free, the scope is tiny, it fits the localStorage template exactly, and it is the rare hobby project that only you could credibly make, because the curation is the product and you have the domain knowledge. It also gives the anime passion page a live artifact instead of a promise.

*Kills it:* nothing. This is a weekend, and it is genuinely yours.

**11. The site's own engagement layer — BUILD as part of the portfolio, not separately**

The polls, the trivia, the hot takes. These belong inside the Titan rebuild rather than as standalone projects. Do not spin them out.

---

## Recommended order

1. **Finish the portfolio rebuild in Titan.** It is in flight, and every project below needs somewhere to be shown.
2. **UK grassroots facility gap analysis.** Days of work, immediately publishable, and the answer feeds Athlee's targeting.
3. **Sporelo R2 with Active Places seeding.** Continues shipped work in a codebase you know.
4. **Court rating layer.** Cheap, differentiated, and it is content you already have sitting on Instagram.
5. **Isekai completionist.** A weekend, and it fills the anime lane.
6. **Security pay analysis.** When you want a piece with a real peer audience.

Everything else waits, folds, or dies.

---

## Ultra mode on the top build: the facility gap analysis

**Uncomfortable conclusion first.** None of this list produces visa money on your timeline, including this one. The financial value of the whole pipeline is indirect: it is sales material for freelance work and evidence for employment. Budget the visa from wages, and treat any project income as a surprise.

**Red team.** A critic says: "You are doing another analysis instead of shipping the product, and analysis is the comfortable option because it cannot fail publicly. The 49 Project Quest died of exactly this, meta-work about building instead of building." That is a fair hit and worth taking seriously. The defence is that this one is four days rather than four months, and its output changes a real decision (where Athlee targets first) rather than sitting on a shelf. If it starts stretching past a week, that is the failure mode arriving and the correct move is to publish what you have.

**Failure modes.** One, the analysis expands into a dashboard product and eats a month. Two, Sport England has already published it and you rediscover their work. Three, the data is messier than the marketing suggests and cleaning it becomes the whole project.

**Base rates.** Most solo data projects that ship do so because they answered one question and stopped. Most that die tried to become a platform.

**Opportunity cost.** Four days not spent on Sporelo R2. Acceptable, because R2's venue layer wants to know which venues matter.

**Decision score.** Evidence quality 8/10 (the dataset is real, confirmed, and open). Reversibility 10/10. Expected payoff 6/10. Risk 3/10.

**What changes my mind.** If checking Active Places reveals a restrictive licence, items 1 and 4 both weaken sharply and the court rating layer becomes the first build instead.

---

## What are we most likely wrong about

That the local-only architecture stays sufficient. Every item on the sports side eventually wants shared state: a court rating nobody else can see is a diary, and a session finder that only knows what is on your phone is not a finder. The template that made Sporelo and Evenweek shippable is the same template that caps them, and the moment you decide Athlee is a real business is the moment you take on a backend, accounts, and the operational load you have so far very sensibly avoided. Better to schedule that decision than to arrive at it by accident three features into R2.

## Sources

- [Active Places, Sport England open data](https://www.sportengland.org/how-we-can-help/facilities-and-planning/planning-for-sport/active-places-power) and [the Active Places dataset on data.gov.uk](https://www.data.gov.uk/dataset/c39c69e5-5c80-4dad-a1d5-e9023a25f3da/active-places)
- [OpenActive data feeds for developers](https://developer.openactive.io/publishing-data/data-feeds) and [OpenActive at the ODI](https://theodi.org/project/getting-the-nation-active/)
- [SIA licence renewal timing and top-up training](https://www.securityjobsuk.co.uk/blog/sia-licence-renewal-dont-let-it-expire) and [Guard Checker, the existing B2B compliance tool](https://www.guardchecker.co.uk/)
