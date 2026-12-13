# Extraction ledger

This repository is the canonical source for the portable patch fleet. This ledger is its current
build and qualification index; patch READMEs own stable behavior, and platform runbooks own exact
package hashes and operational receipts. Git history holds superseded ports.

## Current build matrix

| Platform package | Current Desktop target | Fleet | Highest proved gate |
| --- | --- | --- | --- |
| macOS ARM64 application | `26.1209.41427` / `40556` | 19 default, 20 with Computer Use | 0.2.43 adopted. Two named chats confirmed 475,000 usable tokens. Messaging and TinRelay passed on 0.2.42. |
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

TMTK 0.2.43 maintains exact `build40556` profiles, replacing the superseded macOS profile.
The stock bundled CLI is `0.177.4`; the local compaction source repair remains inactive.
The new named-context policy decorates only local cold resumes for exact roster agents, selecting
a derived per-thread model catalog. Installed-CLI mock tests exercise effective window, model
switch, resume and compaction behavior. Live qualification covers capacity after restart.
The actual packaged sender retains its version-gated `retain: true` delegation contract. This is
not evidence of general unmarked-output retention or handled-input replay correctness.

Native main/startup, shared instruction utilities, renderer application root, chat rooms, message
projection, menus and disclosure owners moved. Exact profiles follow those owners. New native MCP
token/peer checks remain intact. Local app-context and tool-description overrides keep their
whole-block/literal replacement, snapshot and individual-OK semantics; the new bundled app text
has a changed fingerprint. Upstream section slots do not replace the local whole-block contract.

The direct Desktop MCP binding rejects locally signed ancestry. The corrected native peer patch
omits its advertisement and selects the stock bundled stdio server; it neither relaxes that
signature gate nor adds a codex-bridge dependency. Isolated CLI discovery reproduces failure with
the binding and all 60 app tools without it. Corrected adoption and native send/wait/direct ACK
subsequently passed through the bundled app-tools MCP server, without codex-bridge.

Packaged behavior probes exercise native client hydration, sender identity, live and settled receipts in native
transcript order, named waits outside collapse, TinRelay canonical transcript/stdout hydration and ordering,
resolved room identity, protected deletion/archive, instruction notices and reasoning manual folds.
The corrected incoming radio hook targets native delegation rather than scheduled messages; an
actual-component regression covers full deliveries, null-author routes and legacy pointers.
Reasoning's disclosure memo also follows live default-policy changes. The optional native helper
retains the preceding qualified executable image and authorization offsets; signer identity is stable.

The [macOS runbook](../qualification/macos.md) owns the exact current package, signed-stage proof,
completed adoption and bounded live qualification. Earlier-build acceptance is historical evidence, not
build40556 proof. [Windows](../qualification/windows.md) and [Linux](../qualification/linux.md)
retain their existing exact targets and receipts. The current macOS receipt records composed/post-repack probes, reapplication, archive seals,
signatures, native preservation and the scope/export audit. Staging, adoption and live qualification remain separate. No application replacement, privacy reset or history mutation belongs to static porting.

## Extraction rule

A slice moves only when it has one portable owner, no personal path or identity data, a focused
probe, an explicit compatibility claim, and a failure mode that leaves the operator's working
application untouched. Copying source is not adoption.
