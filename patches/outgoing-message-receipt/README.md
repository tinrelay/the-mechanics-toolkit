# Outgoing-message receipt

- **Current state:** Active
- **Public extraction:** Complete for the current renderer family
- **Fleet qualification:** See the [extraction ledger](../../docs/extraction-ledger.md).

## Why it exists

A successful cross-task send should not disappear from the sending conversation. Without a local
receipt, a human has to remember where the message went, reconstruct its first line, or open the
other task to confirm which route was used.
The recipient uses the shared task label: a named role shows its name, while an ordinary task
with project context shows `project/task title`. A new recipient need not appear in the sender's
sidebar: the current renderer subscribes to Codex's live task title and updates the receipt when
that title becomes available. Until then it shows a short task ID without changing the route.

This patch keeps the send activity visible as a compact left-aligned receipt: direction arrow,
current send state, recipient, and the first meaningful line. Hovering opens the complete message
through Codex's stock interactive hover and user-message formatter. Clicking the recipient follows
Codex's stock task route. When the task palette publishes a compatible registry capability, only
the recipient label borrows a contrast-safe light- or dark-theme form of its color; otherwise the
receipt remains neutral. Persistent receipts also use Codex's native assistant action row on hover:
the copy button copies the complete sent prompt, and the timestamp is the time the successful send
was accepted into the private presentation cache.

On the current macOS target, each send has one persistent timeline row as soon as its arguments
are available. Its label follows pending, sent or failed state. The row remains outside collapsed
Thinking/Working activity when the turn settles. Native transcript positions interleave replies
with received requests; a reply follows the request that preceded its call, even when several
requests and sends share one turn. Wall-clock discovery time does not determine placement.

The macOS conversation subscription keeps the exact
`codex_app.send_message_to_thread` slot in the completed transcript. This
preserves the send's position relative to a later acknowledgment. It changes
which items the display keeps, without changing tool availability or delivery.

Codex's lightweight turn projection may omit tools entirely. A narrow native transcript selector
reads only task-message calls and retains their per-item detail readers while the turn is mounted.
It releases those readers on unmount. Native incoming rows retain their source identity for the
ordered merge; ordinary activity and native follow-content/footer ownership are preserved. The
same calls are excluded from collapsible work, so expansion cannot create a second copy. A native
call ID alone never hides an acknowledged saved card. Pagination gaps are tolerated. When a saved
call has no loaded transcript position yet, its temporary fallback is before the final answer;
loading the native positions restores exact ordering. Other platform targets keep their existing
qualified integration.

After the send tool reports success, a bounded private presentation cache records the call ID,
source task and turn, destination, and message text. The assistant-turn renderer reattaches that
receipt after reload or restart, and it remains visible when the surrounding activity group is
collapsed. This is still not a delivery ledger: the card reports the send tool's successful return,
not independent receipt or reading by the destination.


*A successful send leaves a visible local trace instead of disappearing.*

## Owned seam

The transform recognizes one `send_message_to_thread` renderer, its conversation and assistant-turn
owners, the Electron message handler, the stock collapsed-activity persistence classifier and
projection, the current task selector and local/remote task keys, the native interactive diff-hover
owner, the recipient user-message formatter, and the exact stock CSS tokens it uses.

The send renderer, conversation renderer, and Electron main bundle are rewritten. The task store,
message formatter, stylesheet, navigation bridge, and hover component remain stock owners imported
by the receipt. Missing, duplicated, partial, or changed ownership fails with `Upstream changed`.

The main process stores up to 256 single-line JSON records per source task beneath Codex's
`userData` directory in `mechanics-toolkit/task-message-receipts`. Each source task has a hashed,
private bucket, so opening one task reads only its own receipts and a busy task cannot evict another
task's history. Buckets are also limited to 8 MiB and the 64 most recently active source-task
buckets, providing a generous global safety ceiling. Existing flat-cache records migrate lazily on
the first patched launch. Directories are mode `0700`, records are mode `0600`, writes are atomic
and first-call-ID-wins, and invalid, oversized, corrupt, or mismatched records are ignored. Removing
the root directory forgets only these local presentation receipts.

## Check and apply

```sh
node bin/toolkit.mjs patch outgoing-message-receipt check /path/to/extracted-asar
node bin/toolkit.mjs patch outgoing-message-receipt apply /path/to/disposable-extracted-asar
node test/outgoing-message-receipt.test.mjs /path/to/disposable-extracted-asar
```

No configuration is required. Apply the renderer patch registry after this patch if package
descriptors and optional task-palette color are wanted. The patch command modifies only the supplied
extracted tree. The separate staging command can build and statically verify a new app outside
`/Applications`; neither command installs, launches, or replaces a working application.

## Verification

`test/outgoing-message-receipt-transform.test.mjs` constructs a synthetic pristine current-family
renderer and main-process bundle. It proves red/green transformation, source-owner preservation,
collapsed visibility, stock hover and formatter use, safe neutral fallback, optional palette
capability, click-through routing, the renderer-to-main acknowledgment round trip, private cache
permissions, restart reconstruction, flat-cache migration, first-write identity, corrupt-record
rejection, independent per-task count and byte
bounds, the global task-bucket ceiling, syntax validity, and byte-identical second application.
The current live-title fixture also verifies that the receipt module imports its reactive title
hook; the behavioral probe must not mask a missing production binding by supplying a mock alone.
The current title selector is a readable family, not a plain signal. Its family-aware reactive
reader must resolve the title; the plain signal reader returns the selector object unchanged.
The regression preserves that distinction, checks named and newly hydrated recipients, and rejects
an applied receipt with the wrong hook even though its import exists.

The current ordering probe covers live/completed sends, two request/reply pairs in one turn,
collapsed native rows, sparse pagination, the actual injected helper, withheld arguments,
per-item retention/release and saved receipts whose native call IDs already exist. These checks
exercise presentation; they do not send test correspondence or establish live visual acceptance.

Current package and live evidence belongs in the fleet
[extraction ledger](../../docs/extraction-ledger.md).

## Non-goals

- replacing delivery acknowledgments or proving receipt by the destination;
- parsing the prompt to infer a recipient;
- retaining an unbounded or authoritative message archive;
- changing task routing or send semantics;
- hydrating unrelated tool details or altering stored conversation history;
- requiring the task palette or renderer registry;
- accepting an approximately matching future renderer.
