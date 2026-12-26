import assert from "node:assert/strict";
import {EventEmitter} from "node:events";
import {runInNewContext} from "node:vm";

export async function probeInstructionNotice(functions,text) {
  let serial=0,failLoad=false;
  const windows=[];
  class Window extends EventEmitter {
    constructor(options){super();this.options=options;this.loading=true;this.webContents=new EventEmitter;
      this.webContents.isLoadingMainFrame=()=>this.loading;
      this.webContents.setWindowOpenHandler=handler=>{this.openHandler=handler};
      this.webContents.executeJavaScript=async code=>runInNewContext(code,{document:{getElementById:()=>({set innerHTML(value){windows.at(-1).rows=value}})}});
      windows.push(this);
    }
    // Electron can emit this event before its loading flag resets. Completion owns readiness.
    async loadURL(url){this.url=url;if(failLoad)throw Error("load failed");this.webContents.emit("did-finish-load")}
    showInactive(){this.shown=true}
    focus(){throw Error("instruction review must not steal composer focus")}
    isDestroyed(){return this.closed??false}
    close(){this.closed=true;this.emit("closed")}
  }
  const names=["MTKinstructionNoticeEscape","MTKinstructionNoticeRender","MTKshowInstructionNotice"];
  const code=names.map(name=>{assert.ok(functions.has(name),"actual packaged nonmodal helper: "+name);return text(functions.get(name))}).join("\n");
  const show=Function(code.includes("MTKoverrideCrypto.")?"MTKoverrideCrypto":"P","let MTKinstructionNoticeWindow=null,MTKinstructionNoticeLoaded=false;const MTKinstructionNotices=new Map;"+code+";return MTKshowInstructionNotice")({randomUUID:()=>"notice-"+(++serial)});
  const native={BrowserWindow:Window};
  let firstResult,secondResult;
  const first=show(native,{message:"Tool instructions changed",detail:"One <unsafe> & literal tool name",description:"Use <page> & </details> literally."}).then(value=>{firstResult=value});
  const second=show(native,{message:"App instructions changed",detail:"Another change"}).then(value=>{secondResult=value});
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(windows.length,1,"multiple changes share one review window");
  const win=windows[0];
  assert.equal(win.options.modal,false,"the native window does not block the main chat");
  assert.equal(win.options.show,false);assert.equal(win.shown,true,"shown without taking composer focus");
  assert.equal(win.options.alwaysOnTop,true,"the persistent notice stays visible");
  assert.equal(win.options.webPreferences.nodeIntegration,false);assert.equal(win.options.webPreferences.sandbox,true);
  assert.equal(win.options.webPreferences.contextIsolation,true);assert.equal(win.options.webPreferences.partition,"tmtk-instruction-notices");
  assert.deepEqual(win.openHandler(),{action:"deny"});
  assert.equal(typeof win.rows,"string","change rows and OK render even while the load-event flag is still true");
  assert.ok(win.rows.includes("&lt;unsafe&gt; &amp; literal"),"upstream labels remain literal text");
  assert.ok(win.rows.includes("Use &lt;page&gt; &amp; &lt;/details&gt; literally."),"exact tool wording is escaped");
  assert.equal((win.rows.match(/<details>/g)??[]).length,1,"only tool notices carry a description");
  assert.equal((win.rows.match(/<button /g)??[]).length,2,"each change has its own OK");
  assert.equal(firstResult,undefined);assert.equal(secondResult,undefined,"being displayed never acknowledges a change");
  const ids=[...win.rows.matchAll(/data-id="([^"]+)"/g)].map(match=>match[1]);
  let prevented=0;
  const navigate=url=>win.webContents.emit("will-navigate",{preventDefault(){prevented++}},url);
  navigate("https://example.invalid/");navigate("tmtk-instruction-ack:unknown");
  await Promise.resolve();assert.equal(firstResult,undefined);assert.equal(secondResult,undefined);
  const html=decodeURIComponent(win.url.slice(win.url.indexOf(",")+1)),script=html.match(/<script nonce="[^"]+">(.*?)<\/script>/s)[1];
  assert.ok(html.includes('<title>Instructions changed</title>'),'the native title never falls back to a data URL');
  let click;const location={};runInNewContext(script,{document:{addEventListener(type,handler){assert.equal(type,"click");click=handler}},location});
  click({target:{closest:()=>({dataset:{id:ids[0]}})}});navigate(location.href);
  await first;assert.deepEqual(firstResult,{response:0});assert.equal(secondResult,undefined);
  assert.equal(win.closed,undefined,"one acknowledgment does not hide another pending change");
  assert.equal((win.rows.match(/<button /g)??[]).length,1);
  navigate("tmtk-instruction-ack:"+ids[0]);await Promise.resolve();assert.equal(secondResult,undefined,"stale acknowledgment cannot accept another row");
  win.close();await second;assert.deepEqual(secondResult,{response:-1},"closing the window leaves the other change unacknowledged");
  assert.equal(prevented,4,"all attempted renderer navigations are intercepted");
  const retry=show(native,{message:"Tool instructions changed",detail:"Retry"});
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(windows.length,2);const again=windows[1],id=again.rows.match(/data-id="([^"]+)"/)[1];
  again.webContents.emit("will-navigate",{preventDefault(){}},"tmtk-instruction-ack:"+id);
  assert.deepEqual(await retry,{response:0});assert.equal(again.closed,true,"the last OK closes the review window");
  failLoad=true;assert.deepEqual(await show(native,{message:"Tool instructions changed",detail:"Load failure"}),{response:-1},"failed display never acknowledges a change");
}
