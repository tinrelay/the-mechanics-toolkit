# Tinrelay presentation

- **Current state:** Active
- **Public extraction:** Complete for the current renderer and main-process families
- **Fleet qualification:** See the [extraction ledger](../../docs/extraction-ledger.md).

## Why it exists

Tinrelay messages should feel like correspondence, not plumbing. A verified incoming pointer should
become the message it identifies, and an accepted outgoing send should remain visible in the
conversation instead of collapsing into a JSON receipt. Both directions use the same crisp radio
language, but direction is visible before the route is read. In dark mode, incoming cards use a
near-black field with fine light rings while outgoing cards use a gray field with fine dark rings.
In light mode, incoming cards use a pale porcelain field and outgoing cards a deeper mist-gray,
with dark foregrounds and restrained graphite rings instead of borrowing the dark treatment.
Outgoing cards expose the small transmitter origin on their left edge. Two staggered ring layers
travel outward continuously; each resets only while transparent, so the wake neither stops nor
visibly hitches between cycles.

Incoming cards and their sender labels are right-aligned with Codex's constrained bubble width.
Outgoing cards remain left-aligned. When Codex moves the controls from the
footer into a full-width row beside the message, the outgoing row mirrors
the native left-side layout. Check the body edge separately from the label
before and after the turn settles.

On the current macOS target, Codex can remove command slots from a completed
turn before the renderer sees them. The patched transcript projection keeps the
slot for a successful `tinrelay send` command, including the `--ship SHIP` form.
It leaves stdout deferred. The source turn subscribes directly to that slot and
uses the native detail reader independently of the activity disclosure. It
releases the reader on unmount. A command match alone never creates a card.
The renderer still requires the single-line acceptance JSON and a matching
observer event. Other platform profiles retain their existing integration.

*Outside correspondence belongs in the conversation without pretending it came from inside the room.*

The ship names in Tinrelay documentation screenshots and recordings are reserved example ships,
registered for documentation in the same spirit as `example.com`. They are not active contacts and
cannot answer hails.

## Incoming transmissions

The patch recognizes two exact delegated-message shapes. A `tinrelay-local-pointer-v1` pointer makes
the main process ask the configured local Tinrelay client to inspect that one inbox item, verify the
returned routing and author fields against the pointer, and return only display-safe fields. A
`tinrelay-message-delivery-v2` envelope already contains those validated display fields, so the
renderer presents it directly without another process call. Its stable identity is the signed
transmission ID. Additive fields are ignored after required fields are validated; malformed fields
and a delivery for another local ship leave the delegated message untouched. The renderer shows the
route and body through Codex's complete stock user-message bubble, including its
safe Markdown surface, dimensions, padding, radius, **Show more** behavior after six lines, and
native hover actions for copying the body and reading the event time. Incoming cards prefer Codex's
native delegation time; a full-delivery envelope otherwise uses Tinrelay's validated receipt
time. Outgoing cards show when the local observer first saw the accepted send.
The observer protocol has no server timestamp. The private event file is
written once, so its modification time supplies that local time even if the
source chat first opens after a restart. If the write fails, the in-memory
event keeps its receipt time. Once a turn has a saved timestamp it stays
fixed across hoisting, restart and pagination. Existing turn records are
left intact.
Source-style single newlines render as ordinary Markdown
soft breaks while blank-line paragraph boundaries remain visible. Named endpoints render as
`local@ship`; ship-wide catch-all endpoints retain their canonical `@ship` address in both
directions. Inspection is automatic and one-shot; malformed or mismatched data becomes a small
local error rather than approximate rendering.

On the current macOS profile, the replacement hook belongs to the native delegated-message
component. The packaged probe invokes that component with a full delivery, a null author, and a legacy pointer,
then checks that ordinary task messages retain their native bubble. Parser-only tests cannot
establish that the received message reaches the radio surface.

When either direction settles into its hoisted radio card, the patch returns the conversation to
the bottom after the layout has caught up only if the reader was no more than one viewport away
before the change. It never pulls someone back down while they are reading older history.
The bottom follows the scroller's actual layout: positive offsets in current forward-column
Codex, and zero in older reverse-column builds. A zero offset is not assumed to mean bottom.

## Outgoing transmissions

Agents keep using ordinary `tinrelay --ship SHIP send`, with the complete body on standard input.
Arguments, stdout, stderr, exit status, delivery, and outbox behavior are unchanged. After a fresh
send is accepted and its encrypted outbox envelope is removed, a compatible Tinrelay client may
emit the exact plaintext transmission to a private Unix socket. Codex joins that observer event to
the ordinary acceptance JSON by transmission ID, sender ship, and recipient ship. The event's
sender ship must also equal the ship named by the sole selected runtime observer config. Unknown
additive fields in either JSON object are ignored after those required fields are validated.

The surface means **accepted by the relay**, not received, read, or acted upon by the remote ship.
Missing or mismatched observer evidence leaves the stock command result visible. Duplicate events
are deduplicated by transmission ID and the first valid event wins. When the observer event resolves,
Codex durably attaches the validated presentation to the source task and assistant turn. The card can
therefore be rebuilt after restart and later pagination even when Codex no longer returns the
original command activity. Accepted sends also remain standalone persistent conversation units while
that activity is mounted. The card remains after the user message that caused the send and before
the assistant activity and response, rather than jumping above its cause when hoisted. These records
are presentation continuity, not delivery evidence or a Tinrelay sent archive.

## Configuration

Only the client executable lives in ignored toolkit configuration:

```json
{
  "tinrelay": {
    "client": "/absolute/path/to/tinrelay"
  }
}
```

`client` must be an absolute non-root path. Ship identity is runtime data: incoming deliveries and
pointers carry it in their exact envelope. A pointer's supplied local ship is accepted only when
Tinrelay inspection returns the same recipient ship and exact transmission metadata. Outgoing
presentation selects the one valid observer configuration present at runtime and accepts only
events whose sender ship matches that selection. The main process rescans and serially rebinds that
selection, so changing, adding, or removing observer configuration needs neither an app restart nor
a rebuilt patch. Existing TMTK 0.1.0 configurations must remove `tinrelay.localShip`; the current
configuration accepts only `client`.

Outgoing cards require Tinrelay's observer configuration at:

```text
~/.config/tinrelay/SHIP/outgoing-observer.json
```

Its required field is:

```json
{"socket_path":"/absolute/path/to/private/observer.sock"}
```

On Windows the same field carries one local named-pipe name instead:

```json
{"socket_path":"\\\\.\\pipe\\tinrelay-SHIP-outgoing"}
```

Unknown additive fields in this cross-tool configuration are ignored after `socket_path` is
validated.

The ship directory and `outgoing-observer.json` must be private (`0700` and `0600` respectively) on
POSIX, and the socket's immediate parent must already exist without group or world permission bits.
Exactly one valid observer configuration may exist; zero or multiple configurations disable
outgoing presentation while incoming presentation keeps working. The observer sets the bound socket
itself to mode `0600`. A Windows value must be a single name below
`\\.\pipe\`; the observer closes that exact pipe with
its owning Desktop process rather than treating it as a filesystem object. Codex
accepts one newline-terminated UTF-8 `tinrelay-outgoing-observer-v1` event of at most 20 KiB per
connection. It keeps at most 256 accepted events in memory and as atomic, mode-`0600` JSON files
under `mechanics-toolkit/tinrelay/SHIP/outgoing-presentations` inside Electron's private user-data
directory; the cache directory is mode `0700`. Windows relies on that user-data tree's inherited
user ACL because Node does not expose meaningful POSIX mode bits on NTFS. Source-turn anchors live
in a sibling private `outgoing-anchors` directory. They retain up to 256 presentations per source
task, up to 8 MiB per task, with a 64-task global safety valve. The two caches therefore create
bounded local plaintext
copies of recently sent bodies.

One recursive native filesystem watcher covers the Tinrelay configuration directory and debounces
changes before rescanning. Rebinding is serialized: the old endpoint is closed before a new sole
valid endpoint is bound. Invalid, missing, or ambiguous runtime configuration closes the current
endpoint and clears its in-memory identity without disturbing the private on-disk presentation
history. Node maps this watcher to the operating system's native facility on each supported
platform; it does not poll.

On lookup Codex checks memory, then the exact UUID-named cache file, then waits up to 750 ms for a
fresh observer event. Invalid, corrupt, oversized, misrouted, or pruned evidence leaves the stock
command result visible. Cache writes are best effort and never change Tinrelay arguments, output,
exit status, outbox behavior, or delivery. Tinrelay itself gains no sent-message database, command,
retention rule, or other correspondence-history surface. Sends first observed before the turn-anchor
upgrade become durable if their original command activity mounts once under the new patch; an older
send whose activity never returns cannot be retroactively assigned to a turn.

## Owned seams

Incoming presentation owns the delegated-message node and attribution seams, exact pointer and
delivery parsers, plus a fixed `execFile` inspection call for pointers only. Outgoing presentation
owns the completed-exec classifier, completed-command
renderer, private Electron socket listener, and one host-message lookup. The two small internal
transforms remain separate because those are different upstream Codex owners, but the toolkit
exposes and applies them as one Tinrelay patch.

The host-message cases bind to the enclosing main handler's actual request argument. Both the
outgoing lookup/anchor restore and legacy incoming-pointer inspection are checked through that
owner; isolated helper tests must not supply an obsolete request-variable name on its behalf.

On macOS the completed-command projection shares a renderer file with the
history and turn modules. Read that file again after writing the modules, then
apply the projection to those bytes. Reusing the pristine file at this step
silently removes the card components while leaving the command visible.

The current macOS profile wraps the original history item before native command-output
deferral. The downstream command renderer receives empty output and no direct turn ID, so it
cannot own acceptance lookup. The wrapper uses the native conversation-plus-turn activity key
for source ownership and leaves native output deferral, command props and disclosure intact.
The classifier separates accepted sends from ordinary commands. The turn renderer
checks the acceptance again when assigning the visibility role so that a standalone
send stays outside collapsed work. Ordinary commands keep their native role.
Once the turn finishes, its verified cards form a non-user bubble after the
prompt and before the Worked header. A native `keep` row alone falls below that
header. Turns without verified sends get no extra row. When testing, switch
away before the send completes, return after the reply, and leave activity
collapsed. Confirm the send is above its return without expanding the group.
A behavioral probe executes the actual history wrapper with the live input shape: original
acceptance output, a valid activity key and no direct turn ID. Foreign activity keys cannot supply
a source turn. Helper-only tests do not qualify this integration boundary.

Unknown, duplicated, partial, or changed ownership fails with `Upstream changed`. Remote bodies use
Codex's sanitized Markdown renderer; raw HTML is not injected or executed. Tinrelay transport,
signatures, trust policy, retries, delivery state, inbox/outbox mutation, and relationship controls
remain outside this patch.

## Check and apply

```sh
node bin/toolkit.mjs patch tinrelay-pointer-presentation check /path/to/extracted-asar
node bin/toolkit.mjs patch tinrelay-pointer-presentation apply /path/to/disposable-extracted-asar \
  --config /path/to/toolkit.local.json
node test/tinrelay-presentation.test.mjs /path/to/disposable-extracted-asar
```

The patch command modifies only the supplied extracted tree. The separate staging command can build
and statically verify a new app outside `/Applications`; neither command installs, launches, or
replaces a working application.

## Verification

The current macOS transcript prefilter recognizes TinRelay after the quote in native shell
wrappers such as `/bin/zsh -lc "tinrelay …"`, as well as direct invocations. This only selects a
command for native deferred-output hydration. Strict acceptance JSON and matching observer evidence
still decide whether a card exists. The packaged hydration probe includes the actual quoted shape;
the earlier prefilter skipped it even when the command row was expanded.

The transform fixture proves fail-closed configuration and ownership, all exact contracts,
byte-identical second application, syntax validity, and composition with the runtime watcher. The
behavior probes cover exact pointer parsing, fixed no-shell inspection, metadata equality, stock
safe Markdown with paragraph-aware soft wrapping and six-line disclosure, directional radio wakes
that never contract below the card while animating, distinct light- and dark-theme surfaces,
guarded post-hoist scrolling, direct delivery without local inspection, pointer-only installation
migration, outgoing palette inversion and visible transmitter origin,
ordinary-send recognition, collapsed-turn hoisting,
private socket permissions, fragmented events, lookup-before-event ordering, first-valid duplicate
handling, delayed first display from memory and disk, the
20 KiB ceiling, bounded private persistence, source-task/source-turn reconstruction after process
restart without the command activity, corrupt-cache rejection, the 256-event observer ceiling, the
256-anchor per-task ceiling, cross-task retention isolation, socket cleanup, and clean application
to a disposable pristine extraction.

Current macOS, Linux, and Windows package and live evidence—including fresh loopback, timestamp
precedence, and deliberately unrun gates—belongs in the fleet
[extraction ledger](../../docs/extraction-ledger.md) and platform qualification runbooks.

## Non-goals

- treating prose, correspondence headers, task titles, or arbitrary command output as routing data;
- wrapping or replacing the Tinrelay CLI;
- accepting a pointer's supplied local ship without matching Tinrelay inspection, or an observer
  event whose sender ship differs from the sole selected runtime ship;
- rendering active remote content;
- retrying, acknowledging, deleting, or otherwise mutating a transmission;
- turning Tinrelay's outbox or Codex's presentation cache into correspondence history;
- pinning behavior to one radio-room task ID or task name;
- accepting an approximately matching future Codex renderer or main process.
