# Extraction ledger

This repository is the canonical source for the portable patch fleet. This ledger is its current
build and qualification index; patch READMEs own stable behavior, and platform runbooks own exact
package hashes and operational receipts. Git history holds superseded ports.

## Current build matrix

| Platform package | Current Desktop target | Fleet | Highest proved gate |
| --- | --- | --- | --- |
| macOS ARM64 application | `26.1123.101703` / `33106` | 18 default; 19 with Computer Use | Adopted: room, native messaging, named waits, radio reconstruction/order and notices accepted. Reasoning completion/manual-fold remains pending. |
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

TMTK 0.2.37 maintains exact `build33106` profiles and replaces the superseded macOS profile.
Native and renderer code occupy separate ASARs; inspection, staging, seals and supervised identity
cover both. The bundled stock CLI advances to `0.173.0-alpha.4.1`. The local compaction repair
remains inactive; this does not establish general unmarked-output retention or handled-input
replay correctness.

App context and exact native MCP descriptions use `overrides/*.override.md`, paired with generated
`.default.md` snapshots. Both catalog paths have packaged probes and actual messaging-description
delivery was confirmed in sender and recipient chats. Native ACK and a later delegated result
succeeded. All previously observed tool changes, including unoverridden tools, require individual
OK in a persistent nonmodal review window. First encounters remain quiet. Unchanged snapshots and
acknowledgments are not rewritten; close/failure leaves the prior baseline unacknowledged. The
corrected first display has operator acceptance; the earlier automated discovery miss is kept
separate. The real two-entry OK channel has direct live evidence.

Task receipts remain at their native call positions; native transcript IDs suppress hoisted
cache duplicates. Named waits use native standalone/persistent tags and have visible running and
completed name/color evidence. Room styling follows resolved conversation identity, with normalized
sidebar metadata for title fallback; affected room color/sigil acceptance is recorded.

TinRelay capture selects native command metadata, including shell-quoted commands, and hydrates
withheld stdout through the stock detail reader independently of collapsed activity. Strict
acceptance JSON, matching observer evidence and acknowledged source-turn anchors remain required.
A fresh outgoing card preceded its incoming return and remained visible in order after completion
and restart, outside collapsed activity. Older unloaded-history cases are not claimed.

Reasoning retention reaches both legacy activity and unified timeline groups. Packaged probes cover
exact policy defaults, fold/reopen, remount and roster changes. Some fresh turns delivered public
summaries, while other short turns did not. The actual completion/next-turn/manual-fold live gate
remains pending; a configured value alone is not acceptance.

Complete signed19 staging passed composed and post-repack probes, initializer/export checks,
changed-module syntax, byte-identical reapplication, native payload preservation, signature and
both archive/framework seals. The final notice-load correction passed its timing regression;
full repository checks are recorded with the release. Supervised adoption reached renderer
readiness with exact canonical hashes. The main app's ScreenCapture permission was preserved.
The unchanged normalized Computer Use helper, its persistent signer and earlier Chrome/accessibility
acceptance are inherited evidence; no fresh browser/capture or manual protected-menu tour was run.
No auth, privacy or chat-history reset belongs to this release.

The [macOS runbook](../qualification/macos.md) records exact package hashes, live evidence and
unrun gates. [Windows](../qualification/windows.md) and [Linux](../qualification/linux.md) retain
their existing targets and receipts. The workbench retains one compressed vendor ZIP and compact
proof; the adopted loose candidate, extracted trees and transaction-only rollback were removed.

## Extraction rule

A slice moves only when it has one portable owner, no personal path or identity data, a focused
probe, an explicit compatibility claim, and a failure mode that leaves the operator's working
application untouched. Copying source is not adoption.
