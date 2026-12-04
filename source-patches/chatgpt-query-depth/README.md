# Codex ChatGPT query depth

Build-only repair retained for the Windows/Ubuntu CLI `0.155.0-alpha.16.4`, exact upstream
commit `3853cf0c49daadcacaacceb2cbb732f512eaacdb`. It adds only the stable Rust crate attribute
`#![recursion_limit = "256"]` to `codex-rs/chatgpt/src/lib.rs` for the compiler query-depth ceiling.
It does not change compaction semantics or require bootstrap/unstable compiler flags.

```sh
node bin/toolkit.mjs source-patch chatgpt-query-depth-10954 check /path/to/codex
node bin/toolkit.mjs source-patch chatgpt-query-depth-10954 apply /path/to/codex
node bin/toolkit.mjs source-patch standalone-output-compaction-10954 apply /path/to/codex
bin/tmtk-build-codex /path/to/codex
```

Both patches touch disjoint files. Run the focused tests from the
[compaction procedure](../standalone-output-compaction/README.md#retained-qualification) before
building. Source application verifies the exact revision and before/after hashes. A successful
compile is separate from staging, adoption and live acceptance. The resulting CLI must report the
same version as the vendor package; TMTK distributes no compiled binary.

The current macOS target uses its stock CLI and does not need this repair. Older source ports and
host-specific build receipts remain in Git history.
