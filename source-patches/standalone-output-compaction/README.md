# Standalone-output compaction

Preserves a current agent-to-agent or other standalone external input when it is the turn that
crosses a context-compaction boundary. Without this repair, compaction can discard that input and
leave the resumed agent acting coherently on an obsolete checkpoint—the observed "time travel"
failure.

## What the person sees

The agent receives a new request and may even perform part of it correctly. If the turn compacts,
the agent can then wake up at an older, already-finished request and treat that as the current job.
From the chat surface, it looks like the agent abruptly traveled backward: it repeats old work,
answers a question nobody just asked, contradicts files or tool results it produced moments ago,
or sends a confident report about the wrong task. Repeating an older state-changing instruction can
also be materially unsafe.

This repair keeps the actual incoming instruction in the compacted history with its external
provenance intact. That matters because the agent should finish the request that was truly delivered,
not infer its job from whichever older user-shaped message happened to remain visible.

## Known upstream reports

- [`openai/codex#42695`](https://github.com/openai/codex/issues/42695) includes reports of this
  failure shape: a `send_message_to_thread` instruction begins executing, compaction drops that
  current instruction, and the agent resumes an obsolete completed task and produces an incorrect
  execution report.
- [`openai/codex#42611`](https://github.com/openai/codex/issues/42611) documents a related but
  broader symptom in an ordinary CLI turn: an already-answered user message is treated as newly
  submitted after compaction. This patch does not claim to fix that separate input shape.
- [`openai/codex#42460`](https://github.com/openai/codex/issues/42460) documents an earlier
  cross-thread failure in which a delegation card appears but the prompt body never enters the
  receiving model's context. That is a pre-execution delivery failure, not the mid-turn compaction
  loss fixed here.

These reports are user evidence; the toolkit independently proves its narrow repair with exact-source
regressions, without assigning every reported occurrence the same cause.

The three reports can look similar to a person because each may surface as irrelevant or repeated
work. Their event shapes differ, so the toolkit keeps the patch claim narrow.

The defect is in the open-source Codex App Server/Core, not the desktop renderer. App-server inputs
such as `send_message_to_thread` are recorded as standalone `FunctionCallOutput` items with no
`call_id`, specifically so they keep external provenance rather than impersonating a user message.
The affected compaction paths did not retain that newer input shape. This patch retains only those
unpaired external items, caps each at 10,000 estimated tokens, and leaves ordinary paired tool
results discardable.

## Retained qualification

The current macOS target uses the stock CLI and marked-delegation retention; this repair is inactive
there. Unmarked-output behavior and general handled-input replay are not claimed fixed.

Only the latest retained Windows/Ubuntu source target remains: Desktop `26.917.71314` / `10954`,
CLI `0.155.0-alpha.16.4`, upstream commit `3853cf0c49daadcacaacceb2cbb732f512eaacdb`.
The [source diff](codex-0.155.0-alpha.9.2.patch) is selected by the exact catalog entry
`standalone-output-compaction-10954`; its original filename is not a compatibility claim.
The catalog verifies this target's commit and all before/after hashes. Other ports and their
receipts are available in Git history, not as current alternatives.

Apply the [query-depth build repair](../chatgpt-query-depth/) for this retained source before
building with stable Rust. Run the focused local/remote-v2 tests in that Codex checkout, then build:

```sh
node bin/toolkit.mjs source-patch standalone-output-compaction-10954 apply /path/to/codex
node bin/toolkit.mjs source-patch chatgpt-query-depth-10954 apply /path/to/codex
cd /path/to/codex/codex-rs
CARGO_PROFILE_RELEASE_LTO=off just test --release -p codex-core --lib compact_remote_v2::tests::build_v2_compacted_history_retains_standalone_external_input
CARGO_PROFILE_RELEASE_LTO=off just test --release -p codex-core --lib compact::tests::assemble_compaction_history_places_context_before_standalone_external_input
cd /path/to/the-mechanics-toolkit
bin/tmtk-build-codex /path/to/codex
```

The wrapper defaults to LTO off for this qualification build and preserves an explicit caller value.
Source application, compilation and live acceptance remain separate gates.

## Desktop integration

Building produces `codex-rs/target/release/codex`. Set `codexBinary` in the private toolkit config
to that absolute path, enable the desktop package patch named `standalone-output-compaction`, and
run the normal staged-app flow. The package transform verifies that the built binary reports the
same CLI version as the vendor bundle before copying it into the candidate.

Source application, compilation, desktop staging, application replacement, and live acceptance
are separate authority and verification seams. The toolkit distributes neither upstream source
nor a compiled Codex binary. Rollback restores the untouched vendor app; no rollout rewrite is
required because this repair changes future compaction boundaries.
