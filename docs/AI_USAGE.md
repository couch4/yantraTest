# AI usage

> **Write this file yourself, in your own words.** No AI drafting, rewriting or polishing; a spellchecker is fine. See the AI policy in `BRIEF.md`.

This is a key part of the submission that we read closely. Remember ...

> **We are not testing whether you used AI. We are testing how you directed it.**

Keep each bullet specific. "I used Cursor for 40% of the code" is not useful. "I asked Cursor to migrate the emails panel; it matched the colours but hard-coded the spacing; I swapped in the spacing tokens and measured the result against the reference in DevTools" is.

AI tools can't see what you see. Tell us how you checked their visual claims: DevTools measurements, screenshots side by side with the reference, the Performance panel.

## Delegated

What I delegated and gave to AI to implement wholesale, and how I checked the result. 1–2 sentences each.

- I implemented and repurposed agents and skills I use on my other work.
  Namely;

/design-to-code - which was able to go through and setup componentry, whilst I was able to inspect it's progress in Storybook and code.
/design-review - was used to compare to the example.
/to-tickets - was then used to create tickets from the feedback.
/implement-task - is then used to carry out the work... which I'd usually batch into tasks - review and commit, but as time was short... I was reveiwing on the fly.

## Overrode (this is important to us)

Where I rejected or reworked AI output. For each: include what it suggested, what I did instead, and why. Be specific: values beat adjectives. Include any time it said something matched the reference and it didn't.

- It had no issue splitting out components to chunks of concerns (ie - styles, types, etc), but it initially imported the styled components as "S"
  i.e <S.root> this wasn't very readible going forward... so set within the skill to always name styles as the current component...so it's now a lot more readible as <TradesTable.Root> for example.
  For examples of this, I'd rework the skills to ensure that future generations more closely aligned with expected output.

For any other bespoke discrepencies, I either hand-amended in code or did quick one-off prompts.

## Misled

Where AI led me down a wrong path before I caught it, for example a token that doesn't exist in `tokens.css`, a match it claimed without rendering anything, or a library the brief rules out. How I noticed. Roughly what it cost me in terms of time.

- The only issue I really had was it missing out stuff, so had to break down /design-to-code with smaller chunks of work.

## Next time

Things I'd do differently on my next AI-assisted task, based on what I've learned from working on this test.

- Either break down into smaller chunks or use a more expensive model. I'm using LAYA, alternative to Jev, to intelligently model route to save on token spend. I'm sure if I was to crank up Opus to max... some of these issues would dissipate.

Though... No real issues. Was fairly smooth sailing. The skills/agents largely did what they were meant to do.
I think I said elsewhere... Generally I'd spend a lot more time reviewing after each chunk of work.
