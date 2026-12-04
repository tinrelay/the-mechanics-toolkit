

export const linuxBuild10954 = {
  activityToggle: "onToggle:e=>{let t=!G;if(N.current=e,f==null){j(t);return}f(t)}",
  turn: {
    react: "z()",
    ownerFunction: "function rl(e){let t=(0,kl.c)(189),",
    owner: "preventAutoCollapse:Ue||In",
    appliedOwner: "preventAutoCollapse:Ue||In||MTKreasoningRetained",
    decisionBefore: "let He=Ve,Ue=x(ut,He)",
    decisionAfter: "let He=Ve,MTKreasoningRetained=MTKuseReasoningRetention(s),Ue=x(ut,He)"
  },
  thread: {
    react: "Vj",
    ownerFunction: "function Lj({conversationId:e,",
    owner: "We.current=fe},[e,u,fe,S,X])",
    decisionBefore: "usesUnifiedTimeline:x}){let S=ge(sa)",
    decisionAfter: "usesUnifiedTimeline:x}){let MTKreasoningThreadRetained=MTKuseReasoningThreadRetention(e),S=ge(sa)",
    collapseBefore: "n!=null&&n!==fe&&!Rj(r)&&fA(S,{conversationId:e,turnSearchKey:n},!0),We.current=fe},[e,u,fe,S,X])",
    collapseAfter: "n!=null&&n!==fe&&!Rj(r)&&!MTKreasoningThreadRetained&&fA(S,{conversationId:e,turnSearchKey:n},!0),We.current=fe},[e,u,fe,S,X,MTKreasoningThreadRetained])",
    appliedCollapse: "!MTKreasoningThreadRetained&&fA(S,{conversationId:e,turnSearchKey:n},!0)",
    appliedDependencies: "[e,u,fe,S,X,MTKreasoningThreadRetained]"
  }
};

export const linuxBuild9647 = {
  activityToggle: "onToggle:e=>{let t=!J;if(M.current=e,d==null){A(t);return}d(t)}",
  turn: {
    react: "K", ownerFunction: "function Z(e){let t=(0,Ba.c)(182),",
    owner: "preventAutoCollapse:St||ir",
    appliedOwner: "preventAutoCollapse:St||ir||MTKreasoningRetained",
    decisionBefore: "let R=yt,St=H(Ir,R)",
    decisionAfter: "let R=yt,MTKreasoningRetained=MTKuseReasoningRetention(l),St=H(Ir,R)"
  },
  thread: {
    react: "wM", ownerFunction: "function bM({conversationId:e,",
    owner: "Ge.current=le},[e,l,le,b,fe])",
    decisionBefore: "usesUnifiedTimeline:y}){let b=Sc(Hc)",
    decisionAfter: "usesUnifiedTimeline:y}){let MTKreasoningThreadRetained=MTKuseReasoningThreadRetention(e),b=Sc(Hc)",
    collapseBefore: "for(let t of i)gA(b,{conversationId:e,turnSearchKey:t},!0);Ge.current=le},[e,l,le,b,fe])",
    collapseAfter: "if(!MTKreasoningThreadRetained)for(let t of i)gA(b,{conversationId:e,turnSearchKey:t},!0);Ge.current=le},[e,l,le,b,fe,MTKreasoningThreadRetained])",
    appliedCollapse: "if(!MTKreasoningThreadRetained)for(let t of i)gA(b,{conversationId:e,turnSearchKey:t},!0)",
    appliedDependencies: "[e,l,le,b,fe,MTKreasoningThreadRetained]"
  }
};
