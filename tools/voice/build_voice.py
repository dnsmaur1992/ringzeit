#!/usr/bin/env python3
"""Ansagen über Musik (Teil 80, 04.12.2026): records the call parts of tools/voice/phrases.json with a free computer voice
and packs them for the app: voice/<lang>.bin (the MP3 clips one after the other) + voice/<lang>.json (part -> [offset, length]).

Voices (Piper, both CC0 – free to use, no attribution required):
  German : Thorsten  https://github.com/rhasspy/piper/releases/download/v0.0.2/voice-de-thorsten-low.tar.gz
  German : Kerstin   https://github.com/rhasspy/piper/releases/download/v0.0.2/voice-de-kerstin-low.tar.gz
  English: Kathleen  https://github.com/rhasspy/piper/releases/download/v0.0.2/voice-en-us-kathleen-low.tar.gz
Unpack them into a folder (default tools/voice/models/, not part of the repo) and run:
  pip install piper-tts ; node tools/voice/inventory.mjs ; python3 tools/voice/build_voice.py [models-folder] [pack ...]
(packs: de, de-f, en – default all)
Only new parts (Teil 99): put --missing first – the clips already in voice/<pack>.bin stay byte for byte, only the parts
of phrases.json without a clip are recorded and appended (the voice sounds a little different each run, so a full run
would change every clip):  python3 tools/voice/build_voice.py --missing [models-folder] [pack ...]
Needs ffmpeg. The app looks a part up by its key (lower case, as voiceSegs() in src/app/25-announcer.js cuts the text)."""
import json, os, subprocess, sys, tempfile, wave

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MISSING = len(sys.argv) > 1 and sys.argv[1] == "--missing"
if MISSING:
    del sys.argv[1]
MODELS = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "tools", "voice", "models")
# pack -> (language of the parts, model, name, speed): the German voices a bit brisker, like a coach (Teil 83)
VOICES = {
    "de": ("de", "de-thorsten-low", "Thorsten (Piper, CC0)", dict(length_scale=0.88, noise_scale=0.75, noise_w_scale=0.9)),
    "de-f": ("de", "de-kerstin-low", "Kerstin (Piper, CC0)", dict(length_scale=0.88, noise_scale=0.75, noise_w_scale=0.9)),
    "en": ("en", "en-us-kathleen-low", "Kathleen (Piper, CC0)", dict(length_scale=1.08)),
}
# what the voice says differently from how it is written
SAY = {"de": {"&": " und ", "–": " ", "(": ", ", ")": ""}, "en": {"&": " and ", "–": " ", "(": ", ", ")": ""}}


def model(name):
    for d, _, files in os.walk(MODELS):
        if name + ".onnx" in files:
            return os.path.join(d, name + ".onnx")
    sys.exit(f"voice {name} missing in {MODELS} – see the download links at the top of this file")


def main():
    from piper import PiperVoice, SynthesisConfig

    phrases = json.load(open(os.path.join(ROOT, "tools", "voice", "phrases.json"), encoding="utf-8"))
    out_dir = os.path.join(ROOT, "voice")
    os.makedirs(out_dir, exist_ok=True)
    packs = sys.argv[2:] or list(VOICES)
    for pack in packs:
        lang, name, label, speed = VOICES[pack]
        parts = phrases[lang]
        cfg = SynthesisConfig(**speed)
        # breathing and meditation (Teil 84): the same voice, slow and calm
        calm = SynthesisConfig(length_scale=1.3, noise_scale=0.6, noise_w_scale=0.8)
        voice = PiperVoice.load(model(name))
        idx, blob = {}, bytearray()
        if MISSING:
            # keep every clip there is, in its order; record only what is missing
            old = json.load(open(os.path.join(out_dir, pack + ".json"), encoding="utf-8"))["clips"]
            data = open(os.path.join(out_dir, pack + ".bin"), "rb").read()
            for key, (off, ln) in sorted(old.items(), key=lambda kv: kv[1][0]):
                idx[key] = [len(blob), ln]
                blob += data[off : off + ln]
        with tempfile.TemporaryDirectory() as tmp:
            for key, entry in sorted(parts.items()):
                if key in idx:
                    continue
                text, style = entry if isinstance(entry, list) else (entry, "")
                said = text
                for a, b in SAY[lang].items():
                    said = said.replace(a, b)
                wav = os.path.join(tmp, "p.wav")
                mp3 = os.path.join(tmp, "p.mp3")
                with wave.open(wav, "wb") as w:
                    voice.synthesize_wav(said, w, calm if style == "calm" else cfg)
                # silence trimmed at both ends; louder and clearer over music (Teil 82, Betreiber: „etwas lauter“): low rumble
                # cut, presence +4 dB around 3 kHz, +14 dB with a limiter against clipping (about +5 dB perceived);
                # mono MP3 at 22 050 Hz (the format of the audio lab that played on the iPhone – 16 kHz stayed silent there)
                subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-af",
                                "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                                "highpass=f=120,equalizer=f=3000:t=q:w=1:g=4,volume=14dB,alimiter=limit=0.95:attack=1:release=30:level=disabled",
                                "-ac", "1", "-ar", "22050", "-b:a", "32k", mp3], check=True)
                data = open(mp3, "rb").read()
                idx[key] = [len(blob), len(data)]
                blob += data
        open(os.path.join(out_dir, pack + ".bin"), "wb").write(blob)
        json.dump({"voice": label, "clips": idx}, open(os.path.join(out_dir, pack + ".json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
        print(pack, len(idx), "clips,", round(len(blob) / 1024), "KB")


if __name__ == "__main__":
    main()
