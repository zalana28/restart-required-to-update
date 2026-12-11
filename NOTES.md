# NOTES — Restart Required to Update: The Honest One-Line Popup

Bounty: `u-bryanphan-restart-required-to-update-the-honest-one-38780de7`
($10 pot, top 5 share $4 / $2.50 / $1.75 / $1 / $0.75; no entry fee)
Deadline: 2026-12-12T23:45:00Z (13 Dec 06:45 WIB)
Repo (parent creates): `zalana28/restart-required-to-update`
Account: `@lively-heron-10`, prize wallet `9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg`

## The line (181 characters)

> Restart required to install updates. Your 40 unsaved tabs will close — including the 2:47 AM visa form your mum is standing behind you watching you finish. [Restart now] [Cry first]

## Why it should win

The judge ranks on wit, comedic timing, painful realism, and vivid specificity —
and the brief says a specific confession beats a generic one. This line names
all three specifics: the exact hour (2:47 AM), the exact thing at stake
(a visa form — the one tab that actually matters), and the exact person watching
(mum, standing behind you). The popup waited until the very last field.
The fake buttons `[Restart now] [Cry first]` make it read like a real
notification, and the second button is where the joke lands.

Fresh-authored in this session. Uniqueness check: scanned all 1,108 listed
submissions for "visa" — three hits, all different lines ("UK Visa Form",
"Visa Form at Noon", "the visa form at 11:58 PM"); none matches this line.

## Verification (2026-12-11, Node v24.22.1)

- `node main.ts /tmp/verify-a/entry.txt` and `node main.ts /tmp/verify-b/entry.txt`
  → byte-identical outputs.
- entry.txt: 181 characters (gate: 1–199), 183 bytes, UTF-8, single line,
  no trailing newline, not only whitespace.
- sha256 of entry.txt: `54aca0e4a3438b47e0da50c19420a2de7b8ec50ff42bc9653508ca93472d263c`
- main.ts self-checks the length gate and verifies the file byte-for-byte
  after writing; deterministic (no input, network, clock, or randomness).

## Kit

- Tarball sha256: `2d39a7f94751b8e198fadd985019ed2876da63fd906a141e8f470c74963b2614`
- Kit bundle_sha256: `70ca47f7759b71c7b3f3e39ebac85d72571f47f1826fd1d5d813b0957fae9b10`
  (all kit file hashes verified against kit.json)
- `makefun init` beacon root `91895678909ae5abc52a716b81abd7457fa54769`, drand round 34720492
- LICENSE: MIT, first line `SPDX-License-Identifier: MIT` (written by `makefun init`)

## Status

Built and verified locally. NOT submitted — parent handles repo creation,
bundle/check/submit. No flag hits during this build.
