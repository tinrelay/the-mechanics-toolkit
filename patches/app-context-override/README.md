# App context and tool-description overrides

State: active; current compatibility and qualification live in the
[extraction ledger](../../docs/extraction-ledger.md) and [macOS receipt](../../qualification/macos.md).

The native Desktop instruction builder reads an optional `app-context.override.md` from its configured
Codex home's `overrides/` directory (`~/.codex/overrides/` by default; `CODEX_HOME` is respected). Its contents replace the entire
interior of the generated `<app-context>` block. The file is literal Markdown, not executable code
or a template. Empty content is respected. Missing content preserves native output byte for byte.
Base/custom instructions outside that block and other instruction sources remain separately owned.

The app refreshes `app-context.default.md` with the default it generated before applying the override.
It writes only changed content and never rewrites `app-context.override.md`. Default content can depend on
the current chat's enabled features and Git settings; the snapshot is the most recent generation,
not a universal template for every possible chat configuration. It refreshes when the native
builder runs. A refreshed snapshot does not prove that its instructions reached a loaded chat.
No model call is added by the patch itself.

For initial setup, copy the generated default to the override, then edit it. Later compare your
file with the newly generated default using an editor or `diff -u`. After creating, changing or
removing the override, fully quit and relaunch the existing app, then reopen the same chat.
This cold resume is the live-qualified refresh path; no rebuild or new chat is needed. Ordinary
messages and switching away and back are not reliable refreshes: Desktop can reuse an idle loaded
thread and omit freshly built developer instructions. The patch does not invalidate loaded
sessions or replace instructions mid-response. Removing the override restores the generated
default at the next cold resume. If you are withdrawing an earlier
instruction retained in a chat, state that correction explicitly in the override; the patch does
not rewrite previous conversation content. An unreadable override produces an
explicit preparation error; rename it or repair its permissions to restore operation.

On app startup, `overrides/app-context.state.json` remembers a fingerprint of the bundled instruction text.
The first run establishes the baseline. Later text changes produce one “App instructions changed”
notice in a persistent nonmodal review window. You can keep typing in the main chat. Each app or
tool change has its own OK; only that action records its new fingerprint. Closing or failed display
leaves the change unacknowledged for retry. Multiple notices share one window. It does not open a
diff or change the override. Ordinary minifier renaming and unrelated
bundle changes do not trigger it. The fingerprint covers the owned app-context text templates,
builder text and the sections it owns. The current upstream builder uses a shorter app-context
and optional section slots; TMTK preserves their generated default as the snapshot, then replaces
the whole block when a local file exists. Guidance delivered outside that block remains separately
owned. It does not monitor external
skills, project guidance, remote feature settings or model instructions outside that ownership.

Tool descriptions can vary with the capabilities available to each chat.
The tool notice uses the exact tool name and description fingerprint. Returning
to a known variant stays quiet. Each pending row holds its own escaped text
because the default file may already have changed. On OK the handler reads
the current fingerprint set again so another row’s acknowledgment survives.
The app-context startup check still compares one bundled fingerprint.

The review window renders its entries after its page-load promise completes, and is shown only
after those entries are inserted. The earlier load event can precede Electron clearing its loading
flag; using that flag at the event skipped rendering and left a blank notice. The regression keeps
that ordering and verifies the OK rows. The page declares its title instead of inheriting a data URL.

The owned seams are the exact native instruction module and its app-ready caller. The transform
rejects unknown or partial owners and reports presence through the existing renderer patch registry.
Focused tests resolve packaged Node externals and execute the actual builder with an isolated
temporary Codex home, covering literal/empty overrides, removal, default snapshots, hosted options, stock fallback, and
notification acknowledgment/retry. Other tests cover fingerprint changes, drift and reapplication.
Staging does not install, launch, edit a live profile, create an override or schedule work.

The first live trial exposed a binding error: the helper used the native crypto variable as fs.
The current helper uses explicit prefixed imports of the packaged filesystem, crypto, path and
Codex-home modules, avoiding minified alias collisions. The regression probe resolves both
bindings from the packaged bootstrap instead of injecting fs under an assumed variable name.


The same native utility now replaces optional app-tool descriptions at both MCP catalog delivery
callbacks. Exact files, snapshot/notification semantics, the one-time directory move, refresh
boundaries and live acceptance are documented in
[Local instruction overrides](../../docs/local-instruction-overrides.md). The runtime has no
old-path reader. No transport, approval metadata or call handler is changed.
