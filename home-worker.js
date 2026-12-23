self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.mode!=="navigate"||new URL(req.url).origin!==location.origin)return
 e.respondWith(fetch(req).catch(()=>new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Home</title><body style="background:#070f20;color:#eef5ff;text-align:center;padding:20vh 1em;font:18px system-ui"><h1>Home</h1><p>Reconnect to load your private study space.</p><a style="color:#9dbfff" href="./">Retry</a></body></html>',{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}})))
})