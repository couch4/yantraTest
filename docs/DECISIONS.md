# Decisions

> **Write this file yourself, in your own words.** No AI drafting, rewriting or polishing; a spellchecker is fine. See the AI policy in `BRIEF.md`.

Use this document to log meaningful decisions. Short entries of a sentence or two are fine.

Explain what you chose, why, and what the downside is. Communicating design and technical trade-offs is a crucial part of our daily work.

Don't feel you have to include every minor decision.

- Firstly I questioned whether Styled-Components was the right choice! Was under the impression it had been discontinued - a decision we'd made on a previous project against using it. However, it seems it's largely solved it's SSR woes - albeit with a fair chunk of extra boilerplate and an opt-in to "use client" in order to get it going. It likely wouldn't be my choice, but interested to hear why it's been selected here. I once loved Styled Components, but I'm now definitely on the Tailwind train, but use it in an external embedded SASS style, incorporating BEM classames - with some postCSS to optimise bundling.
- Storybook. For a number of reasons! Easier to spot visual and functional regressions when in isolation. In built accessibility testing is handy. I also generally include theme switching and 12 column grid plugins. Also usually include the full tokenry, typescales and deisgn system for easier book-keeping.
- Spent a bit of time upfront importing agents and skills I've come to rely on in other projects. Though rewritten where necessary to suit this project/repo.
- I prefer splitting out concerns within a component folder (styles, types, stories, etc.). Easier to reason about and also easier to migrate to different frameworks in the fure = if necessary.
- For the sake of this timed demo, I opted to lean a little heavier on the AI skills. Review as it was building (in both Storybook and code). Whereas in day-to-day... I'd use the skills /to-spec and /to-tickets to first draw up actionable code changes and /implement-task to build out each ticket. Reviewing and committing after and agreed batch of tickets.

---

## Part 2: Migration

Decisions you made while migrating the trade detail page: where you followed the reference, where you deviated, and why.

- I decided that this demo/test would be done when /trades and /trades[id] had legible layout. (so there's some hardcoded data for aesthetics).
- In other web-apps I build, I like to hide ugly default scrollbars and replace with custom styled ones that better sit with the over all feel of the app. I did ask AI for a custom scroll component. It instead built out a scrollarea component and simply styled the scrollbars within. This is fine for the purpose of this demo, but would need further multi-browser testing before completely signing off on. I do prefer the smaller, less clunky scrollbars - especially when real estate is so scarce.

## Gaps and problems in the system

Where the page needed something the system doesn't cover, or a token or component looked wrong. For each: what the page needed, what the system offers, what you did, and what you would propose. If you already covered it in `AUDIT.md`, point to it rather than repeating it.

- yes... mentioned in AUDIT.md

## Other things I noticed

Behavioural bugs or anything else outside the migration that you spotted but didn't fix, and how much each matters.

- Only that it's pretty harsh on the eyes!

## Part 3: Finesse

What you changed, why it was worth the time, and how you checked it (tools, measurements, devices).

- Customised scrollbars
- Added Motion (framer motion) to the tabs in the drawer. As it's physically-based spring orientated...it far exceeeds vanilla CSS motion's capabilities. Generally used more on editorial work, I feel it's a nice touch for UI polish.
- Added eslint to catch linting errors
- Added lefthook, to ensure easily fixable errors aren't commited.

## Next

What you would do with more time.

- Create a suite of base atomic components that heavily ties in the design system (to further safeguard against design system drift) and everything else is built with;

Text - with variants and textStyle (automatic responsive styling) and dynamic text sanitisation (because this is also numerically dense...formatting to handle presentational numerical values) - all data driven.
Button - with variants, optional iconography and interaction states.
Icon - the AI wrote an icon registry. I don't know if I'd go that way. Would likely go with SVGR... or some other way to dynamically load icons to retain currentColor and scaling.
Image - wrapper for NextImage that would also include placeholder wiring and automatic sizing to it's container (and likely CDN processing).
Card - made up from other atomic components, with variants and data driven.
etc...
