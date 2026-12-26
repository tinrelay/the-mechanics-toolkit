// One persistent, nonmodal review window for app-context and tool-description changes.
// The page has no Node access; its only action is acknowledging a random, in-memory notice ID.
export function instructionNoticeRuntime(){return String.raw`
let MTKinstructionNoticeWindow=null,MTKinstructionNoticeLoaded=!1;const MTKinstructionNotices=new Map;
function MTKinstructionNoticeEscape(e){return String(e).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}
function MTKinstructionNoticeRender(){
 const e=MTKinstructionNoticeWindow;if(e==null||e.isDestroyed())return;
 if(MTKinstructionNotices.size===0){e.close();return}
 if(!MTKinstructionNoticeLoaded)return;
 const t=[...MTKinstructionNotices].map(([e,t])=>'<section><h2>'+MTKinstructionNoticeEscape(t.message)+'</h2><p>'+MTKinstructionNoticeEscape(t.detail)+'</p>'+(t.description==null?'':'<details><summary>Show exact description</summary><p>'+MTKinstructionNoticeEscape(t.description)+'</p></details>')+'<button data-id="'+MTKinstructionNoticeEscape(e)+'">OK</button></section>').join("");
 return e.webContents.executeJavaScript("document.getElementById('changes').innerHTML="+JSON.stringify(t)).catch(()=>e.close())
}
function MTKshowInstructionNotice(e,t){return new Promise((r,n)=>{
 const i=MTKoverrideCrypto.randomUUID();MTKinstructionNotices.set(i,{message:t.message,detail:t.detail,description:t.description,resolve:r});
 try{if(MTKinstructionNoticeWindow!=null){MTKinstructionNoticeRender();return}
 const a=new e.BrowserWindow({width:540,height:360,title:"Instructions changed",modal:!1,show:!1,alwaysOnTop:!0,minimizable:!1,maximizable:!1,fullscreenable:!1,webPreferences:{sandbox:!0,contextIsolation:!0,nodeIntegration:!1,partition:"tmtk-instruction-notices",navigateOnDragDrop:!1}});
 MTKinstructionNoticeWindow=a;MTKinstructionNoticeLoaded=!1;
 a.on("closed",()=>{MTKinstructionNoticeWindow=null;MTKinstructionNoticeLoaded=!1;const e=[...MTKinstructionNotices.values()];MTKinstructionNotices.clear();for(const t of e)t.resolve({response:-1})});
 a.webContents.setWindowOpenHandler(()=>({action:"deny"}));
 a.webContents.on("will-navigate",(e,t)=>{e.preventDefault();if(!t.startsWith("tmtk-instruction-ack:"))return;const r=t.slice("tmtk-instruction-ack:".length),n=MTKinstructionNotices.get(r);if(n==null)return;MTKinstructionNotices.delete(r);n.resolve({response:0});MTKinstructionNoticeRender()});
 a.webContents.on("render-process-gone",()=>a.close());
 const s=MTKoverrideCrypto.randomUUID(),o='<!doctype html><html><head><meta charset="utf-8"><title>Instructions changed</title><meta http-equiv="Content-Security-Policy" content="default-src &#39;none&#39;; script-src &#39;nonce-'+s+'&#39;; style-src &#39;unsafe-inline&#39;"><style>:root{color-scheme:light dark;font:14px system-ui}body{margin:20px}h1{font-size:20px}h2{font-size:15px;margin:0 0 8px}p{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.45}details{margin-bottom:12px}summary{cursor:pointer}section{border:1px solid GrayText;border-radius:8px;padding:14px;margin:14px 0}button{font:inherit;padding:5px 22px;cursor:pointer}</style></head><body><h1>Instructions changed</h1><p>You can keep using Codex while reviewing these changes. Acknowledge each one with OK.</p><main id="changes"></main><script nonce="'+s+'">document.addEventListener("click",event=>{const button=event.target.closest("button[data-id]");if(button)location.href="tmtk-instruction-ack:"+button.dataset.id})</script></body></html>';
 void a.loadURL("data:text/html;charset=utf-8,"+encodeURIComponent(o)).then(async()=>{if(MTKinstructionNoticeWindow!==a||a.isDestroyed())return;MTKinstructionNoticeLoaded=!0;await MTKinstructionNoticeRender();if(!a.isDestroyed())a.showInactive()}).catch(()=>a.close())
 }catch(e){MTKinstructionNotices.delete(i);n(e)}
})}
`}
