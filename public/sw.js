// 리서치 서가 오프라인 저장(서비스 워커).
// - 장 페이지(HTML): 인터넷이 되면 늘 새로 받고(받은 것은 저장), 안 되면 저장본을 보여 준다.
// - /_astro/ 파일(이름에 해시가 붙어 내용이 바뀌면 이름도 바뀜): 저장본을 먼저 쓴다.
// - 글꼴 · 외부 CSS · 그림: 저장본을 바로 쓰고 뒤에서 새로 받아 둔다.
// - 페이지가 'save-book' 메시지로 같은 책의 장 주소 목록을 보내면, 아직 없는 장을 미리 받아 둔다.
const VER = 'v1';
const M = { ignoreVary: true }; // 서버의 Vary 헤더 때문에 저장본을 못 찾는 일을 막는다
const PAGES = `pages-${VER}`;
const ASSETS = `assets-${VER}`;
const BASE = new URL('./', self.location).pathname; // 예: /industry-books/

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== PAGES && k !== ASSETS) await caches.delete(k);
    await self.clients.claim();
  })());
});

const pageKey = (u) => { const url = new URL(u, self.location); return url.origin + url.pathname; };
const isPage = (req) => req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');

function offlinePage() {
  const html = `<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>오프라인</title>
<body style="font-family:system-ui,sans-serif;max-width:36rem;margin:4rem auto;padding:0 1rem;line-height:1.7;color:#1d1b17;background:#f7f5f0">
<h1 style="font-size:1.3rem">지금은 오프라인이다</h1>
<p>이 페이지는 아직 이 기기에 저장되지 않았다. 인터넷에 연결된 상태로 책을 한 번 열면, 그 책의 모든 장이 저장되어 다음부터는 오프라인에서도 읽을 수 있다.</p>
<p><a href="javascript:history.back()">이전 페이지로</a> · <a href="${BASE}">서가로</a></p></body></html>`;
  return new Response(html, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

async function networkFirst(req) {
  const cache = await caches.open(PAGES);
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(pageKey(req.url), res.clone());
    return res;
  } catch (e) {
    return (await cache.match(pageKey(req.url), M)) || offlinePage();
  }
}

async function cacheFirst(req) {
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(req.url, M);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req.url, res.clone());
  return res;
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(req.url, M);
  const net = fetch(req).then((res) => { if (res.ok || res.type === 'opaque') cache.put(req.url, res.clone()); return res; }).catch(() => null);
  return hit || (await net) || Response.error();
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  if (same && !url.pathname.startsWith(BASE)) return; // 같은 도메인의 다른 사이트는 건드리지 않는다
  if (same && isPage(req)) return e.respondWith(networkFirst(req));
  if (same && url.pathname.startsWith(`${BASE}_astro/`)) return e.respondWith(cacheFirst(req));
  if (!same && !/fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net/.test(url.hostname)) return;
  e.respondWith(staleWhileRevalidate(req));
});

// 장 HTML 안에서 쓰는 같은 사이트 파일(스크립트 · CSS · 그림)을 찾는다
const ASSET_RE = new RegExp(`(?:src|href)="(${BASE.replace(/\//g, '\\/')}[^"#?]+\\.(?:js|css|svg|png|jpe?g|webp|woff2?|json))"`, 'g');

async function saveBook(urls, refresh, client) {
  const pages = await caches.open(PAGES), assets = await caches.open(ASSETS);
  let done = 0;
  const total = urls.length;
  const queue = [...urls];
  async function worker() {
    while (queue.length) {
      const u = queue.shift();
      try {
        const key = pageKey(u);
        let html = null;
        const old = await pages.match(key, M);
        if (old && !refresh) html = await old.text();
        else {
          const res = await fetch(u, { credentials: 'same-origin' });
          if (res.ok) { await pages.put(key, res.clone()); html = await res.text(); }
        }
        if (html) {
          for (const m of html.matchAll(ASSET_RE)) {
            const a = new URL(m[1], self.location).href;
            if (await assets.match(a, M)) continue;
            const r = await fetch(a);
            if (!r.ok) continue;
            await assets.put(a, r.clone());
            if (a.endsWith('.css')) { // CSS 안의 글꼴(KaTeX 등)도 받아 둔다
              const css = await r.text();
              for (const f of css.matchAll(/url\(([^)]+\.woff2)\)/g)) {
                const fu = new URL(f[1].replace(/["']/g, ''), a).href;
                if (!(await assets.match(fu, M))) { const fr = await fetch(fu); if (fr.ok) await assets.put(fu, fr); }
              }
            }
          }
        }
      } catch (e) { /* 하나 실패해도 나머지는 계속 */ }
      done++;
      client?.postMessage({ type: 'save-progress', done, total });
    }
  }
  await Promise.all([worker(), worker(), worker()]);
}

self.addEventListener('message', (e) => {
  const d = e.data || {};
  if (d.type === 'save-book' && Array.isArray(d.urls)) e.waitUntil(saveBook(d.urls, !!d.refresh, e.source));
});
