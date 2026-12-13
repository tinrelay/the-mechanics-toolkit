# Named-agent context windows

- **Current state:** Active, optional local policy
- **Public extraction:** Exact local stdio transport owner
- **Fleet qualification:** See the [extraction ledger](../../docs/extraction-ledger.md).

Optional local policy changes model context capacity for exact named-agent chats. Anonymous chats,
utility tasks, remote hosts, model choices and reasoning efforts keep their existing settings.
No policy file means ordinary upstream behavior.

## Configuration

Save `~/.codex/overrides/named-agent-context.override.json`:

```json
{
  "version": 1,
  "rosters": ["/absolute/path/to/project/.codex/agent-roster.json"],
  "contextWindows": {"example-model": 500000}
}
```

Only exact `taskId` values in each roster's `agents` object are selected. The `tasks` object and
title matches never qualify a chat. New named entries are picked up on their next cold resume.
Limits must fit the model's advertised maximum. Model-specific usable headroom and ordinary
compaction calculations remain Core's responsibility; no separate compaction cap is installed.

## How it works

The local App Server host decorates a cold `thread/resume` before writing it to the CLI. It derives
`overrides/named-agent-context.models.json` from the current upstream `models_cache.json`, changing
only the requested models' `context_window` fields. The upstream cache is never edited. Account
cache metadata is omitted; model instructions and all other model fields are copied intact.
Core's supported per-thread `model_catalog_json` setting selects that generated catalog. Changing
models within the chat therefore uses the other model's unchanged metadata.

The catalog is a session snapshot. It is regenerated from the current cache on every cold resume,
without rewriting an unchanged file. Already loaded chats do not resize or refresh their catalog
until unloaded and resumed, including across an app restart. This does not reconstruct context
that has already been compacted. An explicit request-level custom catalog remains authoritative.
An unavailable or invalid policy warns and preserves normal startup rather than breaking the chat.
Explicit config-level context and compaction overrides retain Core's normal precedence.

Small synchronous reads run in the App Server worker when a local chat resumes. This preserves
the existing protocol write order. Catalog replacement is atomic so concurrent resumes cannot
read a partial file. Remote/custom launcher transports are not decorated.

## Verification

The policy probe covers named versus utility scope, model and effort preservation, unchanged
metadata, refreshed upstream instructions, no-op writes and invalid capacity. The transform probe
executes the actual transport method and checks byte accounting and remote bypass. Packaged probes
verify the exact hook and tested runtime after repacking.

An isolated installed-CLI fixture verifies the effective usable window, model switches, cold
resume, anonymous forks and automatic compaction against a local mock endpoint. After adoption,
two existing named chats reported 475,000 usable tokens in fresh usage events. See the
[macOS qualification](../../qualification/macos.md) for the build and verification limits.
