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
  a.run(`window.speechSynthesis=speechSynthesis={speak(){},cancel(){},speaking:false,pending:false,paused:false,getVoices:()=>[]};window.SpeechSynthesisUtterance=SpeechSynthesisUtterance=function(t){this.text=t};globalThis.__said=[];queueTimerSpeech=(t)=>__said.push(t);S.profile.voice=true;`);
  const combos = [["kickboxing", "kl"], ["kickboxing", "lc"], ["kickboxing", "fc"], ["kickboxing", "k1"], ["boxing", null], ["taekwondo", "wt"], ["taekwondo", "itf"]];
  const reps = full ? 3 : 1;
  for (const [sp, disc] of combos)
    for (const lvl of [0, 1, 2])
      for (const by of full ? [1995, 2014] : [1995])
        for (const ty of ["T", "C", "P", "K", "S"])
          for (const eq of full ? [["bag"], ["partner", "pads"], ["partner"], ["group"], []] : [["bag"], ["partner", "pads"]])
            for (let rep = 0; rep < reps; rep++)
              a.run(`(()=>{S.profile.sport='${sp}';S.profile.disc=${JSON.stringify(disc)};S.profile.level=${lvl};S.profile.birthYear=${by};S.profile.birth='${by}-03-01';S.profile.limits=[];S.profile.tkd=Object.assign(S.profile.tkd||{},{style:'${disc === "itf" ? "itf" : "wt"}'});
                const ds='2026-11-02'; let s; try{ s=buildSession(ds,'${ty}','gym',${JSON.stringify(eq)},{sport:'${sp}',min:60${sp === "taekwondo" ? `,tstyle:'${disc}'` : ""}}); }catch(e){return;}
                S.sessions[ds]=s; const rb=roundBlock(s); if(!rb) return;
                for(let r=1;r<=rb.items.length;r++){ const it=rb.items[r-1]; const tm={ds,phase:'work',round:r,total:rb.items.length,called:null,running:true}; try{callTick(tm);}catch(e){}
                  if(it.pb) it.pb.st.forEach((x,i)=>{ try{ __said.push(inUnit(s,()=>pbNow(it,i,S.profile.lang==='de'?0:1))); }catch(e){} }); }
                for(let i=0;i<${full ? 25 : 6};i++){ try{ const c=combo(Math.random()<0.5?'shadow':'bag',null); __said.push(comboWords(c)); }catch(e){} }
              })()`);
  a.run(`(()=>{__said.push(...vocabulary());const L=t('ft');for(let r=1;r<=20;r++){__said.push(L.sayRound(r));__said.push((S.profile.lang==='de'?'Runde ':'Round ')+r);} __said.push(L.sayLast,L.restL,L.sayDone,playerText().tenLeft,t('voiceTest'));})()`);
  return JSON.parse(a.run("JSON.stringify(__said.map(x=>[x, voiceSegs(x), spokenText(x)]))"));
}
/* every technique of every sport and style as the combo calls say it – alone and with its side */
export const VOCAB_FN = `function vocabulary(){const out=[],de=S.profile.lang==='de',lr=de?[' vorne',' hinten']:[' lead',' rear'];
  for(const [sp,st] of [['kickboxing',null],['boxing',null],['taekwondo','wt'],['taekwondo','itf']]){S.profile.sport=sp;S.profile.tkd=Object.assign(S.profile.tkd||{},{style:st||'wt'});unitStyle=st;
    const keys=Object.keys(sp==='taekwondo'?tkm().TECH:TECH);
    for(const x of keys){let w;try{w=SPEAK[S.profile.lang][x]||techNm(x,true);}catch(e){continue;} if(!w)continue; out.push(w,w+lr[0],w+lr[1]);}}
  unitStyle=null;return out;}`;
/* the parts: key = how the app looks a part up (voiceSegs), text = how it is said (first spoken form seen) */
export function phrases(a, full = true) {
  const out = new Map();
  for (const [, keys, spoken] of collect(a, full)) {
    const parts = spoken.split(/[.,;:!?]+/).map((x) => x.replace(/\s+/g, " ").trim()).filter(Boolean);
    keys.forEach((k, i) => out.has(k) || out.set(k, parts[i] || k));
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
