import json, time, os, re, sys, glob, subprocess, base64
"""Ringzeit build.
1. Assembles the readable app: src/index.html (markup + CSS) with, in place of its /*@@APP@@*/ line, the core
   modules bundled by esbuild (src/modules.js: src/core, src/catalog, src/sports -> one global `RZ`) followed by
   the ordered app parts src/app/*.js.  ->  build/ringzeit.html (readable; the tests run exactly this file)
2. Turns it into the installable app in pwa/ (index.html with app meta tags, manifest, service worker sw.js;
   CSS/JS minified with esbuild).
App id and name come from APP_ID / APP_NAME in the app source, so storage key, cache names, manifest and title
stay separate from the stable Ringzeit app on the same origin.
Usage: python3 tools/build_pwa.py              ->  upload pwa/index.html, pwa/sw.js, pwa/manifest.webmanifest
       python3 tools/build_pwa.py --readable   ->  only build/ringzeit.html"""
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
ESB=next((p for p in [os.path.join(ROOT,'node_modules','.bin','esbuild'),os.path.join(ROOT,'tools','fmt','node_modules','.bin','esbuild')] if os.path.exists(p)),'')
MARK='/*@@APP@@*/\n'
def esbuild(args,code=None):
    if not ESB: raise SystemExit('esbuild missing: run "npm install" in the repository folder')
    r=subprocess.run([ESB,*args],input=code,capture_output=True,text=True)
    if r.returncode: raise SystemExit(r.stderr)
    return r.stdout
def assemble():
    shell=open('src/index.html').read()
    if shell.count(MARK)!=1: raise SystemExit('src/index.html needs exactly one '+MARK.strip()+' line')
    core=''
    if os.path.exists('src/modules.js'):
        core=esbuild(['src/modules.js','--bundle','--format=iife','--global-name=RZ','--target=safari15','--charset=utf8','--legal-comments=none'])
    app=''.join(open(f).read() for f in sorted(glob.glob('src/app/*.js')))
    out=shell.replace(MARK,core+app)
    # embedded fonts (Teil 59): @@FONT:name@@ -> data URL of src/fonts/name, so the app looks the same offline and loads nothing from other servers
    out=re.sub(r'@@FONT:([\w.-]+)@@',lambda m:'data:font/woff2;base64,'+base64.b64encode(open('src/fonts/'+m.group(1),'rb').read()).decode(),out)
    os.makedirs('build',exist_ok=True)
    open('build/ringzeit.html','w').write(out)
    return out
src=assemble()
if '--readable' in sys.argv:
    print('assembled build/ringzeit.html'); sys.exit(0)
SRC='build/ringzeit.html'
def const(name):
    m=re.search(r'const '+name+r' = "([^"]+)";',src)
    if not m: raise SystemExit(name+' not found in '+SRC)
    return m.group(1)
APP_ID=const('APP_ID'); APP_NAME=const('APP_NAME')
if not re.fullmatch(r'[a-z0-9-]+',APP_ID): raise SystemExit('APP_ID must be lowercase letters, digits and dashes')
DESC='Trainingsplaner für Kickboxen, Boxen und Taekwondo'
ver=time.strftime('%Y%m%d%H%M')
# (Teil 111) the version of the voice packs: a hash of their files – the app asks for them with it, the service worker keeps
# them in an own cache across app updates (before, every update threw the ~27 MB away and loaded them again)
import hashlib
_vh=hashlib.sha1()
for _f in sorted(glob.glob('voice/*.json')+glob.glob('voice/*.bin')):
    _vh.update(_f.encode()); _vh.update(open(_f,'rb').read())
vver=_vh.hexdigest()[:10]
if src.count('const VOICE_V = "dev";')!=1: raise SystemExit('VOICE_V not found exactly once')
body=src.replace('const VOICE_V = "dev";','const VOICE_V = "'+vver+'";').replace('const APP_VER = "dev";', 'const APP_VER = "'+time.strftime('%d.%m.%Y %H:%M')+'";').replace('<title>'+APP_NAME+'</title>\n','').replace('<meta name="claude:viewport-fit-sides" content="cover" />\n','')
head=f'''<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover" />
<title>{APP_NAME}</title>
<meta name="description" content="{DESC}" />
<meta name="theme-color" content="#0b0c0f" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
<meta name="apple-mobile-web-app-title" content="{APP_NAME}" />
<link rel="manifest" href="manifest.webmanifest" />
<link rel="apple-touch-icon" href="icon-180.png" />
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png" />
<style>html,body{{margin:0;background:#0b0c0f}}[hidden]{{display:none!important}}</style>
</head>
<body>
'''
tail=f'''
<script>
  /* Offline use and local data: service worker caches the app; persistent storage keeps the data on this device */
  if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {{}}));
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {{}});
</script>
</body>
</html>
'''
# minify the app's CSS and JS for a smaller, faster download (the source stays readable)
def mini(code,loader):
    return esbuild(['--minify','--loader='+loader,'--target=safari15'],code).strip()
if ESB:
    cs=body.index('<style>')+7; ce=body.index('</style>')
    body=body[:cs]+mini(body[cs:ce],'css')+body[ce:]
    js_s=body.rindex('<script>')+8; js_e=body.rindex('</script>')
    body=body[:js_s]+mini(body[js_s:js_e],'js')+body[js_e:]
os.makedirs('pwa',exist_ok=True)
# Content-Security-Policy (security review 25.11.2026): only the app's own two inline scripts may run – each by the
# hash of its exact text, computed here after minifying – no other script, no inline event handler, no eval; network
# only to the app's own address; pictures and sounds the app makes itself (data:/blob:). Styles stay inline.
import hashlib, base64
page=head+body+tail
hashes=["'sha256-"+base64.b64encode(hashlib.sha256(m.encode('utf-8')).digest()).decode()+"'" for m in re.findall(r'<script>(.*?)</script>',page,flags=re.S)]
if len(hashes)!=2: raise SystemExit('expected 2 inline scripts for the CSP, found '+str(len(hashes)))
CSP=("default-src 'self'; script-src "+' '.join(hashes)+"; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; "
     "media-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; worker-src 'self'; manifest-src 'self'; "
     "object-src 'none'; base-uri 'none'; form-action 'none'")
page=page.replace('<meta charset="utf-8" />\n','<meta charset="utf-8" />\n<meta http-equiv="Content-Security-Policy" content="'+CSP+'" />\n',1)
open('pwa/index.html','w').write(page)
man={"id":"./","name":APP_NAME,"short_name":APP_NAME,"description":DESC,"lang":"de","start_url":"./","scope":"./","display":"standalone","orientation":"portrait","background_color":"#0b0c0f","theme_color":"#0b0c0f",
 "icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}
open('pwa/manifest.webmanifest','w').write(json.dumps(man,ensure_ascii=False,indent=2))
sw=f'''/* {APP_NAME} service worker: the app works offline; updates are fetched in the background and used on the next start.
   Only caches with this app's own prefix are touched: the stable Ringzeit app shares the origin and keeps its own caches. */
const PREFIX = "{APP_ID}-";
const CACHE = PREFIX + "{ver}";
// the voice packs: their own cache, named by their content – kept across app updates, replaced only when they change
const VCACHE = PREFIX + "voice-{vver}";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];
self.addEventListener("install", (e) => {{
  // the new version's files straight from the server, not from the browser's HTTP cache (21.11.2026)
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, {{ cache: "no-cache" }})))).then(() => self.skipWaiting()));
}});
self.addEventListener("activate", (e) => {{
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE && k !== VCACHE && !(PREFIX === "ringzeit-" && k.startsWith("ringzeit-dev-"))).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
}});
self.addEventListener("fetch", (e) => {{
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // the app page itself ("./" or index.html): network first (so an update shows on the next start), the cached copy
  // offline or after 3 s. Other pages (e.g. installieren.html) are not the app and must never replace it in the cache.
  const path = new URL(e.request.url).pathname,
    appShell = path === new URL("./", location.href).pathname || path.endsWith("/index.html");
  // voice packs (voice/<lang>.json|bin?v=<hash>): from their own cache; the hash in the address makes them never stale
  if (path.includes("/voice/")) {{
    e.respondWith(
      caches.open(VCACHE).then((c) =>
        c.match(e.request).then(
          (hit) =>
            hit ||
            fetch(e.request).then((r) => {{
              if (r && r.ok) c.put(e.request, r.clone());
              return r;
            }}),
        ),
      ),
    );
    return;
  }}
  if (e.request.mode === "navigate" && !appShell) {{
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request, {{ ignoreSearch: true }})));
    return;
  }}
  if (e.request.mode === "navigate") {{
    e.respondWith(
      caches.open(CACHE).then((c) => {{
        // past the browser's HTTP cache (GitHub Pages keeps pages 10 minutes): an update shows right after the reload;
        // "no-cache" asks the server every time, which answers "unchanged" cheaply when nothing is new (21.11.2026)
        const net = fetch(e.request.url, {{ cache: "no-cache", credentials: "same-origin" }}).then((r) => {{
          if (r && r.ok) c.put("index.html", r.clone());
          return r;
        }});
        const slow = new Promise((res) => setTimeout(res, 3000));
        return Promise.race([net, slow.then(() => c.match("index.html"))])
          .then((r) => r || net)
          .catch(() => c.match("index.html", {{ ignoreSearch: true }}));
      }}),
    );
    return;
  }}
  e.respondWith(
    caches.open(CACHE).then((c) =>
      c.match(e.request, {{ ignoreSearch: true }}).then((hit) => {{
        const net = fetch(e.request)
          .then((r) => {{
            if (r && r.ok) c.put(e.request, r.clone());
            return r;
          }})
          .catch(() => hit);
        return hit || net;
      }}),
    ),
  );
}});
'''
open('pwa/sw.js','w').write(sw)
print('built',ver,os.listdir('pwa'))
