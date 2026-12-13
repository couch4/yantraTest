---
name: interview
description: Pin down a vague request by asking one question at a time, before any spec or code. Use when the request is unclear, or the user asks to be interviewed or grilled.
disable-model-invocation: true
---

# Interview

Goal: a shared understanding of what to build, for whom, and what stays out.

**Before step 1**, unless the prompt already has images, a `design-references/` export or a Figma link: ask with `AskUserQuestion`, as a multi-select, which of these the user has. Include "None" as an option.

- **A design system** (tokens or a `DESIGN.md`): put DTCG JSON in `tokens/`, or paste the doc or a path. Then use `sync-tokens`.
- **A screenshot**: copy the image file into `design-references/`. The question dialog cannot take pasted images.
- **A Figma project**: paste the file or frame link. This needs a Figma MCP server connected; see `docs/design/figma-sync.md`.
- **A Claude Design**: export the page as HTML and copy it into `design-references/`.

For screenshots and Claude Design exports, tell the user to copy every file into `design-references/` (create the folder if missing) and reply "continue" when it is done. Wait for that reply before you read the folder. Then use `image-to-code` for images or `design-to-code` for HTML.

Note what they have and fold it into the interview. Run those skills after scope is settled, not during the interview.

1. Read `docs/CONTEXT.md` and the relevant folder `AGENTS.md` first. Answer from the repo wherever you can, and ask only what the repo cannot tell you.
2. Ask one question at a time with `AskUserQuestion`, wherever the answer fits its options: 2–4 choices, your recommended answer first and labelled "(Recommended)". Use plain text only for open-ended questions the dialog cannot express. Give your recommended answer with each question, so the user can accept it in a word.
3. Stop when you can state, in two sentences, what will be built, who it is for, and what is out of scope.
4. Hand the result to the `to-spec` skill. Do not leave it in chat.
