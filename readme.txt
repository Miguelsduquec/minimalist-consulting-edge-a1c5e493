PROGRAMMATIC SEO - POLPED

1. Overview
This project contains a programmatic SEO workflow for the blog.

Main source files:
- /src/blog/data/articles/*.ts
- /src/blog/data/index.ts
- /src/blog/utils/publishing.ts
- /src/blog/utils/validation.ts
- /src/content/programmaticSeoRules.ts

The public blog only shows articles whose publication date is already due.
Future articles can stay inside the codebase with status "scheduled" and they are automatically exposed on the right day.


2. How article publishing works
Every article can use:
- status: "published" | "scheduled" | "draft"
- publishedAt: YYYY-MM-DD
- scheduledFor: YYYY-MM-DD
- language: "pt-PT" | "en"
- isTechnical: true | false

Behavior:
- published: visible immediately
- scheduled: hidden until the current date reaches scheduledFor
- draft: never visible on the public blog

The blog data layer decides visibility at runtime, so scheduled content is already in the project but remains hidden until its date is due.


3. Current scheduling policy
The active schedule is generated in:
- /src/blog/data/articles/scheduled-programmatic.ts

Current policy:
- 1 article per day
- never go more than 2 days without an article
- generated archive and queue planned from 2026-01-01 until 2028-12-31
- language alternates between English and pt-PT
- technical articles must always be in English
- homepage shows only 3 blog articles

Manual editorial overlays:
- /src/blog/data/articles/polped-seo-pack.ts contains the English PDF article pack imported on 2026-04-10
- those 20 articles are scheduled from 2026-04-13 to 2026-05-02
- they publish in parallel with the already planned daily queue, so some dates intentionally have more than one article
- because this is an additional technical English pack, language alternation is checked by publication day rather than by every article on the same day

Important note:
- the generated archive runs from 2026-01-01 to 2026-03-31
- 2026-04-01 to 2026-04-08 remains reserved for the manually curated articles already in the project
- the future scheduled queue resumes on 2026-04-09 and starts with English because the latest already-published article on 2026-04-08 is in pt-PT


4. Where to see the next articles
Open this internal route:
- /editorial-calendar

That page shows:
- upcoming scheduled articles
- scheduled date
- language
- whether the article is technical
- category
- cadence health


5. How scheduling rules are enforced
Cadence and editorial rules are validated in:
- /src/blog/utils/publishing.ts
- /src/blog/utils/validation.ts

The project checks:
- missing daily slots
- gaps bigger than the allowed minimum
- language alternation in the scheduled queue
- technical articles accidentally written in pt-PT
- missing intro block
- missing CTA block
- missing internal links
- missing alt text
- primary keyword placement in title and first intro paragraph

If the queue is inconsistent, errors or warnings are surfaced in development through the data layer diagnostics.


6. How to edit the daily queue
Open:
- /src/blog/data/articles/scheduled-programmatic.ts

That file contains:
- operational topic definitions in Portuguese
- technical topic definitions in English
- market segments
- title/meta generators
- the date range used to create the schedule

To change how the queue behaves:
1. Edit SCHEDULE_START or SCHEDULE_END
2. Edit marketSegments if you want new audience/sector variations
3. Edit operationalTopics for pt-PT business/process articles
4. Edit technicalTopics for English technical articles
5. Run npm run build


7. How language alternation works
The generated queue alternates like this:
- English day
- pt-PT day
- English day
- pt-PT day

Technical topics are only generated on English days.
If you break this rule manually, the publishing validator reports it.


8. How article images work
Article cover images use local SVG assets stored in:
- /public/blog-covers

Current style:
- light editorial visuals
- no article title embedded inside the image
- softer lines and higher contrast against the page text

If you want to use a remote image from the internet for a specific article later:
1. change coverImage to the external URL
2. change ogImage to the absolute external URL
3. keep coverImageAlt descriptive and human-readable
4. avoid dark/busy images that compete with the article heading


9. Keyword placement rules
The current writing rules follow this pattern:

Primary keyword:
- in the title
- in the H1
- in the first paragraph
- in 1 or 2 H2s when natural
- in alt text only when it reads naturally

Secondary keywords:
- distributed across the body
- included in FAQs when relevant
- used in subheadings when natural
- used in internal link anchors when helpful

Rule of thumb:
- write for humans first
- avoid filler
- avoid keyword stuffing
- prefer specific operational examples
- explain business value and trade-offs clearly


10. Files most likely to change
- /readme.txt
- /src/content/programmaticSeoRules.ts
- /src/blog/data/articles/scheduled-programmatic.ts
- /src/pages/EditorialCalendar.tsx
- /src/blog/pages/BlogArticlePage.tsx
- /src/blog/components/*


11. Maintenance notes
- Keep /editorial-calendar out of the public navigation unless you want the planning view public.
- If you add manual articles outside the generator, keep language and technical flags coherent with the queue rules.
- If you add new cover assets, preserve the lighter visual treatment.
- If you shorten titles too aggressively, check that SEO titles remain unique.
- Always run npm run build after editing the schedule or rules.
