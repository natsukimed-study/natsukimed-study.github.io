// 把完整站点 index.html 转成：带版本的 app-<hash>.html + 轻量加载壳 index.html；重资源走 jsDelivr 镜像
const fs=require('fs'), path=require('path'), crypto=require('crypto');
const site=process.argv[2]||'site';
const idxPath=path.join(site,'index.html');
let html=fs.readFileSync(idxPath,'utf8');
if(html.indexOf('id="bootLoader"')>=0){ console.log('[loader] already loader, skip'); process.exit(0); }
const m=html.match(/[?&]v=([0-9a-f]{10})/);
const hash=m?m[1]:crypto.createHash('md5').update(html).digest('hex').slice(0,10);
const CDN='https://gcore.jsdelivr.net/gh/natsukimed-study/natsukimed-study.github.io@main/';
const CDNS=[CDN,'https://testingcf.jsdelivr.net/gh/natsukimed-study/natsukimed-study.github.io@main/','https://cdn.jsdmirror.com/gh/natsukimed-study/natsukimed-study.github.io@main/'];
let appHtml=html.replace(/((?:src|href)=")\/(?!\/)((?:__pub\/c\/\d+\.js|prebuilt-data(?:-\d+)?\.js)(?:\?v=[0-9a-f]+)?)"/g, '$1'+CDN+'$2"');
const appName='app-'+hash+'.html';
fs.writeFileSync(path.join(site,appName),appHtml);
const loader=`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>临床医学学习平台</title>
<style>
  html,body{margin:0;height:100%;background:#0f172a;color:#e2e8f0;font-family:system-ui,-apple-system,"Microsoft YaHei",sans-serif}
  #bootLoader{display:flex;align-items:center;justify-content:center;min-height:100%}
  .boot-card{text-align:center;padding:28px 24px;max-width:340px}
  .boot-spin{width:44px;height:44px;margin:0 auto 18px;border:4px solid rgba(148,163,184,.3);border-top-color:#60a5fa;border-radius:50%;animation:bootspin 1s linear infinite}
  @keyframes bootspin{to{transform:rotate(360deg)}}
  .boot-card h1{font-size:20px;margin:0 0 10px;font-weight:600;color:#f1f5f9}
  #bootMsg{font-size:14px;margin:0 0 8px;color:#93c5fd}
  #bootTip{font-size:12px;margin:0;color:#94a3b8;line-height:1.6}
</style>
</head>
<body id="bootLoader">
<div class="boot-card"><div class="boot-spin"></div><h1>临床医学学习平台</h1><p id="bootMsg">正在加载…</p><p id="bootTip">首次打开需要下载学习数据，请稍候；加载完成后会自动缓存，下次打开会快很多。</p></div>
<script>
(function(){
  var app=${JSON.stringify(appName)};
  var cdns=${JSON.stringify(CDNS)};
  var local=/^(127\.|localhost$)/.test(location.hostname);
  var localBase=new URL('.',location.href).href;
  var bases=local?[localBase].concat(cdns):cdns.concat([localBase]);
  var i=0,t0=Date.now(),msg=document.getElementById('bootMsg');
  var timer=setInterval(function(){msg.textContent='正在加载… 已用 '+Math.round((Date.now()-t0)/1000)+' 秒';},1000);
  function next(){
    if(i>=bases.length){clearInterval(timer);msg.textContent='加载失败，请检查网络后刷新重试';return;}
    var url=bases[i++]+app;
    fetch(url).then(function(r){if(!r.ok)throw new Error(r.status);return r.text();}).then(function(t){
      if(!t||t.length<50000)throw new Error('bad');
      clearInterval(timer);document.open();document.write(t);document.close();
    }).catch(function(){setTimeout(next,300);});
  }
  next();
})();
</script>
</body>
</html>`;
fs.writeFileSync(idxPath,loader);
const swPath=path.join(site,'sw.js');
let sw=fs.readFileSync(swPath,'utf8');
sw=sw.replace('e.respondWith(net().catch(()=>caches.match(req).then(r=>r||fetch(req))));','e.respondWith(caches.match(req).then(r=>{ const f=net().catch(()=>null); return r||f.then(x=>x||new Response(\'\',{status:504})); }));');
fs.writeFileSync(swPath,sw);
console.log('[loader] wrote',appName,'bytes',Buffer.byteLength(appHtml),'loader bytes',Buffer.byteLength(loader));
