# Upgrading The Mechanic's Toolkit

TMTK `0.2.37` is source-only. Use an exact published toolkit revision and inspect the official
package's **inner** Codex Desktop version and build before staging. An outer MSIX, DEB, or RPM
version alone is not a generated-JavaScript compatibility claim. The
[current build matrix](docs/extraction-ledger.md#current-build-matrix) and platform runbooks own
the evidence; Git history holds older port instructions.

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
comparator passed for both send and create. The earlier exact source diff remains dormant and
inspectable; unmarked-output behavior and general consumed-input replay are not claimed fixed.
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

## 0.2.27

The Desktop target remains macOS `26.1111.71025` / build `28661`; the exact CLI and native
repairs are unchanged. This fixes the composer backdrop fading to the stock surface instead of
the configured room color. The current footer paints its gradient and solid tail on pseudo-elements,
while the palette patch had only tagged the older fade component. The active footer now joins the
palette surface contract. Its pseudo-elements receive the room surface token; native gradient
geometry, transparency and the composer controls' own surface remain unchanged. Focus-mode solid
backdrops also follow the room color. Unconfigured chats retain stock styling.

A packaged-footer regression and isolated browser checks cover the missing marker, dark/light
colors, transparent edge, solid tail, composer isolation and unconfigured chats. Complete signed
19-patch staging, native-CSS browser checks and repository checks/tests passed. The supervised
restart reached renderer readiness; Mike reported the footer looked much better and accepted this
bounded visual correction on November 18. CLI/native and messaging behavior did not change.
Adopt through `tmtk-restart --candidate`; staging does not install or launch the application.

## 0.2.26

The macOS target is Desktop `26.1111.71025` / build `28661`, bundling CLI
`0.169.0-alpha.11.1`. Select `standalone-output-compaction-28661` at exact upstream commit
`226fa88979b1a9d76dc36f339ee9c5fbdb2c8e7f`. Both focused local/remote-v2 regressions fail on
stock and pass after the three-file repair. No test-only authentication correction is needed.
The Rust `1.95.0`, LTO-off native release build passed. The packaged delegation adapter still
omits `toolOutput.retain`; new pending-agent-mail handling does not cover these unmarked external
outputs. No experimental feature is enabled.

Exact renderer profiles follow the new app, shared, sidebar, keyboard and native bootstrap
owners, three lazy tool-renderer copies, both keyboard dispatchers, and both transcript paths.
The outgoing preview now adapts the stock compound tooltip API. Its formatter resolves when rendered, so a cold tool
initializer does not require a conversation-only module. Probes check actual packaged exports,
preview composition, title hydration, incoming bubble memo reuse, and the current archive actions.
The Computer Use helper has a new normalized image and exact instruction offsets; its bounded
private-socket proof still accepts vendor Node after repair and rejects unsigned Python.
The persistent signing identity, private socket and vendor browser-parent launcher remain in use.

Full signed 19-patch staging, composed/post-repack probes, byte-identical reapplication, native
payload preservation, signature and ASAR seal passed. The first supervised launch exposed a
removed `DBCl.Pc` decoder re-export. Both attention/palette imports now use the native `d6Ff.Pc`;
a packaged-decoder regression covers the failure. The corrected build reached renderer readiness
and Mike's real chat. Native task-message ACK/wait across compaction and TinRelay self-send/return
passed. Mike accepted this qualification on November 18.

The candidate preserves the existing helper's certificate-based signing requirement without a
privacy reset. Chrome/native Computer Use actions and a full feature tour were not rerun for this
build. Repository checks/tests and the final pristine-package reproduction are recorded in the
[macOS receipt](qualification/macos.md). Adopt through `tmtk-restart --candidate`; staging does not
install or launch the application.

## 0.2.25

The macOS target is Desktop `26.1106.51428` / build `26605`, bundling CLI
`0.167.0-alpha.4.1`. Apply `standalone-output-compaction-26605` to exact upstream commit
`d2c035639366e0bf2c316aa2065c24aabc12bcdc`, then use stable Rust `1.95.0`, LTO off and
compiler overrides unset through `bin/tmtk-build-codex`. The previous replacement binary is a
different CLI version and must not be reused. The source diff also supplies the missing `reauth`
argument in one upstream test-only auth fixture so `codex-core` tests compile; it does not change
production authentication. Both focused compaction regressions fail against stock production
code with that test harness correction. Both repaired tests and the native release build passed.
The packaged send-message adapter still omits `toolOutput.retain`; no experimental flag is enabled.

The renderer moved to new chunks and module owners, with two current lazy tool-renderer copies
and both transcript paths. Profiles follow the changed imports, keyboard owner, model-loading
publication and transcript memo caches. The native main/bootstrap owners moved too. The task
attention patch leaves the new Space-notification count alone and filters the task-count path.
The first candidate reached startup readiness but failed when opening a populated chat: the
outgoing receipt initializer imported a removed hover-module ID. The corrected profile uses the
current stock hover owner and verifies packaged module/export availability before accepting its
bindings. Focused probes also cover preserved archive-menu bindings and incoming-bubble memo reuse.

The Computer Use helper changed. Its exact bounded repair retains immediate-peer vendor checks;
the current private-socket probe shows stock rejecting vendor Node, then repaired Node ping
acceptance with unsigned Python still rejected. Reuse the persistent per-machine signing
certificate. First-time or different-signer installations still use macOS consent; a matching
signer preserves existing grants. The final candidate matches the existing helper signing requirement;
the current post-restart Chrome accessibility read passed without a new consent flow.

Dedicated Chrome discovery exposed a separate parent-identity check in the vendor extension host.
The browser MCP configuration generator now keeps packaged vendor Node as the packaged Node REPL's
immediate parent, satisfying that existing check under the rebuilt CLI. No extension-host binary,
native-host manifest, browser profile or authentication policy is changed. Normal plugin setup
regenerates the launch configuration after supervised adoption; no manual cache edit is required.
The unmodified host accepts the exact production launcher and still rejects an unsigned client.
Launcher tests cover MCP bytes, environment, exit status and child shutdown. This additional repair
was adopted through the supervisor. Dedicated Chrome extension discovery, disposable-tab creation,
navigation, DOM reading and tab closure passed; the operator confirmed the normal Chrome session
appeared. The installed signature/seal and ASAR hash match the final candidate.

Default selection remains 18 patches, or 19 with native Computer Use. Windows/Ubuntu `10954`
and Fedora `9647` are unchanged. Full signed 19-patch staging, composed and post-repack probes,
byte-identical second application, native payload preservation, signature and ASAR seal all passed.
Repository checks and tests passed. The corrected candidate was adopted through the supervisor;
the operator reports the real chat works, task-message ACK/wait passed, and the TinRelay self-send
returned to the actual chat. Native Computer Use read Chrome's active window, page and controls
without a new consent flow. The final browser-parent candidate also passed dedicated Chrome control
as described above. Native input/screenshot operations and a full feature tour remain unqualified.
The first `26605` candidate failed real-chat activation before that correction.
`25894` was published with static proof but not adopted.
See the [macOS receipt](qualification/macos.md). Adopt only through `tmtk-restart --candidate`.

## 0.2.24

The macOS target is Desktop `26.1103.60933` / build `25894`, bundling CLI
`0.167.0-alpha.3.2`. The authenticated stock CLI is byte-identical to the accepted build `25679`,
so the exact qualified source repair and replacement executable are reused. Select
`standalone-output-compaction-25894` at unchanged upstream commit
`c40729ea5cf8e947481b130c59807273eda2f8e9`; the three-file diff and before/after hashes are
unchanged. Prior stock-red/repaired-green local/remote-v2 tests and the stable-Rust `1.95.0`,
LTO-off release build remain the proof. No new Rust test/build or experimental flag is claimed.

The app, shared renderer, runtime and native bootstrap chunks changed. Exact profiles follow the
current roster project import, root bootstrap, attention atom/notification title and terminal
keyboard owner. Chat/tool presentation owners remain unchanged, including the actual incoming
TinRelay bubble initializer and both timeline paths. The packaged send-message adapter still
omits `toolOutput.retain`; this port does not retire the narrow compaction repair.

The native Computer Use helper is byte-identical. Reuse the persistent per-machine signing
certificate; existing same-identity grants are preserved. First-time or different-signer installs
still use the scoped macOS consent workflow. The default selection remains 18 patches, or 19
with native Computer Use. Windows/Ubuntu `10954` and Fedora `9647` are unchanged.

All 16 pristine ASAR preflight checks and the complete signed 19-patch stage passed, including
composed/post-repack probes, byte-identical reapplication, signatures/seal and native payload/mode
preservation. Actual helper requirements match; the permission preview preserves grants without
calling `tccutil`. Repository syntax, full tests and hygiene checks passed; production DEB/RPM
staging fixtures were platform-skipped. Supervised adoption, real-chat activation and current task/radio/Computer Use
smoke checks are pending.
The installed accepted app remains build `25679`. See the [macOS receipt](qualification/macos.md)
for current gates and limits. Adopt only through `bin/tmtk-restart --candidate` when requested.

## 0.2.23

The macOS target is Desktop `26.1103.41825` / build `25679`, bundling CLI
`0.167.0-alpha.3.2`. The stock CLI bytes are identical to build `25471`, so its exact qualified
source repair and replacement binary can be reused. The source catalog entry is now
`standalone-output-compaction-25679`, targeting unchanged commit
`c40729ea5cf8e947481b130c59807273eda2f8e9` and the same three-file diff. The prior stock-red and
repaired-green local/remote-v2 evidence applies to that unchanged source; Rust tests/build were
not rerun for this package. A fresh build uses stable Rust `1.95.0`, LTO off, override flags unset,
and `bin/tmtk-build-codex` as before.

The exact profiles follow the changed renderer runtime, shared chunk, terminal chunk and native
bootstrap. Most lazy chat/tool chunks are unchanged; the actual incoming TinRelay bubble binding
regression remains active. The Computer Use helper is byte-identical, so its bounded repair,
persistent per-machine certificate and existing consent policy remain unchanged. The default
selection is 18 patches; native Computer Use is the optional nineteenth.

The complete signed 19-patch stage passed: post-repack behavior probes, byte-identical
reapplication, signatures/seal, native payload/mode preservation and same-version CLI integration.
Actual helper signing requirements match and permission preparation previews `preserved` without
`tccutil`. Supervised adoption returned to the real chat; installed ASAR/CLI hashes match the
candidate. Task-message ACK/wait and TinRelay self-send/return passed, followed by operator visual
acceptance. A native Chrome accessibility read also succeeded without another consent flow.
This is bounded live smoke, not a full feature tour, live compaction, screenshot/control or
separate browser-provider qualification. See the [macOS receipt](qualification/macos.md).
Windows/Ubuntu `10954` and Fedora `9647` are unchanged. No task data or permission migration is
required for a matching signer.

## 0.2.22

The macOS target is Desktop `26.1103.32239` / build `25471`, bundling CLI
`0.167.0-alpha.3.2`. Apply `standalone-output-compaction-25471` to exact upstream commit
`c40729ea5cf8e947481b130c59807273eda2f8e9`, then build with stable Rust `1.95.0` through
`bin/tmtk-build-codex`, LTO off and compiler override flags unset. Both focused local/remote-v2
compaction tests failed on stock and passed after the exact three-file repair. The packaged
send-message adapter still omits `toolOutput.retain`; no experimental feature was enabled.

The port follows the new Rspack factories and inline exports, including all three lazy tool
renderers and both timeline paths. It updates model-loading publication, roster RPC readiness,
source attribution, receipt persistence, TinRelay scroll ownership, terminal commands, and the
current sidebar archive/delete/reboot owners. The former thread-completion auto-collapse effect
is absent upstream; this version only adds the reasoning policy to the remaining stock collapse
prop. Manual collapse/reopen remains authoritative. Superseded macOS renderer profiles and the
previous CLI diff are removed; Windows/Ubuntu `10954` and Fedora `9647` are unchanged.

Incoming TinRelay presentation captures the stock delegated-message bubble already imported by
the current renderer. Its actual initializer is covered by a regression probe: the removed module
ID used by the first candidate caused a chat-activation snag despite startup renderer readiness.

The default example remains 18 patches; native Computer Use is the optional nineteenth patch.
The new helper's exact image is ported with the same bounded authorization policy. On a private
socket, stock rejected the vendor Node client; the repaired helper answered its ping while
rejecting unsigned Python. Reuse the persistent local signing certificate from the preceding
installation. The supervisor compares helper signing requirements and preserves matching privacy
grants. First-time vendor/ad-hoc transitions still use the scoped macOS consent workflow.

The native release build and complete signed 19-patch stage passed, including post-repack probes,
byte-identical reapplication, signatures/seal and native payload preservation. The actual incoming
and canonical helper signing requirements match; the permission preview returns `preserved`
without calling `tccutil`. Supervised adoption returned to the real chat; installed app/CLI hashes
match the candidate. Task-message ACK/wait and TinRelay self-send/return passed, and the operator
accepted the visible result. A native Chrome accessibility read then succeeded without another
consent flow. This is bounded live smoke, not a full feature tour, screenshot-access test or
separate browser-provider qualification. See the [macOS receipt](qualification/macos.md) for hashes
and limits.

## 0.2.21

This release repairs Computer Use under a locally signed macOS Desktop. The supported incoming
target remains `26.1029.61003` / build `24614`, with CLI `0.166.0-alpha.6` and the exact source
repair/build described below. An existing matching replacement CLI can be reused; this release
does not require rebuilding it. Windows/Ubuntu `10954` and Fedora `9647` are unchanged.

The default macOS selection remains 18 patches. To enable native Computer Use, add
`macos-computer-use-service` to `enabledPatches` (19 total), retain
`native-app-tools-peer-authorization`, and configure a persistent local code-signing certificate
in `signingIdentity`. Ad-hoc signing is refused for this optional repair because changed builds
would otherwise invalidate privacy grants. Each machine uses its own certificate; reuse it on
later updates and never distribute the private key. See [local signing](docs/macos-local-signing.md).

The repair preserves vendor-signature checks on the immediate socket client while relaxing the
parent-signature check that rejects the replacement CLI. The browser/host-service pipe owners
accept the exact vendor Node/Node REPL fallback, and both native client and service use a private
mode-`0700` socket directory under `CODEX_HOME/computer-use/tmtk-ipc`.

Adopt through `tmtk-restart`. Before launch, the supervisor compares the incoming repaired helper
with the canonical helper's signing requirement. A signer change clears only that helper's stale
Screen Recording/Accessibility grants through `tccutil`; the operator then approves the current
helper through macOS. Same-identity updates and restarts preserve those grants. The previous
Desktop version need not match: vendor, older ad-hoc TMTK, and missing-helper starting states are
covered by transition tests. No TCC database is edited and no permission is automatically granted.
If preparation fails, Desktop still launches and the Computer Use residual is logged.

The complete signed 19-patch stage and supervised adoption passed. After fresh consent, macOS
reported both permissions Allowed and a native Chrome accessibility read returned in under a
second. This qualifies native Computer Use reads of Chrome, not the separate Chrome browser
provider. The subsequent same-certificate upgrade and native Chrome accessibility read are recorded
under 0.2.22 above.

## 0.2.20

The macOS port target is Desktop `26.1029.61003` / build `24614`, bundling CLI
`0.166.0-alpha.6`. Apply `standalone-output-compaction-24614` to exact upstream commit
`4f093f2748667f3b0e6a07e3d4055121cbd3ce64`, then build with stable Rust `1.95.0` through
`bin/tmtk-build-codex` and its default LTO-off setting. Use the matching binary.

The renderer now ships Rspack module registries rather than the former named ESM owners.
This port traces the actual runtime entry, module factories, imported selectors, React hooks,
and memo caches. It handles both known lazy tool-renderer copies and both timeline paths.
Receipt persistence, source-project attribution, right-aligned incoming bubbles, radio scroll
anchoring, roster colors, model-loading gates, and lifecycle protection retain their behavior.
The native main process remains split Webpack; its handler and readiness-writer imports moved.
The ASAR fleet still has 16 patches; the macOS package selection has 18.

The macOS restart supervisor also keeps a delayed native quit confirmation pending instead of
failing shutdown after 30 seconds. **Continue Waiting** extends the wait; **Cancel Restart** leaves
the installed app untouched. Candidate replacement still requires actual application termination.

Both focused compaction tests failed on exact stock source and passed after the three-file repair.
The stable-Rust native release build passed with LTO off and compiler override flags unset.
No experimental retention feature, provider call, or live compaction test was used.

The complete 16-patch composition and signed 18-patch stage passed, including post-repack probes,
byte-identical reapplication, signatures/seal, and native payload preservation. Supervised adoption
returned to the real chat; task-message ACK/wait and TinRelay self-send/return passed. The operator
accepted the visible result. Installed app and CLI hashes match the candidate. This is bounded live
smoke, not a new full feature tour or live compaction test. See the
[current macOS receipt](qualification/macos.md) for exact hashes and limits.
Windows/Ubuntu build `10954` and Fedora build `9647` are unchanged.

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
