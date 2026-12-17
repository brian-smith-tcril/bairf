# reliable-glossary-use

Working docs for this sidequest. Nothing here is linked from a project repo.

## What this is

Claude wrote "`Card`'s own slots" for the subcomponents of Paragon's `Card` (`Card.Header`, `Card.Section`, `Card.Footer`) in a review comment drafted for openedx/frontend-app-learning#2232 on 2026-12-17, and it went up in Brian's pending review before he caught it. `openedx/GLOSSARY.md` already defined **slot** as the frontend-base customization point; Claude had not opened the glossary in that session. Brian: "slots is a terrible term to use for card here, we specifically use that to mean other things in frontend-base". The question parked here: how to make glossary use reliable. No commitment to act yet.

Fixed the same day, separately: the pending comment's wording, and the glossary itself (bairf `main` 3243d10: a **subcomponent** (Paragon) entry, and the **slot** entry now reserves the word).

## Findings (2026-12-17)

1. **The glossary is pointed to, not loaded.** The global instructions say "Reach for `openedx/GLOSSARY.md` for the words in anything Open edX." That line is in context every session; the glossary's contents are not until the file is read.
2. **The instruction names no moment.** `openedx/reviewing.md` was read in the same session: its line says "read before a pass and before drafting a comment". "Reach for" depends on recognizing a vocabulary question.
3. **The question was not recognized.** "Slots" read as ordinary English for the parts of a component, not as a term with a reserved meaning. A discretionary pointer fails in exactly that case. (Claude's own account of why; not something that can be checked.)
4. **The entry did not say what the word must not be used for.** Before 3243d10 the **slot** entry defined the frontend-base meaning and had no "Avoid" or "reserved" clause, so even read, it only implied the conflict.

## Solution space

Raised in the session, none chosen:

- **Import the glossary into the instructions** (`@` import from bairf's `claude/CLAUDE.md`, as the global file imports that one). Puts every term in context from the first message. Brian, 2026-12-17: "import feels bad because i assume the glossary will grow". Not verified: how a relative import path resolves.
- **Check outgoing text mechanically**: the hook that scans GitHub bodies could flag the glossary's "Avoid" terms. Catches greppable ones (*MFE*, "the LMS"); would not have caught "slots", which is a legitimate word in other sentences.
- **Name the moment in the instruction**, as `reviewing.md` does ("read the glossary before drafting anything that goes to GitHub"). Still an instruction to follow.
- **A memory note.** No more reliable than the pointer that failed.

Not looked at: loading only part of the glossary (the terms with an "Avoid" or "reserved" clause, or the entries for the repo at hand); a hook that injects the glossary at a chosen moment instead of always; how `openedx/repos/<repo>/GLOSSARY.md` and effort glossaries fit in.
