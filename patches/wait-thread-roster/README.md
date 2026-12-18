# Wait-thread roster

- **State:** Active
- **Fleet qualification:** See the [extraction ledger](../../docs/extraction-ledger.md).
- **Owned seam:** The `codex_app.wait_threads` activity entry and the turn renderer’s visibility decision

## What it changes

Codex normally renders a wait as the opaque tool label `Wait threads`. This patch renders the
actual bounded target roster instead: `Waiting for Elias, The Mechanic, and Rowan…` while active,
then `Waited for …` when complete.
On the current macOS target, the activity classifier makes the wait a standalone
item. A later pass still decides whether to hide it inside collapsed work. The turn
renderer reads the registered persistence flag at that point and keeps the named
wait visible. Unrelated tools keep their native grouping.

When a target task is present in Codex's renderer store, its title becomes a link to that task. A
title such as `The Mechanic — Engine Rooms and Escape Hatches` is shortened to `The Mechanic`.
Ordinary tasks use the shared `project/task title` label when project context is available.
The current macOS build can also use Codex's direct thread summary when a task is absent from
the sidebar store. Targets with no authoritative title remain explicit `Task 0123abcd…`
fallbacks rather than receiving invented names or links.
The wait's own shimmer is limited to the words `Waiting for`. On the current macOS target,
identity labels also set their text-fill color explicitly: Codex's outer activity shimmer can
override descendant `color` with `!important`, and must not wash out the linked names.
Palette-derived labels choose separate light- and dark-theme colors and enforce readable contrast
against each native activity surface, including unusually bright configured identity colors.


*Waiting becomes part of the legible coordination record instead of an anonymous pause.*

## Composition

The patch works by itself. If the renderer patch registry and task visual palette are also active,
resolved names inherit their configured task colors. If cross-task attribution is registered, the
roster uses its shared title-shortening capability. Missing, incompatible, or failing optional
capabilities fall back locally without hiding the wait.

The patch does not change wait targets, polling, cursors, completion, timeout behavior, task
hydration, or agent coordination. It adds no persistence and does not make an unknown task look
known.

## Verification

```sh
node bin/toolkit.mjs patch wait-thread-roster check /path/to/extracted-asar
node bin/toolkit.mjs patch wait-thread-roster apply /path/to/extracted-asar
node test/wait-thread-roster.test.mjs /path/to/extracted-asar
```

The transform requires one exact app-control renderer owner, its stock task metadata selectors,
its existing task-navigation path, and no upstream `wait_threads` renderer. Ambiguous, partial, or
new native ownership fails closed.

The current packaged probe resolves the container, spinner and summary wrapper through their
actual native module exports. It executes the native container and checks running, completed,
failed and summarized waits as well as title changes and navigation. Supplying a component under
the profile's expected property is insufficient: that can hide an undefined native export and
leave a whole transcript turn unable to render.
