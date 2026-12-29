# Video clock

Optional on the [macOS target](../../docs/extraction-ledger.md). Include
`video-clock` in `enabledPatches` before staging. No user preference file
is required. The patch registers `videoClock` version 1.

The Markdown player rounds its progress label down to whole seconds.
This patch replaces only that label with a small React component. It
keeps the localized progress template and tabular numerals. Both times
show milliseconds, and the duration determines how many minute digits
to reserve. The existing video ref, controls, slider position, seek
increments, accessibility values and playback handlers stay in place.

The clock uses [video frame callbacks](https://developer.mozilla.org/en-US/docs/Web/API/HTMLVideoElement/requestVideoFrameCallback)
and rounds the frame's media time to the nearest millisecond. While a seek
decodes, the previous frame keeps its timestamp. Before the first callback
and on players without callbacks, the clock follows the media playhead.
That fallback is approximate. Playback can skip frames or present a frame
before its label updates. Pausing gives the readout time to settle.
There is no assumed frame rate, frame stepping or change to the media.

## Verification

All four lazy copies of the player must match the expected module digests
and bindings. An unknown or partially patched set fails before writes.

```sh
node test/video-clock-runtime.test.mjs
node bin/toolkit.mjs patch video-clock check /path/to/extracted-asar
node bin/toolkit.mjs patch video-clock apply /path/to/disposable-extracted-asar
node test/video-clock.test.mjs /path/to/disposable-extracted-asar
```

The [macOS runbook](../../qualification/macos.md) covers the isolated
playback checks, live acceptance and remaining layout checks.
