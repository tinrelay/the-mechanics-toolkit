import assert from "node:assert/strict";
import {readRendererModule} from "../src/renderer-module.mjs";
import {players} from "../patches/video-clock/owners.mjs";

// Exercise the compiled player's refs, elapsed label and seek handlers together.
// Stub the surrounding menu, icons, JSX and memo cache, never the player clock.
function mount(owner) {
  const callbacks = new Map(), listeners = new Map(), cleanups = [];
  let next = 0, state, component;
  const video = {
    currentTime: 0, duration: 12.5, videoWidth: 320, paused: true,
    requestVideoFrameCallback(fn) { callbacks.set(++next, fn); return next; },
    cancelVideoFrameCallback(id) { callbacks.delete(id); },
    addEventListener(type, fn) { listeners.set(type, fn); },
    removeEventListener(type, fn) { if (listeners.get(type) === fn) listeners.delete(type); }
  };
  const element = (type, props, child) => ({type, props: child == null ? props : {...props, children: child}});
  const react = {
    useRef: current => ({current}), useState: initial => [initial, () => {}],
    useEffect() {}, useLayoutEffect() {}, createElement: element
  };
  const intl = {formatMessage: (message, values) => message.defaultMessage.replace(/\{(\w+)\}/g,
    (_, key) => values[key]), formatNumber: String};
  const modules = {
    PsLZ: react, Kkz8: {jsx: element, jsxs: element},
    tB0X: {c: n => Array(n).fill(Symbol.for("react.memo_cache_sentinel"))},
    Wm8S: {w: () => intl}, JwQs: {B: (_, src) => src}, aQQo: {P: fn => fn},
    z26k: {I() {}, b() {}}, on57: {A: value => value}, G6yb: {m: {}}
  };
  const load = name => modules[name] ?? {};
  load.n = () => () => n => n;
  load.d = (_, getters) => { component = getters.i; };
  Function(...owner.parameters, readRendererModule(owner))({}, {}, load);
  const root = component()({src:"example.mp4",durationHint:video.duration});
  const [media, , , , controls] = root.props.children;
  assert.equal(media.type, "video");
  assert.equal(typeof media.props.onClick, "function");
  media.props.ref(video);
  const [, seek, label] = controls.props.children[0].props.children;
  const slider = seek.props.children.props;
  assert.equal(slider.label, "Seek in video");
  assert.equal(typeof slider.onKeyDown, "function");
  slider.onValueChange([4.809]);
  assert.equal(video.currentTime, 4.809);
  react.useState = initial => {
    state = initial;
    return [state, value => {state = value;}];
  };
  react.useLayoutEffect = fn => cleanups.push(fn());
  assert.equal(typeof label.type, "function");
  const render = () => label.type(label.props);
  assert.equal(render().props["data-mtk-video-clock"], "");
  react.useState = () => [state, () => {}];
  react.useLayoutEffect = () => {};
  return {
    listeners, callbacks, slider,
    text: () => render().props.children,
    frame(seconds) {
      const batch = [...callbacks.values()];
      callbacks.clear();
      for (const fn of batch) fn(0, {mediaTime: seconds});
    },
    close() { for (const fn of cleanups) fn?.(); }
  };
}

for (const owner of players(process.argv[2])) {
  const player = mount(owner);
  player.frame(4.8);
  assert.equal(player.text(), "0:04.800 / 0:12.500");
  player.slider.onValueChange([4.822]);
  player.frame(4 + 49 / 60);
  assert.equal(player.text(), "0:04.817 / 0:12.500");
  player.listeners.get("pause")?.();
  assert.equal(player.text(), "0:04.817 / 0:12.500");
  player.frame(5.041708);
  assert.equal(player.text(), "0:05.042 / 0:12.500");
  assert.equal(player.callbacks.size, 1);
  player.close();
  assert.equal(player.callbacks.size, 0);
  assert.equal(player.listeners.size, 0);
}
console.log("Markdown video clock passed on all four player modules");
