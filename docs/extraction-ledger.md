# Extraction ledger

This repository is the canonical source for the portable patch fleet. This ledger is its current
build and qualification index; patch READMEs own stable behavior, and platform runbooks own exact
package hashes and operational receipts. Git history holds superseded ports.

## Current build matrix

| Platform package | Current Desktop target | Fleet | Highest proved gate |
| --- | --- | --- | --- |
| macOS ARM64 application | `26.1215.41732` / `45005` | 19 default, 20 with preserved Computer Use | Supervised 20-patch upgrade adopted. The terminal shortcut opens the pane but fails to hide it. |
| Windows MSIX | `26.917.71314` / `10954` | Prior 16-patch receipt | ARM64 signed stage, genuine task-led supervised adoption, usable task, and visible roster/palette |
| Ubuntu DEB | `26.917.71314` / `10954` | Prior 16-patch receipt | ARM64 authenticated stage, direct installation, usable task, and visible roster/palette; supervisor not exercised |
| Fedora RPM | `26.911.61220` / `9647` | Prior 16-patch receipt | AArch64 authenticated stage, supervised adoption, renderer readiness, and focused live features |

Windows tooling supports x64 and ARM64; DEB supports `amd64` and `arm64`; RPM supports `x86_64`
and `aarch64`. The current package and live receipts above are ARM64/AArch64. An agent installing
on x64/amd64 must inspect the official architecture-matched package and pass the exact inner-build,
native-payload, complete-fleet, package-integrity, and adoption gates. Lack of an x86-family lab
result is not a prohibition or a reason to substitute ARM binaries.

The vendor offers a Fedora AArch64 build-`10954` RPM with a pristine ASAR byte-identical to the
Ubuntu build-`10954` DEB. Its RPM stage and launch are not yet qualified, so Fedora build `9647`
remains its last accepted package. The official Windows x64 MSIX has the same outer version as the
ARM64 offer, but its **inner** Desktop build has not been checked; outer version alone cannot
select a generated-JavaScript profile.

## Historical material

The December 3 cleanup removed profiles and evidence used only by Codex offers older than
November 19. The most recent qualified Windows/Ubuntu and Fedora targets above are explicit
exceptions: their exact profiles, source repairs and package receipts remain until a newer port
replaces them. Superseded Linux profiles are removed too. Generic packaging, lifecycle helpers
and tests still used by those targets remain.

macOS receipts for offers published November 20 or later remain in the runbook. A vendor's embedded
version date can precede its offer date. Older exact Rust diffs, compatibility branches, fixture-only
ports and UI screenshots are available through Git history rather than the current checkout.
No current macOS patch is disabled or installed differently by this cleanup.

## Fleet-wide evidence and limits

TMTK 0.2.48 targets build `45005` with stock CLI `0.179.0-alpha.5.1`, byte-identical
to 44273. The ARM64 upgrade preserves the qualified 1002408 Computer Use helper.
The vendor 1002610 helper closed the isolated version probe before replying.
The retained helper answered the new Node runtime with IPC-5. Native window capture
and Chrome extension control passed live on 45005. The default 19-patch example
was not separately staged.

The live native send, named wait and direct reply rendered in order. The routed
TinRelay self-send appeared above its return during the turn. Final order after
collapse remains unverified. The [terminal shortcut](../patches/terminal-toggle/)
passed the dispatch probe but failed the live hide check. The stock action
selects and focuses the terminal tab even when it is already active.

The desktop instruction builder and both MCP catalog callbacks remain in the main startup
module. The renderer classifies activity before assigning a visibility role. The port
keeps named waits and accepted radio sends visible at that second step. It uses the native
turn policy for automatic expansion so explicit manual folds still take precedence.
The hot roster, room palette, protected menus, named waits and manual reasoning folds follow
the current renderer owners. A turn subscribes to native item details for task sends and TinRelay
commands independently of whether a collapsed activity child mounts. Native transcript order
still determines task-card placement. The stdio route for local task messaging remains in place.

A named Astra chat on 45005 reported 475,000 usable tokens. The 45005 CLI fixture
also verified 258,400 for an anonymous chat, model switches and automatic compaction.
The packaged sender retains its version-gated `retain: true` delegation
contract. General unmarked-output retention and handled-input replay remain separate questions.
The local compaction repair remains inactive.

The [macOS runbook](../qualification/macos.md) records the signed stage and live upgrade
separately. [Windows](../qualification/windows.md) and [Linux](../qualification/linux.md)
retain their existing exact targets and receipts.

## Extraction rule

A slice moves only when it has one portable owner, no personal path or identity data, a focused
probe, an explicit compatibility claim, and a failure mode that leaves the operator's working
application untouched. Copying source is not adoption.
