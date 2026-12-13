# Making Night Shift

## What the public descriptions say

[Mannheim Business School’s People Analytics Escape Room](https://www.mannheim-business-school.com/en/mba-master-and-courses/open-certificate-courses/people-analytics/people-analytics-escape-room/) describes the challenge of identifying a relevant business issue, securing permission to use data, understanding stakeholder perspectives and getting support to act on findings. Its published goals include adapting the communication of evidence to the audience.

[Frisse Blikken’s Analysis Paralysis](https://frisseblikken.com/case/analysis-paralysis/) describes groups of four to six helping a CEO prepare a factual response to a media controversy. Its 75–90 minutes include an introduction and debrief. The published aims include critical thinking about data, collaboration and experiencing time pressure.

[TDWI’s 2024 Data & Analytics Escape Room](https://www.tdwi-konferenz.de/tdwi-2024/programm/konferenzprogramm/details/data-analyctics-escape-room) is a broader data example. Its conference description mentions teams solving challenges through SQL, model configuration and data cleaning.

The first two examples suggest that the discussion after the game can matter as much as solving a puzzle. That is a design inference. The public descriptions do not establish which individual puzzles their facilitators use or whether a game improves decisions at work.

## Who made the game

Luděk Stehlík set the brief and used ChatGPT Astra 6.3 as the main model to create Night Shift. Claude Opus 5.5 and Gemini Neon provided reviews during development.

Luděk wanted colleagues to experience a People Analytics decision in a short game they could play on a phone. His [Manager Agent](https://github.com/lstehlik2809/manager-agent) was a reference for how scripted choices could lead to different outcomes. OpenAI image generation produced the railway scenes. The game uses original SVG artwork, browser animation, synthesized audio and the [Barlow](https://fonts.google.com/specimen/Barlow) and [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) fonts.

The office, dialogue, fictional data, puzzles and code are original to this project. The references above informed the learning goals and general format. There is no affiliation with the providers. No private game materials were used.

## Technical choices and privacy

Everything runs in a static page. The browser saves your initial choice, solved puzzles, calls, hints, report status, selected evidence and ending under `northline.night.v3` when local storage is available. This includes any estimates, extra file, spending choices and signed wording. The extra experiments do not change the evidence. Language selection travels in the URL. The notebook keeps your findings even when you reopen the case after a hasty departure. The game has no analytics scripts, form submissions, model calls or backend. GitHub Pages receives ordinary requests for static files and [logs visitor IP addresses for security](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection). Sharing uses your device’s clipboard or share sheet. No answers travel in the link.

The game generates rain, passing trains, soft key clicks and short tones locally with Web Audio after the player turns sound on. A separate noise sequence keeps the sound design independent of the vacancy simulation. Switching to another tab suspends audio.

The debrief offers optional worked examples alongside the chapters the player reached. The game loads no content from the reading sites. Following a reference opens an external page with its own privacy policy in a separate tab or window. The link sends no referrer or case data.

## Facilitator notes with spoilers

<details>
<summary>Open the evidence, code and interpretation</summary>

The case debrief follows the questions behind Jo’s decision, regardless of the order in which you explored the office. It uses the records you checked and the recommendation you actually signed. In print the first sheet covers the investigation. The second connects your assumptions and the final call to one possible outcome.

**Roster board**

Four of 20 day workers left that roster (20%). Eight of 80 night workers left theirs (10%). Day’s share is twice as high. These are one-month losses from the starting cohorts. Comparing counts alone answers a different question about holes to fill. Neither number establishes a resignation rate. One person on days moves the rate by five percentage points. Check several months before treating a single month’s ranking as a pattern.

**Personnel files**

Strike the copy of 33 and the void slip for 18 before identifying leavers. The original slip for 33 counts once. The void slip for 18 never took effect. IDs 14, 21, 33, 47 and 62 transferred. IDs 18, 39 and 58 resigned. The case assumes each person has one mutually exclusive outcome and the transfer list is complete. A real team would need to check dates, duplicates, coverage and access permissions before matching records. Night resignations were 3/80, or 3.75% of the starting crew. The day resignation count could be anywhere from zero to four. Leave the ranking blank until the day crew’s records arrive.

**Desk phone**

The survey kiosk was inaccessible at 05:30, when 60 people finished. Of the 12 who had access, ten replied and nine were happy. That makes 90% among respondents, with responses from only 10 of the 72 remaining workers. We cannot infer the views of people who did not respond. Mara’s comments suggest a question to test. They cannot establish why people left.

**Dispatch terminal**

Both groups have 10 unfilled shifts in 40. With early publication, 30 of 40 shifts come from Hill, where gaps are more frequent. With late publication, only 10 of 40 do. Within Harbor the rates are 10% early and 20% late. Within Hill they are 30% and 40%. The difference is ten percentage points in each depot. Hill has a local rule to publish most shifts early. Within each depot, staffing certainty might affect when rosters are published and whether shifts get filled. This comparison cannot identify the effect of publishing earlier.

**How often would a shuffle produce a gap this large?**

Imagine that all 40 slots within each depot are equally likely to be vacant, regardless of notice. Shuffle Harbor’s seven vacancies among its 10 early and 30 late slots, and Hill’s 13 among its 30 early and 10 late slots. The two shuffles are independent. Each samples without replacement, keeping both vacancy totals and all four group sizes fixed.

In each depot subtract the early vacancy rate from the late rate. Average the two signed differences, giving each depot equal weight. A gap of +20 percentage points in one depot and −20 percentage points in the other would cancel out. The observed mean is +10 percentage points. Count any shuffle with a mean of at least +10 percentage points or at most −10 percentage points. The code checks the threshold before rounding. Your first 100 shuffles and any further draws contribute to the running tally.

The exact probability of a match under this model is about 54.73%. To reproduce it, let x be the number of early vacancies at Harbor and y the number of late vacancies at Hill. Each is a draw of ten slots from 40, with seven and thirteen vacancies respectively. The signed mean as a proportion is (4(y − x) − 6)/60. Sum the products of the two hypergeometric probabilities over all pairs where |4(y − x) − 6| ≥ 6. The game samples these outcomes, so results vary.

The one-slot exercise lets you leave an extra early shift open or fill a late vacancy in either depot. Changing Harbor early from 1/10 to 2/10 or Hill late from 4/10 to 3/10 removes that depot’s gap of ten percentage points. Changing Harbor late from 6/30 to 5/30 or Hill early from 9/30 to 10/30 leaves a gap of about 6.7 percentage points. Switching columns restores the first one. Each experiment starts with the original records.

This illustrates variation under one deliberately simple assumption. It gives no probability that the observed difference is due to chance, and no forecast for a policy change. Real crews share workloads, swap shifts and differ across depots. A small pilot can tell us whether a policy can be implemented. Measuring its effect may take many more independent observations.

**The optional archive and records request**

The folded sheet near the lamp shows 89 departures from nights across the preceding twelve months, averaging 7.4. The combined count includes transfers. Even an ordinary month for this count could be a bad one for resignations. After two investigations you can also request one of five files. The archive is independent of that choice. The files address motives, overtime, comparable pay, schedule revisions or the history of resignations. When a file bears directly on a caller’s question, the caller uses its details. If you found the ledger, Jo gets its context alongside your two pinned records. None resolves the case alone.

**A Bayesian habit**

Before seeing the evidence and again before signing, estimate the probability of one claim. Was low pay the main reason at least five of the eight left nights? The five buttons record coarse, subjective estimates. There is no score. The debrief asks whether a finding would be more likely under one explanation than another. For example, observing a single mention of pay in a self-selected interview could be quite plausible even if most people moved for other reasons. A large change in belief deserves a reason.

The case supplies no likelihood model for motives and the explanations can overlap. The game never calculates a posterior. An estimate made before signing the shortcut stays with that signature. Reopening the case leaves the final call estimate blank. The terminal simulation concerns a different question about vacancies under an assumed zero effect of notice. Its frequency is unrelated to the player’s estimate about pay.

**The staffing fund**

All prices are fictional. Spending the full £24,000 on 72 people for three months works out to about £111 each per month. That leaves Monday’s cover to Operations. Eight relief shifts at £450 plus £2,000 of pilot staff time cost £5,600. The trial alone costs £2,000. Four premiums at £300 and four relief shifts at £450 cost £3,000, or £5,000 if you also commission the trial. Each volunteer replaced by relief adds £150. The scripted outcome assumes four volunteers. The cards compare commitments from the same fund at signature. Only the bonus lasts three months. Cover buys Monday night alone. Subsequent shifts and permanent replacements still need a plan. The follow-up reports the original commitment or estimate because later spending is unknown. The volunteer plan keeps its estimate label even with the trial. Emergency overtime, lost output and retention benefits are outside the calculation.

**Handover codes**

Once two records have been checked, a player can use Jo’s draft, 8800, to catch the train. Signing it spends the fund on a blanket bonus. The partially amended 8860 still counts all eight as resignations and leads to the same decision. If the player has already checked the personnel files, Jo acknowledges the transfers before asking for a signature. Knowingly signing the wrong figure leads to a different conversation with Finance. The epilogue lets players resume the investigation with their discoveries intact.

The corrected code is 8360. Eight positions need cover, three people resigned, and sixty of those still working nights had no opportunity to answer the survey. A corrected report requires all four investigations, an answer to Jo and a correction to the board. The terminal informs the recommendation about posting schedules.

**The last call**

Four plans and six possible pairs of evidence yield 24 combinations. The selected plan and attached evidence determine which concern Jo, Mara, Finance or the Harbor supervisor raises. Every plan includes line three of Jo’s morning brief about posting dates. If it claims that earlier posting works or has no effect, the player can edit it, accept a visible correction with the reply, or send the original without answering. The debrief shows the correction alongside the original. The caller also reacts to the earlier survey conversation. A request to identify an employee raises a confidentiality concern that the player can address before committing. The player can answer, change the evidence, change the plan or proceed without addressing the concern. Jo takes unresolved questions to the next staffing review. An unanswered objection to the bonus holds up any extension. If you book relief and agree to track roster changes, Mara keeps her marked-up copy to check against the log a month later. The debrief records the decision actually sent, even if a player later experiments with another pairing.

Paying a recurring bonus, booking immediate relief, piloting changes alone and arranging a one-night premium all have different consequences. Two questions matter. How do you cover Monday? How do you learn why people left? The scripted endings are possibilities written for discussion. A second possible future holds the choice fixed while changing circumstances. Ask how much of a decision the team would defend with the information available at the time. Comparing endings cannot identify a causal effect.

</details>
