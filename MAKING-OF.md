# Making Night Shift

## What the public descriptions say

[Mannheim Business School’s People Analytics Escape Room](https://www.mannheim-business-school.com/en/mba-master-and-courses/open-certificate-courses/people-analytics/people-analytics-escape-room/) describes the challenge of identifying a relevant business issue, securing permission to use data, understanding stakeholder perspectives and getting support to act on findings. Its published goals include adapting the communication of evidence to the audience.

[Frisse Blikken’s Analysis Paralysis](https://frisseblikken.com/case/analysis-paralysis/) describes groups of four to six helping a CEO prepare a factual response to a media controversy. Its 75–90 minutes include an introduction and debrief. The published aims include critical thinking about data, collaboration and experiencing time pressure.

[TDWI’s 2024 Data & Analytics Escape Room](https://www.tdwi-konferenz.de/tdwi-2024/programm/konferenzprogramm/details/data-analyctics-escape-room) is a broader data example. Its conference description mentions teams solving challenges through SQL, model configuration and data cleaning.

The first two examples suggest that the discussion after the game can matter as much as solving a puzzle. That is a design inference. The public descriptions do not establish which individual puzzles their facilitators use or whether a game improves decisions at work.

## What we made

Luděk Stehlík proposed a free, shareable way for people to experience People Analytics, set the audience and technical constraints, and suggested his [Manager Agent](https://github.com/lstehlik2809/manager-agent) as an example of scripted decisions with consequences. He asked for an English-language computer game that stakeholders can play together.

Luděk selected ChatGPT Astra 6.3 for this experiment. OpenAI’s coding assistant researched the format, devised the railway setting, wrote the fictional data, responses and endings, implemented the game and ran browser tests. OpenAI image generation produced the station, two office compositions and train interior. The title, symbols, weather animation and sound synthesis are implemented locally. The fonts are [Barlow](https://fonts.google.com/specimen/Barlow) and [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

The office, case, dialogue, numbers, puzzles and code are original to this project. The references above informed the learning goals and general format. There is no affiliation with the providers. No private game materials were used. This is a demonstration of reasoning with synthetic evidence. The outcomes are scripted possibilities, with no claims about real-world intervention effects.

## What changed after review

Claude Opus 5.5 reviewed the original Night Shift (commit `cc50dd4`). Its central criticism was that too much of the reasoning was supplied to the player. It also pointed out that a pilot alone leaves Monday’s crew short. The review informed version 2.0. It predates the new build.

Luděk selected the direction for the revision. The coding assistant implemented and tested the revised game. OpenAI image generation added the dawn platform scene. Mid-game calls, marked transfer slips, the amended roster, the handover keypad, the evidence you send and the 30-day follow-up all grew out of the review. The untimed format remains so groups can pause to disagree.

Gemini Neon reviewed the multilingual Night Shift 2.0 (commit `1fa9ccf`). It identified inconsistent objections, misleading hints, missing answers after reloading solved records, and problems with localization and small screens. The review inspired several features in 2.1, including the changing morning brief, interactive transfer slips, the one-slot experiment and a second possible future for the same decision. Luděk chose the changes to pursue. OpenAI’s coding assistant checked the review against the source, implemented the changes in five languages and ran browser tests.

## Technical choices and privacy

For 3.0, Luděk asked to keep one case playable solo on a phone. His playthrough exposed a confusing diagonal comparison in the terminal. Both depots now keep both notice periods visible. His question about Bayesian thinking led to two optional probability estimates. OpenAI’s coding assistant implemented these changes alongside the desk, budget, archive and executive wording in five languages. The two reviews above covered earlier releases. The new clock face and evidence desk use original SVG and CSS.

Everything runs in a static page. The browser saves your initial choice, solved puzzles, calls, hints, report status, selected evidence and ending under `northline.night.v3` when local storage is available. This includes any estimates, extra file, spending choices and signed wording. Version 3.0 starts fresh and leaves older saves untouched. The extra experiments do not change the evidence. Language selection travels in the URL. The notebook keeps your findings even when you reopen the case after a hasty departure. The game has no analytics scripts, form submissions, model calls or backend. GitHub Pages receives ordinary requests for static files and [logs visitor IP addresses for security](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection). Sharing uses your device’s clipboard or share sheet. No answers travel in the link.

## Facilitator notes with spoilers

<details>
<summary>Open the evidence, code and interpretation</summary>

**Roster board**

Four of 20 day workers left that roster (20%). Eight of 80 night workers left theirs (10%). Day’s share is twice as high. These are one-month losses from the starting cohorts. Comparing counts alone answers a different question about holes to fill. Neither number establishes a resignation rate.

**Personnel files**

Strike the copy of 33 and the void slip for 18 before identifying leavers. The original slip for 33 counts once. The void slip for 18 never took effect. IDs 14, 21, 33, 47 and 62 transferred. IDs 18, 39 and 58 resigned. The case assumes each person has one mutually exclusive outcome and the transfer list is complete. A real team would need to check dates, duplicates, coverage and access permissions before matching records. Night resignations were 3/80, or 3.75% of the starting crew. The day resignation count could be anywhere from zero to four. Leave the ranking blank until the day crew’s records arrive.

**Desk phone**

The survey kiosk was inaccessible at 05:30, when 60 people finished. Of the 12 who had access, ten replied and nine were happy. That makes 90% among respondents, with responses from only 10 of the 72 remaining workers. We cannot infer the views of people who did not respond. Mara’s comments suggest a question to test. They cannot establish why people left.

**Dispatch terminal**

Both groups have 10 unfilled shifts in 40. With early publication, 30 of 40 shifts come from Hill, where gaps are more frequent. With late publication, only 10 of 40 do. Within Harbor the rates are 10% early and 20% late. Within Hill they are 30% and 40%. The difference is ten percentage points in each depot. Staffing certainty might affect when rosters are published and whether shifts get filled. This comparison cannot identify the effect of publishing earlier.

**Why run the month again?**

The optional simulator draws 80 independent outcomes per month. Within each depot, the model gives early and late slots the same probability of going unfilled. Harbor uses 7/40 (17.5%) and Hill uses 13/40 (32.5%). These are estimates pooled over notice periods from a single fictional month. The earlier uniform 25% model was a simpler illustration. Using different rates makes it easier to follow the same depots across the case and the simulation. The group sizes stay at 10 early and 30 late for Harbor, 30 early and 10 late for Hill. The screen counts months where both late rates exceed their respective early rates by at least ten percentage points. The comparison uses integer counts before rounding. After a prediction, the first run covers 100 months. The display shows the last month alongside the cumulative count. The exact chance of a match under these assumptions is about 8.88% per month. Your observed frequency will vary.

The one-slot exercise lets you leave an extra early shift open or fill a late vacancy in either depot. Changing Harbor early from 1/10 to 2/10 or Hill late from 4/10 to 3/10 removes that depot’s ten-point gap. Changing Harbor late from 6/30 to 5/30 or Hill early from 9/30 to 10/30 leaves a gap of about 6.7 points. Switching columns restores the first one. Each experiment starts with the original records.

This illustrates variation under one deliberately simple assumption. It gives no probability that the observed difference is due to chance, and no forecast for a policy change. Real crews share workloads, swap shifts and differ across depots. A small pilot can tell us whether a policy can be implemented. Measuring its effect may take many more independent observations.

**The optional archive and records request**

The folded sheet near the lamp shows 89 departures from nights across the preceding twelve months, averaging 7.4. The combined count includes transfers. Even an ordinary month for this count could be a bad one for resignations. After two investigations you can also request one of five files. The archive is independent of that choice. The files address motives, overtime, comparable pay, schedule revisions or the history of resignations. None resolves the case alone.

**A Bayesian habit**

Before seeing the evidence and again before signing, estimate the probability of one claim. Was low pay the main reason at least five of the eight left nights? The five buttons record coarse, subjective estimates. There is no score. The debrief asks whether a finding would be more likely under one explanation than another. For example, observing a single mention of pay in a self-selected interview could be quite plausible even if most people moved for other reasons. A large change in belief deserves a reason.

The case supplies no likelihood model for motives and the explanations can overlap. The game never calculates a posterior. The terminal simulation concerns a different question about vacancies under an assumed zero effect of notice. Its frequency is unrelated to the player’s estimate about pay.

**The staffing fund**

All prices are fictional. Spending the full £24,000 on 72 people for three months works out to about £111 each per month. That leaves Monday’s cover to Operations. Eight relief shifts at £450 plus £2,000 of pilot staff time cost £5,600. The trial alone costs £2,000. Four premiums at £300 and four relief shifts at £450 cost £3,000, or £5,000 if you also commission the trial. Each volunteer replaced by relief adds £150. The scripted outcome assumes four volunteers. The amounts show commitments from this fund only. Emergency overtime, lost output and retention benefits are outside the calculation.

**Handover codes**

Once two records have been checked, a player can use Jo’s draft, 8800, to catch the train. Signing it spends the fund on a blanket bonus. The partially amended 8860 still counts all eight as resignations and leads to the same decision. If the player has already checked the personnel files, Jo acknowledges the transfers before asking for a signature. Knowingly signing the wrong figure leads to a different conversation with Finance. The epilogue lets players resume the investigation with their discoveries intact.

The corrected code is 8360. Eight positions need cover, three people resigned, and sixty of those still working nights had no opportunity to answer the survey. A corrected report requires all four investigations, an answer to Jo and a correction to the board. The terminal informs the recommendation about posting schedules.

**The last call**

Four plans and six possible pairs of evidence yield 24 combinations. The selected plan and attached evidence determine which concern Jo, Mara, Finance or the Harbor supervisor raises. The player also signs one of three statements about posting dates. Finance challenges causal claims in either direction and the player can revise the sentence. The caller also reacts to the earlier survey conversation. A request to identify an employee raises a confidentiality concern that the player can address before committing. The player can answer, change the evidence, change the plan or proceed without addressing the concern. Unresolved questions hold up renewal. The debrief records the decision actually sent, even if a player later experiments with another pairing.

Paying a recurring bonus, booking immediate relief, piloting changes alone and arranging a one-night premium all have different consequences. Two questions matter. How do you cover Monday? How do you learn why people left? The scripted endings are possibilities written for discussion. A second possible future holds the choice fixed while changing circumstances. Ask how much of a decision the team would defend with the information available at the time. Comparing endings cannot identify a causal effect.

</details>
