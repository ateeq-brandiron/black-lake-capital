# Decisions (shared layout + Home)

1. **Screenshots moved** from `public/images/blc-*.png` to `reference/<page>.png` so they are not served publicly.
2. **Tokens from pixels, not CSS**: the live site is blocked in the build environment. See `docs/design-tokens.md`.
3. **Fonts**: Montserrat everywhere, Arapey for stat numerals. Century Gothic and Lato from the live site are dropped.
4. **Trailing slashes kept** (`trailingSlash: true`) so every URL matches WordPress (`/criteria/`). `/criteria` 308-redirects to `/criteria/`.
5. **Menu**: the hamburger + slide-in drawer is kept (no visible desktop nav, same as live). The header stays fixed in the top right. The drawer closes with Escape and returns focus.
6. **"Contact Us"** in the menu points to `/investors/`, which holds the live contact form.
7. **Primary CTA** "Start a conversation" is a mailto to info@BlackLakeCap.com until the client picks mailto or the form. One field in `content/site.json` changes every CTA.
8. **CTA placement on Home**: hero, after the stats, after the approach section, closing band. Every other page gets the closing band (`CtaBand`).
9. **Closing band** is a new section (CLAUDE.md requires it on every page). It uses the sign-off "Your Vision. Your People. Your Success." with "You don't have to carry it alone."
10. **Home hero**: the H1 is now the tagline. The small eyebrow above it reads "Partnering with founders of technology businesses" (replaced the old "Investors in technology" headline per client review).
11. **Home intro** line replaced with the elevator pitch.
12. **Stats**: second-bite now reads $60M+ (unconfirmed). The approved 3.5x proof point sits under it as the italic line. The old italic lines were dropped because they did not match the approved wording.
13. **Approach section**: heading is the value proposition. The three approved differentiators sit behind Foundation / Strategy / Execution (expandable, native `<details>`, works without JS). The mapping is a proposal.
14. **Testimonials**: manual dots only, no autoplay (WCAG 2.2.2). Entries without quote text are hidden.
15. **Accessibility tweaks**: footer text darkened from #6b6b6b to #333 (the live grey fails AA on #d9d9d9). Hero overlay keeps white text readable. 44px tap targets. Skip link.
16. **Placeholders**: missing images render a labelled gradient ("Image pending: ...") at the right size. Logos render as text.
17. **Lake mark** is a temporary SVG redraw until the official file is extracted.
18. **Unconfirmed values** show a dotted amber underline with a tooltip while `NEXT_PUBLIC_SHOW_REVIEW_FLAGS` is not `false`.
19. **News**: the listing keeps the live four-column layout (one column per source). Black Lake posts use `/news/<slug>/`; portfolio posts link out. Titles and bylines are seeded from the screenshot.
20. **Legal pages** created at WordPress default paths so footer links don't 404; the paths and text are unverified.
21. **Not built**: the "back to top" buttons, the logo carousel arrows (static row for now), and the Spotify embed on News (it shows "not available in your region" in the screenshot).
22. **No dependencies added** beyond the Next.js starter. GA4 loads via `next/script` from `NEXT_PUBLIC_GA_MEASUREMENT_ID`; Search Console via `GOOGLE_SITE_VERIFICATION`.

## Remaining pages (initial draft)

23. **Hero CTA on every page** (CLAUDE.md: "a CTA in the hero ... on every page"). On Investors the form is the hero's action.
24. **Investors keeps the top bar** for consistency (the live page hides it).
25. **Contact form** runs on a server action: validation, honeypot and a 3-second time trap (skipped for no-JS submissions so real leads aren't dropped). It sends through the Resend REST API with no SDK, and only when `EMAIL_PROVIDER=resend`. The default logs and sends nothing.
26. **Differentiators** are one content file shared by Values and Investors, so the two pages can't drift apart.
27. **Criteria toggles** without known body text render as plain rows instead of empty expanders.
28. **Team stats**: the broken AUM ("NaN") is left out, so the block shows two numbers.
29. **Investments "Learn More"** links and expand text are not rebuilt (targets unknown); the company website link stays.
30. **Redirects** for common WordPress paths are in `next.config.ts` (see `docs/redirect-map.md`).

## After extracting the live site (21 Oct 2026)

31. **Live URLs kept:** /investing/, /investment-criteria/, /newspage/, and every post at /<slug>/. My earlier guesses (/investments/, /criteria/, /news/) were dropped.
32. **All 170 posts imported** (8 Black Lake, 162 portfolio-company copies) with sanitized HTML, local WebP images (max 1200px), and per-company listings at /newspage/<company>/. Builder-made posts with no body show their featured image (as on the live site).
33. **Criteria** show the live wording and toggle text. The proposed new criteria stay unpublished until approved.
34. **Home expanders** keep the messaging-platform text; the live text ("you continue to steer...") leans on the rejected "control" framing.
35. **Testimonials:** the 8 unique quotes from the live carousel, with names, companies, links and logos. The 12 testimonial posts redirect to the carousel.
36. **Team stats:** 150+ years, $80B+ AUM (the live counter's "NaN"), and the transaction count.
37. **Serif font** corrected to Quattrocento (from the live CSS).
38. **Official logo mark** (164px PNG) replaces my SVG redraw. The divider mark stays an SVG.
39. **Tracking:** the live GTM container and Search Console token, loaded on production only.
40. **Terms and Cookie Policy** dropped from the footer: the live pages don't exist.
41. **"Learn More"** on Investments goes to the company's posts (/newspage/<company>/); Set Solutions has none.

## Platform alignment pass (22 Oct 2026)

42. **The 2026 messaging platform wins every content conflict.** Testimonials stay verbatim (client quotes).
43. Removed the form's "$6M revenue" gate ("The Deal Should Fit the Business").
44. Criteria: platform intro (no "equity recapitalizations" / "middle-market" jargon), thresholds framed as "typically", Strong Management Teams and Shared Values in platform language, subtitle "Is Black Lake the right fit for your business?"
45. Stat labels: "Transactions completed / Across seven platforms" (Home, Investors, Team).
46. Home approach sub-labels are the platform's differentiator headings.
47. Investments intro, Team "Built for agility", Investors form heading and Home meta description reworded to platform language.

## Competitor-site "modern touch" (22 Oct 2026, Chad's feedback)

Source: Drive "Competitor Websites.docx" and Slack (19 Oct). Brand colours, fonts, URLs and the four CTA positions are unchanged.

48. **Header:** a sticky bar with the logo, the five main sections (Appian Way), and "Start a conversation". The hamburger drawer stays below 1024px and still lists every page.
49. **Hero:** a fine line-art ridge over the photo (Astria).
50. **Values up front** (Georgia Oak / LP First / Southstone overlap): an "Our vision" block with the platform Vision and a two-circle diagram (your operating expertise + our investment experience and resources = shared success). All text is platform wording.
51. **Business-owner section** (Southstone): "How we partner", three steps next to a "What we look for" criteria snapshot. **The step names are draft** and are flagged as unconfirmed on staging; the step text is platform copy.
52. **Founder FAQ** on Criteria (#faq). The questions are ours; every answer is platform text.
53. **Exit stories** (Third Century "Your success is our story"): Set Solutions, SpinnakerSCA and A5, using facts from the exit posts or press release and the published testimonials. No multiples. Shown on Home and on Investments (#stories).
54. **Partners teaser** on Home (people-first), plus an **In the media** section (podcast, Axial 2025, Opus Connect) on Home and News. No podcast artwork is available, so a waveform graphic stands in.
55. **Home logo strip** scrolls as on the live site; logos are shown in full colour (greyscale dropped at Ateeq's request). The "Exited" tags (Canopy) were removed at Ateeq's request (22 Oct); exits show as "Completed" on Investments.
56. **Testimonials stay at the bottom** of Home (Source Capital).
57. **Modern finish:**
    - Cards with hover lift.
    - CSS-only scroll reveal (`.reveal`, scroll-driven animations). Content is visible without JS, in older browsers, and with reduced motion.

## Internal review changes (27 Oct 2026 meeting: Ateeq, Katrina, Shelly)

58. **Kept as approved:** the header navigation, the mountain line art, the Venn diagram and all new sections.
59. **Hero:** about 110px of white space before the logo strip at 1366px (fluid down to 40px on phones), matching the live site. The curve under the hero is now the live site's double-transparency divider (30% and 50% white bands over solid white).
60. **CTAs:**
    - One spacing rule everywhere: hero buttons sit 8px below the content, and section buttons sit 56px below it (Investments intro: 40px).
    - Each button has a subtle shadow that lifts off photos and white.
    - Each button rises slightly on hover; the lift is turned off for reduced motion.
61. **Numbers:**
    - Stats count up from zero the first time they scroll into view (1.6s, eased), as on the live site.
    - Final values are rendered server-side, so screen readers, crawlers, visitors without JS and visitors with reduced motion get the real number.
    - The width is reserved while counting, so nothing shifts.
62. **Team page:** the LinkedIn icon is now a small icon right after each name. The large circle under the bio looked detached. Phone and email circles are unchanged.
63. **Success stories:** "Read more success stories" on Home lands at the top of Investments, not mid-page.
64. **Financial figures:** reviewed on every page and consistent (18 transactions, 10x+, $60M+, 3.5x, $10M+ / ~$2M+ criteria). No values changed.
65. **One-pager (Chad's review):** rebuilt as `public/downloads/Black-Lake-Capital-One-Pager.pdf` from the site's own content (2026 platform figures, criteria, team, portfolio, (720) phone). Linked from a "One-pager" button beside "Start a conversation" in the header (icon only from 1024 to 1200px) and from the menu drawer. Source: `scripts/one-pager/one-pager.html`, rebuild with `node scripts/one-pager/build.mjs`. The 2025 v7.2 sales sheet and deck stay hidden. Chad's bio drops the AUM figures because the old sheet ($64B / $19B) and the Team page ($37B / $15B) disagree. Needs client sign-off.
66. **Contact form (Chad's review):** optional "Estimated 2026 revenue" and "Estimated 2026 EBITDA" fields after Company. The ActiveCampaign form has no matching custom fields, so both estimates are sent at the top of the Description field (`lib/activecampaign.ts`); map them to their own fields once those exist in ActiveCampaign. The Resend/log body lists them as separate lines.
67. **News (Chad's review):** completed investments are pulled from News. A5, SpinnakerSCA and OMCO SUMO are `"local": false, "completed": true` in `content/news.json`, so their columns, feed pages and post pages are gone; Black Lake's own exit announcements stay. Their old feed and post URLs redirect (307, reversible) to /newspage/ (`next.config.ts`). The Investments cards for those companies no longer show "Learn more". The News grid uses 3 columns when 3 companies are listed.
68. **Figures (client update 1 Dec 2026):** second bite $65M+ ("Over $65M distributed to founders in second-bite events"; stat cards read "$65M+ / Distributed to founders in second-bite events", prose reads "Over $65M has been distributed…"); criteria $8M+ revenue and $2M+ EBITDA, plus "We invest through majority and substantial minority equity recapitalizations"; returns "over 10x cash-on-cash realized equity returns on a consolidated basis" (stat numeral stays "10x+"); one-pager says "family office and independent sponsor". Applied to Home, Investors, Values, Criteria, Investments and the one-pager.
69. **Older Black Lake posts (client update 1 Dec 2026):** the outdated "About Black Lake" boilerplate ("$2-12M in annual cash flow", 7/14/15 transactions) is replaced by one current paragraph per post ($8M+ revenue, $2M+ EBITDA, majority and substantial minority equity recapitalizations, 18 transactions). Duplicate copies and the leftover WordPress sidebar block (heading, slogan, boilerplate, LEARN MORE) were removed. Posts: Set Solutions exit, SpinnakerSCA exit, Accelogix acquisition, tech services update, Leukemia & Lymphoma Society.
70. **Investments (client update 1 Dec 2026):** SpinnakerSCA, Set Solutions and OMCO SUMO now use clean logos with the same overlaid "Completed" tag as A5 (the old logo files had a faint ribbon baked in). The Innovatix news feed moved from /newspage/macrosoft/ to /newspage/innovatix/ (source id `innovatix`, name "Innovatix"); the old URL and the WordPress Macrosoft URLs redirect there.
71. **Client update 1 Dec 2026 (items 9-11):** footer copyright year 2026 (was 2027); Values "What founders can expect" drops "The Deal Should Fit the Business" (it repeats the differentiator above) and shows the remaining two in a two-column row; contact form asks for "Estimated current-year revenue" and "Estimated current-year EBITDA" (also the labels sent to ActiveCampaign), so the year never needs updating.
72. **Bot sign-ups (Chad, 30 Nov 2026):** 517 bot contacts reached the "A - Investors" list Feb-Jul 2025 through ActiveCampaign form 2, embedded without a CAPTCHA on the old WordPress /investors/ page (the Divi contact forms on the landing pages email only and do not reach ActiveCampaign). Fixes in the new site: optional Cloudflare Turnstile on the contact form (`lib/turnstile.ts`, NEXT_PUBLIC_TURNSTILE_SITE_KEY + TURNSTILE_SECRET_KEY) on top of the honeypot and time trap, and an optional private-API delivery (`AC_API_URL`, `AC_API_KEY`, `AC_LIST_ID`, `AC_TAG_ID`) so the public form 2 endpoint can be given a CAPTCHA or switched off in ActiveCampaign. Both stay off until the keys are set.
73. **Chad's edits, 2 Dec 2026:** 3.5x line reads "Over 3.5x more cash in the second transaction than the first" everywhere (Values/Investors differentiator, Criteria FAQ, one-pager footnote); Team "family office and independent sponsor"; footer "Investors" link renamed "For Founders"; Set Solutions card links trace3.com as "Now part of Trace3" (Chad's choice); Criteria intro uses the agreed wording ("participate in value creation for the next exit event", closing sentence removed) plus a drafted "we create together" sentence for Chad to edit; Trapp news cut to the 2 posts with text (duplicates and image-only posts removed, old URLs redirect via content/removed-trapp-posts.json).
74. **Value-creation write-ups (Chad, 8 Dec 2026, after feedback from his friend Mark):** the old per-company case studies (May 2024 client meeting deck + 2025 sales deck "Proven Success Stories") are restored on the Investments page success-story cards as "The starting point / How Black Lake created value / The result". Only Set Solutions, SpinnakerSCA and A5 have source write-ups. Home cards stay short. To confirm with Chad: Set Solutions "tenfold" (decks) vs "five-fold" (John Marler quote); hires and refinancing counts differ between the two sources (conservative wording used).
75. **Investments write-ups replaced with Chad's text (12 Dec 2026, "Investment review 12.11.26"):** five success-story cards on Investments (Set Solutions, SpinnakerSCA, A5 exits; Trapp, Innovatix active) with Description / Actions taken by Black Lake / Exit transaction. Returns hidden per Chad: MOIC lines and the Trapp/Innovatix valuation sections removed. Management payout figures kept (not investor returns) pending confirmation. OMCO SUMO waits for Aaron. Home still shows only the three exits.
76. **Success stories carousel (Investments):** the five cards slide in a scroll-snap carousel (3 per view on desktop, 2 on tablet, 1 on phones) with previous/next arrows, dots and touch swipe. No autoplay, because the cards are long. Home keeps its static three-card grid.
