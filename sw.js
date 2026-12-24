/* 临床医学学习平台 Pages 版 Service Worker：版本化资源 Cache First，页面 Stale-While-Revalidate */
const VERSION='medstudy-pages-fd83936591';
self.addEventListener('install',()=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k.indexOf('medstudy-')===0).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
const IMMUTABLE=[/^\/prebuilt-data(-\d+(?:\.[0-9a-f]+)?)?\.js$/,/^\/__pub\/c\/\d+(?:\.[0-9a-f]+)?\.js$/];
function isDynamicCache(p){return /^\/(assets\/(bg|signs|icon-)|patch\/doc\/)/.test(p);}
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET')return;
  const url=new URL(req.url); if(url.origin!==location.origin)return;
  const p=url.pathname;
  // 音频/PDF（Range 请求）及大教材图片不接管，交给浏览器 HTTP 缓存
  if(req.headers.has('range')||p.indexOf('/assets/audio/')===0||/\.pdf$/i.test(p)||p.indexOf('/教材/')===0)return;
  const isNav=req.mode==='navigate'||p==='/'||p==='/index.html';
  const net=async()=>{ const res=await fetch(req); if(res&&res.ok){ try{ const c=await caches.open(VERSION); await c.put(req,res.clone()); }catch(err){} } return res; };
  if(isNav){
    e.respondWith(caches.match(req).then(r=>{ const f=net().catch(()=>null); return r||f.then(x=>x||new Response('',{status:504})); }));
    return;
  }
  if(IMMUTABLE.some(rx=>rx.test(p))){
    e.respondWith(caches.match(req).then(async r=>r||net()));
    return;
  }
  if(isDynamicCache(p)){
    e.respondWith(caches.match(req).then(r=>{
      const f=net().catch(()=>null);
      return r||f.then(x=>x||new Response('',{status:504}));
    }));
  }
});
