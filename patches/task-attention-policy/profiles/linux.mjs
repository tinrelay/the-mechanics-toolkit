export const linuxBuild10954 = {
  suffix: "10954Linux",
  pristineAppRoot: "function Bzc(){let e=(0,Uzc.c)(12),",
  appRootBefore: "function Bzc(){MTKuseAgentRoster();MTKusePaletteBootstrap();",
  appRootAfter: "function Bzc(){MTKuseAttentionBootstrap10954Linux();MTKuseAgentRoster();MTKusePaletteBootstrap();",
  scopeAfter: "Qr(X)",
  react: "Wzc",
  decoder: "Mw",
  localMatch: "null,n.threadId",
  remoteMatch: "null,n.taskId",
  atomFactoryContract: "dzn=Cs(X,0)",
  atomBefore: "dzn=Cs(X,0),fzn=cs(X,e=>0",
  atomAfter: "MTKattentionPolicyAtom=Cs(X,0),dzn=Cs(X,0),fzn=cs(X,e=>0",
  dockBefore: "s=t===`work`?LAn({cloudThreadsAllowed:i,localThreadsAllowed:rT(e(p_)),threadKeys:o}):o;return r+",
  dockAfter: "s=t===`work`?LAn({cloudThreadsAllowed:i,localThreadsAllowed:rT(e(p_)),threadKeys:o}):o,c=e(MTKattentionPolicyAtom);c!=null&&(s=s.filter(t=>!MTKattentionIgnoredThread10954Linux(e,t)));return r+",
  notificationOwner: "function lNc(e,t){Ki.info(`[desktop-notifications] service starting`)",
  notificationBefore: "let i=TOr(e.getConversation(t.conversationId)),{navigationPath:a,navigateToNotification:o}=h(t.conversationId)",
  notificationAfter: "let i=TOr(e.getConversation(t.conversationId));if(MTKattentionIgnored10954Linux(i,t.conversationId)){Ki.debug(`[desktop-notifications] suppressed task-attention-policy turn-complete`,{safe:{conversationId:t.conversationId},sensitive:{}});return}let{navigationPath:a,navigateToNotification:o}=h(t.conversationId)",
  primaryOwner: "function CVs(e){let t=(0,TVs.c)(155),",
  primaryReact: "xVs",
  titleBefore: "Mt=zr(yBs,{hostId:tt??`local`,threadId:n})??Xe?.title??null,Nt=",
  titleAfter: "Mt=zr(yBs,{hostId:tt??`local`,threadId:n})??Xe?.title??null,MTKattentionIgnoredForTask=MTKuseTaskAttention10954Linux(Mt,n),Nt=",
  pristinePrimary: [
    "let Qt=Zt,$t;",
    "hasUnreadTurn:!Gt&&mt===!0"
  ],
  patchedPrimary: [
    "let Qt=MTKattentionIgnoredForTask?{...Zt,unread:!1,unreadCount:0}:Zt,$t;",
    "hasUnreadTurn:!MTKattentionIgnoredForTask&&!Gt&&mt===!0"
  ],
  applied: {
    app: [
      "const MTKattentionRosterBridge=1",
      "MTKattentionPolicyAtom=Cs(X,0)",
      "function MTKattentionIgnoredThread10954Linux(",
      "function MTKattentionSubscribe10954Linux(",
      "function MTKuseAttentionBootstrap10954Linux(",
      "function Bzc(){MTKuseAttentionBootstrap10954Linux();MTKuseAgentRoster();MTKusePaletteBootstrap();",
      "s=s.filter(t=>!MTKattentionIgnoredThread10954Linux(e,t))",
      "[desktop-notifications] suppressed task-attention-policy turn-complete"
    ],
    primary: [
      "function MTKuseTaskAttention10954Linux(",
      "MTKattentionIgnoredForTask=MTKuseTaskAttention10954Linux(Mt,n)",
      "let Qt=MTKattentionIgnoredForTask?{...Zt,unread:!1,unreadCount:0}:Zt",
      "hasUnreadTurn:!MTKattentionIgnoredForTask&&!Gt&&mt===!0"
    ]
  }
};

export const linuxBuild9647 = {
  suffix: "9647Linux",
  pristineAppRoot: "function PYs(){let e=(0,LYs.c)(12),",
  appRootBefore: "function PYs(){MTKuseAgentRoster();MTKusePaletteBootstrap();",
  appRootAfter: "function PYs(){MTKuseAttentionBootstrap9647Linux();MTKuseAgentRoster();MTKusePaletteBootstrap();",
  scopeAfter: "tm(Q)",
  react: "RYs",
  decoder: "Nj",
  localMatch: "null,n.conversationId??n.threadId",
  remoteMatch: "n.task?.title,n.task?.id",
  atomFactoryContract: "function Fp(e,t,n){let r=Np(`signal`,e,",
  atomBefore: "U3a,W3a=t((()=>{X(),dT(),WL(),$(),IO(),iNi(),m$(),uM(),FH(),Fj(),WH(),U3a=Y(Q,({get:e})=>",
  atomAfter: "U3a,W3a=t((()=>{X(),dT(),WL(),$(),IO(),iNi(),m$(),uM(),FH(),Fj(),WH(),MTKattentionPolicyAtom=Fp(Q,0),U3a=Y(Q,({get:e})=>",
  dockBefore: "s=t===`work`?Wxr({cloudThreadsAllowed:i,localThreadsAllowed:nM(e(aT)),threadKeys:o}):o;return r+",
  dockAfter: "s=t===`work`?Wxr({cloudThreadsAllowed:i,localThreadsAllowed:nM(e(aT)),threadKeys:o}):o,c=e(MTKattentionPolicyAtom);c!=null&&(s=s.filter(t=>!MTKattentionIgnoredThread9647Linux(e,t)));return r+",
  notificationOwner: "function uHs(e,t){l.info(`[desktop-notifications] service starting`)",
  notificationBefore: "let a=VR(e.getConversation(t.conversationId)),{navigationPath:o,navigateToNotification:s}=g(t.conversationId)",
  notificationAfter: "let a=VR(e.getConversation(t.conversationId));if(MTKattentionIgnored9647Linux(a,t.conversationId)){l.debug(`[desktop-notifications] suppressed task-attention-policy turn-complete`,{safe:{conversationId:t.conversationId},sensitive:{}});return}let{navigationPath:o,navigateToNotification:s}=g(t.conversationId)",
  primaryOwner: "function FDn(e){let t=(0,LDn.c)(146),",
  primaryReact: "NDn",
  titleBefore: "gt=CC(GEn,{hostId:Ge??`local`,threadId:n})??ze?.title??null,_t=CC(qT,n)??ze?.threadSource",
  titleAfter: "gt=CC(GEn,{hostId:Ge??`local`,threadId:n})??ze?.title??null,MTKattentionIgnoredForTask=MTKuseTaskAttention9647Linux(gt,n),_t=CC(qT,n)??ze?.threadSource",
  pristinePrimary: [
    "):Ft=t[25];let It=Ft,Lt;t[26]",
    "Bt=zt==null?[]:[zt]",
    "):Gt=t[45];let Kt=Gt,qt;t[46]",
    "hasUnreadTurn:!kt&&et===!0"
  ],
  patchedPrimary: [
    "):Ft=t[25];let It=MTKattentionIgnoredForTask?{...Ft,unread:!1,unreadCount:0}:Ft,Lt;t[26]",
    "Bt=MTKattentionIgnoredForTask?[]:zt==null?[]:[zt]",
    "):Gt=t[45];let Kt=MTKattentionIgnoredForTask?void 0:Gt,qt;t[46]",
    "hasUnreadTurn:!MTKattentionIgnoredForTask&&!kt&&et===!0"
  ],
  applied: {
    app: [
      "const MTKattentionRosterBridge=1",
      "MTKattentionPolicyAtom=Fp(Q,0)",
      "function MTKattentionIgnoredThread9647Linux(",
      "function MTKattentionSubscribe9647Linux(",
      "function MTKuseAttentionBootstrap9647Linux(",
      "function PYs(){MTKuseAttentionBootstrap9647Linux();MTKuseAgentRoster();MTKusePaletteBootstrap();",
      "s=s.filter(t=>!MTKattentionIgnoredThread9647Linux(e,t))",
      "[desktop-notifications] suppressed task-attention-policy turn-complete"
    ],
    primary: [
      "function MTKuseTaskAttention9647Linux(",
      "MTKattentionIgnoredForTask=MTKuseTaskAttention9647Linux(gt,n)",
      "let It=MTKattentionIgnoredForTask?{...Ft,unread:!1,unreadCount:0}:Ft",
      "Bt=MTKattentionIgnoredForTask?[]:zt==null?[]:[zt]",
      "let Kt=MTKattentionIgnoredForTask?void 0:Gt",
      "hasUnreadTurn:!MTKattentionIgnoredForTask&&!kt&&et===!0"
    ]
  }
};
