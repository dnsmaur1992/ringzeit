// Ansagen über Musik (Teil 80, 04.12.2026): the recorded calls – packs, coverage of what the training says, routing.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { app, phrases } from "../tools/voice/inventory.mjs";

const pack = (lg) => ({
  idx: JSON.parse(readFileSync(new URL(`../voice/${lg}.json`, import.meta.url), "utf8")),
  bin: readFileSync(new URL(`../voice/${lg}.bin`, import.meta.url)),
});

test("voice packs: every clip lies inside the file and is an MP3 frame; free voices (CC0)", () => {
  for (const lg of ["de", "de-f", "en"]) {
    const { idx, bin } = pack(lg);
    assert.match(idx.voice, /CC0/);
    const clips = Object.entries(idx.clips);
    assert.ok(clips.length > 250, lg + " " + clips.length);
    for (const [k, [o, n]] of clips) {
      assert.ok(o >= 0 && n > 200 && o + n <= bin.length, k);
      // an MP3 frame header (or an ID3 tag) at the start of each clip
      assert.ok((bin[o] === 0xff && (bin[o + 1] & 0xe0) === 0xe0) || bin.slice(o, o + 3).toString() === "ID3", k);
    }
    // (Teil 84: training, guided training, breathing and mobility – one voice is loaded at a time)
    // (Teil 88: the content of Teil 87/88 – tactics, defences, tasks – added about 1 MB per voice; still loaded only once)
    // (Teil 113: the English pack passed 10 MB with the new goals – raised to 11 MB: since Teil 111 the packs sit in their
    // own cache and are loaded once per voice version, not again with every app update)
    // (Teil 154: the English pack passed 11 MB with the names of Formen and Angriff & Abwehr, the form names and the
    // sections – raised to 11.5 MB for the same reason as in Teil 113: loaded once per voice version)
    assert.ok(bin.length < 11.5e6, lg + " pack size " + bin.length);
  }
});

test("voice coverage: the round calls, every technique of every sport, the free timer and the countdown words have their clips", () => {
  for (const lg of ["de", "en"]) {
    const a = app();
    a.run(`S.profile.lang='${lg}';`);
    const want = phrases(a, false),
      have = pack(lg).idx.clips,
      missing = [...want.keys()].filter((k) => !have[k]);
    // the female German voice has exactly the parts of the male one
    if (lg === "de") assert.deepEqual(Object.keys(pack("de-f").idx.clips).sort(), Object.keys(have).sort());
    // titles of rarely built rounds may be new after a change of the planner: then run tools/voice (README there)
    assert.ok(missing.length <= Math.ceil(want.size * 0.02), `${lg}: ${missing.length} of ${want.size} parts without a clip: ${missing.slice(0, 12).join(" | ")}`);
    for (const k of lg === "de" ? ["runde 1", "runde 12", "letzte runde", "pause", "geschafft", "noch 10 sekunden", "jab", "cross", "low kick hinten"] : ["round 1", "round 12", "last round", "rest", "done", "10 seconds left", "jab", "cross", "low kick rear"])
      assert.ok(have[k], lg + " " + k);
  }
});

test("Musik hat Vorrang (Teil 80): in the training every call goes to the recorded clips – the system voice is never used; outside the training it is", () => {
  const a = app();
  a.run(`navigator.audioSession={type:'ambient'};window.speechSynthesis=speechSynthesis={speak(){globalThis.sys=(globalThis.sys||0)+1},cancel(){globalThis.cancels=(globalThis.cancels||0)+1},speaking:false,pending:false,paused:false,getVoices:()=>[]};window.SpeechSynthesisUtterance=SpeechSynthesisUtterance=function(t){this.text=t};
    S.profile.voice=true;S.profile.lang='de';var clips=[];clipSay=(t)=>clips.push(t);`);
  // without the pack the calls are off and the voice button is hidden
  a.run("S.profile.mixMusic=true;ui.timer={running:true}");
  assert.equal(a.run("musicTraining()"), true);
  a.run("clipPack.de=null");
  assert.equal(a.run("voiceOn()"), false);
  assert.equal(a.run("voiceBtnOk()"), false);
  // with the pack: calls on, the button shows, say() plays clips and never the system voice
  a.run("clipPack.de={idx:{'runde 3':[0,1]},bin:new ArrayBuffer(1),dec:new Map()}");
  assert.equal(a.run("voiceOn()"), true);
  assert.equal(a.run("voiceBtnOk()"), true);
  a.run("say('Runde 3. Sandsack.')");
  assert.equal(a.run("clips.join('|')"), "Runde 3. Sandsack.");
  assert.equal(a.run("globalThis.sys||0"), 0);
  // the voice button off: no calls
  a.run("S.profile.voice=false;say('Runde 4.')");
  assert.equal(a.run("clips.length"), 1);
  // stopping the calls never touches the system voice in the training
  a.run("S.profile.voice=true;cancelTimerSpeech()");
  assert.equal(a.run("globalThis.cancels||0"), 0);
  // outside the training (voice test in the profile) and with „Unterbrechen“: the system voice as before
  a.run("ui.timer=null;say('Test')");
  assert.equal(a.run("globalThis.sys||0") > 0, true);
  a.run("S.profile.mixMusic=false;ui.timer={running:true};globalThis.sys=0;say('Runde 5.')");
  assert.equal(a.run("globalThis.sys"), 1);
  assert.equal(a.run("clips.length"), 1);
});

test("voice parts: the app cuts a call the same way the clips are keyed", () => {
  const a = app();
  a.run("S.profile.lang='de'");
  assert.deepEqual(JSON.parse(a.run("JSON.stringify(voiceSegs('Runde 3. Sandsack. Jab, Cross, Low Kick hinten.'))")), ["runde 3", "sandsack", "jab", "cross", "low kick hinten"]);
  assert.deepEqual(JSON.parse(a.run("JSON.stringify(voiceSegs('Block 1 von 3 · 10 Min.'))")), ["block 1 von 3", "10 minuten"]);
});

test("Teil 81: the music setting shows the state of the voice and offers a test call", () => {
  const a = app();
  a.run("navigator.audioSession={type:'ambient'};S.profile.lang='de';S.profile.mixMusic=true;draft=null;ui.tab='profile';ui.profSec='app';ui.profSub='*';clipPack.de=null;clipErr=''");
  assert.match(a.run("renderProfile()"), /noch nicht geladen[\s\S]*data-cliptest="1">Ansage testen/);
  a.run("clipPack.de={idx:{'runde 1':[0,1],'jab':[1,1],'cross':[2,1]},bin:new ArrayBuffer(3),dec:new Map()}");
  assert.match(a.run("renderProfile()"), /Stimme für die Ansagen ist bereit \(3 Bausteine\)/);
  a.run("clipPack.de=null;clipErr='play: EncodingError'");
  assert.match(a.run("renderProfile()"), /Fehler \(play: EncodingError\)/);
  // (Teil 84) the built-in voice speaks everywhere: its panel shows with „Unterbrechen“ too
  a.run("S.profile.mixMusic=false");
  assert.match(a.run("renderProfile()"), /data-cliptest/);
  // the test text is made of clips in both languages
  for (const lg of ["de", "en"]) {
    a.run(`S.profile.lang='${lg}'`);
    const keys = JSON.parse(a.run("JSON.stringify(voiceSegs(t('music').testSay))")),
      have = JSON.parse(readFileSync(new URL(`../voice/${lg}.json`, import.meta.url), "utf8")).clips;
    assert.ok(keys.every((k) => have[k]), lg + " " + keys.join("|"));
  }
});

test("Teil 83: German calls with a male or a female voice – chosen under the music setting, kept in the backup", () => {
  const a = app();
  a.run("navigator.audioSession={type:'ambient'};S.profile.lang='de';S.profile.mixMusic=true;draft=null;ui.tab='profile';ui.profSec='app';ui.profSub='*'");
  assert.equal(a.run("clipLang()"), "de");
  let h = a.run("renderProfile()");
  assert.match(h, /Stimme der Ansagen[\s\S]*data-cvoice="m" aria-pressed="true">Männlich[\s\S]*data-cvoice="f" aria-pressed="false">Weiblich/);
  a.run("S.profile.callVoice='f'");
  assert.equal(a.run("clipLang()"), "de-f");
  // English has one voice: no choice shown, the English pack
  a.run("S.profile.lang='en'");
  assert.equal(a.run("clipLang()"), "en");
  assert.doesNotMatch(a.run("renderProfile()"), /data-cvoice/);
  for (const [v, w] of [["f", "f"], ["m", "m"], ["x", undefined], [1, undefined]]) {
    const c = JSON.parse(a.run(`JSON.stringify(sanitizeData({profile:{lang:'de',days:[1],callVoice:${JSON.stringify(v)}},log:[],weights:[],tests:[]}))`));
    assert.equal(c.data.profile.callVoice, w, String(v));
  }
});

test("Teil 84: the built-in voice speaks everywhere – training with „Unterbrechen“, breathing, mobility; the iPhone voice only steps in for parts without a recording", () => {
  const a = app();
  a.run(`navigator.audioSession={type:'auto'};window.speechSynthesis=speechSynthesis={speak(){globalThis.sys=(globalThis.sys||0)+1},cancel(){},speaking:false,pending:false,paused:false,getVoices:()=>[]};window.SpeechSynthesisUtterance=SpeechSynthesisUtterance=function(t){this.text=t};
    S.profile.voice=true;S.profile.lang='de';S.profile.mixMusic=false;var clips=[];clipSay=(t,q)=>clips.push(t+(q?' [q]':''));
    clipPack.de={idx:{'runde 3':[0,1],'sandsack':[1,1],'einatmen':[2,1],'kniebeugen':[3,1],'je seite 10':[4,1]},bin:new ArrayBuffer(5),dec:new Map()};`);
  // training with „Unterbrechen“: a fully recorded call goes to the built-in voice, a call with a gap to the iPhone voice
  a.run("ui.timer={running:true};say('Runde 3. Sandsack.')");
  assert.equal(a.run("clips.join('|')"), "Runde 3. Sandsack.");
  assert.equal(a.run("globalThis.sys||0"), 0);
  a.run("say('Runde 3. Neue Übung.')");
  assert.equal(a.run("globalThis.sys"), 1, "a gap: the whole call by the iPhone voice");
  // breathing and mobility: queued, so their sentences follow each other
  a.run("ui.timer=null;ui.relax={voice:true};rxSay('Einatmen')");
  assert.equal(a.run("clips[1]"), "Einatmen [q]");
  a.run("ui.relax=null;S.profile.relax={voice:true};mobSay('Kniebeugen. je Seite 10.')");
  assert.equal(a.run("clips[2]"), "Kniebeugen. je Seite 10. [q]");
  a.run("mobSay('Unbekannte Übung.')");
  assert.equal(a.run("globalThis.sys"), 2);
  // the voice panel first, the iPhone voice folded as the reserve
  a.run("draft=null;ui.tab='profile';ui.profSec='app';ui.profSub='*'");
  const h = a.run("renderProfile()");
  assert.ok(h.indexOf("Stimme der Ansagen") < h.indexOf("iPhone-Stimme (Reserve)"), "order");
  assert.match(h, /<details class="vres"><summary class="lab">iPhone-Stimme \(Reserve\)<\/summary>/);
});

test("Teil 84: a device voice listed twice under different ids shows once", () => {
  const a = app();
  a.run(`window.speechSynthesis=speechSynthesis={speak(){},cancel(){},getVoices:()=>[{name:'Anna',lang:'de-DE',voiceURI:'a1',localService:true},{name:'Anna',lang:'de-DE',voiceURI:'a2',localService:true},{name:'Markus',lang:'de-DE',voiceURI:'m',localService:true}]};window.SpeechSynthesisUtterance=SpeechSynthesisUtterance=function(t){this.text=t};S.profile.lang='de'`);
  assert.equal(a.run("voiceList().map(v=>v.name).join(',')"), "Anna,Markus");
});

