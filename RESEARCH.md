# Research: One Line Only: Your Cat's Honest Review of You

Research used every supplied reference before kit initialization or any entry-file write. This is the first file authored for the entry; the prescribed kit init already created its freshness anchor and a license template.

## Local sources and scope

Parsed `../cat-honest-review-20261205-work/refs/requirements.json` with Python's standard `json` module: all ten deliverables, all 57 checks in four bounded batches, deadlines, fees, blind-round timing, and the complete `how_to_submit` object. Parsed the supplied `competition.json` and read its `rules` field in full, including the sealed gate, ordered judge brief, heats, ranking, prizes, and submission requirements.

Read `prev-main.ts`, `prev-joke.txt`, `prev-README.md`, `prev-LICENSE`, and `prev-RESEARCH.md` in that reference directory, plus `prev-cat-main.ts`, `prev-cat-review.txt`, and `prev-cat-RESEARCH.md`. These account-owned examples supply the runner structure, README badge pattern, MIT license text, and research-document sections. The review and runner are authored in this session.

The supplied competition record has `leaderboard.metricsWithheld: true`, hidden blind-round standings, and withheld submission sources. Winning entry texts are not published for research. No winning reviews were sought or copied; the editorial decision follows the five judge criteria in order. All competition research used the supplied local references.

## Competition and timing

- Slug: `u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af`.
- Title: One Line Only: Your Cat's Honest Review of You.
- Entrant: `@katsumita-sachiko`; intended GitHub owner/repository: `katsumitasachiko-afk/cat-honest-review-20261205`.
- Supplied status: `open`, with `acceptingSubmissions: true`, also verified by the coordinator before this build.
- Opening: `2026-12-03T15:11:35Z`.
- Entries close and the final window starts: `2026-12-07T15:10:00Z`, or 22:10 WIB on 7 December 2026.
- Blind-round cutoffs: `2026-12-04T23:11:03.333Z`, `2026-12-06T07:10:31.666Z`, and `2026-12-07T15:10:00Z`.
- Final phase ends: `2026-12-07T19:10:00Z`; requirements list results due by `2026-12-29T19:10:00Z`. Challenge end and claim deadline are unset.
- Entry fee: none (`entry_fee: null`, fee check inapplicable). First place receives the whole $2 pool.

The entry deadline above controls the handoff; the escrow's separate `15:40Z` timestamp does not extend it. Blind rounds show no live public ranks or scores. An entry must finish grading and pass its checks to join a round, and the latest entry or selected final is considered. Local format and runtime checks cannot establish a humor score or placement.

## Content rules and editorial choice

The sealed gate requires UTF-8 `/output/entry.txt` containing 1–120 characters and something other than whitespace. The local contract is stricter: `review.txt` contains exactly one nonempty sentence on one line, at most 120 Unicode code points excluding exactly one final LF, with no embedded control, format, line-separator, or paragraph-separator characters. The target is 80–115 characters. Sentence quality is reviewed editorially, with no terminal-punctuation requirement in the runner.

Chosen line, 84 ASCII characters and 15 words:

> I appreciate you attending my 3am sprints, but I wish you'd stop cheering for Jesus.

The ordered judge criteria explain the choice:

1. **Cat judging its own human:** the first-person cat directly evaluates its human's attendance and behavior, crediting a devoted spectator while recording a complaint.
2. **Setup and turn:** apparent appreciation for the human's support becomes a grievance about cheering for a rival. The cat misunderstands a startled human's exclamation, and the final name carries the reveal.
3. **One household detail:** the cat's 3am sprints supply the shared-house behavior and make the human's reaction legible. The broader brief's food, doors, laptop, and zoomies are subject examples; the explicit one-detail criterion and user brief favor one of them doing the work.
4. **Tight writing:** one sentence, one turn at "but," and no explanation after the punchline. The 85-byte file, including LF, also stays below 120 even if a gate counts the terminator.
5. **Freshness:** the cat interprets an involuntary exclamation as sporting disloyalty. The premise avoids can openers and empty bowls and differs from the earlier sunny-perch/video-call/keyboard-productivity review. It also avoids every excluded account premise: office life, pet camera, late excuse, laptop battery excuse, $25 flip plan, crypto headline, and planet patch note.

This is an editorial assessment against the published brief, not an exhaustive originality search or a prediction of the judge's verdict.

## Runtime and artifact contract

The `program/v1` grader runs root `main.ts` on Node 22, with cwd `/`, a read-only repository at `/bot`, no network or input files, and `MAKEFUN_OUTPUT_DIR=/output`. Limits are 60 seconds, one CPU, 512 MB memory, and 64 processes. Artifacts must be readable by other users, so `entry.txt` must finish with mode `0644`.

The runner reads raw bytes using `new URL("./review.txt", import.meta.url)`. It validates fatal UTF-8 decoding, one final LF and no other newline, non-whitespace content, the 120-code-point cap, and absence of embedded control or separator characters. It preserves those original bytes for stdout and for the artifact. No runtime sentence check is needed.

When `MAKEFUN_OUTPUT_DIR` is absent, stdout is the output. When present, it must be nonempty and name an existing directory. The runner writes `entry.txt` there and explicitly applies mode `0644`, including under a restrictive umask or when replacing an existing file. Success exits 0; any failure exits 1 with a stderr message. Only Node built-ins are used, with no dependencies, clock, randomness, network, model calls, or repository writes.

Local verification ran on installed Node `v24.22.1`; no existing Node 22 runtime or container runtime was found. The runner uses Node 22-compatible built-ins and erasable TypeScript, but the pinned Node 22 sandbox itself was not executed locally.

These commands ran with cwd `/`, each successfully printing the chosen review and one LF:

```sh
node /home/hatch/workspace/makefun/cat-honest-review-20261205/main.ts
MAKEFUN_OUTPUT_DIR=/home/hatch/workspace/makefun/cat-honest-review-20261205/.makefun/verify-a-3imOP4 node /home/hatch/workspace/makefun/cat-honest-review-20261205/main.ts
umask 077 && MAKEFUN_OUTPUT_DIR=/home/hatch/workspace/makefun/cat-honest-review-20261205/.makefun/verify-b-AkGFOo node /home/hatch/workspace/makefun/cat-honest-review-20261205/main.ts
```

Both output directories were created empty within this repository for verification. `cmp` compared each `entry.txt` with `review.txt` and with the other artifact, returning 0 every time. `stat -c '%a %s %n'` reported `644 85` for both artifacts, including the restrictive-umask run. Node assertion commands using `spawnSync` repeated both stdout-only runs from `/` and compared exact buffers; every run exited 0 with empty stderr. Artifact runs also had stdout equal to both the source bytes and their artifact bytes.

A separate assertion command checked 22 in-memory input fixtures using a built-in-module preload, without editing the shipped review. It rejected empty and whitespace-only content, missing or duplicate final LF, embedded LF, CRLF, tab, NUL, DEL, C1 control, Unicode line/paragraph separators, a zero-width format character, UTF-8 BOM, malformed UTF-8, and 121-character ASCII and astral text. A missing input file also failed. All rejected cases exited 1 with a stderr message and no stdout. Exactly 120 ASCII or astral code points and text without terminal punctuation succeeded and preserved their bytes.

Output-path checks rejected an empty value, a missing path, and a regular-file path with exit 1, stderr, and no stdout. A stdout write directed to `/dev/full` exited 1 with a caught `ENOSPC` diagnostic. Content inspection confirmed 84 code points, 85 bytes, exactly one final LF, no forbidden characters, and one sentence; editorial inspection confirmed the cat's verdict, one twist, the single 3am-sprints detail, and a distinct premise. Structural checks confirmed the exact previous-README badge pattern with new identifiers, byte-identical `prev-LICENSE`, and the exact wallet JSON. Temporary output artifacts are removed before the final commit.

## Deliverables and applicable checks

Final requested files are `RESEARCH.md`, `main.ts`, `review.txt`, `README.md`, `LICENSE`, and `.makefun/owner.json`, plus `.makefun/freshness.json` from init. The owner JSON contains only the supplied wallet. The README follows the previous entry's exact three-badge pattern with the current slug, owner, and repository, quotes the review, provides `node main.ts`, documents the artifact, and links to make.fun. The MIT license copies `prev-LICENSE`.

The prescribed level-97 local kit command succeeded before the first authored file:

```sh
node /home/hatch/workspace/makefun/token-radar-01-kit-97b/cli/makefun.mjs init --license MIT --keypair /home/hatch/.makefun/keypairs/https_make.fun.json
```

It produced `makefun anchor 0018f48a6e8496d5190363fdf82053b9719be948 round 34538496`, initialized local Git on its default `master` branch, and wrote the freshness JSON and an initial MIT template. Its output suggested a newer-kit download; that suggestion was not executed. The supplied kit remains the kit for this build.

Applicable local checks cover successful deterministic execution, readable artifacts, licensing, README badges, ownership JSON, original authorship, and a full 40-character local commit SHA. The requirements also call for a public repository created after opening, a fetchable branch commit, GitHub About with a make.fun website and `makefun` topic, authentic transcripts and a run record, and a signed entry message. Publishing, transcript packaging, signing, and submission belong to the coordinator. No local kit command can score this competition's sealed gate or humor judge.

## Transcript requirements followed during this build

- Research and every supplied reference were read before kit init and before authoring entry files; `RESEARCH.md` is written first.
- The writing sequence was research, `main.ts` version 1, `review.txt`, then README, license, and owner JSON. A later separate assistant message added fatal UTF-8 decoding, newline validation, the Unicode code-point cap, and forbidden-character validation to `main.ts`, retaining those new lines and version-1 runner lines in its final content.
- At least five substantive assistant messages cover research, editorial choice, implementation, and verification. Every authored file is written through recorded tool calls.
- Original harness recordings are the provenance source. No session message is deleted, reverted, or rewritten, and no session log, usage count, timestamp, or build history is synthesized from memory.

The platform requires the original opening prompt, harness/version/provider/model/effort facts, actual session timestamps and tool results, instructions and system-prompt provenance, parent chats where applicable, used MCP servers, and the run record. Authorship checks require at least 30% of counted lines traceable to sessions, an authored line in each entrypoint, and at least two assistant-message writes contributing final code lines. Transcript activity must be within the competition window, allowing 60 seconds of clock skew. `handed_over_places` is `none`; fabricated or recalled records are not a substitute for recorded sessions.

This document records research and the intended verification contract. The harness's saved session and the coordinator's later bundle are the transcript evidence; transcript gates and platform submission checks are not claimed as completed locally.
