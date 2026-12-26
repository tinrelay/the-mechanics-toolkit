# Local instruction overrides

On the current macOS build-36969 target, TMTK 0.2.40 keeps local instruction replacements
together under `~/.codex/overrides/`.
The directory follows the app's configured Codex home, including `CODEX_HOME`.
Files contain literal Markdown. They are data, not templates or executable code.

| File | Purpose |
| --- | --- |
| `app-context.override.md` | Replacement interior of the native `<app-context>` block |
| `app-context.default.md` | Most recently generated upstream app context |
| `tool.mcp__codex_app__send_message_to_thread.override.md` | Replacement description for the exact messaging tool |
| `tool.mcp__codex_app__send_message_to_thread.default.md` | Upstream messaging description captured at delivery |
| `app-context.state.json`, `tool.<exact-tool-identifier>.state.json` | Notification acknowledgment only |

The first messaging replacement is provided in
[examples/overrides](../examples/overrides/tool.mcp__codex_app__send_message_to_thread.override.md).
It permits routine correspondence within authorized work, including later progress and result
messages. It does not grant additional execution, deployment, spending or destructive authority.
Installing that example is an explicit operator choice; staging does not write a live override.

## Tool descriptions

The supported seam is the native Desktop catalog supplied to the `codex_app` MCP server. Use the
complete model-visible identifier verbatim: `mcp__codex_app__` plus the tool's exact name. There is
no alias lookup, shortened namespace or permission registry. Current supported app tool names use
letters, digits and underscores. This does not intercept arbitrary third-party MCP servers or the
unused legacy dynamic-tool interface.

Both the local pipe catalog and the forwarded Desktop MCP catalog obtain definitions through the
same main-process helper. It captures each upstream description before forwarding. Missing
replacement files preserve the original description and tool object. Present files, including
empty files, replace only the description. Tool names, schemas, approval annotations, call handlers,
transport and execution checks remain unchanged. An unreadable replacement reports an explicit
catalog preparation error rather than silently delivering different instructions.

### Reviewing changes

Desktop can describe the same tool differently across chats. For example,
`open_in_codex` can include or omit Pages. TMTK quietly learns the first
description for each tool, even without a local override. Each new wording
after that gets its own **OK** in the nonmodal **Instructions changed** window.
You can keep typing in the main chat. Returning to the baseline or any
acknowledged wording stays quiet across catalog refreshes and restarts.

Use **Show exact description** to inspect the text that triggered a notice.
The `.default.md` file always follows the latest catalog and can change while
you read. **OK** acknowledges only the wording in that row. Distinct versions
can be reviewed in either order. Closing the window or a display failure leaves
unacknowledged wording eligible for another notice when it next appears.

Each tool’s `.state.json` keeps SHA-256 fingerprints. The existing
`defaultsFingerprint` records the baseline or most recent OK. Earlier known
fingerprints are retained in `previousFingerprints`. Older installations kept
only one fingerprint, so a previously accepted alternative may prompt once
more after upgrading. No manual migration is needed. If there is no state,
an existing snapshot supplies the baseline. Catalog reads only write changed
snapshots or new state. Overrides remain untouched.

A replacement is read when Desktop supplies a fresh catalog. Editing a file does not invalidate
an agent's already loaded catalog or rewrite previous conversation instructions. Fully quit and
relaunch the app, reopen the existing chat, and verify the description actually supplied to that
agent. A file's contents, a new snapshot, or a successful launch alone is not delivery proof.
Other instruction sources and actual execution permissions remain separately owned.

## Refreshing local policy after an update

Treat the latest `.default.md` as the upstream baseline, then reapply only the local policy that is
still intended. Avoid indefinitely carrying an old whole-block copy: it would also freeze unrelated
vendor improvements. Inspect the resulting override and the instructions actually delivered after
cold resume. Editing a replacement does not acknowledge the upstream-change notice.

For an authorized agent workflow, the local messaging example permits routine assignments,
questions, acknowledgments, progress and later results without separate human permission per
message. A peer request alone does not create new authority. A local chat-creation policy may
likewise permit an appropriate agent chat within an already-authorized workflow while preserving
repository routing, explicit delegation choices and responsibility for follow-up. These are local
operator choices, not changes to runtime permissions or other instruction sources.

## App context and the one-time move

The [app-context patch](../patches/app-context-override/README.md) retains its existing whole-block
replacement and upstream-change notification. Cold resume remains its established refresh path.

This release changes the directory and makes replacement suffixes explicit. At supervised adoption,
move an existing Codex-home `app-context.md` to `overrides/app-context.override.md`, and move its
`app-context.default.md` and optional `app-context.state.json` into the same directory. Early users
with files already in `overrides/` rename `app-context.md` to `app-context.override.md` and
`tool.<exact-tool-identifier>.md` to `tool.<exact-tool-identifier>.override.md`. Defaults and state
filenames are unchanged. Preserve bytes; inspect existing destinations and reconcile different
content instead of overwriting it. Preserve local scheduling and chat-creation edits;
the upgrade does not substitute a new template for an existing replacement. Install the messaging
example only if that local policy is wanted.

Keep the active filenames in place while the older app is still in ordinary use. New-suffix files
may be prepared alongside them. Preserve any intervening edits, and remove the obsolete names only
after confirming adoption of the new loader; a cancelled restart can still use the old app safely.
The source toolkit
and staged app do not perform the move during staging. There is no symlink, old-path lookup,
compatibility reader or runtime migration: the adopted loader reads only the explicit
`overrides/*.override.md` paths.

## Acceptance

Packaged probes execute the real instruction builder and both real catalog callbacks with an
isolated Codex home. They cover literal and empty replacements, unchanged unconfigured tools and
schemas, refreshed snapshots, notification acknowledgment/retry and file errors. They do not prove
that a loaded agent has refreshed its instructions.

After adoption, inspect the messaging tool description actually supplied to an agent. Ask for an
ordinary native task-message reply and observe its incoming card. Also verify a later result from
an ongoing delegated assignment. Reading a final response with `wait_threads` is not a sent reply.
Do not add permission essays, new handoff formats or authorization tokens to compensate for a
stale catalog. If another upstream instruction still prevents routine replies, report that exact
remaining source rather than claiming a description replacement bypassed it.
