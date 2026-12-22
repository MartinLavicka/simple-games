/* Service worker webu Jednoduché hry.
   Drží v cache rozcestník i hry, aby šly spustit bez internetu. Je jeden pro
   celý web — každá stránka ho registruje sama, aby fungovalo i přímé otevření
   hry bez návštěvy rozcestníku. Jeho scope je celá složka webu, takže ovládá
   rozcestník i všechny hry.

   Aktualizace: stránky se vždycky zkouší stáhnout nové, změna se tedy projeví
   sama. Soubory uvedené v PINNED jsou výjimka — ty se berou vždycky z cache.
   POZOR: měníš-li některý soubor z PINNED (třeba hru šachů), musíš přepnout
   verzi v CACHE. Bez toho telefon zůstane navěky na staré verzi hry.

   Řešeno pro Chrome (Android a Windows). */
const CACHE='sg-v1';
/* Velké soubory, které se nepouštějí znovu do sítě, dokud se nezvedne verze
   CACHE. Stahují se napoprvé (nebo po změně verze) a pak už jen z cache. */
const PINNED=['./games/sachy/sachy.html'];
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

/* Ulož do cache a nevšímej si odmítnutí: odpověď přesměrovanou serveru umí
   cache.put odmítnout zapsat, ale uživatel ji už dostal a nemá kvůli toho
   něco blikat v konzoli. Klonu si dělej VOLAJÍCÍ a hned, ne tady — tady už
   může být tělo odpovědi přečtené. */
const keep=(c,r,res)=>{try{c.put(r,res).catch(()=>{});}catch(err){}};

self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  let u;try{u=new URL(r.url);}catch(err){return;}
  /* blob: URL, ze kterých si šachy stavějí workera, necháme prohlížeči */
  if(u.protocol!=='https:'&&u.protocol!=='http:')return;
  if(u.origin!==self.location.origin)return;

  /* Piněné soubory: vždycky z cache, do sítě jedině když v cache nejsou.
     Aktuálně hra šachů — jinak by se při každém online otevření stáhlo
     znovu téměř 10 MB. */
  if(PINNED.some(p=>u.pathname===new URL(p,self.location.href).pathname)){
    e.respondWith(caches.open(CACHE).then(c=>c.match(r).then(hit=>
      hit||fetch(r).then(res=>{if(res&&res.ok)keep(c,r,res.clone());return res;}))));
    return;
  }

  /* Stránky: nejdřív síť, ať se změny projeví hned; bez sítě vezmi cache.
     Za chybějící stránku nepodvádíme náhradním HTML — leželo by jinde a
     rozhodilo by relativní cesty. */
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{
      const copy=res.clone();caches.open(CACHE).then(c=>keep(c,r,copy));return res;
    }).catch(()=>caches.match(r)));
    return;
  }

  /* Zbytek (skripty, ikony, manifesty): odpověz hned z cache a na pozadí
     obnov, ať je příště v cache čerstvá verze. */
  e.respondWith(caches.open(CACHE).then(c=>c.match(r).then(hit=>{
    if(!hit)return fetch(r).then(res=>{if(res&&res.ok)keep(c,r,res.clone());return res;});
    fetch(r).then(res=>{if(res&&res.ok)keep(c,r,res);}).catch(()=>{});
    return hit;
  })));
});
