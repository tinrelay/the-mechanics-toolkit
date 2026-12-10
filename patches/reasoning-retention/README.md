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

The palette loader validates and publishes the exact-ID decision through a tiny renderer-local
subscription. The local turn renderer subscribes and adds that decision to the stock
`preventAutoCollapse` prop on the agent-activity component. On older supported platforms, the conversation thread also suppresses a separate next-turn
auto-collapse write. The current macOS renderer has removed that effect, so its profile carries
the turn-level policy. The unified timeline bypasses the legacy activity component, so its group
disclosure independently subscribes to the same exact-task policy. It opens opted-in groups by
default and records explicit manual folds beside the native expanded-group keys in the existing
turn scope. That distinction is needed because the native default otherwise represents both an
untouched group and a manual fold as unexpanded. The current native writer uses keyed boolean
atoms; older retained platforms use their own stock representation. No separate store or history
is added. The final disclosure memo also depends on the policy default, so a live roster change
refreshes its props even without a persisted collapse state. Unscoped disclosures retain the native local toggle. Manual fold/reopen still wins.

The transform also verifies the upstream collapse contract: `preventAutoCollapse` affects the
default completed state, while an explicit persisted collapse still wins. It patches the automatic
write at its source rather than overriding all persisted state, so a human choice remains distinct
from Codex advancing to the next turn. If the task renderer, thread transition, palette bridge, or
collapse semantics move, application refuses.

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
