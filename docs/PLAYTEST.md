# First-time player test

`check:mobile` proves that a page fits a phone. This test asks a different question: does
someone who has never seen the app understand it, and do they have the patience to go on?
Run it on a new app, after a change to a tutorial, and when an app feels heavy.

A script cannot judge confusion, so the player is a person or an AI agent, and the tool
makes sure they get only what a real newcomer gets: a 375px screen, an empty save, one tap
at a time.

## Run it

```bash
npm run build && npm run preview        # one terminal
npm run playtest -- start xingshang     # second terminal, stays open
npm run playtest -- tap "太平年景"       # third terminal: play
```

Commands: `look`, `tap "label"` or `tap x,y`, `drag x,y x,y` (scroll or swipe), `wait
seconds`, `back`, `reload`, `note`, `report`, `stop`. Settings: `PATIENCE` (default 50),
`PLAYTEST_LOCALE`, `PLAYTEST_PORT` (one port per session, to run several at once),
`BASE_URL`, `PW_CHROMIUM`.

After each command the tool prints the screenshot path, the text that is **new** on the
screen and its reading time. Text longer than `PATIENCE` is cut at the point where a
hurried player stops. It warns about:

- more than 100 characters of sentences on one screen, or more than 50 in a pop-up,
- a tap on something that does not react, or on a disabled control,
- page errors.

Warnings are hints, not failures: story text the player came for also counts as sentences.

## Rules for the player

1. **Know nothing.** Do not read the app's code, design doc or `meta.ts` first, and do not
   test an app you built in the same session. The player should start with a clean context.
2. **Look before you tap.** Open every screenshot. Say what the screen is for and what to
   do next, using only what is on it. If that takes more than about 5 seconds, note it.
3. **Be impatient.** Do not open "more" sections unless you are stuck, and do not read past
   the cut. If the game cannot be followed without that text, that is a finding.
4. **Act on your guess, even when unsure.** Then compare the result with what you expected.
   A wrong guess is the most useful finding of all.
5. **Note it at once**, on the screen where it happens, before the answer turns up later.
6. Play until you have finished one full round (one trip, one level, one day), or until a
   real player would quit. Then `stop`.

Look at the code only after the session, to confirm a suspected bug. Reproduce it before
you report it: pauses between an agent's commands are longer than a person's.

## Notes

`npm run playtest -- note <kind> <severity> "what happened, in the player's words"`

| Kind | Use it when |
| --- | --- |
| `confusing` | a word, number or rule makes no sense yet |
| `too-long` | you skipped text |
| `too-much` | too many things compete on one screen |
| `no-next-step` | you do not know what to tap |
| `no-feedback` | you acted and cannot tell if it was good |
| `bug` | it is broken |
| `good` | it worked at once; keep it when you change the screen |

Severity: 1 small, 2 slows the player down, 3 a real player might quit or learn the wrong
thing.

## Result

`report` and `stop` write `playtest/<app>-<time>/report.md` (not committed) with the notes
by severity, the heaviest screens and the warnings, each linked to its screenshot. Fix the
3s first, then play the same stretch again with a fresh player.

One simulated player shows where the text and layout fail. It does not tell you whether the
game is fun, how a canvas game feels under a thumb, or how most people would react.
