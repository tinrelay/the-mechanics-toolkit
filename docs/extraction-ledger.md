# Extraction ledger

This repository is the canonical source for the portable patch fleet. This ledger is its current
build and qualification index; patch READMEs own stable behavior, and platform runbooks own exact
package hashes and operational receipts. Git history holds superseded ports.

## Current build matrix

| Platform package | Current Desktop target | Fleet | Highest proved gate |
| --- | --- | --- | --- |
| macOS ARM64 application | `26.1218.151242` / `49946` | 19 default, 21 with preserved Computer Use and video clock | 21-patch upgrade verified after supervised restart. |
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

TMTK 0.2.55 targets build `49946` with stock CLI `0.180.0-alpha.5.1`.
Startup moved from module `21691` to `91551`. Recheck the app-ready
callback, readiness writer, instruction builder and native peer imports
together when this module changes.
The ARM64 upgrade preserves the qualified 1002408 Computer Use helper.
The vendor 1002638 helper closed before answering the isolated IPC check.
Since 49173 the sidebar uses different local names for pending and unified
entries. Guard the pending archive callback by client thread ID. For a
unified entry prefer the conversation ID and fall back to its thread key.
Check both rename and archive callbacks independently. The vendor also
changed pin handling while a chat acquires its permanent ID.

The app-context fingerprint matches 48034. Tool notices still track known
wording per tool. The 0.2.52 fix remains relevant because the packaged
`open_in_codex` builder still varies its wording with Pages availability.

The renderer keeps the turn policy inside the component that receives
the host catalog. Bind reasoning retention there and apply the outbound
filter to the native item list after the background-agent selection.
The completed-command projection shares a chunk with the turn and history
components. Read the current file when changing the projection so earlier
component edits survive. Preserve the send’s transcript slot when folding
a turn and align the outgoing TinRelay body with its label in both layouts.

The native TinRelay observer supplies the original local observation time
when a turn first loads. A delayed lookup must preserve that time across
restart and hoisting. Existing turn records keep their saved timestamps.
The [presentation notes](../patches/tinrelay-pointer-presentation/README.md)
describe the file and memory paths.

The [terminal shortcut](../patches/terminal-toggle/) still invokes an
open/focus action. Hiding the tab on a second press remains unverified.

The desktop instruction builder and both MCP catalog callbacks remain in the main startup
module. The renderer classifies activity before assigning a visibility role. The port
keeps named waits and accepted radio sends visible at that second step. It uses the native
turn policy for automatic expansion so explicit manual folds still take precedence.
The hot roster, room palette, protected menus, named waits and manual reasoning folds follow
the current renderer owners. A turn subscribes to native item details for task sends and TinRelay
commands independently of whether a collapsed activity child mounts. Native transcript order
still determines task-card placement. The stdio route for local task messaging remains in place.

The optional [video clock](../patches/video-clock/) targets the four
`dKxO` copies of the Markdown player in macOS 49946. It adds one patch
to the selected fleet. All four copies must match before any writes.
The [macOS runbook](../qualification/macos.md) records the frame-level
tests and live acceptance separately.

The 49946 CLI fixture verified 475,000 usable tokens on named Astra 6.3 cold
resume, 258,400 on anonymous and other-model controls, and automatic compaction.
The packaged sender retains its version-gated `retain: true` and adds
`kind: "delegation"` for compatible servers. General unmarked-output retention and handled-input replay remain separate questions.
The local compaction repair remains inactive.

The [macOS runbook](../qualification/macos.md) records the signed stage and live upgrade
separately. [Windows](../qualification/windows.md) and [Linux](../qualification/linux.md)
retain their existing exact targets and receipts.

## Extraction rule

A slice moves only when it has one portable owner, no personal path or identity data, a focused
probe, an explicit compatibility claim, and a failure mode that leaves the operator's working
application untouched. Copying source is not adoption.
