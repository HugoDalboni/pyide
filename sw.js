// PyIDE — Service Worker: guarda o app e o Python no aparelho para funcionar offline.
// Ao mudar qualquer arquivo do app, aumente a VERSAO para os aparelhos baixarem a atualização.
const VERSAO = 'pyide-v4';
const APP = VERSAO + '-app';     // arquivos do próprio site
const CDN = 'pyide-cdn';         // bibliotecas externas (não muda de nome: evita baixar o Python de novo)
const WORKER = 'pyide-worker';   // código do worker do Python, gravado pela própria página
const FLAGS = 'pyide-flags';     // opções gravadas pela página (ex.: modo experimental)

const SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png'];
// Arquivos principais do Pyodide, baixados já na instalação
const PYODIDE_CORE = ['pyodide.js', 'pyodide.asm.js', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json'];

// Domínios cujo conteúdo nunca muda para uma mesma URL (versão fixa na URL): cache primeiro
const CACHE_PRIMEIRO = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'fonts.gstatic.com', 'files.pythonhosted.org'];
// Domínios que podem mudar: rede primeiro, cache se estiver sem internet
const REDE_PRIMEIRO = ['fonts.googleapis.com', 'pypi.org'];

async function guardarTodos(cacheName, urls) {
  const c = await caches.open(cacheName);
  await Promise.all(urls.map(async u => {
    try {
      if (await c.match(u)) return;
      const r = await fetch(u, { mode: 'cors', credentials: 'omit' });
      if (r.ok) await c.put(u, r);
    } catch (e) { /* sem internet ou bloqueado: tenta de novo numa próxima visita */ }
  }));
}

self.addEventListener('install', ev => {
  ev.waitUntil((async () => {
    await guardarTodos(APP, SHELL.map(u => new URL(u, self.registration.scope).href));
    // Lê o index.html e guarda tudo que ele carrega de CDN (CodeMirror, fontes, Pyodide)
    try {
      const html = await (await fetch('./index.html', { cache: 'no-store' })).text();
      // ignora links de "preconnect" (só o domínio, sem arquivo)
      const ext = [...html.matchAll(/(?:src|href)="(https:\/\/[^"]+)"/g)].map(m => m[1])
        .filter(u => new URL(u).pathname.length > 1);
      const py = html.match(/https:\/\/cdn\.jsdelivr\.net\/pyodide\/v[\d.]+\/full\//);
      if (py) PYODIDE_CORE.forEach(f => ext.push(py[0] + f));
      await guardarTodos(CDN, ext);
    } catch (e) {}
    self.skipWaiting();
  })());
});

self.addEventListener('activate', ev => {
  ev.waitUntil((async () => {
    for (const k of await caches.keys()) if (![APP, CDN, WORKER, FLAGS].includes(k)) await caches.delete(k);
    await self.clients.claim();
  })());
});

async function cachePrimeiro(req) {
  const c = await caches.open(CDN);
  const hit = await c.match(req, { ignoreVary: true });
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok || r.type === 'opaque') c.put(req, r.clone()).catch(() => {});
  return r;
}

async function redePrimeiro(req, cacheName) {
  const c = await caches.open(cacheName);
  try {
    const r = await fetch(req);
    if (r.ok) c.put(req, r.clone()).catch(() => {});
    else { const hit = await c.match(req, { ignoreSearch: true }); if (hit) return hit; }
    return r;
  } catch (e) {
    const hit = await c.match(req, { ignoreSearch: req.mode === 'navigate' });
    if (hit) return hit;
    if (req.mode === 'navigate') { const idx = await c.match(new URL('./index.html', self.registration.scope).href); if (idx) return idx; }
    throw e;
  }
}

// Modo experimental "input sem reexecutar": precisa que a página seja isolada (crossOriginIsolated)
// para poder usar SharedArrayBuffer. O GitHub Pages não deixa configurar cabeçalhos, então o
// Service Worker acrescenta COOP/COEP nas respostas da página e do worker, só quando a opção está ligada.
async function isolamentoLigado() {
  try { return !!(await (await caches.open(FLAGS)).match(new URL('flag-coi', self.registration.scope).href)); }
  catch (e) { return false; }
}
function comIsolamento(r) {
  if (!r || r.type === 'opaque' || r.status === 0) return r;
  const h = new Headers(r.headers);
  h.set('Cross-Origin-Opener-Policy', 'same-origin');
  h.set('Cross-Origin-Embedder-Policy', 'credentialless');
  return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
}
async function talvezIsolar(promessa) {
  const r = await promessa;
  return (await isolamentoLigado()) ? comIsolamento(r) : r;
}

self.addEventListener('fetch', ev => {
  const req = ev.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // O código do Python worker é gerado pela página e guardado direto no cache
    if (url.pathname.endsWith('/pyworker.js')) {
      ev.respondWith(talvezIsolar(caches.open(WORKER).then(c => c.match(req, { ignoreSearch: true })).then(r => r || fetch(req))));
      return;
    }
    const ehPagina = req.mode === 'navigate' || req.destination === 'worker';
    ev.respondWith(ehPagina ? talvezIsolar(redePrimeiro(req, APP)) : redePrimeiro(req, APP));
    return;
  }
  if (CACHE_PRIMEIRO.includes(url.hostname)) ev.respondWith(cachePrimeiro(req));
  else if (REDE_PRIMEIRO.includes(url.hostname)) ev.respondWith(redePrimeiro(req, CDN));
});

self.addEventListener('message', ev => {
  if (ev.data === 'versao') ev.source && ev.source.postMessage({ versao: VERSAO });
});
