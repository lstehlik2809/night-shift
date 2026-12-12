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

## Technical choices and privacy

Everything runs in a static page. A small state object tracks solved puzzles, calls, hints, keypad progress after unlocking and the selected ending. The browser stores it under `northline.night.v1` when local storage is available. The game has no analytics scripts, form submissions, model calls or backend. GitHub Pages receives ordinary requests for static files and [logs visitor IP addresses for security](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection). Sharing uses your device’s clipboard or share sheet. No answers travel in the link.

## Facilitator notes with spoilers

<details>
<summary>Open the evidence, code and interpretation</summary>

**Roster board**  
Four of 20 day workers left that roster (20%). Eight of 80 night workers left theirs (10%). Day’s share is twice as high. These are one-month losses from the starting cohorts. Comparing counts alone answers a different question about holes to fill. Neither number establishes a resignation rate.

**Personnel files**  
IDs 14, 21, 33, 47 and 62 transferred. IDs 18, 39 and 58 resigned. The case assumes each person has one mutually exclusive outcome and the transfer list is complete. A real team would need to check dates, duplicates, coverage and access permissions before matching records. The story gives no breakdown of day resignations.

**Desk phone**  
The survey kiosk was inaccessible at 05:30, when 60 people finished. Of the 12 who had access, ten replied and nine were happy. That makes 90% among respondents, with responses from only 10 of the 72 remaining workers. We cannot infer the views of people who did not respond. Mara’s comments suggest a question to test. They cannot establish why people left.

**Dispatch terminal**  
Both groups have 10 unfilled shifts in 40. With early publication, 30 of 40 shifts come from Hill, where gaps are more frequent. With late publication, only 10 of 40 do. Within Harbor the rates are 10% early and 20% late. Within Hill they are 30% and 40%. The difference is ten percentage points in each depot. Staffing certainty might affect when rosters are published and whether shifts get filled. This comparison cannot identify the effect of publishing earlier.

**Exit and decision**  
The lock uses the phone, roster board, terminal and files in that order. Their tokens give 6, 2, 1, 3. The tokens are game rewards. They carry no additional statistical information.

There is a case for testing earlier publication with crews and monitoring coverage, disruption and overtime. It would be premature to promise savings, assume that pay caused departures or contact a confidential survey respondent. The pilot addresses coverage. The separate question of resignations needs evidence of its own.

</details>
