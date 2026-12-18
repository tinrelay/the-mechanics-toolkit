# Reasoning retention

- **Current state:** Active
- **Public extraction:** Complete
- **Fleet qualification:** See the [extraction ledger](../../docs/extraction-ledger.md).

## Why it exists

Codex normally collapses a turn's reasoning and tool activity as soon as the final answer begins. For
ordinary task work that keeps the transcript compact. For a continuing agent, it can hide the
actual judgment at exactly the moment a shorter close-out paraphrase appears beneath it.

This patch lets an exact configured task keep its completed reasoning open by default. The stock
collapse control remains available: automatic closure is prevented, but a human can still fold the
section manually.

## Configuration

Reasoning retention is an exact-task extension of [agent-roster](../agent-roster/). Set
`keepReasoningOpen: true` on an entry with an exact `taskId`. Title-only task rules cannot enable it.

```json
{
  "agents": {
    "engine-tender": {
      "name": "Engine Tender",
      "taskId": "22222222-2222-4222-8222-222222222222",
      "keepReasoningOpen": true
    }
  }
}
```

The shared roster is the identity registry; this patch validates and consumes only its own field.
Valid roster saves update the exact-ID decision without restarting Codex.

## Owned seam

The current macOS turn renderer subscribes to the roster's exact-task policy.
For an opted-in chat, it changes the native history policy from `automatic` to
`prefer-open`. Codex still owns `force-open`, the persisted collapse value and the
manual toggle. Older supported platforms use the native `preventAutoCollapse`
prop and suppress a separate automatic fold on the next turn.

The unified timeline also has a disclosure for each group. In the native state,
an untouched group and a manually folded group can both appear closed. The patch
records explicit folds beside the native expanded-group key in the same turn scope.
That lets a roster refresh open untouched groups while respecting manual folds.
Unscoped disclosures retain the native local toggle.

The packaged probes exercise the native history decision, disclosure and state
writer. They cover policy changes, manual fold and reopen, and remounting a scoped
group. The patch affects only the display of content the app received.

## Check and apply

```sh
node bin/toolkit.mjs patch reasoning-retention check /path/to/extracted-asar
node bin/toolkit.mjs patch reasoning-retention apply /path/to/extracted-asar
node test/reasoning-retention.test.mjs /path/to/extracted-asar
```

## Verification

`test/reasoning-retention-transform.test.mjs` proves exact-task opt-in, ordinary-task stock behavior,
asynchronous policy subscription, the selected turn's expanded completion state, next-turn
retention, preserved manual collapse, module syntax, and byte-identical second application.

Fleet-level live acceptance and remaining boundaries belong in the
[extraction ledger](../../docs/extraction-ledger.md).

The current packaged probe exercises the actual unified disclosure and native scope writer:
default expansion, ordinary groups, manual fold/reopen, remount and policy changes. Its default
expansion assertion fails on the earlier current-macOS patch that reached only the legacy component.

An empty Thinking label may have no public summary behind it. This patch neither generates nor
decrypts reasoning. Codex supports the client-wide `model_reasoning_summary = "auto"` setting for
future public summaries; this is distinct from reasoning effort and from display retention.
See the [configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference).
Loaded sessions may need fresh instruction/config delivery; verify an actual future response.

## Non-goals

- exposing reasoning the model or provider did not emit;
- changing reasoning effort, summaries, compaction, or transcript persistence;
- forcing configured sections permanently open;
- matching by a mutable title alone;
- changing ordinary tasks.
