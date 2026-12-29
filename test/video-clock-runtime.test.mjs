import assert from "node:assert/strict";
import {MTKvideoTime, MTKwatchVideo} from "../patches/video-clock/runtime.mjs";

for (const [seconds, expected] of [
  [0, "0:00.000"], [-1, "0:00.000"], [NaN, "0:00.000"], [Infinity, "0:00.000"],
  [4.800, "0:04.800"], [289 / 60, "0:04.817"], [115 * 1001 / 24000, "0:04.796"],
  [59.9996, "1:00.000"], [3600.123, "60:00.123"]
]) assert.equal(MTKvideoTime(seconds, seconds), expected);
assert.equal(MTKvideoTime(3.2, 601), "00:03.200");
assert.equal(MTKvideoTime(599.9999, 601), "10:00.000");

const video = new EventTarget();
video.currentTime = 1;
const times = [];
const stop = MTKwatchVideo(video, value => times.push(value));
for (const type of ["timeupdate", "seeked", "pause"]) {
  video.currentTime += 1;
  video.dispatchEvent(new Event(type));
}
stop();
video.currentTime = 5;
video.dispatchEvent(new Event("timeupdate"));
assert.deepEqual(times, [1, 2, 3, 4], "playhead fallback works without frame callbacks and detaches");

let callback;
video.requestVideoFrameCallback = fn => { callback = fn; return 17; };
video.cancelVideoFrameCallback = id => assert.equal(id, 17);
const detach = MTKwatchVideo(video, value => times.push(value));
callback(0, {mediaTime: 4.8});
video.currentTime = 4.825;
video.dispatchEvent(new Event("seeked"));
assert.equal(times.at(-1), 4.8, "unpresented seek target must not replace the visible frame");
callback(0, {mediaTime: 4.816667});
video.dispatchEvent(new Event("timeupdate"));
video.dispatchEvent(new Event("pause"));
assert.equal(times.at(-1), 4.816667, "pause preserves the last presented frame");
detach();
callback(0, {mediaTime: 9});
assert.equal(times.at(-1), 4.816667, "a detached source cannot write a late frame");
console.log("Video clock timing and cleanup passed");
