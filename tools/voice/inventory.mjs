// Ansagen über Musik (Teil 80, 04.12.2026): collects every part of a training call the app can say, from the real
// app code (the same harness as tests/training.test.mjs). Output: tools/voice/phrases.json – the parts tools/voice/build_voice.py
// records. Run: node tools/voice/inventory.mjs  (then python3 tools/voice/build_voice.py)
import vm from "node:vm";
import { readFileSync, writeFileSync } from "node:fs";
import { appHtml } from "../../tests/app-source.mjs";

// Execute the actual inline application, without starting the DOM boot/animation loop.
// Only browser services are stubbed; planning, state, rendering and event handlers are the production code.
const html = appHtml();
const script = html.slice(
  html.lastIndexOf("<script>") + 8,
  html.lastIndexOf("</script>"),
);
const VM_TIMEOUT = 15000;
export function app(opts = {}) {
  let calendar = [2026, 10, 2],
    nowMs = new Date(2026, 10, 2).getTime(),
    jobId = 0;
  const jobs = new Map();
  const nodes = new Map(),
    listeners = new Map(),
    // window listeners run after the document's (bubble phase) – the audio arming of 30.11.2026 sits there
    winListeners = new Map(),
    calls = [],
    saved = new Map();
  function node(id) {
    if (!nodes.has(id))
      nodes.set(id, {
        id,
        value: "",
        textContent: "",
        innerHTML: "",
        hidden: true,
        dataset: {},
        classList: {
          add() {},
          remove() {},
          toggle() {},
          contains() {
            return false;
          },
        },
        style: { setProperty() {} },
        addEventListener() {},
        setAttribute() {},
        querySelector() {
          return null;
        },
        querySelectorAll() {
          return [];
        },
      });
    return nodes.get(id);
  }
  const context = vm.createContext({
    console,
    Date: class extends Date {
      constructor(...args) {
        super(...(args.length ? args : calendar));
      }
      static now() {
        return nowMs;
      }
    },
    Intl,
    Map,
    Set,
    JSON,
    Math: Object.create(Math),
    Object,
    Array,
    Number,
    String,
    Promise,
    setInterval() {},
    clearInterval() {},
    setTimeout(fn, delay = 0) {
      const id = ++jobId;
      jobs.set(id, { fn, at: nowMs + delay });
      return id;
    },
    clearTimeout(id) {
      jobs.delete(id);
    },
    navigator: opts.navigator || {},
    window: {
      addEventListener(name, fn) {
        const arr = winListeners.get(name) || [];
        arr.push(fn);
        winListeners.set(name, arr);
      },
      scrollTo() {},
    },
    document: {
      visibilityState: "visible",
      querySelector() {
        return null;
      },
      getElementById: node,
      querySelectorAll() {
        return [];
      },
      documentElement: {},
      addEventListener(name, fn) {
        const arr = listeners.get(name) || [];
        arr.push(fn);
        listeners.set(name, arr);
      },
      removeEventListener() {},
    },
    localStorage: {
      getItem: (k) => saved.get(k) ?? null,
      setItem: (k, v) => saved.set(k, v),
      removeItem: (k) => saved.delete(k),
    },
    matchMedia: opts.matchMedia || (() => ({ matches: true })),
  });
  new vm.Script(unbooted).runInContext(context, {
    timeout: 2000,
    breakOnSigint: true,
  });
  // Boot was deliberately not run (see script replacement below).
  // Time limit per call: a guard against endless loops, not a speed test. Big sweeps on a slow or busy machine
  // must not fail as if the plan were wrong – a timeout is reported as such (RZ_VM_TIMEOUT overrides, ms).
  const limit = +process.env.RZ_VM_TIMEOUT || VM_TIMEOUT;
  const run = (code) => {
    try {
      return vm.runInContext(code, context, { timeout: limit });
    } catch (e) {
      if (e && e.code === "ERR_SCRIPT_EXECUTION_TIMEOUT")
        throw new Error(`ZEITÜBERSCHREITUNG nach ${limit} ms (Laufzeit, keine fachliche Abweichung): ${String(code).replace(/\s+/g, " ").slice(0, 120)}`);
      throw e;
    }
  };
  // 3-D: exercises are found by their text id; exKey(fn) returns the id of the first exercise matching fn
  // reproducible: every app starts with the same random numbers (RZ_SEED picks another sequence; tests may reseed)
  run(`(()=>{let x=${(opts.seed ?? (+process.env.RZ_SEED || 20261118)) % 2147483647 || 1};Math.random=()=>((x=(x*16807)%2147483647)/2147483647)})()`);
  run(`globalThis.levelFor=RZ.levelFor;globalThis.exKey=(f)=>{const e=EX.find(f);return e?e.key:-1};`);
  run(
    `S = hydrate({profile:{...DEFAULT_PROFILE, level:1, example:false, planStart:'2026-08-31'}}); ui.onb = null;`,
  );
  context.record = (...args) => calls.push(args);
  run(`globalThis.originalResources={getWake,releaseWake};`);
  run(
    `bell = n => record('bell', n); beep = () => record('beep'); getWake = () => record('wake'); releaseWake = () => record('release'); render = () => {}; showWin = () => {};`,
  );
  async function click(button) {
    const target = {
      id: button.id,
      dataset: button.dataset || {},
      closest(sel) {
        return sel === "button" || (sel === "[data-check]" && this.dataset.check) ? this : null;
      },
    };
    for (const listener of listeners.get("click") || []) await listener({ target });
    for (const listener of winListeners.get("click") || []) await listener({ target });
  }
  return {
    run,
    calls,
    node,
    click,
    saved,
    jobs,
    async emit(name, target = {}) {
      for (const fn of listeners.get(name) || []) await fn({ target });
      for (const fn of winListeners.get(name) || []) await fn({ target });
    },
    advance(ms) {
      const until = nowMs + ms;
      let count = 0;
      while (true) {
        const next = [...jobs.entries()]
          .filter(([, job]) => job.at <= until)
          .sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0];
        if (!next) break;
        if (++count > 10000) throw new Error("Timer loop");
        nowMs = next[1].at;
        jobs.delete(next[0]);
        next[1].fn();
      }
      nowMs = until;
      return count;
    },
    elapse(ms) {
      nowMs += ms;
    },
    setDate(ds) {
      const [y, m, d] = ds.split("-").map(Number);
      calendar = [y, m - 1, d];
      nowMs = new Date(y, m - 1, d).getTime();
    },
  };
}
// Remove the invocation only, retaining every production function and listener.
const bootAt = script.indexOf("  (function boot() {");
if (!(bootAt > 0)) throw new Error("boot not found");
const unbooted = script.slice(0, bootAt);
// Also parse the complete production script, including its boot function.
new vm.Script(script);

/* the texts of the training calls: round calls of many units (all sports, disciplines, levels, ages, types, equipment),
   every stage of a partner block, the free timer, the guided training and the coach combinations */
export function collect(a, full = true) {
  a.run(VOCAB_FN.replace("function vocabulary", "globalThis.vocabulary=function"));
  a.run(`window.speechSynthesis=speechSynthesis={speak(){},cancel(){},speaking:false,pending:false,paused:false,getVoices:()=>[]};window.SpeechSynthesisUtterance=SpeechSynthesisUtterance=function(t){this.text=t};globalThis.__said=[];globalThis.__calm=[];__said.push=function(...x){ x.forEach(v=>{ if(!this.seen) Object.defineProperty(this,'seen',{value:new Set()}); if(!this.seen.has(v)){ this.seen.add(v); Array.prototype.push.call(this,v); } }); return this.length; };queueTimerSpeech=(t)=>__said.push(t);say=(t)=>__said.push(t);S.profile.voice=true;`);
  const combos = [["kickboxing", "kl"], ["kickboxing", "lc"], ["kickboxing", "fc"], ["kickboxing", "k1"], ["boxing", null], ["taekwondo", "wt"], ["taekwondo", "itf"]];
  const reps = full ? 3 : 1;
  for (const [sp, disc] of combos)
    for (const lvl of [0, 1, 2])
      for (const by of full ? [1995, 2014] : [1995])
        for (const ty of ["T", "C", "P", "K", "S", "M"])
          for (const eq of full ? [["bag"], ["partner", "pads"], ["partner"], ["group"], [], ["bag", "rope", "weights", "bands"]] : [["bag"], ["partner", "pads"]])
            for (let rep = 0; rep < reps; rep++)
              a.run(`(()=>{S.profile.sport='${sp}';S.profile.disc=${JSON.stringify(disc)};S.profile.level=${lvl};S.profile.birthYear=${by};S.profile.birth='${by}-03-01';S.profile.limits=[];S.profile.tkd=Object.assign(S.profile.tkd||{},{style:'${disc === "itf" ? "itf" : "wt"}'});
                const ds='2026-11-02'; let s; try{ s=buildSession(ds,'${ty}','${rep === 1 ? "home" : "gym"}',${JSON.stringify(eq)},{sport:'${sp}',min:60${sp === "taekwondo" ? `,tstyle:'${disc}'` : ""}}); }catch(e){return;}
                S.sessions[ds]=s; const rb=roundBlock(s);
                if(rb) for(let r=1;r<=rb.items.length;r++){ const it=rb.items[r-1]; const tm={ds,phase:'work',round:r,total:rb.items.length,called:null,running:true}; try{callTick(tm);}catch(e){}
                  if(it.pb) it.pb.st.forEach((x,i)=>{ try{ __said.push(inUnit(s,()=>pbNow(it,i,S.profile.lang==='de'?0:1))); }catch(e){} }); }
                // the guided training (Teil 84): what each step says, the focus sentences and the 10-second calls
                const lg=S.profile.lang==='de'?'de':'en', P=playerText();
                s.blocks.forEach(b=>b.items.forEach(it=>{ if(Array.isArray(it.steps)) it.steps.forEach(st=>{ try{ __said.push(PREP_TEMPO[lg][st.t]+'. '+st[lg]); }catch(e){} }); }));
                try{ ui.sel=ds; ui.workout=null; startWorkout(); const st=playerSteps(s); for(let i=0;i<st.length;i++){ try{ playerGo(i); }catch(e){} const ti=stepTitle(s,st[i]); __said.push(P.tenLeft+'. '+P.nextSay+': '+ti, P.nextSay+': '+ti); try{ const d=stepDose(s,st[i]); __said.push(ti+(d?'. '+d.replace(/ · /g,', '):'')); }catch(e){} for(let n=1;n<=6;n++) for(const sec of [20,30,40,45,60]) __said.push(ti+'. '+n+' × '+sec+' '+(lg==='de'?'Sekunden':'seconds')); } ui.workout=null; ui.focus=false; ui.exerciseTimer=null; ui.timer=null; }catch(e){}
                for(let i=0;i<${full ? 25 : 6};i++){ try{ const c=combo(Math.random()<0.5?'shadow':'bag',null); __said.push(comboWords(c)); }catch(e){} }
              })()`);
  a.run(`(()=>{__said.push(...vocabulary());const L=t('ft'),P=playerText(),W=workoutText();for(let r=1;r<=20;r++){__said.push(L.sayRound(r));__said.push((S.profile.lang==='de'?'Runde ':'Round ')+r);}
    __said.push(L.sayLast,L.restL,L.sayDone,L.sayPrep,P.tenLeft,t('voiceTest'),P.tenLeft+'. '+P.nextSay+': '+W.rest,P.tenLeft+'. '+P.nextSay+': '+W.change);
    const LR=legLabels(); for(let n=1;n<=6;n++) for(let i=1;i<=n;i++){ const x=W.set+' '+i+'/'+n; __said.push(P.tenLeft+'. '+P.nextSay+': '+x, P.tenLeft+'. '+P.nextSay+': '+x+' · '+LR[0], P.tenLeft+'. '+P.nextSay+': '+x+' · '+LR[1]); }
    // numbers with their units as the doses say them (Teil 84)
    const U=S.profile.lang==='de'?['Minuten','Minute','Sekunden','Wiederholungen','je Seite','Runden']:['minutes','minute','seconds','reps','per side','rounds'];
    for(let n=1;n<=60;n++){ __said.push(spokenText(n+' Min.'), n+' '+U[2], n+' '+U[3], U[4]+' '+n, n+' '+U[5]); }
    // guided mobility: intro, every exercise with its dose, every phase label, the end
    const A=arcT(); __said.push(A.mobIntro, A.mobDone);
    EX.filter(e=>['mob','cool','warm'].includes(e.cat)).forEach(e=>{ try{ const sess={type:'M',blocks:[{key:e.cat==='warm'?'warm':e.cat,min:8,items:[{kind:'ex',id:e.id}]}]}; const st=mobStep(sess,0,0); if(!st) return; const x=exText(st.id); __said.push(x.name+'. '+(st.dose?st.dose+'. ':'')+(st.kind==='reps'?A.mobRepsSay:'')); (st.phases||[]).forEach(p=>__said.push(mobSpeak(p.label))); }catch(e){} });
    // breathing and meditation: said calmly (slower)
    const R=rxT(); const walk=(o)=>{ if(typeof o==='string') __calm.push(o); else if(Array.isArray(o)) o.forEach(walk); else if(o&&typeof o==='object') Object.values(o).forEach(walk); };
    ['sIntro','sEnd','ph','sHand','sLast','sEnc'].forEach(k=>walk(R[k]));
    Object.values(RX_MED[S.profile.lang]||RX_MED.de).forEach(l=>l.forEach(x=>__calm.push(x[0])));
  })()`);
  const tag = (arr, calm) => JSON.parse(a.run(`JSON.stringify([...new Set(${arr})].filter(x=>typeof x==='string'&&x.trim()).map(x=>[x, voiceSegs(x), spokenText(x)]))`)).map((x) => [...x, calm]);
  return [...tag("__said", false), ...tag("__calm", true)];
}
/* every technique of every sport and style as the combo calls say it – alone and with its side */
export const VOCAB_FN = `function vocabulary(){const out=[],de=S.profile.lang==='de',lr=de?[' vorne',' hinten']:[' lead',' rear'];
  for(const [sp,st] of [['kickboxing',null],['boxing',null],['taekwondo','wt'],['taekwondo','itf']]){S.profile.sport=sp;S.profile.tkd=Object.assign(S.profile.tkd||{},{style:st||'wt'});unitStyle=st;
    const keys=Object.keys(sp==='taekwondo'?tkm().TECH:TECH);
    for(const x of keys){let w;try{w=SPEAK[S.profile.lang][x]||techNm(x,true);}catch(e){continue;} if(!w)continue; out.push(w);if(STRIKE.has(x)||(tkm().SIDED&&tkm().SIDED.has(x)))out.push(w+lr[0],w+lr[1]);}}
  // (Teil 87) every defence by name – a rare one (the shoulder roll from Fortgeschritten) is easily missed by the samples
  for(const d of Object.values(DEFS))out.push(d[de?0:1]);
  // (Teil 91) every partner and Tul task by name – the samples give one Tul round per technique unit, not all nine
  for(const x of TASKS)out.push(x[de?'de':'en'][0]);
  // (Teil 104) every angle pattern by name
  for(const p of ANG)out.push(p.nm[de?0:1]);
  // (Teil 113) the coach questions of the ring IQ goal
  for(const q of SF_COACH)out.push(q[de?0:1]);
  unitStyle=null;return out;}`;
/* the parts: key = how the app looks a part up (voiceSegs) -> [text as it is said, "calm" for breathing and meditation];
   a part the training also says keeps the training's pace */
export function phrases(a, full = true) {
  const out = new Map();
  for (const [, keys, spoken, calm] of collect(a, full)) {
    const parts = spoken.split(/[.,;:!?]+/).map((x) => x.replace(/\s+/g, " ").trim()).filter(Boolean);
    keys.forEach((k, i) => {
      const cur = out.get(k);
      if (!cur) out.set(k, [parts[i] || k, calm ? "calm" : ""]);
      else if (cur[1] && !calm) cur[1] = "";
    });
  }
  return out;
}
if (process.argv[1] && process.argv[1].endsWith("inventory.mjs")) {
  const res = {};
  for (const lang of ["de", "en"]) {
    const a = app();
    a.run(`S.profile.lang='${lang}';`);
    res[lang] = Object.fromEntries([...phrases(a)].sort((x, y) => x[0].localeCompare(y[0])));
    console.log(lang, Object.keys(res[lang]).length, "parts");
  }
  writeFileSync(new URL("./phrases.json", import.meta.url), JSON.stringify(res, null, 1) + "\n");
}
