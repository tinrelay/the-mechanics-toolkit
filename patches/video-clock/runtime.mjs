// These functions are embedded in the Markdown player module. Keep them self-contained.
export function MTKvideoTime(seconds, duration) {
  const ms = value => Number.isFinite(value) ? Math.max(0, Math.round(value * 1000)) : 0;
  const time = ms(seconds);
  const digits = String(Math.floor(ms(duration) / 60000)).length;
  const minutes = String(Math.floor(time / 60000)).padStart(digits, "0");
  const whole = String(Math.floor(time / 1000) % 60).padStart(2, "0");
  return minutes + ":" + whole + "." + String(time % 1000).padStart(3, "0");
}

export function MTKwatchVideo(video, show) {
  if (!video) return;
  let handle, presented = false, stopped = false;
  const fallback = () => {
    // A paused seek can land between frames. Never replace a known frame with the playhead.
    if (!presented) show(video.currentTime);
  };
  const frame = (_, metadata) => {
    if (stopped) return;
    if (Number.isFinite(metadata.mediaTime)) {
      presented = true;
      show(metadata.mediaTime);
    }
    handle = video.requestVideoFrameCallback(frame);
  };
  const events = ["loadeddata", "timeupdate", "pause", "seeked", "ended"];
  for (const event of events) video.addEventListener(event, fallback);
  fallback();
  if (video.requestVideoFrameCallback) handle = video.requestVideoFrameCallback(frame);
  return () => {
    stopped = true;
    if (handle != null) video.cancelVideoFrameCallback(handle);
    for (const event of events) video.removeEventListener(event, fallback);
  };
}

// Only the clock updates at the presentation rate. The stock slider keeps its own time.
export function MTKVideoClock({react, video, source, duration, intl}) {
  const [seconds, show] = react.useState(0);
  react.useLayoutEffect(() => MTKwatchVideo(video.current, show), [video, source]);
  const text = intl.formatMessage({
    id: "markdown.video.progress", defaultMessage: "{currentTime} / {duration}"
  }, {
    currentTime: MTKvideoTime(seconds, duration), duration: MTKvideoTime(duration, duration)
  });
  return react.createElement("span", {
    className: "shrink-0 text-xs whitespace-nowrap text-secondary tabular-nums",
    "data-mtk-video-clock": ""
  }, text);
}
