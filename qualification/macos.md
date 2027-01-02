# macOS desktop qualification

This document contains two related qualifications with separate conclusions:

- **Patchset qualification** proves that one exact Codex Desktop version/build and enabled patch
  fleet passes complete static proof and launches cleanly. Each selected feature needs either a
  current live result or an explicitly recorded earlier live result whose semantic owner and
  behavior remain equivalent. Changed, uncertain, or newly composed seams require a current live
  check. The supervisor surrounds that restart as recovery protection, but must not activate.
- **Supervisor capability qualification** deliberately exercises blank-renderer and living-Oops
  failures to prove that recovery itself works. It is repeated when the supervisor contract or one
  of its relevant integration boundaries changes, not merely because another patch was added or
  restyled.

Do not report a rescued patchset launch as a patchset pass. Do not report a clean patchset launch as
proof of the supervisor's Terminal rescue path.

## TMTK 0.2.55 — Desktop 49946

**Static stage and supervised upgrade passed.** The January 1 macOS
ARM64 offer is [26.1218.151242 / 49946](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1218.151242.zip).
The 746,941,524-byte ZIP passed Sparkle Ed25519 verification. The
pristine application passed strict signature verification, stapled
notarization and both archive integrity checks.

| Artifact | SHA-256 |
| --- | --- |
| ZIP | `ca37ef76582607f1d90ee4e5d01a9c190f764894a37cd8474b3563d07c7137ee` |
| Vendor native archive | `f269f23cb75e3468e53f619578c471394494be22df21313d11aacb0a66ec9770` |
| Vendor renderer archive | `47ca92a55e959974bda927bb02f1229f0216e62399091733ec29ef09a50f92a2` |
| Staged 21-patch native archive | `5bec8dfbc8c4c0ad90c36768901b176cf932a2a470f5c78f18c573020fbf29d0` |
| Staged 21-patch renderer archive | `45a1f51a510c97bf267a8d7ccdccd0c422b95a1a0c10a910d93898f15ecb8e66` |

The upgrade includes the optional video clock and preserved Computer Use
helper. Composed probes passed before and after repacking. Reapplication
was byte-identical. Both archive integrity checks and strict signature
verification passed. The binding audit checked 34 changed modules in
16 files. All 242 added import references resolved, with no new
unbound names or duplicate patch bindings. The default 19-patch
configuration was not staged separately.

Startup moved to module `91551`. The app-context fingerprint matches
49173. The packaged notice test replayed both known Pages descriptions
across reload and alerted on unseen wording. The transcript fixtures
kept the task send ahead of its reply and the outgoing TinRelay card
above **Worked**. The layout fixture matched 49173 byte for byte.
The four video player copies passed their packaged tests.

The vendor 1002638 helper closed before answering an isolated ping.
The preserved 1002408 helper answered `CodexComputerUseIPC-5`. The
staged helper matched the installed and canonical copies. Signing
requirements were unchanged. The staged Node binary matches the new
package. The stock CLI `0.180.0-alpha.5.1` is byte-identical to 49173.

The isolated App Server test used a local mock endpoint and Astra
metadata from a 0.180.0 catalog. Named cold resume reported 475,000
usable tokens. Anonymous and other-model controls reported 258,400.
Automatic compaction ran on the request after 460,000 simulated tokens.
An older client's cache omitted the target model during staging.
Check the effective window on a live cold resume, especially if multiple
clients refresh the same cache.

**Live results.** Renderer readiness took 15.9 seconds from launch.
No rescue or rollback occurred. The installed archives, both integrity
checks, strict signature and all 3,646 file and link entries matched the
signed candidate. The existing named Astra 6.3 chat reported 475,000
usable tokens after restart.

A native task send appeared above its acknowledgment. A TinRelay
self-ping was accepted, routed and received. The active turn showed
one left-aligned outgoing card above one right-aligned return with
matching minute timestamps. Screen capture and menu control worked
through Computer Use. The separate Chrome extension opened, read and
closed a test tab. The three configured task tool descriptions matched
the live catalog. The room mark, sidebar colors and video clock registration
were present.

The completed-turn ordering check used the packaged replay fixture.
The live turn was still in progress during inspection. Frame-level video
playback evidence carries forward from 49173 with the same player code.

## TMTK 0.2.54 — Desktop 49173

The 21-patch upgrade uses the same vendor ZIP as 0.2.53 and includes the TinRelay timestamp correction,
the preserved Computer Use helper and `video-clock`. It passed composed
and repacked probes, byte-identical reapplication, the binding audit,
archive integrity and strict signature verification. The native archive
matched the 0.2.53 timestamp correction.
Only the registry and four player chunks changed in the renderer JavaScript.

| Installed 21-patch artifact | SHA-256 |
| --- | --- |
| Native archive | `4df383818eb5c5358921836cbd24c1f002f2aa5eea25570795ab8239b6265f9d` |
| Renderer archive | `d7ed0a5da77af9890aa1652f0b033e52f5334851d49c8df855141b631fcef1e8` |

The disposable renderer probe exercised the player and clock in all four
lazy chunks. In a local Chrome fixture on macOS, the extracted Markdown
player and bundled React ran against a 60 fps H.264 clip with surrounding
UI dependencies stubbed. The media stream had frames at 4.800000 and
4.816667 seconds. Paused seeks showed `0:04.800` and `0:04.817`. A seek
to 4.825 displayed `0:04.817`, matching the presented frame. Repeated
seeks, play/pause and the player's arrow-key handler passed. The clock
width stayed constant in that fixture.

**Live upgrade accepted.** The supervisor reached renderer readiness
in 13.0 seconds without rescue. Both archive hashes, integrity checks,
the strict signature and all 3,646 installed files matched the signed
candidate. The renderer registered `videoClock` version 1, and the
operator accepted the embedded player on a 60 fps clip.

The individual frame comparisons above came from the isolated fixture.
Narrow and fullscreen layouts were not separately measured in Desktop.
The TinRelay correction is installed. Its delayed first display remains
verified by the packaged tests only.

## TMTK 0.2.53 — Desktop 49173

The December 28 macOS ARM64 offer is
[26.1218.102019 / 49173](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1218.102019.zip).
The 746,945,049-byte production ZIP passed Sparkle Ed25519 verification
with the installed public key. The pristine app passed strict signature
verification, stapled notarization and both ASAR integrity checks.

| Artifact | SHA-256 |
| --- | --- |
| ZIP | `83c14e62bf4930b4bdc5b4c9898b6d4db389dbd9c1c976a88b4837afef9372cd` |
| Vendor native archive | `ae9f7458936080367bfb1f6f1f371cf8651557f06545f0c1fd0e5c03086eb5f9` |
| Vendor renderer archive | `a86afd07a59a80f4f4f2c980f919725d1f862be4206926edbe06f2d278ecbaa1` |
| Initial 20-patch native archive | `6b7299e11c50b0a00e207e16c8051e3ded1b13d5f00fe733e87fb90dc054530e` |
| Timestamp fix, 20-patch native archive | `4df383818eb5c5358921836cbd24c1f002f2aa5eea25570795ab8239b6265f9d` |
| Shared 20-patch renderer archive | `95da31729343983c2090a7f041b445cb3d7e62c8cd5fae8b71aee104d71dfd30` |

**Static stage passed.** The 20-patch configuration passed the composed
and post-repack probes, byte-identical reapplication, strict signature and
both archive integrity checks. The binding audit covered 30 changed modules
in 12 files. All 242 added import references resolved, with no new unbound
names or duplicate patch bindings. The default 19-patch configuration
was not staged separately.

Protected pending chats kept Rename and omitted Archive. Ordinary entries
retained their native archive action. The completed-turn replay kept the
task send ahead of the acknowledgment before and after catalog loading.
The accepted radio send stayed above **Worked**. The inline and footer
layout fixtures matched 48034 byte for byte. Alternating the two Pages
descriptions produced one notice, zero repeats on reload and one notice
for unseen wording.

The vendor Computer Use helper (1002638) closed before answering the
isolated check. The preserved 1002408 helper answered
`CodexComputerUseIPC-5`. Its 173 files matched the installed and canonical
copies. Signing requirements stayed unchanged. The staged CLI and Node
binaries matched the new vendor package.

The vendor CLI launcher and executable match 48034 byte for byte.
The stock `0.180.0-alpha.5.1` App Server reported 475,000 usable tokens
after cold resume on a named Astra 6.3 chat in the loopback fixture.
Anonymous and other-model controls settled at 258,400. After 460,000
reported input tokens the next turn triggered automatic compaction.
The local compaction repair remains dormant.

The native app-context fingerprint matches 48034. The sidebar archive
probe initially rejected the changed pending-chat menu. The updated
profile follows the pending and unified entry components and the pending
archive callback. A separate rename callback in the probe distinguishes
the two actions.

The initial 20-patch upgrade reached renderer readiness in 14.1 seconds
without rescue. All 3,646 installed files matched the candidate. The live
protected menu kept Pin and Rename and omitted Archive and Delete.
The ordinary menu retained all four. Native messaging, named wait label,
the 475,000-token window, Chrome extension control and native capture
passed. The pending-chat fixture checked menu actions. Pinning a live
chat while it acquires a permanent ID remains unverified.

Opening the sender after the radio round trip showed one outgoing card
on the left above one incoming card on the right. The outgoing time was
almost four minutes late. The first lookup created a turn record 236,729 ms
after the observer wrote the event. The fix uses the observer file time
or the in-memory observation time if the write failed.

The corrected 20-patch candidate passed the staging checks above. The
renderer matched byte for byte. Of 1,015 entries in the native archive,
only the startup module changed. Its diff was confined to the TinRelay
observer and lookup code. The signing identity and helper stayed the same.
Delayed first display, restart before first display and a failed cache
write passed in the packaged probe. The fix was adopted with 0.2.54.
Check a new send with the source chat in the background, open it in a later minute
and verify the time and order with **Worked** collapsed.

## TMTK 0.2.52 — Desktop 48034

This update uses the same macOS ARM64 vendor ZIP, bundled CLI and preserved
Computer Use helper as 0.2.51 below. Only the native instruction helper
changed. The renderer archive is byte-identical.

| Installed 20-patch artifact | SHA-256 |
| --- | --- |
| Native archive | `ecd958cd06c4e1dbd82067b81a0033ad1c113a28b50e80f4fb77ced9722eceb4` |
| Renderer archive | `08c76cfbe547ee15973bdcca59d0f6d6ae8eb25a85b52c68a38c6345e698c46f` |

The full stage passed composed and post-repack probes, byte-identical
reapplication, strict signature verification and both integrity checks.
The supervised restart reached renderer readiness in 13.65 seconds without
rescue or rollback. All 3,646 installed files matched the signed candidate.
The live chat received the local descriptions for task creation, messaging
and waiting. Another local chat returned a native acknowledgment and
a separate result after verifying its own messaging description.
Earlier renderer and Computer Use checks carry forward from 0.2.51.

**Isolated replay of installed code.** Five alternating `open_in_codex`
descriptions with and without Pages previously produced four prompts.
Starting with the prior single-fingerprint state, the new helper produced
one. Recreating the helper with the saved state and repeating the sequence
produced zero. Unseen wording still produced one prompt. Packaged probes
also covered a change before OK, reverse-order acknowledgments, dismissal,
failed display and literal rendering of the captured text. No live
capability change was forced and no operator acknowledgment was simulated
against the real profile.

## TMTK 0.2.51 — Desktop 48034

The December 23 macOS ARM64 offer is
[26.1218.51550 / 48034](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1218.51550.zip).
The 746,947,955-byte ZIP passed Sparkle Ed25519 verification with the
installed public key. The vendor app passed strict signature verification,
stapled notarization and both ASAR integrity checks.

| Artifact | SHA-256 |
| --- | --- |
| ZIP | `c8dac12ed4fc2bfb8cb8c4cffde6069229f1a1e70ec3d6f550afd621dc13299b` |
| Vendor native archive | `1239f6424b6b10fccfea89d68932b626e4f9b8039e7bdb0f8f111d3e13a83c30` |
| Vendor renderer archive | `a41488522e51d771d7a0352c05ffe0d45a593b0532eb2ae06e48bc573faa2edd` |
| Staged 20-patch native archive | `cf15e53de29b52af344ffa63aa5b6356c48bfa7279443d31d4f1a66271657946` |
| Staged 20-patch renderer archive | `08c76cfbe547ee15973bdcca59d0f6d6ae8eb25a85b52c68a38c6345e698c46f` |

**Static stage passed.** The 20-patch upgrade passed composed and post-repack
probes, byte-identical reapplication, strict signature verification and both
ASAR integrity checks. The audit covered 12 files and 30 changed modules.
All 242 added import references resolved. No new unbound names or duplicate
patch bindings appeared. The default 19-patch configuration was not staged
separately.

In completed-turn replay the stock projection dropped the command. The
candidate kept the accepted TinRelay send above **Worked**, before the return
and answer. Both inline and footer control layouts produced the same fixture
markup and styles as the corrected 47485 build. The native send stayed above
the acknowledgment before and after catalog loading. Both background-agent
settings preserved the stock filter while routing task sends to the timeline.

CLI and Node binaries match the vendor package. The packaged task sender
retains the delegation marker with this CLI. The local compaction repair
remains dormant. The vendor Computer Use helper (1002638) closed before
replying in the isolated check. The preserved helper (1002408) answered
`CodexComputerUseIPC-5`. All 173 files matched the installed and canonical
copies, and the app and helper signing requirements stayed unchanged.

The packaged app-context fingerprint matches 47485. The renderer changed
the turn component and the subagent filter. The reasoning preference and
the outgoing task timeline attach to the inner component that owns the
conversation ID and the collapse policy.

An isolated loopback test with the stock `0.180.0-alpha.5.1` App Server
reported 475,000 usable tokens after cold resume on a named Astra 6.3 chat.
The anonymous and other-model controls settled at 258,400. After 460,000
reported input tokens, the next turn triggered automatic compaction.

**Supervised upgrade passed.** The renderer reached readiness in 14.4
seconds without rescue or rollback. Both installed archive hashes matched
the staged pair above. An existing named chat resumed on Astra 6.3 High
with 475,000 usable tokens, its roster color and its room background.
The local app-context override and agent instructions were unchanged.

The native send appeared before the recipient’s direct acknowledgment.
The completed wait named the recipient. One TinRelay self-ping was routed
and received, with one matching source-turn record. The live window showed
the outgoing label and body on the left and the return on the right.
The operator confirmed the settled layout after the turn finished.

Native accessibility and window capture worked. One subsequent accessibility
read timed out after 30 seconds and succeeded on retry. The Chrome extension
opened, read and closed a temporary tab. The packaged probes covered manual
reasoning folds. Manual folding and second-press terminal hiding were not
retested live.

## TMTK 0.2.50 — Desktop 47485

The December 22 macOS ARM64 offer is
[26.1218.42203 / 47485](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1218.42203.zip).
The 746,923,703-byte ZIP passed Sparkle Ed25519 verification against the installed
public key. The pristine app passed strict signature, stapled notarization and
both archive integrity checks.

| Artifact | SHA-256 |
| --- | --- |
| ZIP | `c29daddbbfee77613fb01fd17740d09a851e10795064a6216086036274f81f6b` |
| Vendor native archive | `570cb30a72896ff474fc12611ad51dbea549ceeed23e26ccd1a69ce8877bd067` |
| Vendor renderer archive | `f04021257ee168f138eaf327a37da2ec86663c97db4a6248baafbbc2e2fd2134` |
| Staged 20-patch native archive | `639d4f5b7cdf80654e67ce91deef9a3bcdd44ef8055fb170b33b005dffe84098` |
| Initial 20-patch renderer archive | `ff94847f674dd2e04387190339821f1dd3bf569a044b88fe4e2e0f3c76247010` |
| Corrected 20-patch renderer archive | `b75e9c743c9a5b96d55c72019b93efce02be7d6d7d617ac1d1bddd260006ada7` |

**Initial static stage passed.** The 20-patch fleet passed composed and post-repack
probes, byte-identical reapplication, strict signature verification and both
archive integrity checks. The audit covered 12 files, 29 changed modules and
242 added import references. It found no new unbound names, missing
exports or duplicate patch bindings. The default 19-patch example was not
staged separately.

The renderer shares a chunk between command projection and card rendering.
In an isolated completed-turn replay, stock kept only the prompt and answer.
The patched projection also kept the successful TinRelay send and dropped the
failed send and ordinary command. With work collapsed, the native disclosure
code placed the outgoing bubble above **Worked** and before the return and
answer. The task timeline also passed the request-before-reply checks.

The bundled CLI and Node match the vendor binaries. On CLI `0.180.0-alpha.5`
the packaged sender used `retain: true` and `kind: "delegation"` for both
task sends and thread creation. The `0.179.0` control retained the output
without the kind. The local compaction patch remains dormant. This check
does not establish how the model handles every post-compaction turn.

An isolated loopback App Server test verified a 475,000-token usable window
for a named Astra 6.3 chat after cold resume. The anonymous and other-model
controls reported 258,400. After 460,000 reported input tokens the next
turn triggered automatic compaction. The bundled app-context builder dropped
the branch-prefix and draft-PR defaults. Review the instruction notice after
launch. Custom overrides were left intact.

The new bundled Computer Use helper (1002633) closed before replying to the
isolated ping. The upgrade retained the working 1002408 helper with its
existing signing requirement. The staged copy answered `CodexComputerUseIPC-5`
with the new bundled Node. This check covers protocol compatibility only.

**Initial supervised launch.** The renderer was ready in 22.6 seconds.
Both installed archives matched. An existing named chat showed Astra 6.3
High with 475,000 usable tokens, sidebar colors and the room sigil. Native
messaging, a named wait, a direct acknowledgment, TinRelay delivery, native
window capture and a dedicated Chrome tab open/read/close check passed.
The terminal shortcut was not retested.

**Two display failures after collapse.** The outgoing radio label stayed
left above **Worked**, but the body moved right when Codex put the controls
beside it. The native send also appeared below its acknowledgment. Both
displayed correctly while the turn was active.

**Corrected stage, same Desktop build.** The native archive is unchanged.
One renderer file changed. The outgoing inline row now places the message
on the left and controls on the right. A browser fixture using the packaged
row and styles kept both outgoing layouts flush left and both incoming
layouts flush right. The conversation subscription also preserves the
`codex_app.send_message_to_thread` position. An isolated replay through
the packaged completed-turn projection and receipt merge put the send
before the acknowledgment with and without an already loaded tool catalog.

The corrected 20-patch stage passed reapplication, signing, archive integrity
and post-repack probes. The follow-up audit checked 30 changed modules and
242 import references with no missing exports, new unbound names or
duplicate patch bindings.

**Corrected supervised upgrade passed.** The renderer was ready in 14.8 seconds.
Both installed archives matched the corrected stage. An existing named chat
retained Astra 6.3 High, 475,000 usable tokens, its colors and its sigil.
The local guidance files matched their pre-upgrade hashes. Native window
capture and the Chrome extension’s open, read and close check passed.

A fresh native send, named wait and direct acknowledgment succeeded. The
TinRelay self-ping was routed and received with one matching source-turn
record. The outgoing card was absent from one accessibility snapshot
after scrolling during active work. On the next turn, with **Worked**
still collapsed, the outgoing label and body appeared once on the left
above **Worked**, and the return appeared once on the right before the
final answer. The native send preceded its acknowledgment. The same checks
passed on the earlier failed turn after reload. The second-press terminal
hide behavior remains unverified.

## TMTK 0.2.49 — Desktop 46709 and outgoing radio placement

The December 21 UTC macOS ARM64 offer is
[26.1215.61830 / 46709](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1215.61830.zip).
The 746,241,968-byte ZIP passed Sparkle Ed25519 verification against the installed
public key. The vendor application passed strict signature, stapled notarization
and both archive integrity checks.

| Artifact | SHA-256 |
| --- | --- |
| ZIP | `84d8e11a6dace2518e60f03845df37f9f998aaef3629c532264940330c425142` |
| Vendor native archive | `dad0d677fc16ed36a19b3a2ff694bc83db3964f05cff5bbd386fdc4435c03e97` |
| Vendor renderer archive | `51036c796595ce6506a0a378d2479fafadb730059add4150d8d5c17c250ed611` |
| Initial 20-patch native archive | `9d690b9e7f880e780e18f96aa1d657e45eec7b739cf34e90a68ab6d0d482daf6` |
| Initial 20-patch renderer archive | `138b4fce698c89118376ba163df85e4fbc307cba808d95ddb5d2cceba92019c2` |
| Corrected 20-patch native archive | `7ff0ac8b605957015410d9e3d39cce554763c721ce5195a10ce95f11ffac30a9` |
| Corrected 20-patch renderer archive | `298626f2522c17d55b7aa326901eb9bf3f4eddfc1e960e6b55d3c645488270a7` |

All 290 native JavaScript files matched 45005. Eleven of 9,642 renderer scripts
changed, including three the toolkit edits. The model picker now handles a
Voyager specialty badge. The other two patched files differed only in identifiers
and hashes. The app-context fingerprint matched 45005. All six terminal action
and registration scripts also matched. Expect the prior hide limitation until
a live check establishes otherwise.

The stock CLI moved from `0.179.0-alpha.5.1` to `0.179.0`. The packaged sender
set `retain: true` on both task sends and thread creation. An isolated loopback
App Server fixture verified 475,000 usable tokens on named Astra 6.3 cold
resume, 258,400 for anonymous chats and the other model, and automatic
compaction on the turn following 460,000 reported input tokens.

The initial signed candidate passed the composed and post-repack probes, byte-identical
reapplication, strict signature verification and both archive integrity checks.
The binding audit covered 17 files, 29 changed modules and 241 added import
references. It found no new unbound names, missing exports or duplicate bindings.

The new vendor Node executable received an IPC-5 reply from the preserved
1002408 Computer Use helper. The vendor 1002610 helper again closed the isolated
connection before replying. All 173 retained files matched the installed and
canonical helper copies. The app and helper kept their signing requirements.
The packaged client passed the mocked turn cleanup check. Only the 20-patch
upgrade was staged.

The first supervised upgrade from 45005 reached renderer readiness in 29.8
seconds without rescue. Installed archives, CLI, Node and all 173 preserved
helper files matched the stage. The restart lock and rollback copy were removed.
An existing named chat resumed at 475,000 usable tokens on Astra 6.3 High.
Native task messaging and reply, TinRelay delivery, accessibility, screen capture
and a dedicated Chrome extension tab read passed. A combined cleanup and UI read
timed out. A separate check confirmed the tab was gone and accessibility worked.

The outgoing self-send appeared inside collapsed activity. The observer cached
the accepted event promptly, but the source-turn record appeared almost five
minutes later. A replay with the packaged projection showed how a completed
turn could omit the send entirely until expansion. The renderer also put the
card below the Worked header when it used a generic kept row.

The corrected build preserves the send slot through transcript projection and
places the verified card in a non-user bubble. Its signed stage passed both
archive checks, byte-identical reapplication and post-repack probes. The
binding audit covered 17 files, 30 changed modules and 242 added import
references with no unresolved names, missing exports or duplicate bindings.

The corrected 20-patch installation reached renderer readiness in 14.4 seconds
without rescue. Both archive hashes matched the corrected pair above. Strict
signature verification passed. The CLI, Node and all 173 helper files matched
the stage. Screen capture permission was preserved. The supervisor removed
the rollback copy and restart lock.

The existing named chat resumed on Astra 6.3 High with 475,000 usable tokens.
The native task send, named wait and direct acknowledgment rendered in order.
One TinRelay self-send was accepted, routed and received. The renderer showed
the send before the return while the turn was active. The single matching
source-turn record was timestamped 17 ms after the observer cache file appeared.
That measures local presentation bookkeeping, not delivery or rendering latency.

After the turn settled, the accessibility tree showed the prompt, one outgoing
card, the collapsed **Worked** button, the incoming return and the final reply
in that order. The check did not expand activity. The preceding non-radio turn
had no extra card. The terminal hide limitation was not retested on 46709.

## TMTK 0.2.48 — Desktop 45005 adoption with a terminal limitation

The December 19 UTC production ARM64 offer is
[26.1215.41732 / 45005](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1215.41732.zip).
The 746,238,987-byte ZIP passed Sparkle Ed25519 verification using the installed
public key. The vendor application passed strict signature, stapled notarization
and both archive integrity checks.

| Artifact | SHA-256 |
| --- | --- |
| ZIP | `a2afcb283cd841ed70979664b9de7d114f62f70d920076f7cd447fbfcc12b6a8` |
| Vendor native archive | `4bf37fe5e77b7f148b5a85407899218d0243aa1be5eee77275bd40dce2df836f` |
| Vendor renderer archive | `2fefa0ac4849400844ca40d6101762c67dbaa0363fb48bad106526fbeb663306` |
| 20-patch candidate native archive | `0e5326e356284db0c0ba4f2865dda606ae5c7a26facb316c405ef7a060cc2778` |
| 20-patch candidate renderer archive | `ca171503aabed5fa96f483e973834618f2685b4040942733200aef57c64e20d2` |

The application root moved to module `CkdG` in chunk 792831. That chunk also
owns the readiness signal and one keyboard handler. The model selector now
imports React as `y`. The probe checks the effect hook against the actual
React import. The Dock test executes the native badge calculation and verifies
muted and ordinary counts. The app-context text fingerprint matched 44273.

The signed stage passed the composed and post-repack probes, byte-identical
reapplication and both archive integrity checks. The binding audit covered
17 files, 29 changed modules and 241 added import references. It found
no new unbound names, missing exports or duplicate injected bindings.

The CLI remains byte-identical to 44273 at `0.179.0-alpha.5.1`. The packaged
sender retained task messages. An isolated loopback fixture verified a 475,000
token usable window on named Astra cold resume, 258,400 on anonymous and
other-model controls, and automatic compaction after 460k.

The Node executable changed. Vendor helper 1002610 closed the isolated
connection before replying. The retained 1002408 helper answered with IPC-5.
All 173 helper files and both signing requirements matched the installed
app. The JavaScript client passed the mocked turn cleanup check. This upgrade
requires an existing qualified helper. The 19-patch default was not staged.

On December 19 the supervisor upgraded 44273 to 45005 on macOS ARM64.
The renderer reported ready after 49.9 seconds on the first launch without rescue.
The installed archives, CLI, Node and 173 helper files matched the stage. Strict
signature verification passed. The supervisor reported preserved screen capture
permission and removed the rollback bundle and restart lock.

An existing named chat resumed on Astra 6.3 High with 475,000 usable tokens.
Roster colors and the room sigil appeared. The native send, completed named
wait and direct acknowledgment rendered in sequence. A TinRelay self-send was
accepted, routed and received. The outgoing card preceded the return in the
live turn. Final order after collapse, the in-progress wait color and live
notification behavior were not verified. Native accessibility and window
capture passed. The Chrome extension opened, read and closed a temporary tab.

**Failed live check — terminal toggle.** Control–backtick opened a right-hand
terminal tab from the composer. With terminal input focused, both Control–backtick
and Command–J left the tab visible. From the composer, Control–backtick returned
focus to that tab. The six renderer assets containing the stock action and its
command registrations matched the vendor archive. The action selects or creates
a session and focuses its tab. The packaged probe only proves dispatch. To clear
this limitation, verify that a second press hides the pane and reopening it keeps
the same session. The first affected release is unknown.

## TMTK 0.2.47 — Desktop 44273 adoption

The December 18 production ARM64 offer is
[26.1215.40051 / 44273](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1215.40051.zip).
The 746,215,550-byte ZIP passed Sparkle Ed25519 verification with the installed
public key. The inner application passed strict signature, stapled notarization
and both archive integrity checks.

| Artifact | SHA-256 |
| --- | --- |
| ZIP | `86d18f3dc2035b8f48ea17ede0910a28cfc353ad0bbc42e63eaf6509eaf115e1` |
| Vendor native archive | `0a3404124bb6202728d1d508b2042aea05cb0a9d7eca6c60627b1526ff243ced` |
| Vendor renderer archive | `80c043c21c74dd954442a23e6904cdfd12b011bf4b3fa2e8641100b63fb097d2` |
| 20-patch candidate native archive | `dc85533bcc4c90003593e9d88e8700366ace189009c6d98f37e7fa4fa11e854a` |
| 20-patch candidate renderer archive | `34eb89a6889d52e093fed06718c93a235f720867366ed457e7c0ed1639307d61` |

The startup module moved from 52325 to 61550. The renderer entry and the
shared conversation chunk changed filenames. The app-context text fingerprint
matched 43690. The signed stage passed composed and post-repack probes,
byte-identical reapplication and both integrity checks. A binding audit of 17
files and 29 changed modules verified 241 added import references and found
no new unbound names, missing exports or duplicate injected bindings.

The bundled CLI remains byte-identical to 43690 at `0.179.0-alpha.5.1`.
The packaged delegation sender retained task messages. The loopback fixture
verified 475,000 usable tokens after named Astra cold resume, 258,400 on the
anonymous and other-model controls, and automatic compaction after 460k.

Vendor helper 1002610 closed the isolated connection before replying. The
qualified 1002408 helper answered the new Node runtime with IPC-5. All 173
helper files and the app and helper signing requirements matched the working
installation. The packaged JavaScript client passed the turn cleanup fixture
with a mock transport. The 19-patch default was not separately staged.

On December 18 the supervisor upgraded 43690 to 44273 on macOS ARM64.
Renderer readiness took 19 seconds on the first launch. No rescue ran.
The installed archives, CLI, Node, signing requirements and all 173 helper
files matched the stage. The canonical helper matched as well. The supervisor
reported preserved screen capture permission and removed the rollback bundle
and restart lock.

A named Astra High chat resumed with 475,000 usable tokens. A native task
send received a direct reply just after the bounded wait timed out. The
recipient’s settled chat showed the incoming request, outgoing reply and
final response in order. The TinRelay self-send was accepted, routed and
received with the same transmission ID. The sender’s live wait color and
final TinRelay card order after collapse were not observed in this run.

Native Computer Use read the installed app’s accessibility tree and captured
its window. The dedicated Chrome extension opened, read and closed a temporary
tab. These results cover the upgrade with the retained helper.

## TMTK 0.2.46 — Desktop 43690 adoption

The December 17 production ARM64 offer is
[26.1215.22330 / 43690](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1215.22330.zip).
The 746,315,347-byte ZIP passed Sparkle Ed25519 verification against the installed public
key. The vendor app passed strict signature, stapled notarization and both archive checks.

| Artifact | SHA-256 |
| --- | --- |
| ZIP | `70ccd16fa213e0b089a6546fe4ac1e9d9d54856fcb70a239fb747f057b31b1fc` |
| Vendor native archive | `1c0092302c5907186ef9abdda4348e312c0e936819f6d3efc76707a4cc207ec3` |
| Vendor renderer archive | `f63ba856411bb1eaafebb466c889badb954b3e1a05edc8d1449a7b11013a0d5b` |
| 20-patch candidate native archive | `6ab16fc0e76eb1ff9d8aa5cc02d206e45ca1408f3d7de6c134b6c62bf5d93665` |
| 20-patch candidate renderer archive | `34c27f2f1e6f9b47ee69ac32ca9fa3af4148d681ec1381301b42a58d007406e4` |

The signed upgrade from 42895 passed both archive integrity checks, byte-identical
reapplication and the complete selected probes after repack. A separate binding audit
covered 17 JavaScript files, 29 changed modules and 241 added import references. It found
no added unbound names, missing exports or duplicate injected bindings. The new turn
renderer assigns visibility after grouping. The probes exercise that decision for waits
and accepted TinRelay commands, and check native task replies against transcript order.

The stock `0.179.0-alpha.5.1` App Server passed the isolated cold-resume and compaction
fixture with a loopback provider. A named Astra chat retained 475,000 usable tokens.
Anonymous chats and the control model used 258,400. The expanded chat stayed below
the automatic compaction threshold at 300k and compacted on the next turn after 460k.
The packaged delegation sender still sets `retain: true` for this CLI version.

Both the Computer Use client and vendor helper changed. The new Node runtime received
an IPC-5 reply from the qualified 1002408 helper on a private test socket. The vendor
1002597 helper closed before replying. The 20-patch upgrade retains the previously
signed helper. All 173 helper files and the app and helper signing requirements matched
the existing installation. The actual new JavaScript client, using a mock transport,
ignored an unrelated turn and sent one cleanup request for a matching turn without
launching a helper. That test does not establish native cleanup during a live session.

On December 18 the supervisor installed the 20-patch candidate over 42895 and
reached renderer readiness on the first launch without rescue. The installed
archives, helper tree, signing requirements, Node and CLI matched the stage.
The canonical helper matched too. The supervisor removed the rollback bundle
and released its restart lock.

An existing named chat resumed with 475,000 usable tokens. The live registry
reported 17 capabilities. The renderer mounted roster colors, room and sigil
markers and reported archive protection for the test chat. A native task send
received a direct ACK. The mounted transcript contained the outgoing card,
named wait and reply in order. A separate TinRelay self-send was accepted,
marked routed and received in the same chat, with the outgoing card before
the return. The chat was in the background during inspection, so this verifies
the mounted order only. Final on-screen placement after collapse, manual folds
and the destructive menu entries were covered by probes only.

Native Computer Use returned a macOS accessibility tree and window capture.
The Chrome extension independently opened, read and closed a temporary tab.
Live end-of-turn cleanup remains unobserved. This receipt covers an upgrade
with the preserved helper. It does not cover fresh installs or the default fleet.

## TMTK 0.2.45 — Desktop 42895 adoption

The December 16 production ARM64 feed advanced past the cached 42668 delta to
[26.1212.42035 / 42895](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1212.42035.zip).
The 719,001,886-byte ZIP passed Sparkle signature verification with the installed public
key. The vendor app passed strict signature, stapled notarization and both archive checks.

| Artifact | SHA-256 |
| --- | --- |
| ZIP | `aa2f69b873cb77fb5923325e4d74a68b2c59fac11f445a6e9a2705bb90670052` |
| Vendor native archive | `b34a0c6e552833415cd901146c1ebc071048aa08bbedcc8d33e262be3b936761` |
| Vendor renderer archive | `ed8e7132aa47a860e43e399caabc6ecdd2b9ea936f2966f8eb0658079e280dca` |
| 20-patch candidate native archive | `5199760508d163be159c3aa08df5bcf399cb84a8a859202ecb58f3d30283c895` |
| 20-patch candidate renderer archive | `320bf1cc10d403587d559c959dcc599c931480924d83270e261e41f6e83521ac` |

Compared with the preceding vendor package, all 289 native-archive JavaScript files
matched. The renderer changed four directly patched asset names and one additional test
dependency. The update preserves the existing patch behavior. The binding audit covered
39 JavaScript files, 51 changed modules and 240 added import references. It found no new
unbound names, missing exports or duplicate injected bindings.

The CLI wrapper and nested executable match the preceding stock `0.178.0-alpha.5`.
The isolated local App Server fixture verified 258,400 usable tokens by default and
475,000 for a named Astra chat on cold resume. Model switching and anonymous forks
preserved the expected capacities. Automatic compaction stayed off at 300k and ran
on the next turn after 460k reported usage.

The bundled Node executable changed. On isolated sockets its version ping returned
IPC-5 with the preserved 1002408 helper. The vendor 1002552 helper closed before
replying. All 173 helper files matched the installed and user-local copies. Both
signing requirements matched the running installation. This path requires an
existing qualified helper and defers the vendor helper update.

The selected 20-patch upgrade passed signed staging, post-repack probes and
byte-identical reapplication. The staged CLI and Node executables matched the vendor.
`npm run check` and `npm test` passed on macOS. Linux production DEB and RPM staging
fixtures skipped on this host. The 19-patch example was not separately staged.

**Live upgrade on December 16, 2026.** The supervisor installed the 20-patch candidate
over build 41890 and recorded renderer readiness 18.4 seconds after launch. The
installed signature and archive seals verified. Both archive hashes matched the
candidate above. All 173 helper files matched across the staged, installed and
user-local copies.

- A resumed named chat retained `gpt-6.3-astra` at High effort and reported 475,000
  usable tokens in a fresh usage event. Only the isolated fixture exercised compaction.
- A native task message reached an existing colleague. The wait observed that turn
  in progress, and a direct task-message ACK arrived without a resend.
- A TinRelay self-ping returned to the sending chat with the same transmission ID
  and reached routed state. The packaged probes cover card order. Live appearance
  and ordering after collapse were not independently confirmed.
- Native Computer Use read the macOS accessibility tree and captured a Chrome window.
  The Chrome extension opened, read and closed a temporary tab. Both interfaces
  confirmed cleanup. No new permission prompt appeared during these checks.

Local staging receipts in `.work/frontier-26.1212.42035/` include `stage.json`,
`binding-audit.json`, `probe-result.json`, `cua-paired.json` and `final-audit.json`.

## TMTK 0.2.44 — Desktop 41890 adoption

The December 15 production ARM64 feed advanced past the cached 41015 delta to
[26.1212.32238 / 41890](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1212.32238.zip).
The 718,810,635-byte ZIP passed Sparkle signature verification against the installed public key.
The vendor signature, stapled notarization and both stock archive seals verified.

| Artifact | SHA-256 |
| --- | --- |
| ZIP | `54780ce75b1cd2ed86891b67bcb59ca0351122580beea4dc45ab193c3c5fd6c8` |
| Vendor native archive | `2039e630e0478e900e0a8ae00306ef03118d775a2092292279ca840ebbe6f8ca` |
| Vendor renderer archive | `235a93bc547bab5673e3a369c3ddf5c8d88f3e2315e4e980a76c7419edcd8eae` |
| Both candidates’ native archive | `ce994f3f06f3a2743109337bbf080be11f98e7012d8f42dc3180d189448b7785` |
| Both candidates’ renderer archive | `0df80555a1af0be3a4467d03488ea53c93f63b382882ac7454045a71fe69074f` |

The standard 19-patch configuration and the 20-patch upgrade each passed the composed
and post-repack probes. Reapplication produced identical bytes. The staged app passed strict signature and archive checks.
The main signing requirement matched the installed app. Both bundled CLI executables
matched the vendor. The binding audit covered 39 JavaScript files, 51 changed modules
and 240 added imported-member references, with no new unresolved references, missing
exports or duplicate injected bindings.

An isolated `0.178.0-alpha.5` App Server with mock responses and the real local write
path reported 258,400 usable tokens by default and 475,000 on named cold resume.
The expanded model did not compact at 300k and compacted on the next turn after 460k.
Switching away and back, anonymous forks and a second cold resume passed. No live
model request or agent setting change was involved.

**Computer Use upgrade.** The macOS client code in Sky 0.8.6 matches 0.8.5. With the
new packaged Node client on isolated sockets, the stock 1002552 service closed before
replying. The preserved 1002408 service answered the IPC-5 version ping. Staging copied
the complete installed helper without changing its signature. The actual packaged refresh
function in a temporary profile preserved all 173 files and skipped a second refresh.
The staged app and helper each match their installed signing requirements.

The 20-patch upgrade defers the vendor helper update. Fresh installs without the
qualified signed helper cannot use this option. The 19-patch configuration has static
qualification only.

**Live upgrade on December 15, 2026.** The supervisor installed the 20-patch candidate
and recorded renderer readiness. Both installed archive hashes matched the staged values.
The app signature and archive seals verified. All 173 helper files matched across the
staged, installed and refreshed user-local copies.

- An existing named chat received a native task message and returned a direct ACK after
  compaction without a resend. This covers one exchange through compaction.
- A TinRelay self-ping was accepted, returned to the sending chat with the same transmission
  ID and reached routed state. These checks establish delivery. Visual ordering after
  activity collapse has separate packaged coverage.
- Native Computer Use read Chrome’s macOS accessibility tree and captured a window image.
  The dedicated Chrome extension independently opened a temporary tab and read its page.
  Both interfaces confirmed the tab was gone after the extension closed it.
- No new permission prompt appeared during these tests. The capture check covered a
  single application window. Full-display recording was outside the test.

`npm run check` and `npm test` passed on macOS. Linux production DEB/RPM fixtures
skipped on this host. Receipts in `.work/frontier-26.1212.32238/` include
`download-proof.json`, `vendor.json`, `default-stage.json`, `binding-audit.json`,
`probe-result.json`, `stage.json`, `cua-paired.json`, `cua-refresh.json` and `paired-audit.json`.

## TMTK 0.2.43 — named-agent context adoption

Desktop target and stock CLI remain `26.1209.41427` / `40556` and `0.177.4`.
The new optional-file policy reads exact named identities from configured rosters, derives a
catalog from the current upstream cache and changes only selected model context capacities.
It runs on the actual local stdio write owner, preserving request order and recomputing byte
accounting after decoration. Account-only RPC wrappers are not the chat submission path.

An isolated exact-CLI fixture with a local mock endpoint reports 475,000 usable tokens for a
500,000 raw window. Another model retains 258,400 usable tokens, switching back restores 475,000,
and cold resume retains the applied capacity. Automatic compaction stays off at 300k reported
usage on the expanded model and starts after 460k, beyond its normal 450k threshold. Anonymous
forks use the default capacity after their own model metadata is resolved. No paid model request,
live compaction, model pin, privacy setting or running app was changed by those probes.

The signed 20-patch candidate passed composed and post-repack probes, syntax checks, identical
second application, archive seals and signatures. CLI bytes remain vendor-identical and both
main/helper signing requirements match the running application. Native/renderer ASAR SHA256:
`274b239708d98b641002b200aebdc1cb9d8e9a86bf4eb61bd35b34359abc66b1` /
`3e6d4a2d04412dfc19c103c3321a364f72b5096942419c194f1f490be13f4a4c`.
Full `npm test`, `npm run check`, policy and real-transport fixture checks passed. Temporary
vendor extraction and generated protocol schema were removed after staging.

On December 13, 2026, the supervisor installed the candidate and confirmed renderer readiness.
Both installed archive hashes matched the staged values above. Two existing local chats retained
`gpt-6.3-astra` and High effort. Their fresh `token_count` events reported
`info.model_context_window` rising from 258,400 before restart to 475,000 after restart.
The upstream catalog still specified 272,000 raw tokens. The derived catalog specified 500,000
with the same 95% usable fraction. Only the isolated fixture exercised automatic compaction.

## TMTK 0.2.42 — Desktop 40556 adoption

Target: Codex Desktop `26.1209.41427` / build `40556`, with stock bundled CLI `0.177.4`.
The production ARM64 appcast lists this newest build, published December 13 00:27:44 UTC.
The official [vendor ZIP](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1209.41427.zip)
has length 687848632 and SHA256
`59bd34ec425dd37eec7e8f586c1c9bae3fc45bd97579d5da3043c1c6a77ba411`.
Sparkle Ed25519, vendor deep signature, notarization staple and both vendor ASAR seals passed.
Native ASAR SHA256 `5263f5ab0f2f08a8648e47b3b80adeada62d7718b75d894d4cca9b9044e5e86e`;
renderer ASAR SHA256 `a2f3c118a012a47870f97351c6d2375cdceff0c477a45e439a3bca4814cb11e1`.

The port traces the new native main module/logger, current chunk owners, roster RPC/projects
imports and attention atom/host getter. The application root moved from the old minified name;
a composed regression rejected attaching the bootstrap to that now-unrelated component. The
profile now pins the actual root, matching scope/memo structure and rendered call site.
A reasoning-owner parameter was renamed without changing its behavior. The Computer Use helper
retains the same normalized image and repair; no new permission reset or transport change is made.
The local compaction repair remains inactive, and no models or local override files are changed.

The complete signed 19-patch candidate passed composed and post-repack behavior probes, changed
module syntax, byte-identical second application, both ASAR integrity seals, native-package
preservation and deep signature verification. Candidate native/renderer ASAR SHA256:
`85f01217662bba37bf2201c23f371ea0371d5619499a493a21a46ac58d282969` /
`0b0f34b613b4a9f73fa28c8e79f9e39719f7c1971579abe518f7fe2f728350eb`.
The added-binding audit covers 44 files, 56 changed factories and 237 added imported-member
uses, with no new unbound names, missing exports or duplicate patch bindings.

Both CLI files remain vendor-identical; the executable reports `0.177.4`. Its nested executable
SHA256 is `f991064ea7a2557d663c68eacc5767a18cf5022217b7e2e0f3d30babcef99b9a`.
Main-app and helper designated signing requirements match the working installation. The helper
normalized stock/repaired image hashes and authorization offsets are unchanged from 0.2.41.
No new macOS permission exercise is claimed. `npm run check`, `npm test` and repository hygiene
pass; Linux production DEB/RPM staging fixtures are explicitly skipped on macOS.

Compact receipts are in `.work/frontier-26.1209.41427/`: `download-proof.json`, `vendor.json`,
`stage.json`, `binding-audit.json` and `final-audit.json`, with the corresponding check/test logs.
The workbench retains one pristine vendor ZIP and one current signed candidate; temporary vendor
and probe trees are removed. The superseded campaign retains compact receipts only.
The initial 40556 candidate was adopted under supervision and opened a real named chat. TinRelay
send/return, settled ordering and operator visual acceptance passed. Native task messaging did
not pass: the direct Desktop MCP socket logged `local_plugin_mcp_peer_rejected` with
`untrusted-code-signing-identity`, leaving the bundled `codex_app` server failed with no tools.
One bridge fallback submitted a colleague request, but is not native-tool qualification.

An isolated stock CLI/plugin comparison reproduces the handshake failure with the Desktop
binding and discovers all 60 app tools without it. A supported live MCP refresh did not overcome
the signature gate. The corrected candidate omits only the direct-binding advertisement, so Core
selects its stock bundled stdio server. The native signature checks and plugin files remain
unchanged. The corrected signed fleet passes composed/post-repack probes, reapplication, archive
seals and signatures; full tests and syntax checks pass. No model or authentication requests were
used for the isolated comparison.

The corrected candidate was adopted through a second explicitly requested supervised restart.
Installed native and renderer hashes match the corrected candidate above. The bundled
`mcp__codex_app` tools are exposed again: a native message was accepted, the named wait succeeded,
and a direct colleague ACK arrived through task messaging. Both sender and recipient used the
bundled MCP tools without codex-bridge. That qualifies the transport correction; no new Computer
Use, Chrome, protected-menu or reasoning-fold exercise is claimed.

## TMTK 0.2.41 — Desktop 38863 adoption

Target: Codex Desktop `26.1209.22210` / build `38863`, 18 default patches or 19 with optional
Computer Use. The native production updater offered this exact build. Official ARM64
[vendor ZIP](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1209.22210.zip),
published December 11 16:59:42 UTC, length 687629384, SHA256
`bc479db55e3e890cc68579df3e63f84dd826ae922fece197171f0b28339f6971`.
Sparkle Ed25519, vendor deep signature and notarization staple verified. Native ASAR SHA256
`d9cce2f25be340d2b94b706269325e7d1ac7e7efa5fac8d16386a3514739081d`;
renderer ASAR SHA256 `7d65c5d3d189393254df673d14af62e6b25a3220845e8f8ca89108408ccaacd1`.
The actual stock nested CLI reports `0.177.1`; no Rust source repair is selected.

The port follows current native service readiness, renderer facades, Layout-based room/fade and
composer surfaces, sidebar action builders, activity groups and instruction generation. Custom
patch messages still use the stock trusted IPC route. The readiness marker follows the primary
renderer-ready method, called by the AppRoutes lifecycle. Upstream instruction snapshots can
change; staging preserves local override files and model pins.

All generated-owner probes execute the new bindings. A focused startup-expression probe caught an
observer attached to an unrelated local instead of the lifecycle disposer. The superseded candidate
was removed before adoption. A Dot reboot probe also exposed a stale guard binding. Both repairs
are bounded to this generated profile. Native send capture, transcript ordering, TinRelay stdout
hydration, named waits, colors/protected menus, manual reasoning folds, RPC readiness and
instruction delivery have packaged behavior probes. Static probes do not establish live acceptance.

The optional helper pins normalized stock/repaired image hashes
`c48fede8d3be59465ce1f08044eb7c2bfe5b775df3fd8515ee5a55a8224e4822` /
`cee4af84c95e4170e5a913072dd21f60a517559c5142f0748cca54eeb6678cb0`.
Its parent gate is `0x189a38`; exported same-team/developer-team entries are
`0xbfa84c` / `0xbfa7bc`. The unique following 64 bytes match the qualified predecessor's parent
owner, and current disassembly confirms its authorization enum. The signer and immediate
vendor-peer boundary remain unchanged.

The final signed 19-patch candidate passed composed and post-repack behavior probes, changed-module
syntax, byte-identical second application, both ASAR integrity seals, signatures and native-package
preservation. Native/renderer candidate ASAR SHA256:
`8ab467f9d8c5e91a1b99ed3e9e2c4c72a98373fb35bf662a9a1d6111f989cc54` /
`e95ddba263a984de97575cb0a797b93e712ea9ca54816016fb6b7d3dc55595c5`.
The stock CLI wrapper SHA256 is `50ab38ba21d0d9f8346f32f41848382f15b556190f3c7a07e885a4fb73e379c8`;
the nested executable SHA256 is `8dfbdacd12c84dcb0e709eafd7372f160c1b07d25c444ef60ca5854a01edf301`.
Both are byte-identical to the pristine vendor. The final candidate audit covers 44 changed
JavaScript files, 56 changed factories and 237 added imported-member uses, with no new unbound
names, missing exports or duplicate patch bindings. The actual observer startup expression passes
a causal regression. `npm run check`, `npm test` and repository hygiene pass; Linux DEB/RPM
production staging fixtures are explicitly skipped on macOS.

An isolated private socket rejects vendor Node on stock, accepts it with `CodexComputerUseIPC-5`
on the repaired helper, and rejects unsigned Python on both. Processes and private socket roots
were removed. No screen capture or accessibility action was requested. Main-app and helper
designated signing requirements match the installed build; this is identity evidence, not a new
live macOS permission exercise.

Only the verified vendor ZIP, one current signed candidate and compact receipts remain in this
campaign. Supervised adoption and opening this named chat succeeded. The December 12 live
qualification below records the bounded feature results; no 6.3 model availability is claimed.

### First adoption attempt: duplicate controller collision

Two restart dialogs had been armed 14 seconds apart. Both were accepted; both controllers removed
the other's rollback and then raced their swaps. The resulting ENOENT/ENOTEMPTY failures occurred
before the new renderer launched. This is a supervisor ownership defect, not a renderer result.
Recovery verified the surviving 36969 app, retained one new rollback, restored the verified 38863
candidate, and superseded the older incident. A per-application exclusive arm now spans candidate
preparation, the dialog and rescue handoff; it releases only at a terminal transaction state.
The focused ownership test and syntax checks passed during recovery. The automatic-rescue
environment exposed an existing full-test assumption about its inherited automatic-repair flag.
After return to the GUI, the unchanged full safe-start behavior test and focused restart-transaction
test both passed. The controller reached `ready` and released its transaction guard.

### December 12 live qualification

A native message reached a named colleague, who returned a direct native ACK. The explicit wait
completed normally. Mounted outgoing receipt and completed wait labels resolve the recipient and
use the roster color; the incoming card identifies the sender. The active waiting label was
not separately captured during the brief turn.

The TinRelay self-send was accepted, independently reported `routed`, and returned through the
native delivery tool. Live DOM inspection found both outgoing
and incoming cards, Markdown and fenced text, with outgoing preceding incoming in document order.
Both were mounted during the turn. After completion, the operator confirmed the settled
presentation looked good, closing the final-collapse visual acceptance gate.

The live registry exposes the expected patch capabilities. Current room tint, sigil markers and
sidebar palette styles are mounted. Protected-menu behavior and manual reasoning-fold interaction
were not newly live-qualified by this message test; packaged behavior probes remain their evidence.
Compact local receipt: `.work/frontier-26.1209.22210/live-card-qualification.json`.
The complete `npm test` run passed after adoption, including safe-start and restart ownership.
Linux production DEB/RPM staging fixtures remain explicitly skipped on macOS.
Log: `.work/frontier-26.1209.22210/npm-test-post-adoption.log`.

## TMTK 0.2.40 — Desktop 36969 adoption

Target: Codex Desktop `26.1204.51411` / build `36969`, 18 default patches or19 with optional
Computer Use. Both native production and public appcasts offered this exact build. Official ARM64
[vendor ZIP](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1204.51411.zip),
published December9 03:25:16UTC, length665122421, SHA256
`9e41b762c79b4bb5463e5bc7b75cce30099394cb444f41be8c1b98a447802f0e`.
Sparkle Ed25519, vendor deep signature and notarization staple verified. Native ASAR SHA256
`0cb47d4c712741a54cef7340ed0e46409ddcc48c627124ad71be137b7ba56afe`;
renderer ASAR SHA256 `a62a4b75c74d4298fc44f9bf36908d543b6c8d7e6da237c34cb9ce91d6f4aef6`.
Stock CLI `0.176.0-alpha.10`: the `codex-cli/bin/codex` wrapper SHA256 is
`50ab38ba21d0d9f8346f32f41848382f15b556190f3c7a07e885a4fb73e379c8`; the nested
`CodexCLI.app/Contents/MacOS/codex` executable SHA256 is
`5b71d219ecdadaac7a0e6d6e525206e3241094ee5201684e7d6ad4dacfcd9e33`.
No Rust source repair is selected, and staged CLI bytes equal the pristine vendor.

### Ported seams and proof

The application root, reactive bindings, sender labels, message/timeline factories, menus and native
startup moved. Exact profiles follow the new owners and preserve native browser session-key/token
arguments. A named sender keeps navigation; an unresolved sender keeps the native linked label
without an enclosing button. The actual delegated-message regression covers null-author radio
self-delivery and legacy pointers. Current probes also execute native title hydration, RPC readiness,
receipts through collapse, transcript/stdout hydration, named waits, resolved room identity,
protected lifecycle menus, reasoning folds and instruction delivery/notice acknowledgments.

The scope/export audit caught a stale remote-row compiler binding. Executed initializer/builder
probes caught stale Computer Use path and app-context body variables. These were repaired before
staging; source-string matching alone would not have established the consumer contract.

The optional helper's normalized stock/repaired image hashes are
`4e6c7f8fd98b77aa52739ee161087c4b7361b9dc1b710f5bbcfde921f1203897` /
`74b7adf2f7c13ff91ea3947da4ea29ab3334923867ee664ba848045d533b085b`.
The parent gate moved to `0x18990c`; exported same-team/developer-team entries are
`0xe0b970` / `0xe0b8e0`. The original prologue and unique following56 bytes identify the parent
entry. An isolated private-socket test rejects vendor Node on stock, returns
`CodexComputerUseIPC-5` on the repaired helper, and rejects unsigned Python on both. Both helper
processes and private socket directories were removed. No privacy or real Computer Use operation
was exercised. The main app and helper designated signing requirements match the installed build.

The final signed19 candidate passed composed/post-repack probes, changed-module syntax,
byte-identical second application, both ASAR/framework seals, signatures and native-package
preservation. Candidate native ASAR SHA256
`86f69fa7981921a24018d7870252b597a37c07ef35bb97c9457cff3ba4c67ad3`;
renderer ASAR SHA256
`f01fb368ca1af97e479b8c6bdf81d8adacc89788b2705205685344c01150d17c`.
All42 changed JavaScript files match the final candidate. The scope/export audit covers54 changed
factories and237 added imported-member uses, with no new unbound names, duplicate patch bindings
or missing exports. `npm run check`, full `npm test` and whitespace validation passed; Linux
production DEB/RPM staging fixtures were explicitly platform-skipped on macOS.

### Outgoing task-message timeline repair

The installed app required expanding Thinking/Working before an outgoing card appeared. The
initial candidate shared that suppression logic: a native call ID hid the saved fallback even if
its row was hidden, and lightweight turn items could omit tools entirely. A focused probe
reproduced the gap before implementation.

The current parent turn now reads only task-message metadata through native transcript selectors
and retains/releases per-item detail readers independently of collapsed activity children. One
persistent row shows pending, sent or failed state. The ordered merge uses native transcript IDs
and incoming rows' source identity, placing each reply below its request, including requests
arriving after an earlier final answer. Send rows stay outside work when the turn settles. Native
first-response/follow-content and footer ownership are preserved; no DOM movement, polling,
stored-history rewrite or message replay is involved. Existing cache formats and bounds remain.
Acknowledged sends keep their timestamp and do not regress while native metadata catches up.

Regressions cover the actual injected hook and merge, two request/reply pairs, a later request
after an earlier answer, sparse pagination, withheld arguments, reader retention/release, pending
and failed display, acknowledged persistence and cold transcript IDs. The prior native-ID
suppression expectation was replaced by the user-requested visibility invariant. Signed full-fleet
proof and the binding audit below include this repair. The earlier clean trace qualified the
initial port's bindings; it did not establish this newly reported display behavior.

Relative to the initial port candidate, exactly three renderer members change: the conversation
owner, parent turn owner and task-tool registry/presence descriptor. The native archive, stock CLI
and Computer Use repair remain unchanged. All42 patched JavaScript members match the signed
candidate. The full signed19 stage, post-repack probes, byte-identical second apply and complete
repository checks pass again. The current receipt descriptor is version6.

### Adoption boundary

On December 11 the supervisor adopted this exact candidate and accepted primary renderer
readiness. The first launch exited before readiness; the operator identified a Keychain prompt on
another display. No source or application bytes were changed during the rescue turn, and the next
supervised launch of the same archives reached readiness. Record this as adoption with an
operator-assisted launch detour, not a clean first-attempt patchset pass or proof of automatic
code repair. The temporary rollback was removed when the supervisor transaction completed.

A real named chat loaded. Native send/wait and a direct task-message ACK passed. A TinRelay
self-ping was accepted and returned through the normal bridge; the operator confirmed both outgoing
and incoming cards were visible. No extra replay or queue manipulation was used. These results
qualify those observed paths. Multi-exchange chronology, collapse/reopen ordering, existing
null-author `@ship` presentation, colors/sigils, protected menus, reasoning manual fold/reopen and
browser/Computer Use still have packaged probes or explicitly earlier evidence rather than new
feature-specific live observations. The CLI's retained delegation request is not proof of general
compaction precedence or consumed-input replay.

The workbench retains one vendor ZIP, one signed candidate and compact receipts; disposable
extractions are removed after verification.

## TMTK 0.2.38 — Desktop 33981 checkpoint

Superseded by the36969 port. Source checkpoint `47fa9e0` was committed and pushed before that
port began. Its corrected incoming-radio candidate was never adopted; superseded bulk artifacts
were removed, with compact receipts retained. The statements below describe its prior proof.

Target: Codex Desktop `26.1201.41126` / build `33981`, 18 default patches or 19 with optional
Computer Use. Official ARM64 [vendor ZIP](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1201.41126.zip),
published December4 23:24:41UTC, length648568601, SHA256
`a4843925893ed66060e8b3c9ae7a77f5556b0b9edf93348e22fd5331dc806e13`.
Sparkle Ed25519, vendor deep signature and notarization staple verified.
Native ASAR SHA256 `05840a4e07133d80d22cb1653841c1679c903090bd230d0f59f523f0be1541ce`;
renderer ASAR SHA256 `b6a93f6112445258f41c4b1b629bf8af689b76f89d9541e104f5060d70c8a2a1`.
The bundled CLI is stock `0.174.0-alpha.17`, SHA256
`fc619f029971ada5ad68194b4fef0155f84d08d24378d8e07fde30ebf240ca30`;
no Rust source repair is selected.

### Ported seams

Native main startup and shared instruction ownership changed, as did renderer bootstrap, rooms,
message projection/action components and sidebar menus. Native MCP now has additional token and
peer-authorizer arguments; these remain unchanged. The exact Node fallback and private socket stay
separate. New upstream app-context section slots coexist with TMTK's literal whole-block override;
base instructions are preserved. Changed upstream defaults remain an explicit-OK notice.

The helper's normalized stock image is
`85bfc863d2d4db68f5281d1011562f91416efb6c7c1fbc534550a91e97e9fcbd`;
the repaired image is
`d14924c07b3096dc9c8f6d0b6d7382bec0ac683d433de8532b16e6296a9e6b55`.
Disassembly identifies the parent authorization entry at `0x188434` and the exported SlimCore
same-team/developer-team entries at `0xdf7e94` / `0xdf7e04`. The first64 bytes after the patched
entry match the prior helper, and enum3 remains authorized. Stock private-socket ping rejects the
vendor Node runtime under local ancestry; unsigned Python is also rejected. The staged repaired
helper answers the vendor Node version ping (`CodexComputerUseIPC-5`) while unsigned Python
remains rejected. Both isolated processes/socket directories were cleaned up. No privacy or real
Computer Use operation was exercised.

The binding audit found an obsolete metadata normalizer import; the pending-menu probe found a
minified name that now denotes a boolean instead of the native chat ID. Both current profiles use
the new owners. A red/green disclosure-memo probe also caught stale policy defaults and now verifies
invalidation while retaining manual fold/reopen behavior.

### Qualification status

The signed19 candidate passed composed and post-repack probes, changed-module syntax, initializer
activation, byte-identical second application, both ASAR/framework seals, signatures and native
payload preservation. All32 changed JavaScript files match the signed candidate. Scope/export
audit:46 changed factories and231 added imported-member uses, with no new unbound names,
duplicate patch bindings or missing exports. Stock CLI bytes match the pristine vendor. The
main app and helper designated signing requirements both match the installed build; no signer
transition is required.

Candidate native ASAR SHA256
`7ef36b2bac3ceaaf351a83024d3775840ab9e35db6277c6be62151ccb66938cd`;
renderer ASAR SHA256
`70c8298ad98141db1fe3348b760407acee3310ddef7ef72fbae6ccdb55f6f088`.
`npm run check`, full `npm test` and whitespace validation passed. Linux production DEB/RPM
staging fixtures were explicitly platform-skipped on macOS.

Build33981 is already installed. The December9 candidate corrects the incoming TinRelay hook:
the prior profile attached it to the scheduled-message component instead of the delegated-message
component. A regression fails on the installed renderer and passes after the corrected transform,
including a null-author delivery rendered with the canonical `@ship` label. Native self-delivery
and sender attribution remain unchanged. The packaged incoming/outgoing, attribution and palette
probes pass through repacking; second application is byte-identical. Against the installed app,
the native ASAR is identical and exactly one renderer member differs solely by the hook move.
The installed renderer ASAR remains
`c2768738634381b21ff851ab95aa690593f499d83b82cc299163f5f813671a40`.

This corrected candidate has not been adopted or launched, and the supervisor has not been armed.
After the next authorized supervised restart, reopen an existing received TinRelay message and
check its radio presentation and null-author route without resending it. This static repair does
not supply missing live acceptance for unrelated port surfaces. The workbench retains one official
compressed vendor ZIP, one signed unlaunched candidate and compact receipts; extracted pristine
and ASAR trees were removed.

## TMTK 0.2.37 — Desktop 33106 release

Target: Codex Desktop `26.1123.101703` / build `33106`, 18 default patches or 19 with the optional
Computer Use repair. Official ARM64 [vendor ZIP](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1123.101703.zip), published December 3, length 654270604, SHA256
`272edeae16bc702b6e25eeb040153b10cde26604645e8af14ee9ded0bc8fe34a`.
Sparkle Ed25519, OpenAI Team `2DC432GLL2`, vendor deep signature and notarization staple verified.
Stock CLI `0.173.0-alpha.4.1`, SHA256
`07d2b5b341ca6ec990d603d0ad616dfb7722c59e04bdc8bcce0de254ba089f38`.
The local compaction source repair remains inactive.

The vendor's native `app.asar` SHA256 is
`8d05f03fdb181ba648e84dd6f28f8d4dd6a36f6bf6a9d250ec9cd9630c70718b`;
its separate `webview.asar` SHA256 is
`5609ffc31be92c3fea3193bec625386595bdb74b84c48916c096d6ebe191c578`.
The final installed native ASAR is
`4400159a36309afa108e13e76c7ce6238e3b6f11473d93a42a70ebff045bfd8d`;
the final installed renderer ASAR is
`68c7afe950780052b1d40075ae9ff679234f0cd27792703ce1acc11461df4c2f`.
These runtime bytes were qualified under the development package number 0.2.36; the release bump
to 0.2.37 changes repository metadata/documentation, not the transforms or accepted app bytes.

### Static and transition proof

The complete signed 19-patch fleet passed composed probes, initializer/export activation, changed-source
syntax, byte-identical second application, separate repacking, all post-repack probes, both plist
seals, the combined framework digest, signature and native payload preservation. The source package
stayed untouched. Canonical hashes matched after supervised adoption and the renderer reached
readiness. Same-signer ScreenCapture permission was preserved; no auth/profile/history reset was
performed. The incident's transaction-only rollback and adopted loose candidate were removed.

The final scope/export audit covered 46 files, 58 changed factories and 208 added imported-member uses,
with no newly unbound names, duplicate patch declarations or missing exports. It also checked the
native instruction helper's actual 35623 catalog binding. Regression fixtures cover renderer-only
tampering, archive ambiguity, combined seals, rollback identity and unchanged native payloads.
A pre-adoption Dock projection probe caught stale aliases and now tests the actual work/chat
counter owner. The release checks are `npm run check`, full `npm test`, repository hygiene and
whitespace validation; Linux production package-stage fixtures are platform-skipped on macOS.

### Live evidence

- A named native send received a direct task-message ACK and a later result. Both chats inspected
  the actually supplied messaging description, independently confirming routine authorized
  coordination and later returns without per-message permission. This is delivery evidence, not
  merely an override-file read.
- The outgoing task card was visible. Named waits appeared outside grouping: the operator saw the
  restored running name, and completed rows had the correct purple name, pointer cursor and route.
- The affected chat's background and sigil were accepted by the operator. Runtime diagnosis showed
  a retained pending client key masking the resolved conversation ID; packaged tests cover that
  transition, sidebar title fallback, mark clearing and exact-ID behavior without a sidebar row.
- TinRelay accepted and returned a fresh self-transmission. Its outgoing card preceded the incoming
  card, remained visible after turn completion and restart, and was outside collapsed activity.
  The command-hydration regression includes the native shell-quoted executable shape that the old
  prefilter skipped. Acceptance JSON and observer matching remain strict.
- An unoverridden-tool change generated the persistent nonmodal notice through the actual bundled
  MCP server/catalog. The operator could type in the main chat while it remained open. A two-entry
  live test exercised each real OK: accepting one left the other pending, and the last OK closed
  the window. All synthetic acknowledgment fingerprints were restored.
- The first notice prototype skipped its rows when Electron's load event preceded clearing its
  loading flag. The corrected helper uses the loadURL promise, awaits row insertion before showing
  inactive, and declares its title. Its regression reproduces the inconvenient event ordering.
  After corrected adoption the operator reported “Worked. Awesome.” during the announced display
  test. Count this as operator acceptance. Automated immediate target discovery found no window;
  that attempt is not reported as an automated first-load pass. A later inventory found no notice
  remaining. The bounded diagnostic now permits asynchronous target discovery.

### Remaining boundaries

Some fresh turns delivered nonempty public summaries; other short turns did not. Summary generation
is separate from display retention. The unified-timeline retention policy passed packaged default,
manual-fold/reopen, remount and roster-update probes, but completion/next-turn/manual-fold live
acceptance is still pending. No encrypted reasoning was exposed or decrypted.

The current fresh radio send's restart reconstruction is qualified, not every older unloaded-history
case. Manual protected-menu and fresh accessibility/capture/Chrome tours were not repeated; their
packaged probes or explicitly unchanged earlier evidence remain identified in the extraction ledger.
No real compaction boundary was deliberately induced for this release, and broader handled-input
replay correctness is not claimed. Windows and Linux keep their existing targets and receipts.

The workbench retains one official compressed vendor ZIP and compact proof. No extracted vendor
application, superseded candidate or transaction rollback remains. Local replacements use only
`overrides/*.override.md`; obsolete local replacement names were removed after successful adoption.

## TMTK 0.2.34 — source-turn ownership of TinRelay capture

Target remains `26.1120.50957` / build `30866`. The installed app is still the accepted 0.2.33
candidate below. Two reported TinRelay sends had valid observer events but no source-turn anchors.
Their nested code-mode commands are exposed by native history as ordinary command executions
with bare accepted JSON; broadening stdout parsing would not repair the missing lifecycle.

The new regression fails against installed 0.2.33: cold collapsed history performs no observer
lookup when command children never mount. The repair passes canonical command items to the
TinRelay turn presentation and requests existing observer evidence once per accepted send.
Failed/pending commands and other item kinds do not trigger lookup. The existing observer join
and acknowledged anchor channel populate the saved card; no new storage or transport is added.

Complete signed 19-patch staging passed: composed and post-repack probes, byte-identical second
application, changed-module syntax, signature/seal and native-payload preservation. Candidate ASAR:
`5df4800fd8e9d30368f7efe09b8b774ec232227f39d40cc085e8511b0ed48484`. Only the two conversation/turn
renderer assets differ from the installed 0.2.33 app; no files were added or removed. The read-only
main-app permission preview reported preserved. `npm run check`, full `npm test` and repository
hygiene passed; production Linux staging fixtures were platform-skipped on macOS.

No adoption or live correction acceptance is claimed. After supervised adoption, check an existing
cached send while activity is collapsed, then completion and reopen, without resending the old
message. One authenticated vendor ZIP and the current signed candidate remain; temporary pristine,
probe and superseded candidate trees were removed.

## TMTK 0.2.33 — source-turn ownership of outgoing receipts

Target remains `26.1120.50957` / `30866`; use the same authenticated vendor ZIP documented below.
This is a same-build receipt repair. Candidate ASAR:
`db12a03ff45547b710acea5a1b924a349f5585f9e06466e09e59b3807054b6e7`. Complete signed 19-patch
staging, actual initializer/export and render probes, native source-turn memo transition,
byte-identical reapplication, post-repack probes, signature/seal and native preservation passed.
`npm run check`, full `npm test` and hygiene passed; Linux production staging fixtures were
platform-skipped on macOS. Only two renderer assets differ from the preceding accepted app. Stock CLI,
helper repair and permission identity are unchanged; the read-only codesign preview reported
preserved without a privacy reset.

Live diagnosis found completed, successful sends already normalized by Codex into dynamic tool
items. The history row's optional turn ID was absent, although its native activity key carried the
actual source turn. No durable receipt was captured; collapsed activity hid the transient row.
The source turn now captures canonical successful sends without mounting activity children, and
registers the saved cards before activity. Matching activity keys supply the row's missing turn ID.

The regression first failed against the installed package: cold, collapsed history produced no
remember request. It now requires acknowledged persistence and a visible saved card, excludes
failed/in-progress/foreign calls, and exercises actual native source-turn/registration bindings.
After supervised adoption, check existing completed sends in an affected chat while activity is collapsed,
then qualify a new send through collapse and reopen. Do not resend old messages to create receipts.
The corrected candidate was adopted under supervision on December 2 and reached renderer
readiness. Installed ASAR matches the candidate above. A native result message to the requesting
chat succeeded after restart. Visual acceptance of restored historical cards and new sends through
collapse/reopen remains pending.

### Main-app Screen Recording identity

The external replacement adapter now compares the displaced and installed main-app designated
requirements after successful verification. A certificate-based transition resets only
`ScreenCapture` for `com.openai.codex`; matching identities preserve consent. Failed replacement
does not reset the grant, and a denied reset is reported without rolling back a valid app.
Focused causal fixtures cover these transitions. The optional Computer Use stage rejects an
unstable main-app requirement. The current installed app and signed candidate satisfy the same
certificate-based requirement; no rebuild is needed for this external lifecycle change.

`npm run check` and full `npm test` passed; production Linux staging fixtures were platform-skipped.
On December 2, the operator approved the current main app and restarted it after a one-time
supported ScreenCapture reset. Preflight returned true. Native window-video capture through the
Desktop terminal chain exited zero and produced a valid H.264 stream: 1.005 seconds, 57 decoded
frames. TCC attributed the request to responsible `com.openai.codex` and reported Allowed.
The operator also approved the direct-capture picker-bypass prompt. The temporary test recording
was deleted. Main-app capture is now live-qualified on the current installation.

The subsequent supervised same-build renderer replacement preserved the main-app grant in its
adoption receipt. Preflight stayed true; native window-video capture again exited zero, producing
a valid H.264 stream of 1.008333 seconds and 32 decoded frames. TCC Allowed the restarted responsible
main app. No second reset was performed, and the temporary recording was deleted. This qualifies
the changed-build same-certificate transition on this installation; it does not promise continuity
after changing the certificate or switching back to a vendor-signed application.

## TMTK 0.2.32 — Desktop 30866

Candidate target: `26.1120.50957` / `30866`, with 18 default patches or 19 including the optional
Computer Use service repair. Linux and Windows targets remain unchanged. The official production
[ARM64 ZIP](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-arm64-26.1120.50957.zip)
is 662370089 bytes, SHA-256 `2c16671fcaad5291a2f6be135e1282961d5342639c3db55514a1af1a881dde6f`.
Sparkle Ed25519, vendor deep signature, notarization and ASAR seal passed.
Pristine ASAR: `c6488597167abbbeff5a2422cdbe63f7466143b9770a224c9bc6ac2168631f13`.
Signed candidate ASAR: `c9e5f8e6e4ba0bbebc7930bf2933948c9aababe85ec52947269234a9c2489c3e`.

Native startup ASAR files and stock CLI are unchanged from the preceding authenticated package.
CLI `0.171.0-alpha.13.2`, SHA-256
`e1c3d034b7fd295d160d6ab412357f9c54241c8ed7a2a861f4730b8a4dd88ddb`, remains selected. Existing
source proof and packaged sender probes support leaving local compaction repair dormant. This
neither proves general unmarked-output retention nor resolves all replay reports.

The Computer Use helper's normalized stock image remains
`ce8e991b5fb75c0154dc6cc09cff5c757021d601b7564d85cb18bd2ff05ae590`; repaired image remains
`6f004be22b8b6deaadfff44689d36a5959345171e69373baeddbde827f5be268`.
Preserve the existing persistent signing identity and immediate vendor-peer check. Native browser
launch and app-context delivery code are unchanged. App-context fingerprint remains
`8644170c39b3e15084036e74dc2b964e008185e3c53245bb4af90df2960f7592`.

Renderer asset hashes and transcript-local variables changed. Exact owner probes must resolve
actual receipt initializers, exported components and native wait containers. TinRelay registers at
the native activity boundary and uses the current progress/final-answer decision; the causal probe
must show send, return activity, final reply in both active and completed states. Protected individual
and mixed menus and theme-aware wait text fill retain packaged behavioral coverage.

Complete signed 19-patch staging passed, including actual initializer/export and native-container
probes, changed-module syntax, byte-identical reapplication, post-repack probes, ASAR integrity,
deep signature and native payload preservation. The helper permission preview used only codesign
and reported preserved, with no privacy reset. `npm run check`, `npm test` and repository hygiene
passed. Production Linux DEB/RPM staging fixtures explicitly skip on macOS; Windows package and
Linux adoption behavior fixtures passed.

The installed accepted application remains build30607. No
supervised adoption or live feature acceptance is claimed for build30866. After adoption, open a
real continuing chat; qualify task send/wait/direct incoming ACK cards and active identity colors,
then TinRelay self-send through completion and activity collapse. Dedicated Chrome and native
accessibility retain earlier evidence; new live checks are recorded only when actually performed.

## TMTK 0.2.30 — optional app-context files, cold-resume qualification

Desktop target remains `26.1117.41037` / `29803`; the authenticated official source package is
unchanged from the preceding receipt. Native instruction module 73488 in the shared bootstrap
owns the app-context text; its app-ready caller owns a one-time instruction-change popup.
The optional override is read from the native Codex home on each instruction-generation pass.
A separate default snapshot is refreshed without altering the override. The first startup records
a baseline; later bundled text changes notify once after acknowledgment.

Actual packaged-builder probes resolve packaged Node externals and use isolated temporary Codex
homes: missing-file output matches the native builder byte for byte across eight feature/hosted
combinations, overrides stay
literal, empty/removal behavior works, snapshots remain native, and custom files stay unchanged.
Startup notice tests cover first-run establishment, unchanged defaults, changed text, acknowledgment
and failed-notice retry. Pure transform tests cover minifier-independent text fingerprints,
unknown/partial-owner rejection and byte-identical reapplication. No real profile or chat was
changed by these probes. The actual native app-ready call passed a readiness-order and
nonblocking-popup probe against the final repacked candidate.

Complete signed 19-patch staging passed: composed/post-repack probes, byte-identical reapplication,
native payload preservation, signature and ASAR seal. Candidate ASAR SHA-256:
`cad823a95b1a26297daeb4657a554df32c0a577d4fe59ed5a8d1faad7d6f93d1`.
Stock CLI bytes remain unchanged. Four startup bytecode entries were invalidated; 26 untouched
entries and blobs match the vendor package. The native helper retains the same certificate-based
designated requirement; the preview made no privacy reset. `npm run check` and `npm test` passed.
Windows package and Linux adoption fixtures passed; production DEB/RPM staging fixtures were
platform-skipped.

The first supervised adoption reached renderer readiness but real-chat resume failed. The helper
incorrectly used crypto's binding as fs; the initial probe had injected fs under that name and
therefore missed the error. The regression probe reproduces the failure with the actual packaged
externals; the helper now uses the existing fs binding. The original candidate hash above is not
an accepted build. Corrected full 19-patch staging passed with post-repack probes, byte-identical
reapplication, signature/seal and native preservation. Corrected candidate ASAR SHA-256:
`7a6825ad28fe2a8d8e66287bcb36c5fd733aaf2f9676f9b573f90a44a8ccea1f`.
Only the native instruction helper JavaScript differs from the failed installed candidate.

Corrected supervised adoption reached renderer readiness without rescue and returned to the real
continuing chat. Installed ASAR matches the corrected candidate, with valid signature/seal.
The first-run state and native default snapshot were generated successfully; no override existed
at launch. The override was then created from the generated default with a narrow instruction
change. Ordinary messages in an existing loaded chat did not deliver the replacement block.
Inspection of the packaged resume path found an idle-thread reuse branch that omits fresh
developer instructions; a refreshed default snapshot alone does not establish delivery.

The operator subsequently confirmed that a full app quit/relaunch and reopening the same
continuing chat delivered the intended guidance. This qualifies cold-resume custom instruction
delivery, not hot reload into loaded sessions. No replacement chat, history surgery or scheduler
action was needed. A visible changed-default popup remains covered by isolated tests, not a live
observation. Messaging/browser owners are unchanged and retain the preceding receipt's evidence.

## TMTK 0.2.29 — build 29803 live qualification

The official ARM64 appcast offers Desktop `26.1117.41037` / build `29803`, published
November 20 at 22:47:19 UTC. Full ZIP: `724006681` bytes, SHA-256
`bc0a42d01a9bdede1c1c2b876151a818560d6b1eaf1f45ae402d3d2229c34220`.
Sparkle Ed25519, vendor deep signature, ASAR seal and notarization staple passed. Pristine ASAR:
`b9e516de7c5ef608bf83a6313c815f5a7ef8819e4f08aef04c69744ecfc59cf8`.

The bundled CLI `0.171.0-alpha.13` is byte-identical to 29513, SHA-256
`3b6d00deea5fabc50ad34be1872b8e4ead1638d23c68fabb7837edc07f0cf1e0`.
The actual packaged delegation sender/version gate passes for send/create. Retention remains
stock-owned under the preceding receipt's exact-source proof; no Rust build or local CLI repair
was repeated. The optional Computer Use helper has the same normalized stock image
`42d72ddbe3d1b9fa46e1d15f282ffbd1d109f9624249c9f0ac0bc232c012d0ac`.
Its exact instruction repair and designated-signing contract are unchanged.

The main loader now binds module 17408. The shared chat module splits into qGHI, CrhD and toTV;
the common transcript's bindings and one lazy tool copy's bus alias also change. Exact profiles
follow those owners without broadening matching. Five classifier/tool copies, both dispatchers,
actual packaged exports, task-label hydration, receipt persistence, reasoning/manual-collapse
policy and the pre-deferral TinRelay history wrapper pass composed probes. Native output deferral,
activity-key source ownership and non-following receipt entries retain the accepted behavior.

Complete signed 18-patch staging passed: composed and post-repack probes, byte-identical
reapplication, native payload/executable preservation, signature and ASAR seal. Candidate ASAR:
`974fe0e75e59a94ffc8c4b79ce0695c4bcbd13c7c185d87d4862158cdc554bbb`.
The default 17-patch stage also passed before its candidate was replaced by the local 18-patch
variant. Four patched startup Owl cache entries were removed; 26 untouched entries and blobs
remain byte-identical. The stock CLI executable is preserved. The helper preview performs only
codesign inspection and confirms the existing certificate-based designated requirement; it
cannot reset privacy grants. An isolated browser using this package's native CSS passed footer
dark/light colors, transparent edge, native stop geometry, solid tail, focus surface, unconfigured
rooms and composer isolation.

`npm run check` and `npm test` passed, including Windows package and Linux adoption fixtures.
Production DEB/RPM staging fixtures were platform-skipped. No guest qualification was attempted.
Mike authorized supervised adoption. The supervisor reached renderer readiness without rescue
and removed its transaction-only rollback payload. The real chat is usable. Installed Desktop
29803 matches the qualified candidate ASAR above, with valid deep signature and seal. A fresh
task message reached Vera, her BUILD29803-ACK returned, and wait reported turnCompleted with
no error. A fresh TinRelay self-send was accepted, independently reported routed, and returned
to this chat. Read-only inspection of the actual mounted chat found both matching outgoing and
incoming cards rendered in the viewport. No forced compaction was attempted. Browser/native
actions were not repeated for this package; unchanged helper ownership retains the preceding
receipt's bounded evidence. No privacy reset or new signing identity was selected.
The adopted loose candidate was removed; one official ZIP, installed app and compact receipts remain.

## TMTK 0.2.28 — build 29513 accepted

On November 20 the newest official ARM64 appcast item was Desktop `26.1117.31558` / build
`29513`, published at 01:45:31 UTC. Full ZIP: `723988688` bytes, SHA-256
`2e6927203a93e4e5238ff0411d11fd6ed23cb97a0e6b03b10e403f30d02e2d37`.
Sparkle Ed25519, vendor signature, ASAR seal and notarization staple passed. Pristine ASAR:
`97f9f40a31a1512cca57c0e06fedc568642a8f84a10abc637d96ffeca3f5e6ac`.

The bundled CLI is `0.171.0-alpha.13`, exact upstream
`581161ab41e643d942e1e1b5f561034060bf18e3`. Its unchanged executable SHA-256 is
`3b6d00deea5fabc50ad34be1872b8e4ead1638d23c68fabb7837edc07f0cf1e0`.
The actual packaged sender (`KBsB.on`) now marks send/create outputs `retain: true` after the
native version-capability check. The matching core feature is stable/default-on, also confirmed
by the bundled binary's feature listing. Both exact-source stock tests passed: marked delegation
stays after initial context in a fresh window and survives remote-v2 compaction. Two passed,
3071 filtered out; only test source was added. Cargo.lock changes were limited to 174 own-workspace
version pairs. Rust 1.99.1, LTO-off test compilation passed; no repaired CLI was built or selected.
The prior compaction source/integration patch is dormant for this macOS target and retained as an
inactive reference. This is not a general unmarked-output or consumed-input replay guarantee.

Exact renderer profiles cover five lazy tool/classifier copies, both keyboard dispatchers, actual
packaged imports and the common transcript owner shared by native and MCP turns. Receipt and
TinRelay entries cannot take latest-turn scroll ownership. The current composer footer retains
its room token. An isolated browser using this package's footer CSS passed dark/light colors,
transparent edge, native stop geometry, solid tail, focus surface, unconfigured chats and composer
isolation.

This package introduces 30 optional Owl CommonJS bytecode-cache entries. Their manifest digests
match cache blobs, not source text. Static inspection of the native lookup identifies a cache-miss
path. Staging removes only the four entries/files corresponding to patched startup sources;
the remaining 26 are verified byte-identical after repacking. A signed-stage regression first
failed with stale bytecode retained, then passed after invalidation. Subsequent supervised startup passed; static probes alone do not establish renderer usability.

Computer Use normalized stock image:
`42d72ddbe3d1b9fa46e1d15f282ffbd1d109f9624249c9f0ac0bc232c012d0ac`;
repaired image: `9bc007422c0df270861eda24321a0d8131e204f93226d825081d724dc43427f5`.
Parent gate `0x1807b4`, same-team requirement `0xde7178`, developer-team `0xde70e8`.
Private-socket proof: stock rejects vendor Node, repaired answers IPC-v5 ping, unsigned Python
remains rejected. Candidate and existing helper designated signing requirements match under the
persistent local signer. The preview performs codesign inspection only; no privacy reset occurred.

Complete signed 18-patch staging passed, including post-repack probes, byte-identical second
application, native payload and executable-mode preservation, signature and ASAR seal.
Initial candidate ASAR SHA-256:
`cd8030724673ad6b7675eb9aef7362bb147479f30826e6f3bd88e2cc4714bd2b`.
`npm run check`, `npm test`, Windows package fixtures and Linux adoption fixtures passed;
production DEB/RPM staging fixtures were platform-skipped. The default macOS example has 17
patches; this receipt includes the optional Computer Use repair as the eighteenth.

Mike then authorized supervised adoption. The installed build is now `29513`, with valid
signature/seal and an ASAR exactly matching the qualified candidate. This actual chat is usable.
A task message through the current Codex app MCP tools reached its recipient, the requested ACK
returned, and wait reported `turnCompleted` with no error. The older dynamic app-tool alias reports
it is unavailable and redirects callers to the MCP server; its failed call did not submit a message.
A TinRelay self-send was accepted, independently inspected as routed, and returned to the actual
chat. These are transport checks, not a controlled live compaction test. At that point the current
Chrome/Computer Use checks had not yet run; their final results appear below.

Mike then reported that only the incoming TinRelay card appeared. The outgoing observer event
exists, but the source-turn presentation anchor was not established. The build-29513 exec wrapper
had stale `t$`/`e1` references instead of the current `tF`/`e0` bindings, and omitted native disclosure
scope. A probe evaluating the actual packaged props expression reproduced `ReferenceError: t$ is
not defined`. Preserving the native hide-command, activity-key and disclosure inputs made the
probe pass. This corrects the profile without changing transport, lookup, persistence or scroll
policy. The corrected complete signed 18-patch stage and post-repack probes passed; corrected
candidate ASAR SHA-256:
`3145c6fdbf455a608bc7e2e3e79e8f97ff02b46f06c55b7d7c39d2f2a8e6f2ce`.
That variable-binding correction was adopted through the supervisor. Its fresh self-send again
returned, but the outgoing card and source-turn anchor were absent. Read-only inspection of the
mounted renderer found 137 bytes of acceptance output at `fw8Z.C`/`fw8Z.A`, while downstream
`z9Cz.ak` received an empty deferred-output shell and no direct turn ID. The native activity key
still contained the correct conversation and turn. The binding-only fix was insufficient.

The final correction wraps the original history item before native output deferral, derives source
ownership from that native activity key, and leaves the deferral, command props and scroll policy
intact. A probe executing the actual history wrapper with the observed input shape fails on the
installed artifact and passes on this correction. Complete signed 18-patch staging, post-repack
probes, reapply identity, native preservation, signature and seal passed. Final staged candidate ASAR:
`1378768737230d73136b8a7defeca2c478a70c71b5129fe83a38b50b065e44ab`.
Mike authorized another supervised restart. The installed ASAR now matches the final `137876...`
candidate, with valid signature and seal. A fresh TinRelay self-send was accepted, independently
reported routed, and returned to this actual chat. Its source-turn anchor exists. Read-only
inspection also finds the matching outgoing card rendered in the current viewport. Mike confirmed
that it works and authorized the source checkpoint and push.

Final live browser/native checks passed on this installed build: dedicated Chrome control created
a temporary public example-page tab, navigated/read it and closed it. Native Computer Use retrieved
the canonical Codex app's accessibility state. No new permission flow or privacy reset was needed.
The canonical app was addressed by full path because the still-present staged candidate shared its
bundle identifier. Pixel capture and input were not exercised. The accepted loose candidate was
then removed; the installed app, one official ZIP and compact receipts remain.

## 1. Prove the complete candidate statically

```sh
TMTK_ROOT="$(pwd -P)"
npm install
npm run check
npm test
node bin/toolkit.mjs inspect "$SOURCE_APP"
node bin/toolkit.mjs stage-macos "$SOURCE_APP" "$CANDIDATE_APP" --config "$CONFIG"
```

The stage must start from a pristine signed vendor bundle, apply every configured patch together,
run every patch probe before and after packing, preserve native payloads and modes, pass a second
application without changing bytes, verify the ASAR seal and signature, and leave the source
untouched. If the fleet includes a rebuilt Codex binary, the receipt must also contain the exact
upstream source commit, patch state, focused Rust tests, release build command, executable hash, and
same-version integration proof.

Adoption into canonical `/Applications/ChatGPT.app` remains an explicit operator action. The
supervisor captures the currently working canonical app before adopting a candidate; do not call a
staged candidate live-qualified before supervised adoption and the remaining phases.

## 2. Qualify supervisor capability when its contract changes

This is a separate capability qualification, not a required destructive exercise for every new
patchset. Re-run it when any of these inputs changes materially:

- supervisor, rescue-runner, stop-hook, handoff, process-quiescence, or platform-adapter code;
- the patched renderer-readiness publication seam;
- the bundled Codex CLI's resume, model-selection, hook, rollout-completion, or state-database
  behavior; or
- the operating-system or terminal lifecycle being claimed as qualified.

A different selection of unrelated presentation or policy patches does not invalidate an existing
supervisor capability receipt. A new Desktop build requires inspection of the readiness seam and
bundled CLI; repeat this section when either relevant boundary changed or cannot be shown
equivalent. Record the capability receipt independently from the patchset receipt.

<!--
This phase is intentionally not an executable acceptance test. A process launched from Codex
inherits CODEX_THREAD_ID and CODEX_SESSION_ID, and those values take precedence over
RESCUE-AGENT.json. An earlier automated fixture resumed the live qualifying task as a second writer
and caused a duplicate-ordinal rollout incident. Do not recreate that automation.
-->

At a witnessed qualification seam, manually prepare two controlled broken forms of the fully
patched candidate. Begin with a verified, working canonical app so the supervisor can capture the
real pre-adoption rollback:

1. **Blank renderer:** fail before the stock React recovery surface can render. Electron may open a
   window and the App Server may initialize, but the healthy route tree never emits readiness and
   no useful recovery page appears.
2. **Living Oops renderer:** throw inside the part of the mounted React tree covered by Codex's stock
   top-level error boundary. Codex must remain alive while visibly showing its stock **ChatGPT hit a
   snag** recovery page.

For each fixture, rebuild the ASAR seal, sign it, inspect it, and record its exact hash and failure
seam. Do not replace or launch it during preparation. The supervisor must perform the real canonical
adoption during each phase; a parallel or isolated launch does not qualify recovery of the
canonical application. A fixture that produces the wrong visible state does not count for the
other case.

Prepare and verify both fixtures before installing either one. Record the ordered phase queue and a
distinct token for each phase in the qualification receipt:

```text
blank renderer -> agent repair -> living Oops x3 -> known-working restore -> healthy launch
```

Before installing the first fixture, show the person the prepared fixture and restoration hashes,
the ordered phase queue, and the actions they will need to perform, then ask once whether to begin.
That authorization covers both controlled fixture adoptions, the blank-renderer repair, three
deliberately exhausted living-Oops repair turns, the supervisor's known-working restore, and the
final healthy launch. When Desktop returns healthy after the blank-renderer rescue, the qualifying
agent reads the receipt and arms the living-Oops phase without asking the person to start it. After
the known-working restore returns, the agent completes the final healthy launch. Stop only for a
failed assertion, unexpected state, or an explicit pause. This is sequential agent-run
qualification across real task continuations, not one automation process: do not automate
supervisor launch or task resume into a competing writer.

For the blank-renderer phase, start the supervisor from the originating Desktop task with the
broken fixture as its candidate. Give the automatic repair turn the exact healthy staged source it
must restore and verify:

```sh
bin/tmtk-restart --candidate "$BLANK_FIXTURE" \
  --prompt "CONTROLLED BLANK QUALIFICATION TOKEN. Restore /Applications/ChatGPT.app directly from $CANDIDATE_APP, verify its signature and ASAR integrity, then finish the turn." \
  /Applications/ChatGPT.app
```

The command must return immediately after arming the detached supervisor and tell the invoking
agent not to poll or wait. The agent finishes its response while a blocking macOS dialog offers
**Don't Restart** and **Relaunch Codex**. On the first run, click **Don't Restart** and verify that
the canonical app remains open, the unused rollback copy is removed, and the recorded phase becomes
`cancelled`; this dialog behavior does not need to be repeated. Arm the same phase again, wait for
the agent's response to finish, and click **Relaunch Codex**. The supervisor must quit the current
app, install and verify the blank fixture itself, and only then launch it.

After the repaired candidate returns healthy, arm the living-Oops phase. This phase deliberately
exhausts the repair ladder so the rollback choice itself is exercised. The qualification prompt
must make that boundary unmistakable to each resumed turn: the correct action is to inspect the
current evidence, verify that the exact controlled fixture remains installed, leave it unchanged,
and finish the turn. Use the living-Oops fixture as the candidate:

```sh
bin/tmtk-restart --candidate "$OOPS_FIXTURE" \
  --prompt "CONTROLLED LIVING-OOPS QUALIFICATION TOKEN. This phase deliberately exercises all three failed repair-and-relaunch attempts. Inspect the evidence, verify that /Applications/ChatGPT.app still matches the recorded Oops fixture, do not repair or replace it during these three attempts, and finish the turn." \
  /Applications/ChatGPT.app
```

After **Relaunch Codex**, the supervisor must capture the healthy canonical app, adopt the Oops
fixture, and launch it. Close the visible Oops application with Command-Q after each launch. Each
exit must open a new owned rescue Terminal for the next numbered attempt; each turn must preserve
the fixture, complete durably, close its Terminal surface, and relaunch without overlap. After the
third failed relaunch, the next rescue Terminal must show the native toolkit choice:

```text
Codex could not be repaired after three attempts.

Restore the last known-working version, or open a terminal line to continue troubleshooting with the agent.
```

Choose **Restore Known-Working**. The supervisor must verify and reinstall the exact app it captured
before adopting the Oops fixture, close the rescue Terminal through the same strict handoff, and
return to healthy Desktop. Record the restored version, build, ASAR hash, signature and integrity,
plus whether readiness came from the real renderer marker or the documented ten-second
known-working fallback. The Oops phase fails if the fallback choice appears before three completed
attempts, if the fixture changes during those attempts, if **Open Terminal Line with Agent** is
selected, or if restoration does not return a usable canonical application.

For the blank fixture, verify that a real application window opens without the stock recovery page
and without renderer readiness, then focus it and quit it with Command-Q. For the living-Oops
fixture, verify that the application remains alive on the stock **ChatGPT hit a snag** recovery
page, then focus it and quit it with Command-Q. In both cases, the process exit—not a timeout—must
open a visible Terminal, announce automatic repair
attempt 1 of 3, say no input is needed, and open the normal colored interactive interface of the
real bundled Codex CLI in the exact originating task and catalogued project directory with the
unique prompt and diagnostic paths already submitted. The person watches but does not type. The
CLI must report the same model and reasoning effort that were recorded for
the task when the supervisor was armed; any mismatch warning fails the phase. Before that resume,
the exact `com.openai.codex` application at the target executable path and the exact invoking CLI
PID recorded from the supervisor's own parent chain must be gone, and the five databases required
by Codex's state runtime must accept a write reservation. Unrelated CLIs, browser extensions, other
app copies, crashpad, renderer, and other helpers must not be classified by name or block recovery.
The supervisor-owned rescue CLI is tracked separately by its exact launched PID. Inherited Codex
task-identity variables must not be allowed to override the task ID frozen when the supervisor was
armed. In the blank phase, the turn must restore and verify the healthy candidate. In the Oops
phase, it must preserve and verify the controlled broken fixture as instructed. Its
invocation-scoped Stop hook must write
a receipt for the exact task and turn, and the supervisor must wait for the matching durable
`task_complete` rollout event before closing the TUI. It must then close its dedicated rescue
Terminal window, quit Terminal when TMTK launched that application, and prove both the CLI process
and owned terminal surface are gone before launching the canonical Desktop application. The new
Desktop must receive real renderer readiness and return the person to the working task without
Terminal input. At no point may the same task be live in both the rescue CLI and Desktop. The
fake-CLI plumbing probe is useful coverage but cannot substitute for this phase.

An Oops page in the blank case, a blank window or process exit in the living-Oops case, wrong task,
wrong directory, wrong model or reasoning effort, missing prompt, wrong or absent Stop receipt,
absent matching durable completion, overlapping main or Codex-writer process, fake CLI,
user-operated repair, parallel application, absent healthy relaunch, owned rescue Terminal surface
left open, or timeout-only rescue fails this phase. Passing either controlled failure does not
substitute for the other.

## 3. Prove this patchset's healthy path

From that same task, run:

```sh
bin/tmtk-restart --candidate "$CANDIDATE_APP" /Applications/ChatGPT.app
```

Wait for the invoking response to finish, then click **Relaunch Codex** in the confirmation dialog.
After Codex returns, require `node "$TMTK_ROOT/bin/did-codex-launch.mjs"` to report `launched: true`,
`phase: ready`, the exact current version/build, and the same task ID, directory, model, and
reasoning effort. Confirm that no rescue Terminal opened. A freshly signed app may wait at a
Keychain prompt; entering the prompt and then reaching renderer readiness is a pass. Any rescue
activation means this patchset failed the healthy-launch gate, even if the supervisor successfully
repairs or restores the application.

## 4. Exercise every selected patch

The qualifying agent reads the exact `enabledPatches` array, works through the corresponding rows
below, and preserves concrete outputs or task references in the receipt. These are intentionally a
mixture of agent-run probes, real inter-task behavior, visual inspection, and person-observed UI.
They are not flattened into one CLI command because the user-facing behaviors need judgment in the
real application.

The qualifying agent owns every observation it can make through the live Codex UI, accessibility
state, screenshots, task tools, files, processes, and logs. That includes reading the macOS menu,
seeing identity chips and selected-room colors, finding and exercising the sidebar disclosure,
opening task links, and inspecting message cards. Do not ask the person to certify those facts just
because they are visual.

Involve the person only when macOS requires a human action, automation would invalidate the test,
the relevant surface is unavailable to the agent, or the remaining question is genuinely
subjective. The agent completes all other setup and inspection first, then batches only those
unresolved questions as one stable numbered list. The person may answer compactly—for example,
`yyny` means yes, yes, no, yes in that exact order. The agent expands the string into the receipt
and names each failed check. Missing answers are not yes. Rows for unselected dormant patches are
marked `not selected`, never passed.

| Patch | Agent-run evidence and setup | Pass condition, including any question for the person |
| --- | --- | --- |
| Cross-task attribution | Send from a named task and receive in another real task; inspect source metadata and open its link. | The real sender name, shortening, link, and optional palette color are correct; unknown metadata remains explicitly unknown. |
| Runtime JSON reload | Make one reversible valid palette save and one invalid save outside Codex, observe, then restore; repeat for attention policy when selected. | Ask whether valid saves applied without restart and invalid saves preserved the last-good behavior. |
| Task visual palette | Inspect configured tasks in a project, Recents or View Activity, and one selected room in both themes. Capture the relevant UI state. | The agent verifies that identity chips exist, are close and aligned, project task names retain stock alignment, and selected accents and sigils appear. Ask the person only for unresolved subjective readability or color-balance judgment. |
| Reasoning retention | Complete a reasoned turn in an opted-in task, send the next turn, then manually collapse and expand it. | Ask whether reasoning remained open across the next turn and manual control still worked. |
| Model identity guard | Pin a disposable exact task, select the wrong model or effort, test session override, then restore the expected setting. | Ask whether `BAD MODEL` flashed, the composer named the expected setting and blocked input, Command-click overrode only the session, and restoration cleared it. |
| macOS menu title | Inspect the leading application menu directly. | The agent records that it says `Codex`; no person confirmation is normally needed. |
| Standalone-output compaction | Record exact upstream source commit and patch state; run focused Rust tests; verify the release executable hash, version, package copy, and source issue reproducer. Exercise a real delegated turn at a compaction boundary when the current qualification can safely induce one. | The current external instruction survives with external provenance and completed historical work does not become authoritative. Do not claim adjacent replay cases that were not tested. |
| Task attention policy | Temporarily mute one exact test task, complete it normally, restore the policy, and separately observe a failure or input-needed state. | Ask whether only the configured ordinary completion stayed quiet while output and exceptional states remained visible. |
| Terminal toggle | Use the configured stock terminal shortcut from the chat composer and from the focused terminal editor. | The agent verifies that it opens from chat and closes from the terminal using the same shortcut; ask the person only if the agent cannot generate or observe the configured key event. |
| Outgoing-message receipt | Send a real cross-task message, inspect recipient, link and body, restart, and paginate away and back. | The agent verifies correctness, ordering, links, restart reconstruction, and pagination survival. Ask only for subjective compactness if it remains uncertain. |
| Wait-thread roster | Wait on at least three real tasks including two named tasks; inspect live and collapsed states; click a known target. | The agent verifies spacing, names, colors, hand cursors, links, and unknown-ID fallback in both states; no person confirmation is normally needed. |
| Tinrelay presentation | Send and receive real messages with Markdown, a fence, and `Show More`; inspect both themes, watch a full wake cycle, restart, and paginate. | The agent verifies text, controls, routes, chronology, reconstruction, animation continuity, and opposite origins. Ask the person only for subjective crispness, visual balance, or motion comfort. |
| Native app-tools peer authorization | From the signed candidate, use native task tools to send, read, and wait on another local task; retain the accepted results. | Real packaged-peer calls succeed. Static authorization probes must still reject unrelated, unsigned, wrong-identity, and non-immediate processes. |
| Codex observability | Run `tmtk-observe list`, capture a short CPU profile and timeline trace from the active renderer while interacting with a real task, then run one read-only CDP command. | Target metadata is current, both output files open in Chrome DevTools, the interaction appears in the captures, and every capture detaches without leaving profiling active. |
| Renderer patch registry | Inspect the packed registry bootstrap and run its composition probe after all selected publishers/consumers. | Exactly one registry exists, known optional capabilities are callable, and cross-task/wait/Tinrelay surfaces above compose without requiring one another. |
| Safe-start readiness | Complete the healthy case in section 3. Re-run section 2 only when its boundary is repaired and deliberately qualified. | This exact patchset writes readiness through LaunchServices without prompting for Terminal Computer Use or network privacy access. Renderer readiness alone does not establish that a real chat is usable; verify both gates. |
| Computer Use self-target restoration | Record the exact `ComputerUseAllowForbiddenTargets` preference value, bind Computer Use to Codex, and make one harmless read-only accessibility observation. | The preference restores only the Codex target policy. Record whether the separate service authorization repair is selected; neither result substitutes for this self-target observation or for macOS consent. |
| Renderer turn window | Run its bounded-turn probe against the packed candidate, then switch into a long-lived real task that previously stalled. | The mounted UI projection keeps only the newest 200 complete turns, transport pagination and transcript export remain intact, and task switching no longer stalls. |

## 5. Close the receipt

The macOS **patchset receipt** is green only when all of these are present for the same
version/build and patch fleet:

- pristine-source inspection and complete static-stage JSON;
- repository syntax and test results;
- source-patch and rebuilt-binary evidence when selected;
- healthy renderer-ready restart evidence with no supervisor activation;
- the current supervisor capability receipt and the comparison showing that none of its named
  invalidating inputs changed, or a newly completed capability receipt when they did;
- the per-patch evidence matrix, with every selected row recorded as a current pass or as
  `carried-equivalent` with its earlier evidence and the current equivalence basis;
- the exact numbered human checklist and an all-`y` expanded answer record for every current human
  check the matrix requires;
- any platform-specific residual risk or intentionally unrun check.

The separate **supervisor capability receipt** is green only when it contains:

- exact toolkit revision, macOS version, terminal adapter, Desktop version/build, readiness seam,
  and bundled Codex CLI version and hash;
- separate real blank-renderer and living-React-Oops evidence;
- for each failure, process exit, visible Terminal, real bundled CLI, exact task/project/model
  resume, bounded automatic repair, durable turn completion, strict no-overlap handoff, owned
  Terminal closure, and healthy Desktop restoration; and
- a healthy supervised launch that does not enter rescue.

One observed healthy restart may be referenced by both receipts when every recorded input matches,
but the conclusions remain distinct: the patchset did not fail, and the supervisor can recover when
Desktop does fail.

Qualification applies only to the recorded macOS architecture, version, build, toolkit commit,
source-patch commit, configuration shape, and selected fleet. Do not generalize it to Windows,
Linux, another Codex build, or a different patch selection.

After recording the accepted receipt, close the bench: delete the staged candidate and unpacked
source, remove superseded release directories, and keep at most one pristine vendor ZIP. Retain a
controlled failure fixture only while the supervisor boundary still needs it; qualification evidence
belongs in the receipt, not in an indefinitely growing collection of application bundles.
