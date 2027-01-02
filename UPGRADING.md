# Upgrading The Mechanic's Toolkit

TMTK `0.2.55` is source-only. Use an exact published toolkit revision and inspect the official
package's **inner** Codex Desktop version and build before staging. An outer MSIX, DEB, or RPM
version alone is not a generated-JavaScript compatibility claim. The
[current build matrix](docs/extraction-ledger.md#current-build-matrix) and platform runbooks own
the evidence; Git history holds older port instructions.

## 0.2.55

Use the [full macOS ARM64 ZIP](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1218.151242.zip)
for Desktop `26.1218.151242` / `49946`. Keep the 49173 roster, overrides,
acknowledgments and signing identity. The bundled CLI and app-context
wording are unchanged. The startup module and several renderer filenames
changed, so stage from pristine vendor files with the new profiles.

Keep `video-clock` in `enabledPatches` if you use the embedded frame clock.
The 21-patch upgrade also selects `macos-computer-use-service` with
`"preserveInstalledComputerUse": true`. It requires the previously qualified
helper and matching local signer. This path does not qualify a fresh helper.

After supervised restart, open an existing named chat and check its effective
context window. Test native messaging, a TinRelay round trip after activity
collapses, Computer Use and Chrome. Pause and seek an embedded video if
the clock is enabled. See [macOS qualification](qualification/macos.md).

## 0.2.54

The macOS ARM64 target stays at Desktop `26.1218.102019` / `49173`.
To enable the [video clock](patches/video-clock/), add `"video-clock"`
once to your local `enabledPatches` array. The default example still
selects 19 patches. The tested 21-patch configuration also selects
`macos-computer-use-service` and preserves the existing qualified helper
as described below. Keep your signing identity and other settings.

Stage from the pristine ZIP and restart under supervision. The native
archive matches the corrected 0.2.53 build. Use the renderer archive
hash in the [macOS runbook](qualification/macos.md) to distinguish them.

Pause an embedded video and scrub. The elapsed time and duration should
show three decimal places. Allow the frame to settle after a seek. The
clock follows the playhead until the player reports a presented frame.
Playback controls and seek increments are unchanged.

## 0.2.53

Use the full production ZIP for macOS ARM64 Desktop `26.1218.102019` /
`49173`. The bundled CLI remains `0.180.0-alpha.5.1`. Keep the existing
roster, overrides, tool acknowledgment files and signing identity. The
app-context fingerprint matches 48034.

If you already installed the initial 49173 candidate, stage the corrected
build from the pristine ZIP and use a supervised restart when convenient.
Both candidates report the same Desktop build and use the same renderer.
Compare the native `app.asar` hash against the
[qualification record](qualification/macos.md) to identify the timestamp fix.
Updating the toolkit checkout alone leaves the running app unchanged.

For the 20-patch upgrade, keep the working installation in place during
staging and select `macos-computer-use-service` with
`"preserveInstalledComputerUse": true`. This preserves the qualified
1002408 helper. The default 19-patch configuration does not supply it.

After a supervised restart, inspect the menus of protected and ordinary
chats without invoking archive or delete. Protected entries should still
offer rename and pin controls. Check pin state as a pending chat receives
its permanent ID. Verify the named model, effort and context size, then
check native send and reply order and the TinRelay cards with **Worked**
closed. For an outgoing TinRelay send made with another chat selected,
open the sender after the minute changes. Its timestamp should reflect
local observation of the send. Existing saved cards keep their timestamps.
Check native capture and Chrome separately. See the
[macOS qualification record](qualification/macos.md) for results.

## 0.2.52

The macOS ARM64 target remains Desktop `26.1218.51550` / `48034`. Stage
from the same pristine production ZIP using the signing identity and
Computer Use settings below, then restart under supervision. The build
number alone cannot distinguish the two versions. Compare the native
archive hash with the [macOS receipt](qualification/macos.md).

Keep the files in `~/.codex/overrides/`. The previous version remembered
one description per tool, so a familiar variant may ask for **OK** once
more. Use **Show exact description** to see what triggered that row even
if another chat has since refreshed the default. Once acknowledged,
switching between those descriptions stays quiet across restarts.
[Tool notice behavior](docs/local-instruction-overrides.md#reviewing-changes)
also covers dismissal and simultaneous changes.

## 0.2.51

Use the full macOS ARM64 production ZIP for Desktop `26.1218.51550` / `48034`.
Keep the bundled CLI `0.180.0-alpha.5.1`. The app-context fingerprint matches
47485. Keep your existing roster and overrides.

Stage the 20-patch upgrade while your working installation is still in place.
Use the same signing identity and select `macos-computer-use-service` with
`"preserveInstalledComputerUse": true`. This keeps the qualified 1002408 helper.
The default 19-patch configuration does not provision Computer Use.

After a supervised restart, open an existing named chat. Check the model,
effort and usable context. Confirm an explicit fold stays closed on a chat
that normally keeps reasoning open. Test a native send and reply, then a
TinRelay self-ping. Once the turn finishes, leave **Worked** closed. The
send should precede the acknowledgment. Both the outgoing radio label and
body should sit on the left above **Worked**, with the return on the right
below it. Test native window capture and dedicated Chrome access separately.
See the [macOS record](qualification/macos.md) for qualification status.

## 0.2.50

The macOS ARM64 target is `26.1218.42203` / `47485` with bundled CLI
`0.180.0-alpha.5`. Use the full production ZIP. Keep your existing signing
identity, agent roster and overrides. Review any instruction notices after launch.

For the 20-patch upgrade, leave the working installation in place during staging.
Keep `macos-computer-use-service` and `"preserveInstalledComputerUse": true`
in your private configuration. The qualified helper is 1002408. The new 1002633
helper closed before answering the isolated protocol check. The default
19-patch example does not provision Computer Use.

After relaunch, open an existing named chat and check its model, effort,
context size and styling. Check a native send, named wait and reply. Send a
TinRelay self-ping and let the turn finish. Without expanding **Worked**,
check that the native send still precedes its acknowledgment. The outgoing
radio label and body should stay left above **Worked** and the return should
stay right below it. The initial and corrected builds report the same version.
The qualified 20-patch renderer SHA-256 starts with `b75e9c74`. Compare the
full hash in the [macOS qualification record](qualification/macos.md) when
checking an existing installation. Test native window capture and dedicated
Chrome access separately.

## 0.2.49

The macOS ARM64 target is `26.1215.61830` / `46709` with stock CLI `0.179.0`.
Use the full production ZIP. Keep the roster, context preferences, instruction
overrides and signing identity. The bundled app-context fingerprint matches 45005.

For the 20-patch upgrade, stage while the working installation is still in place.
Keep `macos-computer-use-service` and `"preserveInstalledComputerUse": true` in
the private configuration. The default 19-patch example does not provision that helper.

The supervised upgrade passed the outgoing TinRelay display check. If you
staged an earlier build of this port, compare both archive hashes with the
corrected pair in the [macOS runbook](qualification/macos.md). Both versions
report Desktop build `46709`.

To verify the display, send one TinRelay self-ping and let the turn finish.
With **Worked** collapsed, look for one outgoing card above it and the incoming
return below it. Check an existing named chat’s model, effort, context size
and styling. Verify native messaging, named waits, window capture and dedicated
Chrome control separately.
The stock terminal action is unchanged. Check visibility after the second press
without closing the session.

## 0.2.48

The macOS ARM64 target is `26.1215.41732` / `45005`. Use the full production ZIP.
The bundled CLI is unchanged from 44273. Keep existing roster entries, named context
preferences, instruction overrides and the local signing identity.

To upgrade a 20-patch installation from 0.2.47, leave the working app in place.
Keep `macos-computer-use-service` and `"preserveInstalledComputerUse": true` in
the private staging configuration. The default 19-patch configuration does not
provision Computer Use on a fresh install.

The supervised upgrade from 44273 reached renderer readiness on the first launch.
After relaunch, check a named chat’s styling, model, effort and context size. Check
notification preferences, task replies and TinRelay card order after collapse.
Verify native window capture and dedicated Chrome control separately.

**Known terminal limitation.** Control–backtick opens the terminal in the right pane.
With the terminal focused, neither Control–backtick nor Command–J hid it in the live
check. Closing the terminal tab ends its session. See the
[macOS runbook](qualification/macos.md).

## 0.2.47

The macOS ARM64 target is `26.1215.40051` / `44273`. Use the full production ZIP.
The bundled CLI is identical to the one in 43690. Keep the existing roster, named
context settings, instruction overrides and local signing identity.

For a 20-patch upgrade from 0.2.46, keep the working app installed and select
`macos-computer-use-service` with `"preserveInstalledComputerUse": true`.
The upgrade retains the qualified local helper. The 19-patch default does
not provide Computer Use on a fresh installation.

The supervised upgrade from 43690 passed on macOS ARM64. After relaunch,
check the context size in an existing named chat, a named wait while it runs,
and message order after activity collapses. Check native window capture and
Chrome tab control separately. See the [macOS runbook](qualification/macos.md)
for the observed results and remaining visual checks.

## 0.2.46

The macOS ARM64 target is `26.1215.22330` / `43690` with stock CLI `0.179.0-alpha.5.1`.
Use the full production ZIP. Keep the existing roster, context preferences and instruction
overrides. Review any notices about changed defaults after relaunch.

For the 20-patch upgrade from 0.2.45, leave the working signed installation in place.
Keep `macos-computer-use-service`, `"preserveInstalledComputerUse": true` and the same
local signing certificate. This path defers the new helper and requires a qualified copy.
The default 19-patch example does not provide Computer Use on a fresh installation.

The supervised upgrade from 42895 passed with the retained helper. The new renderer
assigns a visibility role after grouping tools. Check a named wait while it runs and
after completion, then verify that incoming and outgoing cards stay in order after
collapse. See the [macOS runbook](qualification/macos.md) for the tested upgrade path
and the limits of the live checks.

## 0.2.45

The macOS target is `26.1212.42035` / `42895`. Use the full ARM64 package and
check the inner build before staging. The bundled CLI remains `0.178.0-alpha.5`.
Existing roster, model and instruction override files carry forward unchanged.

For the 20-patch upgrade from 0.2.44, keep `macos-computer-use-service`,
`"preserveInstalledComputerUse": true` and the same signing identity in your private
staging configuration. Keep the working app installed until supervised adoption.
This path requires the qualified local helper and defers the vendor helper update.
The default 19-patch example does not provision that helper on a fresh installation.

The [macOS runbook](qualification/macos.md) records the verified upgrade from 41890.
After relaunch, check the usable context on a resumed named chat. Test native messaging
and TinRelay delivery, then check card order once activity collapses. Exercise native
window capture and Chrome extension tab control separately.

## 0.2.44

The macOS port targets `26.1212.32238` / `41890` with the stock `0.178.0-alpha.5` CLI.
The standard configuration has 19 patches. For an existing installation using the qualified
Computer Use helper, keep `macos-computer-use-service` selected, reuse the same persistent
signing identity and add `"preserveInstalledComputerUse": true` to the private macOS
staging configuration. Leave the working app in `/Applications/ChatGPT.app` during staging.

This upgrade keeps the installed helper and defers its vendor update. It cannot provision
Computer Use on a fresh installation. If the installed helper or signing identity fails
verification and Computer Use is required, leave the working app in place. After supervised
adoption, verify native accessibility and window capture. Test the Chrome extension separately
by opening, reading and closing a temporary tab. These checks passed on the
[qualified upgrade](qualification/macos.md) without new permission prompts.

No changes to local roster, model pins or override files are required. Test an existing chat,
a named wait, task send and return, then check TinRelay card order after activity collapses.
Review any new instruction notices before carrying local policy forward.

## 0.2.43

Adds the optional-file [named-agent context policy](patches/named-agent-context/) on the current
macOS Desktop target. Save exact model capacities and roster paths in
`~/.codex/overrides/named-agent-context.override.json`. The local CLI transport selects a derived
catalog only when an exact named-agent chat cold-resumes. It never changes model/effort selections,
anonymous tasks, remote transports or the upstream cache. Missing policy preserves stock behavior.

An isolated installed-CLI fixture verifies a 500,000-token raw / 475,000-token usable target,
unchanged other-model capacity, model switches, cold resume and automatic compaction. The catalog
is refreshed from the current cache on cold resume; a loaded chat retains its session snapshot.
After a supervised restart, check the first new turn's token usage in a named chat. Two existing
chats reported 475,000 usable tokens on Astra 6.3 High in [macOS qualification](qualification/macos.md).
Windows and Linux retain their existing profiles and fleets. The macOS example now selects
19 patches, or 20 with optional Computer Use. No Rust build is needed.

## 0.2.42

The macOS target advances to Codex Desktop `26.1209.41427` / build `40556`, with stock bundled
CLI `0.177.4`. Windows and Linux retain their current qualified targets. The local compaction
source repair stays inactive; no Rust build, model-pin change or local instruction replacement
is part of this port. Reuse the persistent local signing identity and stage the complete fleet.

This port follows the new native main/logger owner, renderer chunk names, app-root component,
roster RPC/project imports, attention atom and notification host getter. A composed behavior probe
caught the old root name being reused by an unrelated component; the current profile pins the
actual root and its scope/memo contract. The Computer Use helper's normalized executable image
is byte-identical to the preceding qualified build, so its repair and peer boundary are unchanged.

Qualification found a separate native messaging startup failure: the direct Desktop MCP socket
rejects locally signed ancestry. The corrected candidate selects the stock bundled `codex_app`
stdio server by omitting the direct-binding advertisement. No signature rejection is relaxed and
no codex-bridge dependency is added. The corrected candidate passed supervised adoption and
native send/wait/direct ACK through the bundled MCP tools; the earlier TinRelay round trip passed.

The signed 19-patch candidate passed composed/post-repack behavior probes, repeat-application,
archive/signature checks, scope/export audit and the full test suite. Corrected supervised adoption,
native send/wait/direct ACK and TinRelay send/return acceptance passed. On another installation,
open a named chat after restart and qualify those paths through completion. Keep appearance,
manual reasoning folds and protected-menu claims tied to the checks actually performed.

## 0.2.41

Only one restart transaction may own an application, including while its Relaunch dialog is open
or recovery is active. A repeated arm is refused before creating another backup or dialog and
names the existing state file. If the controller dies abnormally, inspect that exact incident
before removing its guard; a dead process alone does not prove that replacement finished.

The macOS target advances to Codex Desktop `26.1209.22210` / build `38863`, with stock bundled
CLI `0.177.1`. Windows and Linux keep their existing qualified targets. Stage the complete fleet
with the same persistent signing identity. No agent model pin or local instruction override is
changed by staging, and the local compaction source repair stays inactive.

This port follows new renderer facades, native app-service readiness, room/composer Layout
components, sidebar action builders, activity/timeline owners and instruction-builder bindings.
The restart marker now follows the trusted native `rendererReady` method reached by the primary
AppRoutes lifecycle. Custom patch messages retain the existing IPC transport. Task receipts and
TinRelay keep native transcript ordering and independent detail retention outside collapsed work.
TinRelay finalization requires a completed final-answer item or cancellation after the turn stops.
The Computer Use repair pins the new full image and relocated functions while preserving its
persistent signer and immediate vendor-peer requirement.

Static qualification and adoption are separate. This release passed supervised adoption, native
message/wait/direct ACK, TinRelay send/return order and settled operator visual acceptance. On a
new installation, open a named chat and check messaging/wait/ACK, TinRelay ordering, colors,
protected menus and reasoning folds.
New upstream instruction snapshots can produce notices; local override contents remain literal.
See the [macOS receipt](qualification/macos.md) for the final proof and live status.

## 0.2.40

The macOS target advances to Codex Desktop `26.1204.51411` / build `36969`, with the stock bundled
CLI `0.176.0-alpha.10`. Windows and Linux keep their existing qualified targets. Stage the complete
fleet against the exact package and reuse the persistent local signing identity. The local
compaction source repair remains inactive; the actual sender still requests retained delegation
output, which does not establish general handled-input replay correctness.

This port follows the new renderer state bindings, native sender-label component, message/timeline
owners, sidebar menus and native browser session-key arguments. Named sender labels preserve
navigation. The incoming radio hook remains on native delegated messages, including null-author
`@ship` deliveries. Outgoing receipts and radio cards retain their source-turn placement through
activity collapse. Local instruction files remain literal; new upstream defaults require explicit
OK without blocking the main chat. No local override contents are replaced by staging.

Outgoing task messages now have one live and settled timeline owner. Codex's lightweight turn
summary can omit tool calls, so the owner reads only native task-message metadata and retains
those per-item detail readers while the turn is mounted. Pending, sent and failed cards stay
outside collapsed work. Native transcript positions place each reply after its incoming request,
including a later request received after an earlier final answer. Existing IDs no longer suppress
saved cards. No stored history is reordered, and no messages are replayed. This changes the
current macOS renderer only; other platform profiles keep their existing qualification.

The optional Computer Use repair pins this package's exact helper image and relocated functions.
Its persistent signer and immediate vendor-peer requirement stay unchanged. December 11 adoption
reached renderer readiness after the operator cleared a Keychain prompt; the application bytes
needed no rescue repair. Native send/wait/direct ACK and TinRelay outgoing/incoming visibility
passed. See the [current macOS receipt](qualification/macos.md) for the exact evidence and remaining
feature-specific gates. Static proof and those bounded live results are separate claims.

## 0.2.38

The macOS target advances to Codex Desktop `26.1201.41126` / build `33981`, with the stock bundled
CLI `0.174.0-alpha.17`. Stage the complete fleet against this exact package and keep the persistent
local signing identity. Windows and Linux retain their existing targets. The local compaction
source repair stays inactive; the packaged delegation sender still marks its external output for
retention, which does not establish general replay correctness.

This is a structural port of native startup, the renderer application root, message presentation,
chat-room and sidebar owners. New native MCP token and peer checks remain intact; the helper's
existing narrow fallback remains separate. The optional Computer Use repair pins the new helper
image and relocated functions, while preserving the same local signing requirement.

Upstream now has section-level instruction slots and substantially shorter app instructions.
TMTK still replaces the entire app-context block from `~/.codex/overrides/app-context.override.md`,
keeps base instructions outside it, refreshes upstream snapshots and requires explicit OK for
changed defaults. Existing local files remain literal and are not overwritten. Expect the app
instruction-change notice after adoption; it does not block typing in the main chat.

Reasoning retention also invalidates the native disclosure memo when its exact-task default changes.
A focused regression reproduces stale props without this invalidation; manual folds still win.
Incoming TinRelay presentation uses the delegated-message owner, so native self-delivery becomes a
radio card instead of retaining the local agent's attribution. A null author displays as `@ship`.
Existing delivered messages can render through that corrected hook without resending them.
The new candidate's static checks and live acceptance are separate. After supervised adoption,
open a real named chat, test native send/wait/direct ACK and TinRelay outgoing/return order through
collapse and reopen, and check colors, protected menus and reasoning fold/reopen. See the
[current macOS receipt](qualification/macos.md). No new live acceptance is claimed before restart.

## 0.2.37

The macOS target advances to Codex Desktop `26.1123.101703` / build `33106`, bundled stock CLI
`0.173.0-alpha.4.1`. Native code and renderer code now occupy separate `app.asar` and `webview.asar`
archives. Inspection, staging, seals and supervised replacement verify both. Keep the complete
fleet, persistent signing identity and stock CLI; the local compaction repair remains inactive.
Ubuntu, Fedora and Windows keep their existing targets in the current build matrix.

Local instruction replacements share `~/.codex/overrides/`. Use `.override.md` for local policy
and `.default.md` for generated upstream snapshots, so `*.override.md` selects only replacements.
At adoption, move a legacy root `app-context.md` to `overrides/app-context.override.md`, preserving
its contents, default snapshot and optional state file. If replacements already live in
`overrides/`, rename their plain `.md` suffix to `.override.md`. Preserve scheduling and
chat-creation edits. Keep old active filenames until the new loader is successfully adopted,
then remove them after reconciling intervening edits. No runtime fallback or compatibility reader
is included. See [Local instruction overrides](docs/local-instruction-overrides.md).

Both native MCP catalogs support exact app-tool description replacements. The messaging example
permits routine coordination and later acknowledgments, progress and results within authorized
work, without per-message permission. Schemas, approval metadata and execution remain unchanged.
Every previously observed tool is checked for upstream description changes, including tools
without replacements. Reads occur on catalog requests, but unchanged files are not rewritten.
New tools establish quiet baselines. Changes remain in one nonmodal review window, each with its
own **OK**, while the main chat stays usable. Closing or failed display does not acknowledge a
change. The window waits for page-load completion and row insertion before showing itself.

Named waits stay outside collapsed activity and keep their names/colors. Native task receipts
stay at their send positions, with saved fallback only when their original call is absent.
TinRelay capture reads the native transcript and hydrates deferred stdout without depending on
mounted command rows; its prefilter also recognizes shell-quoted executable names. Strict
acceptance JSON and matching observer evidence remain required. Room colors and sigils prefer a
resolved conversation ID over a retained pending client key.

Reasoning retention reaches the unified timeline while preserving manual folds. It cannot display
public summaries absent from the response. The optional client-wide
`model_reasoning_summary = "auto"` requests future summaries across compatible models; TMTK does
not set it automatically. Completion/next-turn retention and manual folding remain an explicit
live acceptance gap. Notice display, native send/ACK/later return, named waits, room styling and
TinRelay reconstruction/order have current live evidence in the [macOS receipt](qualification/macos.md).

Older compatibility material has been pruned from the working tree. macOS offer receipts older
than November 19 are in Git history. Only the latest qualified Windows/Ubuntu and Fedora profiles
remain as exceptions to the two-week window; their platform targets have not changed.

## 0.2.34

The macOS target remains Desktop `26.1120.50957` / build `30866`. TinRelay sends now resolve their
existing observer evidence from the source turn's canonical command items, even if collapsed
activity never mounts the command row. This includes nested code-mode commands that Codex already
projects as ordinary command executions; the strict acceptance parser is unchanged. Matching
observer evidence still owns the displayed body and route. Missing evidence leaves the ordinary
command result available. No message resend, cache reset, transport change or new storage is needed.

Stage the complete fleet, then use supervised adoption when convenient. Check an existing accepted
TinRelay send while its activity is collapsed, then completion and reopen. Candidate proof and
live acceptance remain separate; see the macOS qualification runbook. Main-app signing identity,
permission migration and the stock CLI retain the 0.2.33 contract.

## 0.2.33

The macOS target remains Desktop `26.1120.50957` / build `30866`. This repairs intermittent missing
outgoing task-message cards. A successful send is captured by its source turn even when native
activity is already collapsed. The activity row uses the matching native activity key when the
optional history `turnId` is absent, and the saved receipt registers before collapsible activity.
No receipt cache reset, chat-history change, message resend or authentication migration is needed.

The external macOS replacement adapter also handles the main app's Screen Recording identity,
separately from the Computer Use helper. It clears the main app's `ScreenCapture` grant only on
an actual certificate-based signer transition. Same-signer updates and ordinary restarts preserve
consent. Staging the optional Computer Use repair validates the main app's stable requirement too.
Previously stale vendor-bound grants need a one-time operator-authorized migration; see
[stable signing](docs/macos-local-signing.md). This is macOS privacy consent, not account auth.

The same stock CLI, Computer Use signing identity and native browser launch remain selected.
Complete candidate proof and live acceptance are recorded in the macOS qualification runbook.
After supervised adoption, check an existing completed send in a collapsed chat, then a new send
through completion, collapse and reopen. Transport success alone does not prove card visibility.

## 0.2.32

The macOS target advances to Desktop `26.1120.50957` / build `30866`. Use the complete 18-patch
default fleet, or 19 including the optional Computer Use service repair. Linux and Windows targets
are unchanged. Superseded current macOS profiles are replaced by exact build-30866 profiles.

Native startup and the bundled CLI are unchanged from the preceding accepted target. Keep the
stock CLI and the local compaction repair dormant. This does not establish general unmarked-output
retention or replay correctness. The Computer Use helper retains the same exact normalized image
and persistent signing identity; no privacy reset or new authentication migration is required.
Native browser launch remains upstream-owned.

Renderer asset names and local transcript bindings changed. The port follows actual activity,
completion and registration owners, preserving send-before-return-before-reply order through
collapse and the wait name's theme-aware paint. Existing protected-menu behavior remains in place.

Complete signed staging passed, including post-repack probes and byte-identical reapplication.
The helper permission identity is preserved. Adoption and live acceptance are pending. Use
`tmtk-restart --candidate`, then open a real continuing chat and qualify
native task send/wait/ACK cards, wait colors and a TinRelay self-ping through completion/collapse.
Default-route renderer readiness alone is insufficient. The macOS runbook owns exact receipts.

## 0.2.31

The macOS target advances to Desktop `26.1120.41243` / build `30607`. Stage the complete
18-patch default fleet, or 19 with the optional Computer Use service repair, from the authenticated
pristine vendor package. Linux and Windows targets are unchanged.

The existing `protectSidebarArchive` flag now also removes **Permanently delete** from the shared
sidebar/title menu and from bulk menus whenever a selected chat is protected. Unprotected chats
retain native deletion and eligibility checks. This is a desktop menu safeguard, not an API rule.

This port follows relocated native startup, transcript and sidebar owners, one consolidated lazy
tool module and two native command catalogs. Native terminal shortcuts retain Control-backtick
and Command-or-Control-J. The browser builder now launches the packaged Node directly; TMTK's
former parent wrapper has been removed. Confirmation/access policy remains native. Dedicated
Chrome tab creation, reading and cleanup passed on the accepted build.

The vendor CLI is `0.171.0-alpha.13.2`. Its marked-output feature remains stable/default-on and
the packaged sender requests retention. The two compaction source files match the previously
tested exact source. Keep the stock CLI and the local compaction repair dormant; no Rust build is
needed. This does not prove retention of unmarked output or resolve every replay report.

The optional Computer Use helper changed. Its same semantic parent gate is narrowly relocated,
with the immediate vendor-peer check preserved. Keep the existing persistent local signing identity;
no privacy reset is part of this port. Bundled app-context text changed, so an existing override may
produce the expected instruction-change notice. Compare the refreshed default snapshot with your
override; cold resume remains the qualified delivery path.

Complete signed staging, post-repack probes, byte-identical reapplication, signature/seal and
repository checks/tests passed. Supervised adoption opened the real continuing chat. Task-message
ACK/wait cards, active identity colors, TinRelay send/return/reply ordering after collapse, and
dedicated Chrome control passed live. Protected-menu behavior passed packaged probes; manual menu
checks and native accessibility were not repeated. The macOS runbook records exact evidence.

Use the final current profiles: the port corrects stale native action/container imports and pins
actual exports, preserves identity paint through native shimmer, and places completed outgoing
TinRelay cards before return activity and the final reply. No chat-history or authentication
migration is needed. Adopt through `tmtk-restart --candidate` and open a real chat afterward;
readiness on the default surface alone does not qualify a port.

## 0.2.30

Desktop remains macOS `26.1117.41037` / build `29803`. The new `app-context-override` patch
adds an optional whole-block file override, a refreshable default snapshot and a startup notice
when bundled instruction text changes. The default macOS fleet now selects 18 patches; adding
the optional Computer Use repair selects 19. Linux and Windows selections are unchanged.

After adopting the patched app, resume a chat to generate `~/.codex/overrides/app-context.default.md`.
Copy it to `~/.codex/overrides/app-context.override.md`, then edit that file. These paths follow `CODEX_HOME` when set.
The override is literal Markdown and applies to all app-context sections; the native wrapper and
base instructions outside it remain intact. An absent file retains native output exactly. The app
never overwrites edits. After creating, editing or removing the file, fully quit and relaunch the
existing app, then reopen the same chat. This cold resume is the live-qualified refresh path;
no rebuild or replacement chat is needed. Ordinary messages or switching chats can reuse a loaded
session without delivering newly built instructions. The patch does not provide hot reload for
already-loaded chats. Removing the file restores defaults at the next cold resume.

The default snapshot refreshes when instructions are built, including after an app update. Compare
it with your override when the startup popup says “App instructions changed”; no diff UI is added.
The first run establishes a baseline in `app-context.state.json`. Later bundled text changes notify
once after acknowledgment. Ordinary bundle/minifier changes do not notify. The snapshot can vary
with the most recent chat's feature/Git context. The patch must remain selected when porting a new
Desktop build. No existing chat, history or automation is changed by adding this facility.

Focused actual-builder and transform tests, full signed 19-patch staging, post-repack probes,
byte-identical reapplication, native preservation, signature/seal and repository checks/tests
passed. The native app-ready call also passed an ordering/nonblocking probe. The first adoption
reached renderer readiness but failed real-chat resume because the helper used the crypto binding
as fs. The correction uses the native filesystem binding; the regression probe now resolves the
actual bundled externals. Corrected supervised adoption returned to the real chat, with installed
signature/seal and ASAR matching the corrected candidate. Default snapshot and first-run state
generation passed. After creating the override, ordinary messages did not reliably refresh the
loaded chat. A full app quit/relaunch followed by reopening the same continuing chat succeeded,
as confirmed by the operator. Custom instruction delivery is live-qualified through that cold
resume; the visible changed-default popup remains covered by isolated tests, not a live observation.

## 0.2.29

The macOS target is Desktop `26.1117.41037` / build `29803`. This is a renderer port: the
vendor CLI `0.171.0-alpha.13` and optional Computer Use helper image are byte-identical to
29513. Keep the stock CLI and existing signing identity; leave the compaction repair inactive.
No toolchain change or macOS privacy reset is required by this port.

Exact profiles follow the split chat module, relocated main module, current common transcript
bindings, and all five lazy tool copies. The outgoing TinRelay wrapper still intercepts the
original history item before native output deferral and derives its source turn from the native
activity key. Task receipts and TinRelay entries retain their existing scroll policy. The default
macOS example selects 17 patches; the optional Computer Use repair makes 18.

Complete signed 18-patch staging, post-repack probes, byte-identical reapplication, native
preservation, signature/seal, native-CSS footer checks and repository checks/tests passed.
Supervised adoption reached renderer readiness without rescue and returned to the real chat.
The installed 29803 ASAR matches the candidate, with valid signature/seal. Vera's fresh ACK and
wait completion passed. TinRelay self-send was accepted, routed and returned; read-only live DOM
inspection found both outgoing and incoming cards rendered in the viewport. Browser/native actions
were not repeated; their unchanged owners retain the preceding receipt's evidence. Use supervised
candidate adoption. Linux and Windows targets are unchanged.

## 0.2.28

The macOS target is Desktop `26.1117.31558` / build `29513`, with vendor CLI
`0.171.0-alpha.13`. Complete signed static qualification, supervised adoption, task ACK/wait
and two-way TinRelay presentation passed. Dedicated Chrome tab control and native Codex accessibility observation also
passed without a new permission flow.

Remove `standalone-output-compaction` and the unused `codexBinary` setting from a macOS
configuration for this exact target. The Desktop sender now requests `toolOutput.retain`; the
matching stock CLI makes `retain_client_tool_outputs` stable and enabled by default. Both focused
stock tests passed with Rust 1.99.1, without a production-source repair: local fresh-context ordering
and remote-v2 retention of the marked delegation. The packaged sender and its actual version
comparator passed for both send and create. The earlier exact source diff is available in Git history; unmarked-output behavior and general consumed-input replay are not claimed fixed.
A deliberately disabled retention feature is outside this qualification.

Renderer ownership, five lazy tool copies, both keyboard dispatchers, the common transcript owner,
main bootstrap and native helper offsets changed. The composer footer still follows room color.
The default macOS example selects 17 patches; adding the optional Computer Use repair selects 18.
The new package includes optional Owl CommonJS bytecode caches. Staging removes the cache file and
index entry for each patched startup file, preserving untouched entries, so the runtime compiles
current patched source. The signed-stage regression covers this packaging transition.
The first adoption exposed an outgoing-card regression: the command wrapper retained obsolete
minified variable names instead of the current hide-command/activity-key/disclosure inputs. The
observer event and incoming delivery were intact, but the card could not establish its source-turn
anchor. The retry also exposed native output deferral: the downstream command item has empty output
and no direct turn ID. The final profile wraps the original history item before that deferral,
derives source ownership from its native activity key, and preserves the native deferral and
command props. A red/green probe executes that real history wrapper with the observed input
shape. After supervised adoption, a fresh send gained its source-turn anchor, rendered an outgoing
card in the current viewport and returned through TinRelay.
Keep the existing persistent signing identity and use the supervisor for adoption. No macOS privacy
reset is part of the port. Ubuntu `10954`, Windows `10954`, and Fedora `9647` are unchanged;
DEB `amd64` and RPM `x86_64` tooling remain available under their existing qualification boundaries.

## Existing installations

Git history preserves earlier release instructions and package receipts. Do not apply an old
source diff to the current CLI or infer live acceptance from a previous build's receipt.

Remove `sidebar-action-collapse` from older private selections: Codex now owns that presentation.
`renderer-turn-window` also remains unselected on the macOS frontier. Configure opt-in dot
protection through the [runtime roster](patches/dot-lifecycle-protection/); it does not change
native dot appearance or model/reasoning behavior. No task-data migration is needed.

Staging removes the vendor signature from only the copied macOS candidate before mutating it,
then signs and verifies the finished bundle. The pristine source stays untouched. The supervisor
recognizes the nested `CodexCLI.app` and resumed terminal-client layouts. Normal adoption does
not requalify destructive rescue scenarios.

Windows/Ubuntu build `10954` and Fedora build `9647` keep their exact profiles and earlier
package/open evidence. Windows x64, DEB `amd64`, and RPM `x86_64` are supported code paths:
use an architecture-matched official package and pass exact-build staging/adoption. The absence
of an x86-family lab receipt is not a prohibition or permission to substitute ARM binaries.

## Operator path

1. Preserve any local checkout changes; use an immutable `0.2.23` revision and install dependencies.
   Run `npm run check` and `npm test` before staging. Copy the relevant
   `examples/toolkit.<platform>.example.json` to ignored `toolkit.local.json`, replacing its
   fictional paths and retaining only still-applicable private policy.
2. Acquire one authenticated pristine package for the platform and architecture. Inspect its
   inner Desktop identity and select the exact supported profile. Stage one complete candidate
   with `stage-macos`, `stage-msix`, `stage-deb`, or `stage-rpm`; staging never installs or launches.
   Windows staging also requires a separately verified same-inner-build known-good source.
3. Adopt through the documented platform procedure after explicit operator confirmation. Verify a
   real task and editable composer, not only a renderer-ready marker: a previous macOS candidate
   reached that marker while displaying Codex's Oops screen. macOS build `25679` and Windows
   build `10954` have supervised task-return evidence; Ubuntu build `10954` has only
   direct-install/open evidence.
4. Retain compact receipts and hashes, one pristine package and one current candidate. Remove
   failed and superseded bulk, extracted trees, and transaction-only rollback copies after the
   replacement ends.

TMTK does not distribute vendor applications or patched binaries. See [usage](docs/usage.md),
[staging](docs/staging.md), and the [platform runbooks](qualification/) for exact commands and
residual boundaries.
