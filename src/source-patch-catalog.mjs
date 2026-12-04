// Exact source repairs still used by the retained Windows/Linux target.
const definitions = [
  {
    "name": "standalone-output-compaction-10954",
    "patch": "source-patches/standalone-output-compaction/codex-0.155.0-alpha.9.2.patch",
    "upstream": "https://github.com/openai/codex",
    "tag": "rust-v0.155.0-alpha.16.4",
    "commit": "3853cf0c49daadcacaacceb2cbb732f512eaacdb",
    "desktop": {
      "version": "26.917.71314",
      "build": "10954"
    },
    "files": {
      "codex-rs/core/src/compact.rs": {
        "before": "11f2e4c58ba05fca1500903718f3f42d5941b678b2bf769479708fe20180bf72",
        "after": "15638a3cd169866810aa2a25571eeb5330fd98ac4fdf553aeb7993232337c990"
      },
      "codex-rs/core/src/compact_remote_v2.rs": {
        "before": "ac0b2f6a2eac964081c1f20675c02b78cab2cd4fa5fd7152ed357f9a884f55c9",
        "after": "ebbe8d69eaf2b90bdc1ffa3b6d8667c16b2bd8599f3f39d4ce1d1f63039a490d"
      },
      "codex-rs/core/src/compact_tests.rs": {
        "before": "05d74ca69874cb8b1b35dc3851bf7ed038d7012e2c8785c945ff35e66bb72b08",
        "after": "9184b4844fe3025a6ba3f03f9779e07d1307a28af2022c4e458ea68de35d9068"
      }
    }
  },
  {
    "name": "chatgpt-query-depth-10954",
    "patch": "source-patches/chatgpt-query-depth/codex-0.155.0-alpha.16.4.patch",
    "upstream": "https://github.com/openai/codex",
    "tag": "rust-v0.155.0-alpha.16.4",
    "commit": "3853cf0c49daadcacaacceb2cbb732f512eaacdb",
    "desktop": {
      "version": "26.917.71314",
      "build": "10954"
    },
    "files": {
      "codex-rs/chatgpt/src/lib.rs": {
        "before": "49af859977cfabc54a894c927c86067d3532f98751ad18af0f4dfb2a3c25e955",
        "after": "2c189062123edeb250f58a0ce17e79517189e88bebb349c9ebaba5c123a0f529"
      }
    }
  }
];

if (new Set(definitions.map(definition => definition.name)).size !== definitions.length) {
  throw new Error("Source patch catalog contains duplicate names");
}

export const sourcePatchDefinitions = Object.freeze(definitions.map(definition => Object.freeze({
  ...definition,
  desktop: Object.freeze({...definition.desktop}),
  files: Object.freeze(Object.fromEntries(
    Object.entries(definition.files).map(([file, hashes]) => [file, Object.freeze({...hashes})])
  ))
})));

export function sourcePatchDefinition(name) {
  return sourcePatchDefinitions.find(definition => definition.name === name) ?? null;
}
