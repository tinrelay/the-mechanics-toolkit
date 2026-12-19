# Terminal toggle

- **Current state:** Active with a known limitation on macOS
- **Public extraction:** Complete for the standalone transform
- **Fleet qualification:** See the [extraction ledger](../../docs/extraction-ledger.md).

## Why it exists

Codex can filter keyboard shortcuts when the composer or terminal owns focus.
This patch lets the configured terminal shortcut reach the stock command from
either editor. The user’s keymap still determines which keys invoke it.

In the current macOS app, the command opens or focuses a right-hand terminal tab.
With the terminal already focused, a second press leaves the pane visible.
The stock action reuses and focuses the active session. The original goal of
hiding the panel with the same shortcut remains unmet on this build.

## Owned seam

The macOS transform checks the native and renderer command catalogs and all
copies of the renderer hotkey dispatcher. It gives `toggleTerminal` application-wide
scope and permits dispatch while an editable surface owns focus. Codex still
owns session selection, focus and panel visibility.

## Check and apply

Both commands require an already extracted, disposable ASAR tree. `check` is read-only; `apply`
modifies only the directory supplied on the command line.

```sh
node bin/toolkit.mjs patch terminal-toggle check /path/to/extracted-asar
node bin/toolkit.mjs patch terminal-toggle apply /path/to/disposable-extracted-asar
node test/terminal-toggle.test.mjs /path/to/disposable-extracted-asar
```

The patch command modifies only the supplied extracted tree. The separate staging command can build
and statically verify a new app outside `/Applications`; neither command installs, launches, or
replaces a working application.

## Verification

The synthetic transform test covers application and byte-identical reapplication.
On macOS, `test/terminal-toggle.test.mjs` runs the packaged handlers against
a mock command dispatcher. It checks editable focus, dispatch and IME handling.
The mock cannot establish whether the real action hides the pane.

For live acceptance, press the configured shortcut in an empty composer, then
press it again with terminal input focused. Verify that the pane hides and that
reopening it restores the same shell. Closing the tab ends the session and does
not count as a successful toggle. See the [macOS runbook](../../qualification/macos.md).

## Non-goals

- inventing a terminal implementation;
- replacing the stock terminal action or focus handoff;
- changing the default shortcut;
- patching an application bundle in place;
- accepting an approximately matching future build.
