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

## Technical choices and privacy

Everything runs in a static page. The browser saves your initial choice, solved puzzles, calls, hints, report status, selected evidence and ending under `northline.night.v2` when local storage is available. The new case starts fresh. It leaves v1 saves untouched. The notebook keeps your findings even when you reopen the case after a hasty departure. The game has no analytics scripts, form submissions, model calls or backend. GitHub Pages receives ordinary requests for static files and [logs visitor IP addresses for security](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection). Sharing uses your device’s clipboard or share sheet. No answers travel in the link.

## Facilitator notes with spoilers

<details>
<summary>Open the evidence, code and interpretation</summary>

**Roster board**

Four of 20 day workers left that roster (20%). Eight of 80 night workers left theirs (10%). Day’s share is twice as high. These are one-month losses from the starting cohorts. Comparing counts alone answers a different question about holes to fill. Neither number establishes a resignation rate.

**Personnel files**

The duplicate slip for 33 counts once. The void slip for 18 never took effect. IDs 14, 21, 33, 47 and 62 transferred. IDs 18, 39 and 58 resigned. The case assumes each person has one mutually exclusive outcome and the transfer list is complete. A real team would need to check dates, duplicates, coverage and access permissions before matching records. Night resignations were 3/80, or 3.75% of the starting crew. The day resignation count could be anywhere from zero to four. Leave the ranking blank until the day crew’s records arrive.

**Desk phone**

The survey kiosk was inaccessible at 05:30, when 60 people finished. Of the 12 who had access, ten replied and nine were happy. That makes 90% among respondents, with responses from only 10 of the 72 remaining workers. We cannot infer the views of people who did not respond. Mara’s comments suggest a question to test. They cannot establish why people left.

**Dispatch terminal**

Both groups have 10 unfilled shifts in 40. With early publication, 30 of 40 shifts come from Hill, where gaps are more frequent. With late publication, only 10 of 40 do. Within Harbor the rates are 10% early and 20% late. Within Hill they are 30% and 40%. The difference is ten percentage points in each depot. Staffing certainty might affect when rosters are published and whether shifts get filled. This comparison cannot identify the effect of publishing earlier.

**Why run the month again?**

The optional simulator draws 80 independent outcomes per month. Each relief slot has a 25% chance of going unfilled, regardless of notice or depot. The group sizes stay at 10 early and 30 late for Harbor, 30 early and 10 late for Hill. The screen counts months where both late rates exceed their respective early rates by at least ten percentage points. The comparison uses integer counts before rounding. Your observed frequency will vary.

This illustrates variation under one deliberately simple assumption. It gives no probability that the observed difference is due to chance, and no forecast for a policy change. Real crews share workloads, swap shifts and differ across depots. A small pilot can tell us whether a policy can be implemented. Measuring its effect may take many more independent observations.

**Handover codes**

Once two records have been checked, a player can use Jo’s draft, 8800, to catch the train. Signing it spends the fund on a blanket bonus. The partially amended 8860 still counts all eight as resignations and leads to the same decision. The epilogue lets players resume the investigation with their discoveries intact.

The corrected code is 8360. Eight positions need cover, three people resigned, and sixty of those still working nights had no opportunity to answer the survey. A corrected report requires all four investigations, an answer to Jo and a correction to the board. The terminal informs the recommendation about posting schedules.

**The last call**

Four plans and six possible pairs of evidence yield 24 combinations. The selected plan and attached evidence determine which concern Jo, Mara, Finance or the Harbor supervisor raises. The player can answer, change the evidence, change the plan or proceed without addressing the concern. Unresolved questions hold up renewal. The debrief records the decision actually sent, even if a player later experiments with another pairing.

Paying a recurring bonus, booking immediate relief, piloting changes alone and arranging a one-night premium all have different consequences. Two questions matter. How do you cover Monday? How do you learn why people left? The five story endings are possibilities written for discussion. Comparing endings cannot identify a causal effect.

</details>
