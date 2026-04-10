import { useState, useEffect, useRef } from "react";

const C = {
  Bg:"#0B0B0F", Surface:"#121218", Card:"#18181F", CardHov:"#1E1E28",
  Border:"rgba(255,255,255,0.07)", BorderStrong:"rgba(255,255,255,0.11)",
  Text:"#FFFFFF", TextSub:"#D4D4D8", TextMuted:"#A1A1AA", TextDim:"#71717A",
  Accent:"#22C55E", Error:"#EF4444", Star:"#EAB308", Hot:"#EF4444",
};

const FEATURED = [
  { id:"f1", title:"Power & Justice",     subtitle:"Malcolm X × Martin Luther King Jr.", label:"EXCLUSIVE SERIES",      dur:"48 min", tag:"History",    bg:"#1E1A2C", emoji:"⚖️" },
  { id:"f2", title:"The Nature of Truth", subtitle:"Socrates × Nietzsche × Camus",        label:"PHILOSOPHY · 3 VOICES", dur:"61 min", tag:"Philosophy", bg:"#1A221A", emoji:"🔦" },
  { id:"f3", title:"Empire's End",        subtitle:"Julius Caesar × Napoleon",             label:"HISTORY · LIVE DEBATE", dur:"52 min", tag:"Strategy",   bg:"#241A10", emoji:"🏛️" },
];
const CONTINUE = [
  { id:"c1", title:"On Revolution",   speakers:"Che Guevara × Rosa Luxemburg",  pct:62, emoji:"✊", bg:"#1C1C2C" },
  { id:"c2", title:"The Machine Age", speakers:"Tesla × Edison",                pct:31, emoji:"⚡", bg:"#1A241A" },
  { id:"c3", title:"Women & Power",   speakers:"Cleopatra × Eleanor Roosevelt", pct:78, emoji:"👑", bg:"#241A24" },
  { id:"c4", title:"God is Dead?",    speakers:"Nietzsche × Augustine",         pct:19, emoji:"🕯️", bg:"#242018" },
];
const RECOMMENDED = [
  { id:"r1", title:"Art of War Revisited",    cat:"Strategy",   time:"38 min", rating:"4.9", emoji:"⚔️", bg:"#1A2418" },
  { id:"r2", title:"Mind Over Matter",        cat:"Philosophy", time:"44 min", rating:"4.8", emoji:"🧠", bg:"#1C1A2C" },
  { id:"r3", title:"Democracy's Fault Lines", cat:"Politics",   time:"55 min", rating:"4.7", emoji:"🗳️", bg:"#241A1A" },
  { id:"r4", title:"The Cosmos Explained",    cat:"Science",    time:"67 min", rating:"5.0", emoji:"🔭", bg:"#1A1E2C" },
];
const TRENDING = [
  { id:"t1", title:"Surveillance in 2026", cat:"Technology", time:"41 min", hot:true,  emoji:"👁️", bg:"#241A1C" },
  { id:"t2", title:"Capital & Labor",      cat:"Economics",  time:"58 min", hot:false, emoji:"⚙️", bg:"#241E14" },
  { id:"t3", title:"The Future of War",    cat:"Military",   time:"34 min", hot:true,  emoji:"🛡️", bg:"#18182A" },
  { id:"t4", title:"Language & Power",     cat:"Linguistics",time:"49 min", hot:false, emoji:"📖", bg:"#141E1E" },
];
const TOPICS = [
  { id:"tp1", label:"Power",       count:"142 eps", emoji:"👑", bg:"#1C1A28" },
  { id:"tp2", label:"Technology",  count:"89 eps",  emoji:"⚡", bg:"#161C28" },
  { id:"tp3", label:"Philosophy",  count:"201 eps", emoji:"💡", bg:"#1E162C" },
  { id:"tp4", label:"War",         count:"118 eps", emoji:"⚔️", bg:"#261414" },
  { id:"tp5", label:"Society",     count:"176 eps", emoji:"🌐", bg:"#141E1E" },
  { id:"tp6", label:"AI & Future", count:"64 eps",  emoji:"🤖", bg:"#14201A" },
];
const NAV = [
  { ico:"🏠", lbl:"Home" }, { ico:"🔍", lbl:"Explore" },
  { ico:"✦", lbl:"Create" }, { ico:"📚", lbl:"Library" }, { ico:"👤", lbl:"Profile" },
];
const CHIPS = ["For you","Conversations","Stations","Saved"];

const PLAYER_EP = {
  title:"Power & Justice", subtitle:"Malcolm X × Martin Luther King Jr.",
  tag:"History", dur:"48 min", bg:"#1E1A2C", emoji:"⚖️",
  transcript:[
    { speaker:"Malcolm X", color:"#EF4444", text:"The question is not whether we want power — it's whether we're willing to seize it by any means necessary." },
    { speaker:"MLK Jr.",   color:"#22C55E", text:"Power without love is reckless and abusive, and love without power is sentimental and anemic." },
    { speaker:"Malcolm X", color:"#EF4444", text:"You don't stick a knife in a man's back nine inches, pull it out six, then call it progress." },
    { speaker:"MLK Jr.",   color:"#22C55E", text:"Darkness cannot drive out darkness; only light can do that. Hate cannot drive out hate; only love can do that." },
    { speaker:"Malcolm X", color:"#EF4444", text:"We didn't land on Plymouth Rock — Plymouth Rock landed on us." },
    { speaker:"MLK Jr.",   color:"#22C55E", text:"The arc of the moral universe is long, but it bends toward justice." },
  ]
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body,#root{height:100%;width:100%}
body{background:${C.Bg};font-family:'Inter',system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden}

/* APP SHELL — full viewport */
.app{display:flex;flex-direction:column;height:100vh;width:100vw;background:${C.Bg};position:relative;overflow:hidden}

/* STATES */
.state-error{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px 24px;gap:12px}
.state-error-title{font-size:18px;font-weight:700;color:${C.Text}}
.state-error-msg{font-size:14px;color:${C.TextMuted};text-align:center;max-width:320px}
.retry-btn{margin-top:8px;background:${C.Accent};color:#000;font-weight:700;font-size:14px;padding:11px 28px;border-radius:8px;border:none;cursor:pointer;font-family:inherit}

/* SKELETON */
@keyframes shimmer{0%{opacity:.10}50%{opacity:.28}100%{opacity:.10}}
.shimmer{background:rgba(255,255,255,0.15);border-radius:10px;animation:shimmer 1.2s ease-in-out infinite}

/* SCROLL */
.scroll{flex:1;overflow-y:auto;overflow-x:hidden;scrollbar-width:none}
.scroll::-webkit-scrollbar{display:none}
.scroll-inner{padding-bottom:24px}

/* STICKY HEADER */
.sticky-hdr{position:sticky;top:0;z-index:20;background:${C.Bg}}
.hdr-row{display:flex;align-items:center;padding:14px 24px 10px;max-width:1200px;margin:0 auto;width:100%}
.wordmark{flex:1;display:flex;align-items:center;gap:8px}
.wordmark-icon{width:32px;height:22px;background:${C.Accent};border-radius:5px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.wordmark-tri{width:0;height:0;border-style:solid;border-width:5.5px 0 5.5px 10px;border-color:transparent transparent transparent #000}
.wordmark-text{font-size:19px;font-weight:800;color:${C.Text};letter-spacing:-.6px}
.hdr-actions{display:flex;gap:2px;align-items:center}
.icon-btn{width:40px;height:40px;border-radius:50%;background:transparent;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:20px;color:${C.TextSub};transition:background .12s;position:relative}
.icon-btn:hover{background:rgba(255,255,255,0.07)}
.notif-badge{position:absolute;top:6px;right:5px;min-width:16px;height:16px;border-radius:8px;background:#FF0000;color:#fff;font-size:8px;font-weight:800;display:flex;align-items:center;justify-content:center;padding:0 3px;border:1.5px solid ${C.Bg};font-family:inherit}

/* CHIPS */
.chips-outer{max-width:1200px;margin:0 auto;width:100%}
.chips-wrap{overflow-x:auto;scrollbar-width:none;padding:0 24px 12px}
.chips-wrap::-webkit-scrollbar{display:none}
.chips{display:flex;gap:8px;width:max-content}
.chip{display:flex;align-items:center;justify-content:center;height:32px;padding:0 14px;border-radius:8px;background:${C.Card};border:none;font-family:inherit;font-size:13px;font-weight:500;color:${C.TextSub};white-space:nowrap;cursor:pointer;transition:background .14s,color .14s;letter-spacing:-.1px}
.chip:hover{background:${C.CardHov}}
.chip.on{background:#E8E8E8;color:#0B0B0F;font-weight:600}
.chip-icon{width:32px;padding:0;font-size:16px}

/* CONTENT WIDTH WRAPPER */
.cw{max-width:1200px;margin:0 auto;width:100%}

/* SECTIONS */
.sec{margin-top:24px}
.sec-hdr{display:flex;align-items:center;justify-content:space-between;padding:0 24px;margin-bottom:12px}
.sec-title{font-size:17px;font-weight:700;color:${C.Text};letter-spacing:-.3px}
.sec-act{font-size:13px;font-weight:500;color:${C.TextMuted};cursor:pointer;transition:color .12s}
.sec-act:hover{color:${C.TextSub}}
.hs{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;padding:2px 24px 6px}
.hs::-webkit-scrollbar{display:none}

/* FEATURED CARD */
.fc{flex-shrink:0;width:280px;background:${C.Card};border:1px solid ${C.Border};border-radius:12px;overflow:hidden;cursor:pointer;transition:background .12s,transform .12s}
.fc:hover{background:${C.CardHov};transform:translateY(-2px)}
.fc-img{height:104px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
.fc-emoji{font-size:48px;opacity:.75}
.fc-chip{position:absolute;top:8px;left:8px;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.10);color:${C.TextMuted};font-size:9px;font-weight:600;letter-spacing:.9px;text-transform:uppercase;padding:3px 7px;border-radius:4px}
.fc-dur{position:absolute;top:8px;right:8px;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.08);color:${C.TextMuted};font-size:10px;font-weight:500;padding:3px 7px;border-radius:4px}
.fc-body{padding:10px 14px 14px}
.fc-tag{font-size:11px;font-weight:600;color:${C.Accent};text-transform:uppercase;letter-spacing:.5px;margin-bottom:3px}
.fc-title{font-size:15px;font-weight:700;color:${C.Text};letter-spacing:-.3px;line-height:1.25;margin-bottom:2px}
.fc-sub{font-size:11px;color:${C.TextMuted};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* CONTINUE CARD */
.cc{flex-shrink:0;width:240px;background:${C.Card};border:1px solid rgba(255,255,255,.05);border-radius:12px;padding:12px;cursor:pointer;transition:background .12s,transform .12s}
.cc:hover{background:${C.CardHov};transform:translateY(-2px)}
.cc-row{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.cc-thumb{width:44px;height:44px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:19px;border:1px solid rgba(255,255,255,.06);flex-shrink:0}
.cc-info{flex:1;min-width:0}
.cc-title{font-size:13px;font-weight:600;color:${C.Text};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:-.2px}
.cc-subs{font-size:11px;color:${C.TextMuted};margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.play-target{width:48px;height:48px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;margin:-11px -11px -11px 0}
.play-circle{width:26px;height:26px;border-radius:50%;background:${C.Accent};display:flex;align-items:center;justify-content:center}
.play-tri{width:0;height:0;border-style:solid;border-width:4px 0 4px 7px;border-color:transparent transparent transparent #000;margin-left:2px}
.prog-track{height:2px;background:rgba(255,255,255,.08);border-radius:2px;overflow:hidden;margin-bottom:5px}
.prog-fill{height:100%;background:${C.Accent};border-radius:2px}
.prog-lbl{display:flex;justify-content:space-between;font-size:10px;color:${C.TextDim};font-weight:500}

/* FEED CARD */
.rc{flex-shrink:0;width:172px;cursor:pointer;transition:opacity .12s,transform .12s}
.rc:hover{opacity:.85;transform:translateY(-2px)}
.rc-img{height:100px;border-radius:12px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;margin-bottom:8px;border:1px solid rgba(255,255,255,.06)}
.rc-emoji{font-size:40px}
.hot-badge{position:absolute;top:7px;right:7px;background:${C.Hot};color:#fff;font-size:9px;font-weight:700;padding:2px 6px;border-radius:3px;letter-spacing:.4px;text-transform:uppercase}
.rc-cat{font-size:11px;font-weight:600;color:${C.Accent};text-transform:uppercase;letter-spacing:.5px;margin-bottom:3px}
.rc-title{font-size:13px;font-weight:600;color:${C.Text};line-height:1.35;margin-bottom:4px;letter-spacing:-.2px}
.rc-meta{display:flex;align-items:center;gap:5px;font-size:11px;color:${C.TextMuted};flex-wrap:wrap}
.dot{width:2px;height:2px;background:${C.TextDim};border-radius:50%;flex-shrink:0}
.star{color:${C.Star};font-size:10px}

/* TOPICS GRID */
.topic-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;padding:0 24px}
.tc{height:108px;border-radius:12px;border:1px solid ${C.Border};padding:14px;cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;transition:opacity .12s,transform .12s}
.tc:hover{opacity:.85;transform:translateY(-2px)}
.tc-emoji-bg{position:absolute;top:8px;right:10px;font-size:38px;opacity:.13;pointer-events:none}
.tc-count{font-size:11px;color:${C.TextDim};font-weight:500}
.tc-label{font-size:16px;font-weight:700;color:${C.Text};letter-spacing:-.3px}

/* MINI PLAYER */
.mini{height:62px;flex-shrink:0;background:${C.Surface};border-top:1px solid rgba(255,255,255,.10);display:flex;align-items:center;padding:0 24px;gap:12px;cursor:pointer}
.mini-inner{max-width:1200px;margin:0 auto;width:100%;display:flex;align-items:center;gap:12px}
.mini-art{width:40px;height:40px;border-radius:8px;background:${C.Card};border:1px solid ${C.Border};display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
.mini-info{flex:1;min-width:0}
.mini-title{font-size:13px;font-weight:600;color:${C.Text};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:-.2px}
.mini-sub{font-size:11px;color:${C.TextMuted};margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mini-ctl{display:flex;align-items:center;gap:8px}
.mini-add{width:30px;height:30px;border-radius:7px;background:transparent;border:1px solid rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:15px;color:${C.TextMuted};transition:background .12s}
.mini-add:hover{background:${C.Card};color:${C.Text}}
.mini-play{width:30px;height:30px;border-radius:50%;background:${C.Accent};display:flex;align-items:center;justify-content:center;cursor:pointer;transition:opacity .12s}
.mini-play:hover{opacity:.85}

/* BOTTOM NAV */
.nav{height:60px;flex-shrink:0;background:${C.Surface};border-top:1px solid ${C.Border};display:flex;align-items:center;justify-content:center}
.nav-inner{max-width:600px;width:100%;display:flex;align-items:center;justify-content:space-around}
.ni{display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;flex:1;padding:8px 4px;border-radius:8px;transition:background .12s}
.ni:hover{background:${C.Card}}
.ni-ico{font-size:20px;line-height:1;opacity:.45;transition:opacity .15s}
.ni-lbl{font-size:10px;font-weight:600;color:${C.TextMuted};letter-spacing:.1px}
.ni.on .ni-ico{opacity:1}
.ni.on .ni-lbl{color:${C.Text}}

/* SKELETON */
.skel-hdr-row{display:flex;align-items:center;gap:12px;padding:14px 24px;max-width:1200px;margin:0 auto;width:100%}
.skel-tabs{display:flex;gap:24px;padding:0 24px 12px;max-width:1200px;margin:0 auto;width:100%}
.skel-row{display:flex;gap:12px;padding:0 24px;max-width:1200px;margin:0 auto;width:100%}
.skel-sec-hdr{display:flex;justify-content:space-between;align-items:center;padding:0 24px 12px;margin-top:24px;max-width:1200px;margin-left:auto;margin-right:auto;width:100%}

/* PLAYER SCREEN */
@keyframes slide-up{from{transform:translateY(100%)}to{transform:translateY(0)}}
.player-screen{position:absolute;inset:0;background:${C.Bg};z-index:50;display:flex;flex-direction:column;animation:slide-up .28s cubic-bezier(.32,.72,0,1)}
.player-body{flex:1;overflow-y:auto;scrollbar-width:none;display:flex;flex-direction:column}
.player-body::-webkit-scrollbar{display:none}
.player-inner{max-width:700px;margin:0 auto;width:100%;padding:0 24px 32px;display:flex;flex-direction:column;flex:1}
.player-hdr{display:flex;align-items:center;justify-content:space-between;padding:14px 24px}
.player-hdr-inner{max-width:700px;margin:0 auto;width:100%;display:flex;align-items:center;justify-content:space-between}
.player-back{font-size:24px;cursor:pointer;color:${C.TextSub};width:44px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:50%;transition:background .12s}
.player-back:hover{background:rgba(255,255,255,.07)}
.player-hdr-title{font-size:14px;font-weight:600;color:${C.TextMuted};letter-spacing:-.2px}
.player-art{width:100%;max-width:340px;aspect-ratio:1;border-radius:20px;display:flex;align-items:center;justify-content:center;font-size:100px;border:1px solid ${C.Border};margin:8px auto 0;flex-shrink:0}
.player-meta{margin-top:20px}
.player-tag{font-size:11px;font-weight:600;color:${C.Accent};text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px}
.player-title{font-size:22px;font-weight:800;color:${C.Text};letter-spacing:-.5px;line-height:1.2;margin-bottom:4px}
.player-sub{font-size:13px;color:${C.TextMuted}}
.player-prog-wrap{margin-top:18px}
.player-prog-track{height:4px;background:rgba(255,255,255,.10);border-radius:4px;cursor:pointer;position:relative}
.player-prog-fill{height:100%;background:${C.Accent};border-radius:4px;transition:width .1s}
.player-prog-thumb{width:14px;height:14px;border-radius:50%;background:${C.Accent};position:absolute;top:50%;transform:translate(-50%,-50%);transition:left .1s;box-shadow:0 0 6px rgba(34,197,94,.5)}
.player-times{display:flex;justify-content:space-between;margin-top:7px;font-size:11px;color:${C.TextDim};font-weight:500}
.player-controls{display:flex;align-items:center;justify-content:center;gap:32px;margin-top:18px}
.ctrl-btn{font-size:22px;cursor:pointer;color:${C.TextSub};opacity:.7;transition:opacity .12s;width:44px;height:44px;display:flex;align-items:center;justify-content:center}
.ctrl-btn:hover{opacity:1}
.ctrl-play{width:64px;height:64px;border-radius:50%;background:${C.Accent};display:flex;align-items:center;justify-content:center;cursor:pointer;transition:opacity .12s;flex-shrink:0}
.ctrl-play:hover{opacity:.85}
.ctrl-play-tri{width:0;height:0;border-style:solid;border-width:11px 0 11px 20px;border-color:transparent transparent transparent #000;margin-left:3px}
.ctrl-pause{display:flex;gap:6px;align-items:center;justify-content:center}
.ctrl-pause-bar{width:4px;height:20px;background:#000;border-radius:2px}
.transcript-section{margin-top:24px;flex:1}
.transcript-title{font-size:12px;font-weight:600;color:${C.TextDim};text-transform:uppercase;letter-spacing:.8px;margin-bottom:14px}
.transcript-line{margin-bottom:12px;padding:12px 14px;border-radius:10px;background:${C.Card};border:1px solid ${C.Border};transition:border-color .2s,background .2s}
.transcript-line.active{border-color:rgba(34,197,94,.3);background:#0d2016}
.transcript-speaker{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;margin-bottom:5px}
.transcript-text{font-size:13px;color:${C.TextSub};line-height:1.55;letter-spacing:-.1px}
`;

function useSimulatedState() {
  const [state, setState] = useState("loading");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (state !== "loading") return;
    const t = setTimeout(() => setState("success"), 1400);
    return () => clearTimeout(t);
  }, [state, attempt]);
  return {
    state,
    retry:        () => { setState("loading"); setAttempt(a=>a+1); },
    triggerError: () => setState("error"),
  };
}

function usePlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress]   = useState(0.38);
  useEffect(() => {
    if (!isPlaying) return;
    const t = setInterval(() => setProgress(p => {
      if (p >= 1) { setIsPlaying(false); return 0; }
      return Math.min(p + 0.002, 1);
    }), 200);
    return () => clearInterval(t);
  }, [isPlaying]);
  const activeLine = Math.min(
    Math.floor(progress * PLAYER_EP.transcript.length),
    PLAYER_EP.transcript.length - 1
  );
  return { isPlaying, setIsPlaying, progress, setProgress, activeLine };
}

function Skeleton() {
  return (
    <div>
      <div className="skel-hdr-row">
        <div className="shimmer" style={{width:34,height:34,borderRadius:"50%"}}/>
        <div style={{flex:1}}>
          <div className="shimmer" style={{width:130,height:15,marginBottom:6}}/>
          <div className="shimmer" style={{width:200,height:11}}/>
        </div>
        <div className="shimmer" style={{width:36,height:36,borderRadius:8,marginRight:6}}/>
        <div className="shimmer" style={{width:36,height:36,borderRadius:8}}/>
      </div>
      <div className="skel-tabs">
        {[70,90,64,56].map((w,i)=><div key={i} className="shimmer" style={{width:w,height:13}}/>)}
      </div>
      <div style={{height:1,background:C.Border}}/>
      <div style={{marginTop:24}} className="skel-row">
        {[0,1,2,3].map(i=><div key={i} className="shimmer" style={{flexShrink:0,width:280,height:175}}/>)}
      </div>
      <div className="skel-sec-hdr">
        <div className="shimmer" style={{width:160,height:14}}/>
        <div className="shimmer" style={{width:52,height:12}}/>
      </div>
      <div className="skel-row">
        {[0,1,2,3].map(i=><div key={i} className="shimmer" style={{flexShrink:0,width:240,height:110}}/>)}
      </div>
      <div className="skel-sec-hdr">
        <div className="shimmer" style={{width:185,height:14}}/>
        <div className="shimmer" style={{width:52,height:12}}/>
      </div>
      <div className="skel-row">
        {[0,1,2,3,4].map(i=><div key={i} className="shimmer" style={{flexShrink:0,width:172,height:158}}/>)}
      </div>
    </div>
  );
}

function FeatCard({d, onClick}) {
  return (
    <div className="fc" onClick={onClick}>
      <div className="fc-img" style={{background:d.bg}}>
        <span className="fc-emoji">{d.emoji}</span>
        <span className="fc-chip">{d.label}</span>
        <span className="fc-dur">{d.dur}</span>
      </div>
      <div className="fc-body">
        <div className="fc-tag">{d.tag}</div>
        <div className="fc-title">{d.title}</div>
        <div className="fc-sub">{d.subtitle}</div>
      </div>
    </div>
  );
}

function ContCard({d, onClick}) {
  return (
    <div className="cc" onClick={onClick}>
      <div className="cc-row">
        <div className="cc-thumb" style={{background:d.bg}}>{d.emoji}</div>
        <div className="cc-info">
          <div className="cc-title">{d.title}</div>
          <div className="cc-subs">{d.speakers}</div>
        </div>
        <div className="play-target">
          <div className="play-circle"><div className="play-tri"/></div>
        </div>
      </div>
      <div className="prog-track"><div className="prog-fill" style={{width:`${d.pct}%`}}/></div>
      <div className="prog-lbl"><span>{d.pct}% complete</span><span>Resume</span></div>
    </div>
  );
}

function FeedCard({d, showRating}) {
  return (
    <div className="rc">
      <div className="rc-img" style={{background:d.bg}}>
        <span className="rc-emoji">{d.emoji}</span>
        {d.hot && <span className="hot-badge">Hot</span>}
      </div>
      <div className="rc-cat">{d.cat}</div>
      <div className="rc-title">{d.title}</div>
      <div className="rc-meta">
        {showRating && d.rating && <><span className="star">★</span><span style={{color:"#F4F4F5",fontWeight:600,fontSize:11}}>{d.rating}</span><span className="dot"/></>}
        <span>{d.time}</span>
        {!showRating && <><span className="dot"/><span>Trending</span></>}
      </div>
    </div>
  );
}

function TopicCard({d}) {
  return (
    <div className="tc" style={{background:d.bg}}>
      <span className="tc-emoji-bg">{d.emoji}</span>
      <div className="tc-count">{d.count}</div>
      <div className="tc-label">{d.label}</div>
    </div>
  );
}

function SectionHeader({title, action=true}) {
  return (
    <div className="sec-hdr">
      <div className="sec-title">{title}</div>
      {action && <div className="sec-act">See all ›</div>}
    </div>
  );
}

function ChipsRow({active, onSelect}) {
  return (
    <div className="chips-outer">
      <div className="chips-wrap">
        <div className="chips">
          <button className="chip chip-icon">⊞</button>
          {CHIPS.map((t,i)=>(
            <button key={i} className={`chip${active===i?" on":""}`} onClick={()=>onSelect(i)}>{t}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

function HomeContent({onOpenPlayer}) {
  return (
    <div className="scroll-inner">
      <div className="cw">
        <div className="sec" style={{marginTop:20}}>
          <div className="hs">
            {FEATURED.map(d=><FeatCard key={d.id} d={d} onClick={onOpenPlayer}/>)}
          </div>
        </div>
        <div className="sec">
          <SectionHeader title="Continue listening"/>
          <div className="hs">
            {CONTINUE.map(d=><ContCard key={d.id} d={d} onClick={onOpenPlayer}/>)}
          </div>
        </div>
        <div className="sec">
          <SectionHeader title="Recommended for you"/>
          <div className="hs">
            {RECOMMENDED.map(d=><FeedCard key={d.id} d={d} showRating={true}/>)}
          </div>
        </div>
        <div className="sec">
          <SectionHeader title="Trending now"/>
          <div className="hs">
            {TRENDING.map(d=><FeedCard key={d.id} d={d} showRating={false}/>)}
          </div>
        </div>
        <div className="sec" style={{paddingBottom:8}}>
          <SectionHeader title="Explore topics" action={false}/>
          <div className="topic-grid">
            {TOPICS.map(d=><TopicCard key={d.id} d={d}/>)}
          </div>
        </div>
      </div>
    </div>
  );
}

function PlayerScreen({onClose}) {
  const { isPlaying, setIsPlaying, progress, setProgress, activeLine } = usePlayer();
  const ep = PLAYER_EP;
  const elapsed = Math.floor(progress * 48 * 60);
  const fmt = s => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;

  return (
    <div className="player-screen">
      <div className="player-hdr">
        <div className="player-hdr-inner">
          <div className="player-back" onClick={onClose}>‹</div>
          <div className="player-hdr-title">Now Playing</div>
          <div style={{width:44}}/>
        </div>
      </div>

      <div className="player-body">
        <div className="player-inner">
          <div className="player-art" style={{background:ep.bg}}>{ep.emoji}</div>

          <div className="player-meta">
            <div className="player-tag">{ep.tag}</div>
            <div className="player-title">{ep.title}</div>
            <div className="player-sub">{ep.subtitle}</div>
          </div>

          <div className="player-prog-wrap">
            <div className="player-prog-track"
              onClick={e => {
                const r = e.currentTarget.getBoundingClientRect();
                setProgress((e.clientX - r.left) / r.width);
              }}>
              <div className="player-prog-fill" style={{width:`${progress*100}%`}}/>
              <div className="player-prog-thumb" style={{left:`${progress*100}%`}}/>
            </div>
            <div className="player-times">
              <span>{fmt(elapsed)}</span>
              <span>-{fmt(48*60 - elapsed)}</span>
            </div>
          </div>

          <div className="player-controls">
            <div className="ctrl-btn" onClick={()=>setProgress(p=>Math.max(0,p-0.05))}>⟨⟨</div>
            <div className="ctrl-play" onClick={()=>setIsPlaying(p=>!p)}>
              {isPlaying
                ? <div className="ctrl-pause"><div className="ctrl-pause-bar"/><div className="ctrl-pause-bar"/></div>
                : <div className="ctrl-play-tri"/>}
            </div>
            <div className="ctrl-btn" onClick={()=>setProgress(p=>Math.min(1,p+0.05))}>⟩⟩</div>
          </div>

          <div className="transcript-section">
            <div className="transcript-title">Live Transcript</div>
            {ep.transcript.map((line, i) => (
              <div key={i} className={`transcript-line${i===activeLine?" active":""}`}>
                <div className="transcript-speaker" style={{color:line.color}}>{line.speaker}</div>
                <div className="transcript-text">{line.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab]               = useState(0);
  const [navIdx, setNavIdx]         = useState(0);
  const [playerOpen, setPlayerOpen] = useState(false);
  const { state, retry, triggerError } = useSimulatedState();

  return (
    <>
      <style>{css}</style>
      <div className="app">

        {state === "loading" ? (
          <div className="scroll" style={{flex:1}}><Skeleton/></div>
        ) : state === "error" ? (
          <div className="state-error" style={{flex:1}}>
            <div style={{fontSize:40}}>📡</div>
            <div className="state-error-title">Something went wrong</div>
            <div className="state-error-msg">Couldn't load your feed. Check your connection and try again.</div>
            <button className="retry-btn" onClick={retry}>Try again</button>
          </div>
        ) : (
          <div className="scroll">
            <div className="sticky-hdr">
              <div className="hdr-row">
                <div className="wordmark">
                  <div className="wordmark-icon"><div className="wordmark-tri"/></div>
                  <span className="wordmark-text">Echoes</span>
                </div>
                <div className="hdr-actions">
                  <div className="icon-btn">⊏</div>
                  <div className="icon-btn">🔔<span className="notif-badge">3</span></div>
                  <div className="icon-btn">🔍</div>
                  <button
                    onClick={triggerError}
                    style={{marginLeft:8,background:"#1C1C24",color:C.TextMuted,border:`1px solid ${C.Border}`,padding:"5px 12px",borderRadius:6,cursor:"pointer",fontSize:11,fontFamily:"inherit"}}>
                    Simulate error
                  </button>
                  <button
                    onClick={retry}
                    style={{background:"#1C1C24",color:C.TextMuted,border:`1px solid ${C.Border}`,padding:"5px 12px",borderRadius:6,cursor:"pointer",fontSize:11,fontFamily:"inherit",marginLeft:4}}>
                    Reload
                  </button>
                </div>
              </div>
              <ChipsRow active={tab} onSelect={setTab}/>
            </div>
            <HomeContent onOpenPlayer={()=>setPlayerOpen(true)}/>
          </div>
        )}

        <div className="mini" onClick={()=>state==="success"&&setPlayerOpen(true)}>
          <div className="mini-inner">
            <div className="mini-art">⚖️</div>
            <div className="mini-info">
              <div className="mini-title">Power & Justice</div>
              <div className="mini-sub">Malcolm X × MLK · 38% complete</div>
            </div>
            <div className="mini-ctl" onClick={e=>e.stopPropagation()}>
              <div className="mini-add">+</div>
              <div className="mini-play"><div className="play-tri"/></div>
            </div>
          </div>
        </div>

        <div className="nav">
          <div className="nav-inner">
            {NAV.map((n,i)=>(
              <div key={i} className={`ni${navIdx===i?" on":""}`} onClick={()=>setNavIdx(i)}>
                <div className="ni-ico">{n.ico}</div>
                <div className="ni-lbl">{n.lbl}</div>
              </div>
            ))}
          </div>
        </div>

        {playerOpen && <PlayerScreen onClose={()=>setPlayerOpen(false)}/>}
      </div>
    </>
  );
}
