/* Service worker webu Jednoduché hry.
   Drží v cache rozcestník i hry, aby šly spustit bez internetu. Je jeden pro
   celý web — každá stránka ho registruje sama, aby fungovalo i přímé otevření
   hry bez návštěvy rozcestníku. Jeho scope je celá složka webu, takže ovládá
   rozcestník i všechny hry.

   Aktualizace: stránky se vždycky zkouší stáhnout nové, změna se tedy projeví
   sama. Constantu CACHE měň, jen když chceš starou cache zahozenou hned.

   Řešeno pro Chrome (Android a Windows). */
const CACHE='sg-v1';
/* Co se stáhne hned při instalaci. Schválně tu není soubor šachů — ten má skoro
   10 MB, takže se stáhne až při prvním spuštění šachů a instalace přitom
   neseká. */
const CORE=['./','./index.html','./games.js','./favicon.svg','./manifest.webmanifest'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE)
    /* allSettled, aby jedna chybějící položka nezhatila celou instalaci */
    .then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys()
    .then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});

self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  let u;try{u=new URL(r.url);}catch(err){return;}
  /* blob: URL, ze kterých si šachy stavějí workera, necháme browseru */
  if(u.protocol!=='https:'&&u.protocol!=='http:')return;
  if(u.origin!==self.location.origin)return;

  /* Stránky: nejdřív síť, ať se změny projeví hned; bez sítě vezmi cache.
     Za chybějící stránku nepodvádíme náhradním HTML — leželo by jinde a
     rozhodilo by relativní cesty. */
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{
      const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));return res;
    }).catch(()=>caches.match(r)));
    return;
  }

  /* Zbytek (skripty, ikony, manifesty): odpověz hned z cache a na pozadí
     obnov, ať je příště v cache čerstvá verze. */
  e.respondWith(caches.open(CACHE).then(c=>c.match(r).then(hit=>{
    if(!hit)return fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res;});
    fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());}).catch(()=>{});
    return hit;
  })));
});
