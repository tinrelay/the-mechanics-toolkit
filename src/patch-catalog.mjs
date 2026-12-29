const definitions = [
  {
    name: "cross-task-attribution",
    script: "patches/cross-task-attribution/patch.mjs",
    probe: "test/cross-task-attribution.test.mjs"
  },
  {
    name: "runtime-json-reload",
    script: "patches/runtime-json-reload/patch.mjs",
    probe: "test/runtime-json-reload.test.mjs"
  },
  {
    name: "agent-roster",
    script: "patches/agent-roster/patch.mjs",
    probe: "test/agent-roster.test.mjs",
    requires: ["runtime-json-reload"]
  },
  {
    name: "dot-lifecycle-protection",
    script: "patches/dot-lifecycle-protection/patch.mjs",
    probe: "test/dot-lifecycle-protection.test.mjs",
    requires: ["agent-roster"]
  },
  {
    name: "named-agent-context",
    script: "patches/named-agent-context/patch.mjs",
    probe: "test/named-agent-context-packaged.test.mjs"
  },
  {
    name: "task-visual-palette",
    script: "patches/task-visual-palette/patch.mjs",
    probe: "test/task-visual-palette.test.mjs",
    requires: ["cross-task-attribution", "agent-roster"]
  },
  {
    name: "reasoning-retention",
    script: "patches/reasoning-retention/patch.mjs",
    probe: "test/reasoning-retention.test.mjs",
    requires: ["agent-roster"]
  },
  {
    name: "model-identity-guard",
    script: "patches/model-identity-guard/patch.mjs",
    probe: "test/model-identity-guard.test.mjs",
    requires: ["agent-roster"]
  },
  {
    name: "macos-menu-title",
    script: "patches/macos-menu-title/patch.mjs",
    probe: "test/macos-menu-title.test.mjs",
    scope: "app"
  },
  {
    name: "standalone-output-compaction",
    script: "patches/standalone-output-compaction/patch.mjs",
    probe: "test/standalone-output-compaction.test.mjs",
    scope: "app",
    config: true
  },
  {
    name: "task-attention-policy",
    script: "patches/task-attention-policy/patch.mjs",
    probe: "test/task-attention-policy.test.mjs",
    requires: ["agent-roster"]
  },
  {
    name: "video-clock",
    script: "patches/video-clock/patch.mjs",
    probe: "test/video-clock.test.mjs"
  },
  {
    name: "terminal-toggle",
    script: "patches/terminal-toggle/patch.mjs",
    probe: "test/terminal-toggle.test.mjs"
  },
  {
    name: "outgoing-message-receipt",
    script: "patches/outgoing-message-receipt/patch.mjs",
    probe: "test/outgoing-message-receipt.test.mjs"
  },
  {
    name: "wait-thread-roster",
    script: "patches/wait-thread-roster/patch.mjs",
    probe: "test/wait-thread-roster.test.mjs"
  },
  {
    name: "tinrelay-pointer-presentation",
    script: "patches/tinrelay-pointer-presentation/patch.mjs",
    probe: "test/tinrelay-presentation.test.mjs",
    config: true
  },
  {
    name: "native-app-tools-peer-authorization",
    script: "patches/native-app-tools-peer-authorization/patch.mjs",
    probe: "test/native-app-tools-peer-authorization.test.mjs"
  },
  {
    name: "macos-computer-use-service",
    script: "patches/macos-computer-use-service/patch.mjs",
    probe: "test/macos-computer-use-service.test.mjs",
    scope: "app",
    config: true,
    requires: ["native-app-tools-peer-authorization"]
  },
  {
    name: "codex-observability",
    script: "patches/codex-observability/patch.mjs",
    probe: "test/codex-observability.test.mjs"
  },
  {
    name: "renderer-turn-window",
    script: "patches/renderer-turn-window/patch.mjs",
    probe: "test/renderer-turn-window.test.mjs"
  },
  {
    name: "app-context-override",
    script: "patches/app-context-override/patch.mjs",
    probe: "test/app-context-override.test.mjs"
  },
  {
    name: "safe-start-readiness",
    script: "patches/safe-start-readiness/patch.mjs",
    probe: "test/safe-start-readiness.test.mjs"
  },
  {
    name: "renderer-patch-registry",
    script: "patches/renderer-patch-registry/patch.mjs",
    probe: "test/renderer-patch-registry.test.mjs"
  }
];

if (new Set(definitions.map(definition => definition.name)).size !== definitions.length) {
  throw new Error("Patch catalog contains duplicate names");
}
if (definitions.some(definition => !new Set(["asar", "app"]).has(definition.scope ?? "asar"))) {
  throw new Error("Patch catalog contains an unknown scope");
}

export const patchDefinitions = Object.freeze(definitions.map(definition => Object.freeze({
  ...definition,
  scope: definition.scope ?? "asar",
  requires: Object.freeze(definition.requires ?? [])
})));

export function patchDefinition(name) {
  return patchDefinitions.find(definition => definition.name === name) ?? null;
}
