
'use strict';const $=s=>document.querySelector(s),main=$('#main'),dialog=$('#detail'),body=$('#detailbody');const API='https://mknepprath.github.io/lily-dex-api/events.json', POKE='https://pokeapi.co/api/v2/', ART='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/';const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const title=x=>String(x??'').replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase());const safe=u=>{try{const p=new URL(u);return p.protocol==='https:'?esc(p.href):''}catch{return ''}};const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},write=write9;let saved=new Set(read('pp.saved',[])),eventData=null,dexData=null,eventError='',dexError='',eventBusy=false,dexBusy=false,eventTime=0,page='home',filter='all',category='all',query='',dexPage=0,modalSeq=0;const week9=7*86400000;
const names9={trainer:'Trainer profile',dust:'Stardust planner',saved:'Collection',eventBookmarks:'Bookmarks',targets:'Hunts',style:'Theme',christmasTheme:'Christmas theme',clock:'Clock',zone:'Time zone',watch:'Watched events',alerts:'Alert settings'};
const stamp9=t=>Number.isFinite(t)&&t>0?new Date(t).toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'}):'';
let log9=read('pp.saveInfo9',{})||{};
let changed9=false;
window.addEventListener('storage',e=>{
 if(e.storageArea!==localStorage)return;
 if(!e.key||Object.hasOwn(names9,e.key.slice(3))&&e.key.startsWith('pp.')){
 changed9=true;notice9('Data changed in another tab. Reload before editing or exporting.',true)
 }
});
function notice9(message,error=false){
 let el=$('#notice9');
 if(!el){el=document.createElement('div');el.id='notice9'}
 (dialog.open?dialog:document.body).append(el);
 clearTimeout(el.timer);el.className=error?'bad9':'';el.setAttribute('role',error?'alert':'status');
 el.textContent=message;el.hidden=false;
 el.timer=setTimeout(()=>el.hidden=true,error?6200:2100)
}
function record9(update){
 log9={...log9,...update};
 try{localStorage.setItem('pp.saveInfo9',JSON.stringify(log9))}catch{return false}
 return true
}
function saved9(key){
 const now=Date.now();
 const tracked=record9({at:now,first:log9.first||now,section:key});
 notice9((names9[key]||'Data')+' saved on this device'+(tracked?'':' · Timestamp unavailable'));
 refresh9()
}
function write9(key,value){
 const section=key.slice(3);
 if(changed9&&section!=='latest'){notice9('Another tab changed your data. Reload before saving.',true);return false}
 try{localStorage.setItem(key,JSON.stringify(value))}
 catch{if(section!=='latest')notice9('Could not save. Check browser storage and try again.',true);return false}
 if(names9[section])saved9(section);
 return true
}
function due9(){
 return log9.remind!==false&&log9.at>(log9.exported||0)&&Date.now()-Math.max(log9.first||0,log9.exported||0)>=week9
}
function reminder9(){
 return due9()?'<div class="tile remind9"><strong>Back up your changes</strong><p>Your latest saves are only in this browser.</p><button class="btn" data-do="export">Export backup</button></div>':''
}
function status9(){
 return '<p>Last local save<br><strong>'+esc(stamp9(log9.at)||'None recorded')+'</strong><br><small>'+(log9.at?esc(names9[log9.section]||'Backup restored'):'Tracking starts with your next save.')+'</small></p><p>Last export requested<br><strong>'+esc(stamp9(log9.exported)||'None recorded')+'</strong></p>'
}
function refresh9(){
 if($('#last9'))$('#last9').innerHTML=status9();
 if($('#due9'))$('#due9').hidden=!due9();
 if(!due9())document.querySelectorAll('.remind9').forEach(n=>n.remove())
}
function storage9(btn){
 return `<section class="tile section save9"><div class="eyebrow">On this device</div><h3>Backup &amp; restore</h3>
 <div id="last9" aria-live="polite">${status9()}</div>
 <p id="due9" ${due9()?'':'hidden'}>Changes are waiting for a backup.</p>
 <p>Export your saved data before switching browsers or clearing website data. Keep the file private. It contains readable, unencrypted data.</p>
 <div class="chips">${btn('export','Export backup')}${btn('import','Review a backup')}<input type="file" accept=".json,application/json" id="restore" hidden></div>
 <label class="pref">Weekly backup reminder<input type="checkbox" id="remind9" ${log9.remind!==false?'checked':''}></label>
 <small>Shown in PokéPulse after a week if you have changes to back up. No automatic uploads.</small>
 <h3>Cached artwork</h3><p>Remove downloaded images only. Your profile, plans and saved items stay here. Images reload when online.</p>
 <button class="btn" type="button" id="art9">Clear cached artwork</button><p role="status" id="artStatus9"></p></section>`
}
document.addEventListener('change',e=>{
 if(e.target.id!=='remind9')return;
 const old=log9.remind!==false;
 if(changed9){e.target.checked=old;notice9('Reload before changing reminders.',true);return}
 if(!record9({remind:e.target.checked})){
  log9.remind=old;e.target.checked=old;notice9('Could not save reminder preference.',true)
 }else{refresh9();notice9('Reminder preference saved')}
});
document.addEventListener('click',async e=>{
 if(e.target.id!=='art9')return;
 const out=$('#artStatus9');
 try{
  if(inline7||!window.caches){out.textContent='Artwork cache management is available on the installed or hosted site.';return}
  const name='pokepulse-v5-art';
  if(!await caches.has(name)){out.textContent='No cached artwork to clear.';return}
  if(!confirm('Clear cached images? They may be unavailable offline until downloaded again.'))return;
  out.textContent=await caches.delete(name)?'Artwork cleared. Saved data is unchanged.':'No cached artwork to clear.'
 }catch{out.textContent='Could not access the artwork cache.'}
});
function review9(d,values,profile,theme,budget,targets,alerts,num,bookmarked){
 const rev=document.createElement('dialog');rev.id='review9';rev.setAttribute('aria-labelledby','reviewTitle9');
 const row=(label,a,b)=>'<tr><th>'+label+'</th><td>'+esc(a)+'</td><td>'+esc(b)+'</td></tr>';
 const next=values.dust||budget;
 rev.innerHTML=`<div class="eyebrow">Review backup</div><h2 id="reviewTitle9">What will change?</h2>
 <p>${esc(stamp9(d.exportedAt)||'Export date unknown')} · Nothing has changed yet.</p>
 <table><thead><tr><th>Saved data</th><th>Now</th><th>After</th></tr></thead><tbody>
 ${row('Trainer',profile.name||'—',d.profile.name||'—')}
 ${row('Base theme',theme,d.theme)}
 ${row('Stardust',num(budget.balance),num(next.balance))}
 ${row('Goal',num(budget.goal),num(next.goal))}
 ${row('Plans',budget.plans.length,next.plans.length)}
 ${row('Collection',saved.size,values.saved.length)}
 ${row('Hunts',targets.size,values.targets.length)}
 ${row('Bookmarks',bookmarked.size,values.eventBookmarks.length)}
 ${row('Watches',alerts.length,values.watch.length)}</tbody></table>
 <p><b>Replaces</b> your profile and settings. ${values.dust?'The file also replaces your balance, goal and all upgrade plans.':'This older file leaves your Stardust and plans unchanged.'}</p>
 <p><b>Merges</b> collection, hunts, bookmarks and watched events.</p>
 <button type="button" class="chip" id="before9">Export current data first</button>
 <form method="dialog" class="chips"><button class="btn" value="cancel" autofocus>Cancel</button><button class="btn primary" value="apply">Restore backup</button></form>`;
 document.body.append(rev);
 rev.querySelector('#before9').onclick=e=>{if(exportData())e.target.textContent='Export requested · check Downloads'};
 return new Promise(resolve=>{
  rev.onclose=()=>{rev.remove();resolve(rev.returnValue==='apply')};
  rev.showModal()
 })
}

const PAGE_SIZE=36;const tags={CD:'Community Day',RB:'Raid Boss',RH:'Raid Hour',SH:'Spotlight Hour',MM:'Max Monday',MB:'Max Battle',GBL:'GO Battle League',E:'Event',R:'Research',RD:'Research Day',GP:'GO Party',PGF:'GO Fest'};
async function fetchJSON(url){const c=new AbortController(),t=setTimeout(()=>c.abort(),8500);try{const r=await fetch(url,{signal:c.signal});if(!r.ok)throw Error('HTTP '+r.status);return await r.json()}finally{clearTimeout(t)}}
const pending=new Map(),failures=new Set(),ram=new Map();
const usable=(check,value)=>{try{return !!check(value)}catch{return false}};
function saveCache(key,item){
 ram.delete(key);ram.set(key,item);
 if(ram.size>32)ram.delete(ram.keys().next().value);
 try{
 const detailKeys=Object.keys(localStorage).filter(k=>/^pp\.(mon|species)\.\d+$/.test(k)&&k!==key);
 if(detailKeys.length>=40||navigator.storage===undefined)detailKeys.sort((a,b)=>(read(a,{time:0}).time||0)-(read(b,{time:0}).time||0));
 while(detailKeys.length>=40)localStorage.removeItem(detailKeys.shift());
 const encoded=JSON.stringify(item);
 try{localStorage.setItem(key,encoded)}catch(err){
  // Evict only downloaded species data. Never evict personal settings, plans or favourites.
  if(err.name==='QuotaExceededError'){
   for(const k of detailKeys.slice(0,8))localStorage.removeItem(k);
   localStorage.setItem(key,encoded)
  }
 }
 }catch{}
}
async function cached(key,url,ttl,validate,force=false){
 if(pending.has(key))return pending.get(key);
 const old=ram.get(key)||read(key,null)||window.private7?.[key],has=old&&Number.isFinite(old.time)&&usable(validate,old.data);
 if(has&&old.preview&&!force)return {...old,stale:true};if(has&&!force&&Date.now()-old.time<ttl&&!failures.has(key))return {...old,stale:!navigator.onLine};
 const task=(async()=>{
 let error=Error('Offline');
 for(let attempt=0;attempt<2&&navigator.onLine;attempt++){
  try{
   const data=await fetchJSON(url);
   if(!usable(validate,data))throw Error('Unexpected API response');
   const item={time:Date.now(),data};
   saveCache(key,item);failures.delete(key);
   return {...item,stale:false}
  }catch(e){
   error=e;
   if(attempt||/^HTTP 4/.test(e.message)||!navigator.onLine)break;
   await new Promise(resolve=>setTimeout(resolve,700))
  }
 }
 failures.add(key);
 if(has)return {...old,stale:true};
 throw error
 })();
 pending.set(key,task);
 try{return await task}finally{pending.delete(key)}
}
let frame=0;
function paintFeeds(){
 if(frame||document.hidden)return;
 frame=requestAnimationFrame(()=>{
  frame=0;
  if(!['home','events','month','raids','news'].includes(page))return;
  const scroll=$('.liveList')?.scrollLeft;
  render();
  if(scroll&&$('.liveList'))$('.liveList').scrollLeft=scroll
 })
}

const deviceZone=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';
const zones=[...new Set([deviceZone,'UTC',...(Intl.supportedValuesOf?.('timeZone')||['Europe/London','America/New_York','Asia/Tokyo','Australia/Sydney'])])].sort();
let manual=read('pp.zone',''),zone=zones.includes(manual)?manual:deviceZone;
let clock=read('pp.clock','h23')==='h12'?'h12':'h23';
const zoneLabel=()=>esc(zone.replaceAll('_',' '));
function settingsTime(){
 return `<h3>Event times</h3><p class="muted">Local events follow the selected region. Worldwide events keep the same instant. Daylight saving adjusts automatically.</p>
 <div class="toolbar"><select id="zone" aria-label="Time zone"><option value="">Automatic · ${esc(deviceZone)}</option>${zones.map(z=>`<option ${manual===z?'selected':''} value="${esc(z)}">${esc(z.replaceAll('_',' '))}</option>`).join('')}</select>
 <select aria-label="Clock" id="clock"><option value="h23">24-hour</option><option value="h12" ${clock==='h12'?'selected':''}>12-hour</option></select></div><p class="muted">${fmt(Date.now())} · ${zoneLabel()}</p>`;
}
document.addEventListener('change',ev=>{
 const {id,value}=ev.target;
 if(id==='clock'||id==='zone'){
  if(!write('pp.'+id,value)){ev.target.value=id==='clock'?clock:manual;return}
  location.reload();
 }
});
const official='https://pokemongo.com/en/news';
const guides={
 'january-communityday2027':{day:'2027-01-16',name:'Charcadet',id:935,slug:'communityday-january-2027-charcadet',
 perks:['3× catch Stardust','2× catch Candy','2× Candy XL chance at trainer level 31+','3-hour regular Incense','Snapshot surprises','Until 21:00 · one-hour lures, two Special Trades total and half-price Stardust for trades'],
 moves:[['Armarouge · Armor Cannon','Defeat 3 Psychic types with Charcadet as buddy. Trainer battles 90 power, own Defence −2 stages. Gyms and raids 160.'],['Ceruledge · Bitter Blade','Defeat 3 Ghost types with Charcadet as buddy. Trainer battles 60 power, own Defence +1 stage. Gyms and raids 75.']],
 research:'Field tasks can reward Stardust, Ultra Balls or Charcadet. Paid Special Research includes three special-background encounters, a Premium Battle Pass and Rare Candy XL.'},
 'january-communitydayclassic2027':{day:'2027-01-02',name:'Treecko',id:252,slug:'communitydayclassic-treecko-jan-2027',
 perks:['3× catch XP','3-hour regular Incense','Snapshot surprises','One-hour lures until 21:00'],
 moves:[['Sceptile · Frenzy Plant','Evolve Grovyle for 100 power in Trainer battles, gyms and raids.']],
 research:'Catch Treecko for Field Research rewards including Stardust, Great Balls and encounters. Special Research requires a paid ticket.'},
 'clone-special-raid-day-2026':{day:'2026-12-19',slug:'clone-special-raid-day-2026',raid:true}
};
function guide(e){const g=guides[e.id];return g&&e.startDate?.startsWith(g.day)?g:null}
function announcement(e){
 const slug=guide(e)?.slug||(Object.hasOwn(headlines,e.id)?e.id:'');
 return slug?`<a class="official" target="_blank" rel="noopener" href="${official}/${encodeURIComponent(slug)}">Official announcement ↗</a>`:'';
}
function guidePanel(e){
 const g=guide(e);if(!g)return '';
 const at=h=>new Intl.DateTimeFormat('en-GB',{timeZone:zone,hourCycle:clock,hour:'numeric',minute:'2-digit'}).format(dateMs(g.day+'T'+h+':00:00'));
 if(g.raid)return `<section class="ev-section"><h3>Raid windows</h3><p>Armored Mewtwo · ★★★★★ · ${at(14)} – ${at(17)}</p><p>Clone Pikachu · ★ and Clone Venusaur, Charizard and Blastoise · ★★★ run roughly ${at('06')} – ${at(21)}, pausing during Mewtwo raids.</p><p class="ev-muted">No shiny variants for these featured raids.</p></section>`;
 return `<section class="ev-section"><h3>${g.name} field guide</h3><p>Shiny and special-background encounters are possible. Regular lures can attract ${g.name} until ${at(21)}.</p><div class="ev-bonuses">${g.perks.map(p=>'<div>✦ '+p.replace('21:00',at(21))+'</div>').join('')}</div></section>
 <section class="ev-section"><h3>Featured attacks · evolve by ${at(21)}</h3>${g.moves.map(([m,d])=>`<p><b>${m}</b><br>${d}</p>`).join('')}<h3>Research & rewards</h3><p>${g.research}</p></section>
 <section class="ev-section"><h3>Shundo hunt · ${g.name}</h3><p class="ev-muted">Perfect IV targets for wild encounters. Matching CP alone cannot confirm IVs or shiny status. Check the appraisal.</p><div id="cp">Loading GO stats…</div></section>`
}
async function fillCP(e){
 const el=$('#cp'),g=guide(e);if(!el||!g?.id)return;
 try{
 const [stats,levels]=await Promise.all(['pokemon_stats','cp_multiplier'].map(key=>cached('pp.'+key,'https://pogoapi.net/api/v1/'+key+'.json',86400000,d=>Array.isArray(d)&&d.length>0)));
 const p=stats.data.find(x=>x.form==='Normal'&&x.pokemon_id===g.id);
 const {base_attack:a,base_defense:d,base_stamina:s}=p;
 const cp=l=>Math.max(10,Math.floor((a+15)*Math.sqrt((d+15)*(s+15))*levels.data.find(x=>x.level===l).multiplier**2/10));
 const vals=Array.from({length:35},(_,i)=>cp(i+1));if(!vals.every(Number.isFinite))throw Error();
 el.innerHTML=`<div class="ev-facts"><div><small>WILD · LV 30</small><b>${cp(30)} CP</b></div><div><small>BOOSTED · LV 35</small><b>${cp(35)} CP</b></div></div><details><summary>100% IV chart · levels 1–35</summary><div class="cpgrid">${vals.map((v,i)=>`<span>Lv ${i+1} · <b>${v}</b></span>`).join('')}</div></details><p class="ev-muted">GO base stats · ATK ${+a} / DEF ${+d} / STA ${+s}<br>PoGoAPI · ${stats.stale||levels.stale?'cached · ':''}${fmt(Math.min(stats.time,levels.time))}</p>`
 }catch{el.textContent='GO stats unavailable. Reopen this guide to retry.'}
}
let headlines={},newsStatus='Checking announcements…';
async function loadNews(force=false){
 try{
 const r=await cached('pp.news','https://raw.githubusercontent.com/pulverised/pokepulse/main/news.json',1800000,d=>d&&Object.keys(d).length>0,force);
 headlines=r.data;newsStatus=(r.stale?'Cached · ':'Index fetched · ')+fmt(r.time);
 }catch{
 try{headlines=await fetchJSON('./news.json');newsStatus='Bundled announcements · check official site for updates'}catch{newsStatus='Feed unavailable · see official site'}
 }
 if(newsStatus.startsWith('Index fetched'))trainerApp.newsAlert();if(['home','news'].includes(page))paintFeeds()
}
function newsPage(){
 return intro('Pokémon GO','Official news',newsStatus+' · '+zoneLabel())+`<div class="grid">${Object.entries(headlines).filter(([k])=>/^[\w-]+$/.test(k)).map(([slug,t],i)=>`<a class="tile headline" href="${official}/${slug}" target="_blank" rel="noopener"><div class="eyebrow">${i===0?'Latest in feed':'Announcement'} ↗</div><h3>${esc(t)}</h3></a>`).join('')}</div><p><a class="official" href="${official}" target="_blank" rel="noopener">All official news ↗</a></p>`+footer()
}
function liveCard7(e){
 const soon=e.end-Date.now()<=3600000,tag=tags[e.tag]||'Event';
 const color=({RB:'#8351bb',RH:'#a24a84',CD:'#298c89',R:'#377ab5',GBL:'#b76846'})[e.tag]||'#287793';
 const src=safe(e.imageURL);
 return `<button class="tile event7 ${soon?'ending':''}" data-event="${esc(e.key)}" data-start="${e.start}" style="--glow:${color};--done:${progress7(e.start,e.end)}%">
 <span class="art7"><svg class="orbit12" viewBox="0 0 300 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="rotate(-23 231 48)" fill="none" stroke="#e9fcff"><circle cx="231" cy="48" r="31" fill="#a3edff" fill-opacity=".32" stroke-opacity=".6"/><ellipse cx="231" cy="48" rx="56" ry="11" stroke-width="3" opacity=".66"/><circle cx="231" cy="48" r="73" opacity=".3"/><circle cx="231" cy="48" r="87" opacity=".15"/><circle cx="158" cy="48" r="4" fill="#ffdeaa"/></g><path d="M0 98L46 66 90 92 135 75 184 108 233 90 300 54V190H0" fill="#0b143c" opacity=".4"/><circle cx="53" cy="3" r="1.4" fill="#ffffff9c"/><circle cx="240" cy="99" r="0.5" fill="#ffffff9c"/><circle cx="254" cy="37" r="1" fill="#ffffff9c"/><circle cx="234" cy="18" r="1" fill="#ffffff9c"/><circle cx="137" cy="61" r="1.4" fill="#ffffff9c"/><circle cx="244" cy="92" r="1.4" fill="#ffffff9c"/><circle cx="214" cy="62" r="1.4" fill="#ffffff9c"/><circle cx="151" cy="50" r="0.5" fill="#ffffff9c"/><circle cx="80" cy="62" r="1.4" fill="#ffffff9c"/><circle cx="132" cy="70" r="1" fill="#ffffff9c"/><circle cx="43" cy="74" r="1.4" fill="#ffffff9c"/><circle cx="294" cy="12" r="0.5" fill="#ffffff9c"/><circle cx="182" cy="22" r="1.4" fill="#ffffff9c"/><circle cx="75" cy="53" r="0.5" fill="#ffffff9c"/><circle cx="44" cy="87" r="1.4" fill="#ffffff9c"/><circle cx="19" cy="16" r="1" fill="#ffffff9c"/><circle cx="199" cy="29" r="1.4" fill="#ffffff9c"/><circle cx="168" cy="56" r="0.5" fill="#ffffff9c"/><circle cx="268" cy="36" r="0.5" fill="#ffffff9c"/><circle cx="79" cy="69" r="1" fill="#ffffff9c"/><circle cx="49" cy="42" r="1.4" fill="#ffffff9c"/><circle cx="127" cy="91" r="1.4" fill="#ffffff9c"/><circle cx="131" cy="21" r="0.5" fill="#ffffff9c"/><circle cx="236" cy="90" r="0.5" fill="#ffffff9c"/><circle cx="206" cy="45" r="1.4" fill="#ffffff9c"/><circle cx="74" cy="59" r="1" fill="#ffffff9c"/><circle cx="15" cy="76" r="1" fill="#ffffff9c"/><circle cx="92" cy="50" r="1.4" fill="#ffffff9c"/><circle cx="27" cy="61" r="1" fill="#ffffff9c"/><circle cx="207" cy="32" r="1.4" fill="#ffffff9c"/><circle cx="211" cy="90" r="1.4" fill="#ffffff9c"/><circle cx="241" cy="46" r="1.4" fill="#ffffff9c"/><circle cx="169" cy="91" r="1.4" fill="#ffffff9c"/><circle cx="41" cy="97" r="1.4" fill="#ffffff9c"/><circle cx="115" cy="68" r="1.4" fill="#ffffff9c"/><circle cx="96" cy="51" r="1.4" fill="#ffffff9c"/><circle cx="195" cy="81" r="0.5" fill="#ffffff9c"/></svg>${src?`<img loading="lazy" decoding="async" src="${src}" alt="" onerror="this.remove()">`:''}</span>
 <span class="tag7">${esc(tag)}<span class="soon7">${soon?' · Ending soon':''}</span></span>
 <b>${esc((e.title||e.summary||'Event').replace(/ [(][A-Z][a-z]+ [0-9]{1,2}, [0-9]{4}[)]$/,''))}</b><small data-count="${e.end}">Ends in ${countdown(e.end)}</small>
 <span class="progress7" aria-hidden="true"></span></button>`
}
function progress7(a,b){return Math.max(0,Math.min(100,100*(Date.now()-a)/(b-a))).toFixed(1)}
function offline7(){$('#offline7').hidden=navigator.onLine}
window.addEventListener('online',offline7);window.addEventListener('offline',offline7);offline7();

function skeleton12(){return '<div class="skel12" role="status" aria-label="Loading events"><i></i><i></i><i></i></div>'}
function highlights(live,up){
 if(eventBusy&&!eventData)return skeleton12();
 const cd=up.find(e=>e.tag==='CD');
 const major=up.find(e=>['CD','RD','PGF'].includes(e.tag)||(e.tag==="E"&&/GO Tour|Raid Day|Hatch Day|Max Battle Day|Winter Holiday|New Year/i.test(e.title)));
 const spot=(label,e)=>`<article class="tile spot">${safe(e?.imageURL)?`<img decoding="async" loading="lazy" src="${safe(e.imageURL)}" alt="" onerror="this.hidden=true">`:''}<div class="eyebrow">${label}</div>${e?`<h3>${esc(e.title||e.summary)}</h3><p class="muted">${fmt(e.start)} · ${zoneLabel()}</p><p data-count="${e.start}">Starts in ${countdown(e.start)}</p><button class="btn" data-event="${esc(e.key)}">View event →</button>`:'<p>Stay tuned for available content.</p>'}</article>`;
 return `<section class="section"><div class="sectionhead"><h2>Happening now</h2><button class="btn" data-live aria-label="Show all live events">Live · ${live.length}</button></div>
 ${live.length?`<div class="liveList">${live.slice().sort((a,b)=>a.end-b.end).map(liveCard7).join('')}</div>`:notice(eventBusy?'Checking schedule…':eventError||'No live events right now.')}</section>
 <div class="grid section">${spot('Next major event',major)}${spot('Next Community Day',cd)}</div>
 <button class="tile headline section" data-go="news"><div class="eyebrow">Official news →</div><h3>${esc(Object.values(headlines)[0]||newsStatus)}</h3></button>`
}
document.addEventListener('click',e=>{if(e.target.closest('[data-live]')){category='all';filter='live';navigate('events')}});

const zoneFormat=new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});function dateMs(s){if(!s)return NaN;if(/(?:Z|[+-]\d\d:\d\d)$/i.test(s))return Date.parse(s);const m=String(s).match(/^(\d{4})-(\d\d)-(\d\d)(?:T(\d\d):(\d\d)(?::(\d\d))?)?/);if(!m)return NaN;const target=Date.UTC(+m[1],+m[2]-1,+m[3],+(m[4]||0),+(m[5]||0),+(m[6]||0));let result=target;for(let i=0;i<3;i++){const p=Object.fromEntries(zoneFormat.formatToParts(new Date(result)).map(x=>[x.type,x.value]));const seen=Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute,+p.second);result+=target-seen}return result}const fmt=n=>Number.isFinite(n)?new Intl.DateTimeFormat('en-GB',{timeZone:zone,weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:clock}).format(n):'Time unavailable';const phase=e=>Date.now()<e.start?'upcoming':Date.now()<e.end?'live':'past';const countdown=n=>{let s=Math.max(0,Math.floor((n-Date.now())/1000));return [[86400,'d'],[3600,'h'],[60,'m'],[1,'s']].map(([unit,label])=>{let v=Math.floor(s/unit);s%=unit;return v||unit===1?v+label:''}).filter(Boolean).join(' ')};
let resolveGlobal=()=>{};
async function loadEvents(force=false){if(eventBusy)return;eventBusy=true;status();if(!eventData&&['home','events','month','raids'].includes(page))render();try{const r=await cached('pp.events',API,30*60000,d=>Array.isArray(d)&&(d.length===0||d.some(e=>e&&typeof e.startDate==='string'&&typeof e.endDate==='string')),force);eventData=r.data.filter(e=>e&&typeof e.startDate==="string"&&typeof e.endDate==="string").map((e,i)=>({...e,key:String(e.id??i),start:dateMs(e.startDate),end:dateMs(e.endDate)})).filter(e=>Number.isFinite(e.start)&&Number.isFinite(e.end)).sort((a,b)=>a.start-b.start);for(const e of eventData){
 const g=guide(e);
 if(g?.name){e.pokemonDexNrs=[...new Set([g.id,...(e.pokemonDexNrs||[])])];if(g.id===935){e.title='Charcadet Community Day';if(!e.imageURL||e.imageURL.includes('cd-default'))e.imageURL=ART+'935.png'}}
}
resolveGlobal();eventTime=r.time;eventError='';trainerApp.tick();if(r.stale)eventError='Showing the last saved schedule. Refresh unavailable.'}catch(e){eventError='Could not reach the event feed. Check your internet connection and retry.'}finally{eventBusy=false;status();trainerApp.updateLive();trainerApp.syncModal();paintFeeds()}}
async function loadDex(force=false){if(dexBusy)return;dexBusy=true;status();dexError='';if(page==='dex'||page==='saved')render();try{const r=await cached('pp.dex',POKE+'pokemon-species?limit=2000',7*86400000,d=>Array.isArray(d.results)&&d.results.every(p=>p&&typeof p.name==='string'&&typeof p.url==='string'),force);dexData=r.data.results.map(p=>({name:p.name,id:Number(p.url.split('/').filter(Boolean).pop())})).filter(p=>Number.isFinite(p.id)).sort((a,b)=>a.id-b.id);if(r.stale)dexError='Using cached Pokédex.'}catch(e){dexError='PokéAPI is unavailable. Check your internet connection and retry.'}finally{dexBusy=false;status();if(page==='dust')trainerApp.speciesList();if(page==='dex'||page==='saved')render()}}
function status(){const s=$('#status');s.classList.toggle('busy',eventBusy||dexBusy);s.setAttribute('aria-busy',String(eventBusy||dexBusy));s.title=eventTime?'Schedule retrieved '+fmt(eventTime):'';s.innerHTML=`<i class="dot ${navigator.onLine&&eventData&&!eventError?'ok':''}"></i>${!navigator.onLine?(eventTime?'Offline · saved '+fmt(eventTime):'Offline'):eventBusy?'Syncing events…':eventError?(eventTime?'Cached · '+fmt(eventTime):'Schedule unavailable'):eventData?'Event feed connected':'Not connected'}`}
function go(p){if(!['home','events','dex','saved','about','news','hunt','trainer','month','raids','more','dust','info','updates','privacy','terms','copyright','sources'].includes(p))p='home';page=p;document.title=p==='home'?'PokéPulse – Pokémon GO Events, Raids & IV Calculator':(pages7[p]?.[1]||title(p))+' · PokéPulse';
 if(!inline7){
 const key=pages7[p]?p:'home',url='https://pokepulse.org'+route7(key);
 document.querySelector('link[rel=canonical]').href=url;
 for(const [field,value] of Object.entries({'name=description':pages7[key][2],'property="og:description"':pages7[key][2],'property="og:title"':document.title,'property="og:url"':url})){
 document.querySelector('meta['+field+']').content=value
 }
 }
 document.querySelectorAll('nav button').forEach(b=>{b.classList.toggle('active',b.dataset.page===p);b.setAttribute('aria-current',b.dataset.page===p?'page':'false')});render();if((p==='dex'||p==='saved')&&!dexData&&!dexBusy)loadDex();window.scrollTo(0,0)}const pages7={"home": ["", "Pok\u00e9Pulse", "Track Pok\u00e9mon GO events, plan raids and calculate Stardust costs with an independent trainer companion."], "events": ["events", "Pok\u00e9mon GO events", "Explore current and upcoming events, local start times, bonuses and calendar reminders."], "hunt": ["shundo-hunter", "Shundo Hunter", "Check perfect IV encounter CP by species and form, compare shiny artwork and save hunting targets."], "dust": ["stardust-planner", "Stardust Planner", "Estimate a Pok\u00e9mon\u2019s level from CP, HP and IVs. Plan power-ups and calculate Stardust, Candy and Candy XL costs."], "raids": ["raids", "Raid Hub", "Explore Pok\u00e9mon GO raid schedules, boss weaknesses and type matchups."], "month": ["calendar", "Event calendar", "Browse monthly Pok\u00e9mon GO events by day in your time zone."], "dex": ["pokedex", "Pok\u00e9dex", "Browse Pok\u00e9mon by name or number and save favourites to your collection."], "updates": ["updates", "What\u2019s new", "Read about new features and improvements to Pok\u00e9Pulse."], "news": ["news", "Pok\u00e9mon GO news", "Find Pok\u00e9mon GO announcements and event updates."]},inline7=location.protocol==='file:'||!!window.private7;
const path7=()=>Object.keys(pages7).find(k=>pages7[k][0]===location.pathname.split('/').filter(x=>x&&x!=='index.html').pop())||'home';
const current7=()=>location.hash.slice(1)||(inline7?'home':path7());
const route7=k=>inline7?'#'+k:pages7[k]?(pages7[k][0]?'/'+pages7[k][0]+'/':'/'):'/#'+k;
function navigate(p){if(inline7)location.hash=p;else history.pushState(null,'',route7(p));go(p)}
window.addEventListener('popstate',()=>{if(current7()!==page)go(current7())});window.addEventListener('hashchange',()=>{if(current7()!==page)go(current7())});const intro=(k,h,d)=>`<div class="intro"><div class="eyebrow">${k}</div><h1>${h}</h1><p class="muted">${d}</p></div>`;const notice=(msg,act)=>`<div class="notice empty">${esc(msg)}${act?`<br><button class="btn" data-action="${act}">Try again</button>`:''}</div>`;const footer=()=>`<div class="source">Unofficial fan project. Event data: <a href="https://lilydex.com/docs" target="_blank" rel="noopener">lily dex API</a> / GO Calendar. Extended details: <a href="https://pokelitee.github.io/leak-duck/" target="_blank" rel="noopener">Leak Duck API</a> / Leek Duck. Pokédex: <a href="https://pokeapi.co/" target="_blank" rel="noopener">PokéAPI</a>. Pokémon artwork and names belong to their respective owners. Not affiliated with Nintendo, The Pokémon Company or the Pokémon GO developers. <button class="back11" data-go="info">Privacy &amp; legal →</button></div>`;function eventsFor(f='all'){return (eventData||[]).filter(e=>f==='all'?phase(e)!=='past':phase(e)===f)}function eventCard(e){let p=phase(e),img=safe(e.imageURL);return `<article class="tile event">${img?`<img decoding="async" loading="lazy" src="${img}" alt="" onerror="this.hidden=true">`:''}<div class="inside"><div class="tag ${p==='upcoming'?'up':''}">${esc(tags[e.tag]||e.tag||'Event')} · ${p==='live'?'Live now':p==='past'?'Ended':'Upcoming'}</div><h3>${esc(e.title||e.summary)}</h3><div class="date">${fmt(e.start)} → ${fmt(e.end)} ${zoneLabel()}</div>${p!=='past'?`<div class="muted" data-count="${p==='live'?e.end:e.start}" style="font-size:12px">${p==='live'?'Ends in':'Starts in'} ${countdown(p==='live'?e.end:e.start)}</div>`:''}<button class="btn" data-event="${esc(e.key)}">Event details →</button></div></article>`}function eventList(es){return es.length?es.map(eventCard).join(''):notice(eventBusy?'Loading event schedule…':eventError||'No matching events in the feed.',eventError?'refresh-events':'')}
function home(){const es=eventsFor(),live=eventsFor('live'),up=eventsFor('upcoming'),featured=live.find(e=>e.tag==='CD')||up.find(e=>e.tag==='CD')||up[0]||live[0];return '<div class="festive-banner"><span aria-hidden="true">❄</span> Christmas at PokéPulse · Happy holidays, Trainer!</div>'+intro('Your adventure starts here','Trainer dashboard','PokéPulse is a free, independent Pokémon GO companion. Track events, plan raids, check IVs and calculate Stardust costs.')+`${highlights(live,up)}${!featured&&!eventBusy?`<section class="hero"><div class="eyebrow">${featured?'Featured event · '+(phase(featured)==='live'?'Live now':'Upcoming'):'Event schedule'}</div><h2>${featured?esc(featured.title||featured.summary):eventBusy?'Connecting to the event feed…':'Explore what’s next'}</h2><p class="muted">${featured?fmt(featured.start)+' – '+fmt(featured.end)+' '+zoneLabel():esc(eventError||'Stay tuned! New events will appear here when available.')}</p>${featured?`<div class="count" data-count="${phase(featured)==='live'?featured.end:featured.start}">${phase(featured)==='live'?'Ends in':'Starts in'} ${countdown(phase(featured)==='live'?featured.end:featured.start)}</div><button class="btn primary" data-event="${esc(featured.key)}">View event</button>`:`<button class="btn primary" data-action="refresh-events" style="margin-top:15px">Refresh events</button>`}</section>`:''}<div class="section"><div class="sectionhead"><h2>Explore</h2></div><div class="grid">${[['events','▣','Event calendar','Live and upcoming events'],['dex','◉','Pokédex','Search every indexed species'],['saved','☆','My collection',`${saved.size} saved Pokémon`],['about','⚙','Settings','Data sources and installation']].map(([p,i,t,d])=>`<button class="tile action" data-go="${p}"><span class="symbol">${i}</span><h3>${t}</h3><p class="muted">${d}</p></button>`).join('')}</div></div><div class="section"><div class="sectionhead"><h2>Coming up</h2><button class="btn" data-go="events">All events</button></div><div class="grid">${eventList(up.slice(0,4))}</div></div>${footer()}`}
function events(){const types=[...new Set((eventData||[]).map(e=>e.tag).filter(Boolean))].sort((a,b)=>(tags[a]||a).localeCompare(tags[b]||b));const es=eventsFor(filter).filter(e=>category==='all'||e.tag===category);return intro('Live intelligence','Event calendar','Times in '+zoneLabel()+'. Community feed schedules can change.')+`<div class="toolbar"><select id="category" aria-label="Event type"><option value="all">All event types</option>${types.map(t=>`<option value="${esc(t)}" ${category===t?'selected':''}>${esc(tags[t]||t)}</option>`).join('')}</select><button class="btn" data-action="refresh-events" ${eventBusy?'disabled':''}>↻ Refresh</button></div><div class="chips">${[['all','Current & upcoming'],['live','Live now'],['upcoming','Upcoming'],['past','Past']].map(([f,l])=>`<button class="chip ${filter===f?'active':''}" data-filter="${f}">${l}</button>`).join('')}</div><p class="muted" style="margin-bottom:12px;font-size:12px">${eventTime?'Fetched '+fmt(eventTime)+ ' '+zoneLabel()+' · ':''}${es.length} events ${esc(eventError)}</p><div class="grid">${eventList(es)}</div>${footer()}`}
function monCard(p){return `<button class="pokemon" data-mon="${p.id}">${saved.has(p.id)?'<span class="star">★</span>':''}<span class="num">#${String(p.id).padStart(4,'0')}</span><img decoding="async" src="${ART+p.id}.png" loading="lazy" alt="" onerror="this.style.visibility='hidden'"><strong>${esc(title(p.name))}</strong></button>`}function dexResults(){let list=(dexData||[]).filter(p=>page!=='saved'||saved.has(p.id));const q=query.trim().toLowerCase();if(q&&page==='dex')list=list.filter(p=>p.name.includes(q.replace(/ /g,'-'))||String(p.id)===q.replace(/^#/,'').replace(/^0+(?=\d)/,''));let max=Math.max(1,Math.ceil(list.length/PAGE_SIZE));dexPage=Math.min(dexPage,max-1);return `<p class="muted" style="margin:0 0 12px;font-size:12px">${list.length} Pokémon ${esc(dexError)}</p><div class="dexgrid">${list.length?list.slice(dexPage*PAGE_SIZE,(dexPage+1)*PAGE_SIZE).map(monCard).join(''):notice(dexBusy?'Loading the Pokédex…':dexError|| (page==='saved'?'No saved Pokémon yet. Open the Pokédex and save your favourites.':'No Pokémon match your search.'),dexError?'refresh-dex':'')}</div>${max>1?`<div class="pager"><button class="btn" data-action="prev" ${dexPage===0?'disabled':''}>← Previous</button><span>${dexPage+1} / ${max}</span><button class="btn" data-action="next" ${dexPage>=max-1?'disabled':''}>Next →</button></div>`:''}`}
function dex(){return intro('National database',page==='saved'?'My collection':'Pokédex',page==='saved'?'Your favourites are saved locally on this device.':'Discover Pokémon species, types, artwork and main-series stats.')+(page==='dex'?`<div class="toolbar"><input id="search" type="search" placeholder="Search name or number…" value="${esc(query)}" aria-label="Search Pokémon"><button class="btn" data-action="refresh-dex" ${dexBusy?'disabled':''}>↻</button></div>`:`<button class="btn primary" data-go="dex" style="margin-bottom:16px">Explore Pokédex</button>`)+`<div id="dexresults">${dexResults()}</div>${footer()}`}
let christmasTheme=read('pp.christmasTheme',false)===true;
function applyChristmasTheme(on){christmasTheme=on===true;document.documentElement.setAttribute('data-theme',christmasTheme?'christmas':'default');const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute('content',christmasTheme?'#102820':'#101522');const sw=document.getElementById('christmas-theme');if(sw)sw.checked=christmasTheme;const label=document.getElementById('christmas-theme-state');if(label)label.textContent=christmasTheme?'On':'Off'}
document.addEventListener('change',e=>{if(e.target.id==='christmas-theme'){if(write('pp.christmasTheme',e.target.checked))applyChristmasTheme(e.target.checked);else e.target.checked=christmasTheme}});
function about(){return intro('App information','Settings','PokéPulse v0.12 · Independent Pokémon fan project')+`<div class="tile"><h3>Appearance</h3><div class="theme-row" style="margin-top:13px"><div><h3>🎄 Christmas theme</h3><p class="muted">Festive colours, snow and holiday decorations. Your event data stays the same.</p></div><label class="theme-switch"><input type="checkbox" id="christmas-theme" aria-label="Christmas theme" ${christmasTheme?'checked':''}><span id="christmas-theme-state">${christmasTheme?'On':'Off'}</span></label></div></div><div class="section tile">${settingsTime()}</div><div class="section tile"><h3>Data & privacy</h3><p class="muted">Events cached for 30 minutes; the species index for seven days. Your collection is stored in your browser, not uploaded. No account needed.</p><button class="btn" style="margin-top:12px" data-action="refresh-events">Refresh event feed</button></div><div class="section tile"><h3>Install PokéPulse</h3><p class="muted">When hosted over HTTPS, use your browser’s Install app or Add to Home Screen menu. The downloaded HTML opens directly in a browser but cannot install as a PWA from a local file.</p></div>${footer()}`}
function render(){main.innerHTML=page==='home'?home():page==='news'?newsPage():page==='events'?events():page==='dex'||page==='saved'?dex():about();status()}
function showEvent(key){const e=(eventData||[]).find(x=>x.key===key);if(!e)return;modalSeq++;const img=safe(e.imageURL),url=safe(e.url);body.innerHTML=`<div class="eyebrow">${esc(tags[e.tag]||e.tag||'Event')}</div><h2>${esc(e.title||e.summary)}</h2>${img?`<img class="detailimg" src="${img}" alt="" onerror="this.hidden=true">`:''}<p class="muted">${fmt(e.start)} → ${fmt(e.end)} ${zoneLabel()}</p><p style="color:var(--mint);margin:10px 0" ${phase(e)!=='past'?`data-count="${phase(e)==='live'?e.end:e.start}"`:''}>${phase(e)==='past'?'Event ended':(phase(e)==='live'?'Ends in ':'Starts in ')+countdown(phase(e)==='live'?e.end:e.start)}</p><div class="desc">${esc(e.description||'No additional description provided by the feed.')}</div>${url?`<p style="margin-top:14px"><a href="${url}" target="_blank" rel="noopener">Original event source ↗</a></p>`:''}`;if(!dialog.open)dialog.showModal()}
async function showMon(id){const seq=++modalSeq,p=(dexData||[]).find(x=>x.id===id);body.innerHTML=`<div class="eyebrow">National Pokédex #${id}</div><h2>${esc(title(p?.name||''))}</h2><p class="muted">Loading Pokémon details…</p>`;if(!dialog.open)dialog.showModal();try{const species=await cached('pp.species.'+id,POKE+'pokemon-species/'+id,7*86400000,d=>!!d.varieties);const v=species.data.varieties.find(x=>x.is_default)||species.data.varieties[0];const mon=await cached('pp.mon.'+id,v.pokemon.url,7*86400000,d=>Array.isArray(d.stats));if(seq!==modalSeq||!dialog.open)return;const m=mon.data,s=species.data,a=m.sprites?.other?.['official-artwork']||{},fl=s.flavor_text_entries?.find(x=>x.language.name==='en')?.flavor_text;body.innerHTML=`<div class="eyebrow">National Pokédex #${id}</div><h2>${esc(title(p?.name||m.name))}</h2><img id="monart" class="detailimg" src="${safe(a.front_default||ART+id+'.png')}" alt="${esc(title(m.name))}"><div class="toolbar"><button class="btn" data-save="${id}">${saved.has(id)?'★ Saved — remove':'☆ Save to collection'}</button>${a.front_shiny?`<button class="btn" id="shiny" data-normal="${safe(a.front_default||ART+id+'.png')}" data-shiny="${safe(a.front_shiny)}">✦ View shiny</button>`:''}</div><div class="types">${m.types.map(t=>`<span class="type">${esc(t.type.name)}</span>`).join('')}</div><div class="metrics"><div class="metric"><b>${m.height/10} m</b><small>Height</small></div><div class="metric"><b>${m.weight/10} kg</b><small>Weight</small></div><div class="metric"><b>${m.stats.reduce((n,x)=>n+x.base_stat,0)}</b><small>Base total</small></div></div><h3>Main-series base stats</h3><p class="muted" style="font-size:12px">Not Pokémon GO combat stats or IVs.</p>${m.stats.map(x=>`<div class="bar"><span>${esc(title(x.stat.name))}</span><div class="track"><div class="fill" style="width:${Math.min(100,x.base_stat/255*100)}%"></div></div><b>${x.base_stat}</b></div>`).join('')}<p class="muted" style="margin-top:15px">${esc(fl?.replace(/[\n\f]/g,' ')||'')}</p>`}catch(e){if(seq===modalSeq&&dialog.open)body.innerHTML+=`<p class="muted">Could not retrieve details. <button class="btn" data-mon="${id}">Retry</button></p><button class="btn" data-save="${id}">${saved.has(id)?'★ Saved — remove':'☆ Save to collection'}</button>`}}
function updateDex(){const el=$('#dexresults');if(el)el.innerHTML=dexResults()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.page||b.dataset.go)navigate(b.dataset.page||b.dataset.go);else if(b.dataset.filter){filter=b.dataset.filter;render()}else if(b.dataset.event!==undefined)showEvent(b.dataset.event);else if(b.dataset.mon)showMon(Number(b.dataset.mon));else if(b.dataset.save){const id=Number(b.dataset.save);const copy=new Set(saved);copy.has(id)?copy.delete(id):copy.add(id);if(!write('pp.saved',[...copy]))return;saved=copy;b.textContent=saved.has(id)?'★ Saved — remove':'☆ Save to collection';if(page==='dex'||page==='saved')updateDex();else if(page==='home')render()}else if(b.id==='shiny'){const art=$('#monart');const on=b.dataset.on==='1';art.src=on?b.dataset.normal:b.dataset.shiny;b.dataset.on=on?'0':'1';b.textContent=on?'✦ View shiny':'View normal'}else if(b.classList.contains('close'))dialog.close();else if(b.dataset.action){switch(b.dataset.action){case 'refresh-events':loadEvents(true);break;case 'refresh-dex':loadDex(true);break;case 'prev':dexPage--;updateDex();break;case 'next':dexPage++;updateDex();break}}});document.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;dexPage=0;updateDex()}});document.addEventListener('change',e=>{if(e.target.id==='category'){category=e.target.value;render()}});dialog.addEventListener('close',()=>modalSeq++);dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});(function upgrade(){
 const RICH='https://pokelitee.github.io/leak-duck/events.json';
 let richRows=[],richState='loading',richTime=0,richBusy=false;
 let bookmarked=new Set(read('pp.eventBookmarks',[]));
 const sourceKey=u=>{try{const a=new URL(u,'https://leekduck.com');return a.hostname.replace(/^www\./,'')==='leekduck.com'?a.pathname.replace(/\/+$/,'').toLowerCase():''}catch{return ''}};
 const cleanText=v=>typeof v==='string'?v.trim():'';
 const eventName=e=>cleanText(e.title)||cleanText(e.summary)||'Event';
 const identity=e=>sourceKey(e.url)||e.key;
 const extraDate=v=>typeof v==='number'?v*(v<1e12?1000:1):dateMs(v);
 const match=e=>{const k=sourceKey(e.url);if(!k)return null;return richRows.find(x=>sourceKey(x.article_url)===k&&Math.abs(extraDate(x.start_time)-e.start)<=18*3600000&&Math.abs(extraDate(x.end_time)-e.end)<=18*3600000)||null};
 resolveGlobal=()=>{
 for(const e of eventData||[]){
 const r=match(e);
 e.absolute=/(?:Z|[+-]\d\d:\d\d)$/i.test(e.startDate);
 if(!e.absolute&&r?.is_local_time===false&&extraDate(r.end_time)>extraDate(r.start_time)){
 e.start=extraDate(r.start_time);e.end=extraDate(r.end_time);e.absolute=true;
 }else if(!e.absolute&&(e.tag==='GBL'||/Kaohsiung|Los Angeles/.test(e.title))){
 e.start=Date.parse(e.startDate+'Z');e.end=Date.parse(e.endDate+'Z');e.absolute=true;
 }
 }
 eventData?.sort((a,b)=>a.start-b.start)
 };
 const description=e=>{const r=match(e);return [r?.description,e.description].map(cleanText).find(s=>s.length>12&&s.toLowerCase()!==eventName(e).toLowerCase()&&s.toLowerCase()!==String(tags[e.tag]||e.tag||'').toLowerCase())||''};
 const bonuses=e=>{const b=match(e)?.details?.bonuses;return Array.isArray(b)?[...new Set(b.map(cleanText).filter(Boolean))]:[]};
 const mons=e=>{const d=match(e)?.details;return d&&typeof d==='object'?Object.entries(d).filter(([k,v])=>k!=='bonuses'&&Array.isArray(v)).map(([k,v])=>[k,v.filter(x=>x&&typeof x==='object'&&cleanText(x.name))]).filter(([,v])=>v.length):[]};
 const labels={features:'Featured Pokémon',spawns:'Wild encounters',eggs:'Egg encounters',raids:'Raid Pokémon',shiny:'Featured shinies',moves:'Pokémon with featured moves',research:'Research encounters'};
 const fullDate=n=>new Intl.DateTimeFormat('en-GB',{timeZone:zone,weekday:'short',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:clock}).format(n);
 const stateLabel=e=>({live:'Live now',upcoming:'Upcoming',past:'Ended'})[phase(e)];
 const countdownBox=e=>phase(e)==='past'?'<span>Event ended</span>':`<span data-count="${phase(e)==='live'?e.end:e.start}">${phase(e)==='live'?'Ends in':'Starts in'} ${countdown(phase(e)==='live'?e.end:e.start)}</span>`;
 const monTile=m=>`<div class="ev-mon">${safe(m.asset_url)?`<img decoding="async" loading="lazy" src="${safe(m.asset_url)}" alt="" onerror="this.hidden=true">`:''}<b>${esc(m.name)}</b>${m.shiny_available===true?'<small class="ev-shiny">✦ Shiny possible</small>':''}</div>`;
 function detailedBody(e){
  const b=bonuses(e), groups=mons(e),desc=description(e),r=match(e),raw=Array.isArray(e.pokemonDexNrs)?[...new Set(e.pokemonDexNrs)].filter(n=>Number.isInteger(n)&&n>0):[];
  const matchedNames=raw.map(n=>({name:(dexData||[]).find(p=>p.id===n)?.name?title((dexData||[]).find(p=>p.id===n).name):'#'+n,asset_url:ART+n+'.png'}));
  const url=safe(e.url),progress=Math.min(100,Math.max(0,(Date.now()-e.start)/Math.max(1,e.end-e.start)*100));
  return `<div class="ev-dialog"><div class="ev-kicker">${esc(tags[e.tag]||e.tag||'Event')} <span class="ev-pill ${phase(e)}">${stateLabel(e)}</span></div><h2 class="ev-title">${esc(eventName(e))}</h2>${safe(e.imageURL)?`<img class="ev-banner" src="${safe(e.imageURL)}" alt="" onerror="this.hidden=true">`:''}<div class="ev-timer">${countdownBox(e)}${phase(e)==='live'?`<div class="ev-progress"><i style="width:${progress}%"></i></div>`:''}</div><section class="ev-section"><h3>Event schedule</h3><div class="ev-facts"><div><small>STARTS</small><b>${fullDate(e.start)}</b></div><div><small>ENDS</small><b>${fullDate(e.end)}</b></div><div><small>TIMEZONE</small><b>${zoneLabel()} · ${e.absolute?'Worldwide':'Local time'}</b></div><div><small>EVENT TYPE</small><b>${esc(tags[e.tag]||e.tag||'Event')}</b></div></div></section>${announcement(e)}${guidePanel(e)}${autoGuide(e)}${desc?`<section class="ev-section"><h3>Overview</h3><div class="ev-description">${esc(desc)}</div></section>`:''}${b.length&&!guide(e)?.name?`<section class="ev-section"><h3>Event bonuses</h3><div class="ev-bonuses">${b.map(v=>`<div><span>✦</span>${esc(v)}</div>`).join('')}</div></section>`:''}${groups.map(([k,v])=>`<section class="ev-section"><h3>${esc(labels[k]||title(k.replace(/_/g,' ')))}</h3><div class="ev-mons">${v.map(monTile).join('')}</div></section>`).join('')}${!groups.length&&matchedNames.length?`<section class="ev-section"><h3>Pokémon linked to this event</h3><p class="ev-muted">Matched from the calendar title. Encounter methods and shiny availability are not confirmed here.</p><div class="ev-mons">${matchedNames.map(monTile).join('')}</div></section>`:''}${!guide(e)&&!desc&&!b.length&&!groups.length?`<section class="ev-section ev-empty"><b>${richState==='loading'?'Retrieving event information…':'Stay tuned for more event details!'}</b><p>${richState==='error'?'The extended event feed could not be reached. The calendar schedule is still shown.':'Full rewards, bonuses and activities are not listed in the available feed.'}</p></section>`:''}<section class="ev-section"><h3>Plan your event</h3>${reminder(e)}<div class="ev-actions"><button class="btn primary" data-eventbookmark="${esc(e.key)}">${bookmarked.has(identity(e))?'★ Event saved':'☆ Save event'}</button>${phase(e)!=='past'?`<button class="btn" data-eventcalendar="${esc(e.key)}">${phase(e)==='live'?'Add end reminder':'Add calendar reminder'}</button>`:''}</div><p class="ev-muted">Calendar reminders require importing the downloaded calendar entry. Saved events stay on this device.</p></section><section class="ev-section ev-source"><h3>Sources & updates</h3><p>Schedule: lily dex / GO Calendar.${r?' Additional details: Leek Duck via Leak Duck API.':''} ${eventError?'The schedule may be cached.':''}${richState==='cached'&&r?' Extended details are cached.':''}</p>${richTime&&r?`<p>Details retrieved ${fmt(richTime)} ${zoneLabel()} (not necessarily the original publication time).</p>`:''}<p>${report(e)}Schedules and rewards can change. Missing information is not inferred.</p>${url?`<a href="${url}" target="_blank" rel="noopener">Original event source ↗</a>`:''}</section></div>`;
 }
 function richerCard(e){
  const b=bonuses(e),g=mons(e),d=description(e),img=safe(e.imageURL);
  const highlights=b.slice(0,2);
  if(!highlights.length&&g.length) highlights.push((labels[g[0][0]]||title(g[0][0]))+': '+g[0][1].slice(0,3).map(m=>m.name).join(', '));
  const preview=highlights.length?`<div class="ev-card-highlights">${highlights.map(x=>`<div>✦ ${esc(x)}</div>`).join('')}</div>`:d?`<p class="ev-preview">${esc(d)}</p>`:`<p class="ev-preview">${richState==='loading'?'Retrieving details…':'More details when available'}</p>`;
  return `<article class="tile event ev-card">${img?`<img decoding="async" loading="lazy" src="${img}" alt="" onerror="this.hidden=true">`:''}<div class="inside"><div class="ev-kicker">${esc(tags[e.tag]||e.tag||'Event')}<span class="ev-pill ${phase(e)}">${stateLabel(e)}</span></div><h3>${esc(eventName(e))}</h3><div class="date">${fmt(e.start)} → ${fmt(e.end)} ${zoneLabel()}</div>${announcement(e)}${preview}<div class="ev-card-timer">${countdownBox(e)}</div><div class="ev-card-actions"><button class="btn" data-event="${esc(e.key)}">Event details →</button><button class="btn ev-star" aria-label="${bookmarked.has(identity(e))?'Remove saved event':'Save event'}" data-eventbookmark="${esc(e.key)}">${bookmarked.has(identity(e))?'★':'☆'}</button></div></div></article>`;
 }
 let openEventKey=null;
 eventCard=richerCard;
 showEvent=function(key){const e=(eventData||[]).find(x=>x.key===key);if(!e)return;modalSeq++;openEventKey=key;dialog.scrollTop=0;{body.innerHTML=detailedBody(e);fillCP(e)};if(!dialog.open)dialog.showModal()};
 dialog.addEventListener('close',()=>{openEventKey=null});
 const oldShowMon=showMon;showMon=function(id){openEventKey=null;return oldShowMon(id)};
 const oldEventsFor=eventsFor;eventsFor=function(f='all'){return f==='bookmarks'?(eventData||[]).filter(e=>bookmarked.has(identity(e))):oldEventsFor(f)};
 const oldEvents=events;events=function(){return oldEvents().replace('</div><p class="muted" style="margin-bottom:12px;font-size:12px">','<button class="chip '+(filter==='bookmarks'?'active':'')+'" data-filter="bookmarks">★ Saved</button></div><p class="muted" style="margin-bottom:12px;font-size:12px">')};
 eventList=function(es){if(eventBusy&&!eventData)return skeleton12();return es.length?es.map(eventCard).join(''):notice(eventBusy?'Loading event schedule…':eventError||(page==='events'&&filter==='bookmarks'?'No saved events yet. Tap ☆ on an event to save it.':'Stay tuned! New events will appear when available.'),eventError?'refresh-events':'')};
 function calendar(e){
  const stamp=n=>new Date(n).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
  const enc=s=>String(s).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
  const live=phase(e)==='live',start=live?e.end:e.start,end=live?e.end+60000:e.end;
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Pokepulse//Events//EN','BEGIN:VEVENT','UID:'+enc(e.key+(live?'-end':'')+'@pokepulse'),'DTSTAMP:'+stamp(Date.now()),'DTSTART:'+stamp(start),'DTEND:'+stamp(end),'SUMMARY:'+enc(eventName(e)+(live?' ends':'')),'DESCRIPTION:'+enc(e.url||'PokéPulse event'),'BEGIN:VALARM','TRIGGER:-PT'+prefs.lead+'M','ACTION:DISPLAY','DESCRIPTION:'+enc(eventName(e)),'END:VALARM','END:VEVENT','END:VCALENDAR',''];
  const blob=new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='pokepulse-event.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);
 }
 document.addEventListener('click',ev=>{const btn=ev.target.closest('button[data-eventbookmark],button[data-eventcalendar]');if(!btn)return;const e=(eventData||[]).find(x=>x.key===(btn.dataset.eventbookmark||btn.dataset.eventcalendar));if(!e)return;if(btn.dataset.eventcalendar){calendar(e);return}const key=identity(e);const copy=new Set(bookmarked);copy.has(key)?copy.delete(key):copy.add(key);if(!write('pp.eventBookmarks',[...copy]))return;bookmarked=copy;if(dialog.open&&openEventKey===e.key){body.innerHTML=detailedBody(e);fillCP(e)};if(['home','events','month','raids'].includes(page))render()},true);
 async function loadRich(force=false){
  if(richBusy)return;richBusy=true;
  try{const r=await cached('pp.richEvents',RICH,30*60000,d=>!!d&&typeof d==='object'&&!Array.isArray(d)&&Object.values(d).some(Array.isArray),force);richRows=Object.values(r.data).filter(Array.isArray).flat().filter(x=>x&&typeof x.article_url==='string');richState=r.stale?'cached':'ready';richTime=r.time}
  catch{richState='error'}finally{richBusy=false;resolveGlobal();updateLive();paintFeeds();if(dialog.open&&openEventKey){const e=(eventData||[]).find(x=>x.key===openEventKey);if(e){body.innerHTML=detailedBody(e);fillCP(e)}}}
 }
 const oldLoad=loadEvents;loadEvents=function(force=false){loadRich(force);loadNews(force);return oldLoad(force)};

// Trainer tools share the existing event, bookmark and calendar state.
const routes={dust:['✧','Stardust Planner'],hunt:['✦','Shundo Hunter'],raids:['⬡','Raid Hub'],month:['▦','Calendar'],trainer:['◎','Trainer'],more:['•••','More']};
const teams=['Unassigned','Mystic','Valor','Instinct'],themes=['Dark','Light','Team','Seasonal','Lagoon','Dusk'];
let profile=read('pp.trainer',{}),targets=new Set(read('pp.targets',[])),theme=read('pp.style','Dark');
let prefs=read('pp.alerts',{lead:30,start:true,end:true,news:false,system:false}),alerts=read('pp.watch',[]);
const set=(k,v)=>write('pp.'+k,v);
const options=(list,v)=>list.map(x=>`<option ${x===v?'selected':''}>${esc(x)}</option>`).join('');
const field=(label,control)=>`<label class="field">${label}${control}</label>`;
const btn=(key,label,active=false)=>`<button type="button" class="chip ${active?'active':''}" data-do="${key}">${label}</button>`;
const report=e=>`<a class="official" href="https://github.com/pulverised/pokepulse/issues/new?title=${encodeURIComponent('Data correction · '+(e?.title||'PokéPulse'))}&amp;body=${encodeURIComponent((e?.url||'')+'\nWhat needs correcting?\n\nSource for the correction\n')}" target="_blank" rel="noopener">Report incorrect information ↗</a>`;
function paint(){
 const logo=$('.logo');logo.dataset.season=['❄','❄','🌷','🌷','🌷','☀️','☀️','☀️','🍂','🍂','🍂','❄'][new Date().getMonth()];
 const festive=christmasTheme||(theme==='Seasonal'&&new Date().getMonth()===11);
 document.documentElement.dataset.theme=festive?'christmas':theme==='Team'?profile.team||'default':theme;
}
const links=(keys)=>`<div class="quick">${keys.map(k=>`<button class="tile" data-go="${k}"><span>${routes[k][0]}</span>${routes[k][1]}</button>`).join('')}</div>`;
function trainer(){
 return intro('On this device','Trainer profile','Choose your team and personalise your dashboard.')+`
 <div class="tile badge"><span>${esc(profile.avatar||'⚡')}</span><div><h2>${esc(profile.name||'Trainer')}</h2><p>${esc(profile.team||teams[0])} · ${profile.level?'Level '+esc(profile.level):'Level unset'}</p></div></div>
 <div class="metrics">${[[saved.size,'Collection'],[targets.size,'Hunts'],[bookmarked.size,'Saved events']].map(([n,t])=>`<div class="tile"><b>${n}</b>${t}</div>`).join('')}</div>
 ${wallet()}<form class="tile section" id="profile"><div class="grid">
 ${field('Trainer name',`<input name="name" maxlength="32" value="${esc(profile.name)}" placeholder="Trainer">`)}
 ${field('Level',`<input name="level" type="number" min="1" max="80" value="${esc(profile.level)}">`)}
 ${field('Team','<select name="team">'+options(teams,profile.team)+'</select>')}
 ${field('Avatar','<select name="avatar">'+options(['⚡','🔥','❄️','🌿','🌙','🐉','⭐','💧'],profile.avatar)+'</select>')}
 ${field('Favourite Pokémon',`<input name="favourite" maxlength="45" value="${esc(profile.favourite)}" placeholder="e.g. Zorua">`)}
 </div><button class="btn primary">Save profile</button> <button type="button" class="btn" data-go="about">Appearance</button></form>`
}
document.addEventListener('submit',ev=>{
 if(ev.target.id!=='profile')return;
 ev.preventDefault();const next=Object.fromEntries(new FormData(ev.target));if(!set('trainer',next))return;profile=next;paint();render()
});
const leads=[15,30,60,1440],leadText=n=>n===1440?'24 hours':n===60?'1 hour':n+' minutes';
function controls(){
 return `<section class="tile section"><h3>Theme</h3>${field('Base appearance','<select id="styleChoice">'+options(themes,theme)+'</select>')}<p class="muted">Christmas overrides the base theme. Seasonal switches on festive colours in December. Team uses your trainer profile.</p></section>
 <section class="tile section"><h3>Alerts & calendar</h3>${field('Remind me before the event','<select id="lead">'+leads.map(n=>`<option value="${n}" ${n===prefs.lead?'selected':''}>${leadText(n)}</option>`).join('')+'</select>')}
 ${[['start','Starting soon'],['end','Ending soon'],['news','New announcements'],['system','Also show device notifications']].map(([k,l])=>`<label class="pref">${l}<input type="checkbox" data-pref="${k}" ${prefs[k]?'checked':''}></label>`).join('')}
 <p class="muted">Select “Watch event” on an event. Alerts run while the app is active. Import a calendar reminder for alerts when closed. Your calendar controls delivery.</p>
 <h4>Watched events · ${alerts.length}</h4>${alerts.map((a,i)=>`<div class="pref">${esc(a.name)}${btn('unwatch'+i,'Remove')}</div>`).join('')}</section>
 <section class="tile section"><h3>Privacy &amp; legal</h3><p class="muted">Privacy, terms, credits and copyright reports.</p><button class="btn" data-go="info">View policies →</button></section>
 <section class="section">${report()}</section>
 <details class="tile section"><summary>What’s new · v0.6</summary><p>Wider desktop layouts, side-by-side calculators, card navigation, improved offline access and automatic retries. See Privacy &amp; legal for privacy and data sources.</p><b>v0.5</b><p>Volt branding, live event targets in Shundo Hunter and the Stardust Planner.</p><b>v0.4</b><p>Trainer profiles, Shundo Hunter, Raid Hub, monthly calendar, personalised alerts, automatic event summaries, themes and backups.</p><p>v0.3 introduced local times, event guides and official news.</p></details>`
}
function toast(msg){
 let el=$('#toasts');if(!el){el=document.createElement('div');el.id='toasts';el.role='status';document.body.append(el)}
 if(dialog.open)dialog.insertBefore(el,body);else document.body.append(el);const line=document.createElement('button');line.textContent=msg;line.onclick=()=>line.remove();el.append(line);setTimeout(()=>line.remove(),12000)
}
async function notifyUser(msg){
 toast(msg);
 if(prefs.system&&window.Notification?.permission==='granted'){
 try{const reg=await navigator.serviceWorker?.getRegistration();if(reg)await reg.showNotification('PokéPulse',{body:msg,icon:'icon.svg'});else new Notification('PokéPulse',{body:msg})}catch{toast('Device notifications unavailable. In-app alerts remain active.')}
 }
}
function newsAlert(){
 const latest=Object.keys(headlines)[0],prev=read('pp.latest',null);
 if(latest){if(prev&&prev!==latest&&prefs.news)notifyUser(headlines[latest]);set('latest',latest)}
}
function tick(){
 const now=Date.now();
 for(const a of alerts){
 const e=eventData?.find(x=>identity(x)===a.key);if(!e)continue;
 for(const k of ['start','end']){
 const ms=e[k]-now;
 if(prefs[k]&&a[k]!==e[k]&&ms>0&&ms<=prefs.lead*60000&&(k==='start'||phase(e)==='live')){
 a[k]=e[k];if(!changed9)try{localStorage.setItem('pp.watch',JSON.stringify(alerts))}catch{};notifyUser(a.name+(k==='start'?' starts in ':' ends in ')+Math.ceil(ms/60000)+' min')
 }
 }
 }
}
function reminder(e){
 return phase(e)==='past'?'':`<div class="chips"><button class="chip" data-watch="${esc(e.key)}">${alerts.some(a=>a.key===identity(e))?'✓ Watching · remove':'Watch event'}</button><button class="chip" data-do="configure">${leadText(prefs.lead)} before · edit</button></div>`
}
function exportData(){
 if(changed9){notice9('Reload before exporting changes from another tab.',true);return false}
 const data={version:5,exportedAt:Date.now(),budget,profile,theme,targets:[...targets],alerts,prefs,saved:[...saved],bookmarks:[...bookmarked],manual,clock,christmasTheme};
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download='PokePulse-'+new Date().toISOString().slice(0,19).replace(/:/g,'-')+'Z.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
 record9({exported:data.exportedAt});refresh9();notice9('Export requested. Check your downloads.');return true
}
async function restore(file){
 if(!file)return;
 try{
 if(file.size>1000000)throw Error();
 const d=JSON.parse(await file.text()),str=v=>typeof v==='string'&&v.length<500;
 if((d.version!==4&&(d.version!==5||!validBudget(d.budget)))||!d.saved.every(n=>Number.isInteger(n)&&n>0)||!d.targets.every(str)||!d.bookmarks.every(str)||!d.alerts.every(a=>str(a.key)&&str(a.name))||!themes.includes(d.theme)||!leads.includes(d.prefs.lead)||!['start','end','news','system'].every(k=>typeof d.prefs[k]==='boolean')||!['h12','h23'].includes(d.clock)||!str(d.manual)||typeof d.christmasTheme!=='boolean'||!d.profile||typeof d.profile!=='object'||!Object.values(d.profile).every(str)||d.profile.team&&!teams.includes(d.profile.team))throw Error();
 if(Array.isArray(d.profile)||Array.isArray(d.prefs)||!Array.isArray(d.alerts)||d.version===5&&!d.budget.plans.every(p=>typeof p.type==='string'))throw Error();
 const merge=(a,b)=>[...new Set([...a,...b])];
 const values={...(d.version===5?{dust:d.budget}:{}),saved:merge(saved,d.saved),eventBookmarks:merge(bookmarked,d.bookmarks),targets:merge(targets,d.targets),watch:[...new Map([...alerts,...d.alerts].map(a=>[a.key,a])).values()],trainer:d.profile,style:d.theme,alerts:d.prefs,zone:d.manual,clock:d.clock,christmasTheme:d.christmasTheme};
 if(!await review9(d,values,profile,theme,budget,targets,alerts,num,bookmarked))return;
 if(changed9){notice9('Data changed in another tab. Reload and review again.',true);return}
 const before=Object.keys(values).map(k=>['pp.'+k,localStorage.getItem('pp.'+k)]);
 try{for(const [k,v] of Object.entries(values))localStorage.setItem('pp.'+k,JSON.stringify(v))}
 catch(err){for(const [k,v] of before)v===null?localStorage.removeItem(k):localStorage.setItem(k,v);throw err}
 saved9('restore');location.reload()
 }catch{toast('Could not restore this backup. Check the file and browser storage.')}
}
const dayKey=n=>{const p=Object.fromEntries(zoneFormat.formatToParts(n).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day};
let day=dayKey(Date.now()),onlySaved=false;
function moveMonth(delta){
 const d=new Date(day+'T12:00Z');d.setUTCMonth(d.getUTCMonth()+delta,1);day=d.toISOString().slice(0,10);render()
}
const kind=e=>e.tag==='CD'?'cd':['RB','RH','RD'].includes(e.tag)?'raid':'other';
function month(){
 const first=new Date(day.slice(0,7)+'-01T12:00Z'),y=first.getUTCFullYear(),m=first.getUTCMonth();
 const items=(eventData||[]).filter(e=>!onlySaved||bookmarked.has(identity(e))).map(e=>({e,start:dayKey(e.start),end:dayKey(e.end-1)}));
 const on=k=>items.filter(i=>i.start<=k&&i.end>=k).map(i=>i.e);
 const list=on(day),over=list.filter((e,i)=>list.some((f,j)=>i!==j&&e.start<f.end&&f.start<e.end));
 let cells='<i></i>'.repeat((first.getUTCDay()+6)%7);
 for(let n=1;n<=new Date(Date.UTC(y,m+1,0)).getUTCDate();n++){
 const k=day.slice(0,8)+String(n).padStart(2,'0'),es=on(k);
 cells+=`<button data-day="${k}" aria-label="${k}, ${es.length} events" aria-pressed="${day===k}" class="${k===dayKey(Date.now())?'today':''}">${n}<span>${[...new Set(es.map(kind))].map(c=>'<i class="'+c+'"></i>').join('')}</span></button>`
 }
 return intro('Your schedule','Event calendar',zoneLabel()+' · Select a date to see its events.')+`<div class="tile"><div class="sectionhead">${btn('prevMonth','←')}<h3>${first.toLocaleString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'})}</h3>${btn('nextMonth','→')}</div>
 <div class="month">${['Mo','Tu','We','Th','Fr','Sa','Su'].map(x=>'<small>'+x+'</small>').join('')}${cells}</div>
 <div class="legend"><i class="cd"></i>Community Day <i class="raid"></i>Raids <i class="other"></i>Other</div>
 <div class="chips">${btn('today','Today')}${btn('savedOnly','★ Saved only',onlySaved)}${btn('list','List view')}</div></div>
 <div class="sectionhead section"><h2>${new Date(day+'T12:00Z').toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'long'})} · ${list.length}</h2></div>
 ${over.length?'<details class="tile"><summary>Overlapping events · '+over.length+'</summary>'+over.map(e=>'<p>'+esc(eventName(e))+'</p>').join('')+'</details>':''}
 <div class="grid section">${list.length?eventList(list):notice(eventError||(eventBusy?'Checking events…':'No matching events listed for this date.'))}</div>`
}
const apiKeys=['pokemon_stats','cp_multiplier','pokemon_types','weather_boosts','type_effectiveness','mega_pokemon','current_pokemon_moves','charged_moves','fast_moves'];
let stats=[],levels={},types=new Map(),weather={},effect={},megas=[],moves=[],charged=[],fast=[],loading=false,statError='',statTime=0,stale=false,raidReady=false;
const formKey=p=>p.pokemon_id+'-'+p.form;
const display=p=>p.pokemon_name+(p.form==='Normal'?'':' ('+(p.pokemon_id===150&&p.form==='A'?'Armored':p.form)+')');
const cp=(p,l)=>Math.max(10,Math.floor((p.base_attack+15)*Math.sqrt((p.base_defense+15)*(p.base_stamina+15))*levels[l]**2/10));
const boosts=t=>Object.keys(weather).filter(k=>weather[k].some(v=>t.includes(v))).join(' · ');
async function loadStats(force=false){
 if(loading)return;
 const wantRaid=page==='raids';loading=true;statError='';if(!stats.length&&page!=='dust')render();
 try{
 const results=await Promise.allSettled(apiKeys.slice(0,wantRaid?9:4).map(k=>cached('pp.'+k,'https://pogoapi.net/api/v1/'+k+'.json',86400000,d=>d&&typeof d==='object'&&Object.keys(d).length>0&&(['weather_boosts','type_effectiveness'].includes(k)?!Array.isArray(d):Array.isArray(d)&&d.every(v=>v&&typeof v==='object')),force)));
 const data=results.map(r=>r.value?.data);
 if(!data[0]||!data[1])throw Error();
 levels=Object.fromEntries(data[1].map(x=>[x.level,x.multiplier]));
 if(!levels[35]||!levels[1])throw Error();
 stats=data[0].filter(p=>Number.isFinite(cp(p,20))).sort((a,b)=>a.pokemon_id-b.pokemon_id||Number(b.form==='Normal')-Number(a.form==='Normal'));
 types=new Map((data[2]||[]).map(p=>[formKey(p),p.type]));weather=data[3]||{};
 if(wantRaid){effect=data[4]||{};megas=data[5]||[];moves=data[6]||[];charged=data[7]||[];fast=data[8]||[];raidReady=true}
 statTime=Math.min(...results.filter(x=>x.value).map(x=>x.value.time));stale=results.some(r=>r.value?.stale);
 if(results.some(x=>!x.value))statError='Some GO data is unavailable.';
 }catch{statError='GO stats unavailable. Check your connection.'}
 finally{loading=false;if(page==="dust"){speciesList();quote()}if(['hunt','raids'].includes(page)){
 const cpInput=$('#checkcp')?.value,method=$('#method')?.selectedIndex,focus=document.activeElement?.id;
 render();
 if(cpInput&&$('#checkcp')){$('#checkcp').value=cpInput;$('#method').selectedIndex=method;checkCP()}
 if(focus==='hunter'||focus==='checkcp')document.getElementById(focus)?.focus({preventScroll:true});
 }if(!wantRaid&&page==='raids'&&stats.length)loadStats()}
}
function source(){
 return `<p class="muted source">PoGoAPI · ${loading?'Loading GO data…':statTime?(stale?'Cached · ':'Retrieved · ')+fmt(statTime):''} ${esc(statError)} ${btn('stats','Refresh')}</p>`
}
let selected='',term='',raidFilter='live';
function searchResults(){
 const q=term.toLowerCase().trim().replace(/^#/,'');
 return q?stats.filter(p=>display(p).toLowerCase().includes(q)||String(p.pokemon_id)===q).slice(0,25).map(p=>btn('pick'+formKey(p),esc(display(p)))).join('')||'No match in GO data.':''
}
function hunt(){
 const items=liveOptions();
 lastLive=JSON.stringify(items.map(a=>[a.e.key,a.e.end,a.m.name,a.shiny]));
 if(!pinned){const first=items.find(a=>a.p&&(!chosenEvent||a.e.key===chosenEvent));selected=first?formKey(first.p):''}
 
 const p=stats.find(x=>formKey(x)===selected)||stats.find(x=>display(x)===term)||stats.find(x=>targets.has(formKey(x)))||stats.find(x=>x.pokemon_id===570&&x.form==='Normal')||stats[0];
 if(p)selected=formKey(p);
 const t=types.get(selected)||[],normal=p?.form==='Normal';
 return intro('15 / 15 / 15','Shundo Hunter','Search by name, form or Pokédex number.')+`
 ${activeHunts(items)}${targets7()}<div class="toolbar"><input id="hunter" type="search" placeholder="Find a Pokémon…" aria-label="Find a Pokémon" value="${esc(term)}"></div>
 <div class="chips" id="matches">${searchResults()}</div>
 ${targets.size?'<div class="chips">★ '+stats.filter(x=>targets.has(formKey(x))).map(x=>btn('pick'+formKey(x),esc(display(x)),formKey(x)===selected)).join('')+'</div>':''}
 ${p?`<section class="tile hunt"><div class="eyebrow">#${p.pokemon_id} · ${esc(t.join(' / '))}</div><h2>${esc(display(p))}</h2>
 ${normal?`<div class="pair">${['Normal','Shiny'].map((l,i)=>`<div><img decoding="async" src="${ART}${i?'shiny/':''}${p.pokemon_id}.png" alt="${l}" onerror="this.replaceWith('Art unavailable')"><small>${l}</small></div>`).join('')}</div><p class="muted">Artwork comparison only. Shiny availability varies by event.</p>`:'<p>Form-specific art unavailable.</p>'}
 <p>Weather · ${esc(boosts(t)||'Unlisted')}</p><div class="chips">${btn('target',targets.has(selected)?'★ Remove target':'☆ Save hunting target')}${btn('dex'+p.pokemon_id,'Pokédex →')}<button class="chip" id="toDust7">Plan power-up →</button></div></section>
 <div class="metrics cpstats">${[[15,'Field research'],[20,'Egg / raid'],[25,'Boosted raid'],[30,'Wild max'],[35,'Boosted wild max']].map(([l,n])=>`<div class="tile">${n}<b>${cp(p,l)}</b>CP · Lv ${l}</div>`).join('')}</div>
 <section class="tile"><h3>Check an encounter</h3><div class="toolbar"><input type="number" min="10" id="checkcp" placeholder="Enter CP" aria-label="Encounter CP"><select id="method" aria-label="Encounter type">${options(['Wild','Boosted wild','Research','Egg','Raid','Boosted raid'])}</select></div>
 <b id="answer" role="status"></b><p class="muted">Standard encounter levels at full caps. A match is a possible hundo. Check the in-game appraisal and shiny symbol to confirm a shundo.</p>
 <details><summary>All perfect wild CP values</summary><div class="cpgrid">${Array.from({length:35},(_,i)=>'<span>Lv '+(i+1)+' · <b>'+cp(p,i+1)+'</b></span>').join('')}</div></details></section>`:''}${source()}`
}
function checkCP(){
 const p=stats.find(x=>formKey(x)===selected),v=Number($('#checkcp').value),i=$('#method').selectedIndex;
 const found=Object.keys(levels).map(Number).filter(l=>Number.isInteger(l)&&(i<2?l>=1+5*i&&l<=30+5*i:l===[0,0,15,20,20,25][i])&&cp(p,l)===v);
 $('#answer').classList.toggle('hit7',!!found.length);$('#answer').textContent=!v?'':found.length?'Possible 100% IV at '+v+' CP · Lv '+found.join(', '):'No 100% IV match at '+v+' CP for '+$('#method').selectedOptions[0].textContent+'.'
}
function weaknesses(t){return Object.keys(effect).map(k=>[k,t.reduce((n,v)=>n*(effect[k][v]||1),1)]).filter(x=>x[1]>1).sort((a,b)=>b[1]-a[1])}
function counters(w){
 if(!w.length||!moves.length)return '';
 const best=w.filter(x=>x[1]===w[0][1]).map(x=>x[0]),pool=new Map();
 for(const m of moves){
 if(m.form!=='Normal')continue;
 const t=types.get(formKey(m))||[];
 for(const k of best){
 if(!t.includes(k))continue;
 const f=fast.find(x=>x.type===k&&m.fast_moves.includes(x.name)),c=charged.find(x=>x.type===k&&m.charged_moves.includes(x.name));
 if(f&&c)pool.set(formKey(m),[m.pokemon_name,f.name,c.name])
 }
 }
 const top=stats.filter(x=>pool.has(formKey(x))).sort((a,b)=>b.base_attack-a.base_attack).slice(0,3);
 return top.length?'<details><summary>Counter picks</summary>'+top.map(p=>{const [n,f,c]=pool.get(formKey(p));return '<p><b>'+esc(n)+'</b> · '+esc(f+' + '+c)+'</p>'}).join('')+'<p class="muted">Ranked by base Attack among normal forms with both moves matching a strongest weakness and their own type. No battle simulation.</p></details>':''
}
function raidBoss(m,e){
 const name=m.name,mega=name.startsWith('Mega '),clone=guide(e)?.raid;
 const p=stats.find(x=>display(x)===name.replace(/^Mega |^Shadow /,'').replace('Armored Mewtwo','Mewtwo (Armored)'));
 const baseTypes=p&&types.get(formKey(p)),t=mega?megas.find(x=>x.mega_name===name)?.type||(name==='Mega Skarmory'?['Steel','Flying']:null):baseTypes;
 const w=t?weaknesses(t):[];
 const tier=clone?(name==='Armored Mewtwo'?'5★':name==='Pikachu'?'1★':'3★'):mega?'Mega':/5-star/i.test(e.title)?'5★':/shadow/i.test(e.title)?'Shadow':'Raid';
 return `<div class="boss"><div class="badge">${safe(m.asset_url)?`<img width="76" height="76" loading="lazy" src="${safe(m.asset_url)}" alt="" onerror="this.hidden=true">`:''}<div><div class="eyebrow">${tier} · ${esc(t?.join(' / ')||'Types pending')}</div><h3>${clone&&name!=='Armored Mewtwo'?'Clone ':''}${esc(name)}</h3><small>${clone?'Shiny unavailable':m.shiny_available===true?'✦ Shiny possible':'Shiny unconfirmed'}</small></div></div>
 ${p?`<p>Perfect catch · <b>${cp(p,20)} CP</b> / boosted <b>${cp(p,25)} CP</b></p><p class="muted">${esc(boosts(baseTypes||[]))}</p>`:''}
 ${w.length?'<p>Weak to '+w.map(([k,n])=>esc(k)+' ×'+Number(n.toFixed(2))).join(' · ')+'</p>':''}${counters(w)}</div>`
}
function raids(){
 const list=eventsFor(raidFilter).filter(e=>['RB','RD','RH'].includes(e.tag));
 return intro('Rotation tracker','Raid Hub','Dated raid listings · '+zoneLabel()+'. Local gym availability can vary.')+
 '<div class="chips">'+btn('live','Current',raidFilter==='live')+btn('upcoming','Upcoming',raidFilter==='upcoming')+'</div>'+
 (list.length?'<div class="grid">'+list.map(e=>{
 const bosses=mons(e).find(([k])=>k==='raids')?.[1]||[];
 return `<article class="tile"><div class="eyebrow">${stateLabel(e)} · ${countdownBox(e)}</div><h3>${esc(eventName(e))}</h3><p>${fmt(e.start)} – ${fmt(e.end)}</p>${bosses.map(m=>raidBoss(m,e)).join('')||'<p class="muted">Stay tuned for boss details.</p>'}<button class="btn" data-event="${esc(e.key)}">Event guide →</button></article>`
 }).join('')+'</div>':notice(eventError||(eventBusy?'Checking schedule…':'No matching raids listed.')))+source()+footer()
}
function autoGuide(e){
 const groups=mons(e),b=bonuses(e);
 if(!match(e)||(!groups.length&&!b.length))return '';
 const plan=groups.map(([k,v])=>[labels[k]||title(k),v.length]).filter(x=>x[1]);
 return `<div class="ev-section"><h3>At a glance</h3><p>${[...(b.length?[b.length+' listed bonuses']:[]),...plan.map(([k,n])=>esc(k)+' · '+n)].join('  /  ')}</p>
 ${groups.find(([k])=>k==='raids')?btn('raidLink','Open Raid Hub'):''}
 <div class="chips">${[...new Set(groups.flatMap(([,v])=>v.map(x=>x.name)))].slice(0,5).map(n=>`<button class="chip" data-hunt="${esc(n)}">Check CP · ${esc(n)}</button>`).join('')}</div><small>Compiled from the matched Leek Duck listing.</small></div>`
}
// PoGoAPI pokemon_powerup_requirements.json, 16 Dec 2026. One row per half level from 1.
const steps=[[200,1,0],[200,1,0],[200,1,0],[200,1,0],[400,1,0],[400,1,0],[400,1,0],[400,1,0],[600,1,0],[600,1,0],[600,1,0],[600,1,0],[800,1,0],[800,1,0],[800,1,0],[800,1,0],[1000,1,0],[1000,1,0],[1000,1,0],[1000,1,0],[1300,2,0],[1300,2,0],[1300,2,0],[1300,2,0],[1600,2,0],[1600,2,0],[1600,2,0],[1600,2,0],[1900,2,0],[1900,2,0],[1900,2,0],[1900,2,0],[2200,2,0],[2200,2,0],[2200,2,0],[2200,2,0],[2500,2,0],[2500,2,0],[2500,2,0],[2500,2,0],[3000,3,0],[3000,3,0],[3000,3,0],[3000,3,0],[3500,3,0],[3500,3,0],[3500,3,0],[3500,3,0],[4000,3,0],[4000,3,0],[4000,4,0],[4000,4,0],[4500,4,0],[4500,4,0],[4500,4,0],[4500,4,0],[5000,4,0],[5000,4,0],[5000,4,0],[5000,4,0],[6000,6,0],[6000,6,0],[6000,6,0],[6000,6,0],[7000,8,0],[7000,8,0],[7000,8,0],[7000,8,0],[8000,10,0],[8000,10,0],[8000,10,0],[8000,10,0],[9000,12,0],[9000,12,0],[9000,12,0],[9000,12,0],[10000,15,0],[10000,15,0],[10000,0,10],[10000,0,10],[11000,0,10],[11000,0,10],[11000,0,12],[11000,0,12],[12000,0,12],[12000,0,12],[12000,0,15],[12000,0,15],[13000,0,15],[13000,0,15],[13000,0,17],[13000,0,17],[14000,0,17],[14000,0,17],[14000,0,20],[14000,0,20],[15000,0,20],[15000,0,20]];
const rates={Normal:[10,10],Lucky:[5,10],Shadow:[12,12],Purified:[9,9]};
const num=n=>n.toLocaleString('en-GB');
const validQty=n=>Number.isSafeInteger(n)&&n>=0&&n<=9999999999;
const validPlan=p=>p&&typeof p.name==='string'&&p.name.length<=60&&Object.hasOwn(rates,p.type)&&[p.from,p.to].every(n=>Number.isInteger(n*2)&&n>=1&&n<=50)&&p.from<p.to;
const validBudget=d=>d&&validQty(d.balance)&&validQty(d.goal)&&Array.isArray(d.plans)&&d.plans.length<=500&&d.plans.every(validPlan);
let budget=read('pp.dust',null);
if(!validBudget(budget))budget={balance:0,goal:0,plans:[]};
function costFor(p){
 const [dust,candy]=rates[p.type];
 return steps.slice(p.from*2-2,p.to*2-2).reduce(([d,c,x],[a,b,f])=>[d+a*dust/10,c+Math.ceil(b*candy/10),x+Math.ceil(f*candy/10)],[0,0,0])
}
function totalCost(){return budget.plans.reduce((n,p)=>n+costFor(p)[0],0)}
function wallet(){
 const {balance:b,goal:g}=budget;
 return `<div class="tile vault"><div class="eyebrow">Stardust · ${esc(profile.name||'Trainer')}</div><h2>✦ ${num(b)}</h2>
 ${g?`<progress max="${g}" value="${Math.min(b,g)}"></progress><p>${num(Math.max(0,g-b))} left to reach ${num(g)}</p>`:'<p>Set your balance and savings goal.</p>'}
 <p>${budget.plans.length} upgrade plans · ${num(totalCost())} Stardust</p>${page==='trainer'?'<button class="btn" data-go="dust">Open Stardust Planner →</button>':''}</div>`
}
const numeric=(id,label,value,min=0,max=9999999999,step=1)=>field(label,`<input required id="${id}" inputmode="${step===1?'numeric':'decimal'}" type="number" min="${min}" max="${max}" step="${step}" value="${value}">`);
const moreCPM={45.5:.81779999,46:.82029999,46.5:.82279999,47:.82529999,47.5:.82779999,48:.83029999,48.5:.83279999,49:.83529999,49.5:.83779999,50:.84029999};
const norm7=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9♀♂]/g,'');
function species7(){
 const name=norm7($('#planName').value);
 const exact=stats.find(p=>norm7(display(p))===name||p.form==='Normal'&&String(p.pokemon_id)===name);
 if(exact)return exact;
 const all=stats.filter(p=>norm7(p.pokemon_name)===name||String(p.pokemon_id)===name);
 if(all.length===1)return all[0];
 return compatible7(all,$('#seenCP').valueAsNumber,$('#seenHP').valueAsNumber,iv7()).form
}
function stat7(p,l,a,d,h){
 const m=levels[l]||moreCPM[l];
 return [Math.max(10,Math.floor((p.base_attack+a)*Math.sqrt((p.base_defense+d)*(p.base_stamina+h))*m*m/10)),Math.max(10,Math.floor((p.base_stamina+h)*m))]
}
const input7=(id,label,min,max)=>field(label,'<input inputmode="numeric" type="number" min="'+min+'" max="'+max+'" id="'+id+'" placeholder="–">');
function finder7(){
 return `<details id="finder7"><summary>Find my Pokémon’s level</summary>
 <p class="muted">Choose the species or form above. Enter CP and any other stats you know. Use unboosted stats without a Best Buddy or Mega boost.</p>
 <label class="scan7">Scan appraisal <small>Beta</small><input id="screen7" type="file" accept="image/*"></label>
 <p class="muted" id="scanNote" role="status">Beta scanner · Bugs and misreads are possible. Check the stats, form and cost type before applying. Use an English appraisal screenshot. Scanning runs on your device after the first reader download.</p>
 <div id="scanCosts" hidden><strong></strong><div class="chips" role="group" aria-label="Confirm cost type">${Object.keys(rates).map(v=>'<button type="button" class="chip" data-cost7="'+v+'">'+v+'</button>').join('')}</div></div>
 <div class="pair7">${input7('seenCP','Current CP',10,99999)}${input7('seenHP','Max HP',10,9999)}</div>
 ${input7('nextDust','Stardust for one power-up',1,99999)}
 <div class="three7">${['Attack','Defence','HP IV'].map((s,i)=>input7('iv'+i,s,0,15)).join('')}</div>
 <p class="muted">IVs range from 0 to 15. Leave unknown values blank.</p>
 <button class="btn" type="button" id="find7">Check possible levels</button>
 <div id="match7" role="status"></div></details>`
}
const iv7=()=>[0,1,2].map(i=>$('#iv'+i).value===''?null:$('#iv'+i).valueAsNumber);
function solve7(p,cp,hp,dust,type,ivs){
 const choices=ivs.map(v=>v===null?Array.from({length:16},(_,i)=>i):[v]),results=new Map();
 for(let l=1;l<=50;l+=.5){
  if(dust&&(l===50||costFor({from:l,to:l+.5,type})[0]!==dust))continue;
  for(const h of choices[2]){
   if(hp&&stat7(p,l,0,0,h)[1]!==hp)continue;
   for(const a of choices[0])for(const d of choices[1]){
    if(stat7(p,l,a,d,h)[0]===cp){
     if(!results.has(l))results.set(l,[]);
     results.get(l).push([a,d,h])
    }
   }
  }
 }
 return results
}
let matched7=null;
function prediction7(plan){
 const p=species7();if(!p)return '';
 const ivs=iv7(),valid=ivs.every(i=>i!==null&&Number.isInteger(i)&&i>=0&&i<=15);
 const matches=matched7?.get(plan.from);
 if(!valid&&!matches){
 const lo=stat7(p,plan.to,...ivs.map(i=>i??0))[0],hi=stat7(p,plan.to,...ivs.map(i=>i??15))[0];
 return Number.isFinite(lo)&&Number.isFinite(hi)?'<p class="forecast7">CP range at Lv '+plan.to+' <strong>'+lo+'–'+hi+'</strong></p><small class="muted">Add appraisal IVs for a closer estimate.</small>':''
 }
 const vals=(matches||[ivs]).map(v=>stat7(p,plan.to,...v)[0]);
 const min=Math.min(...vals),max=Math.max(...vals);
 return Number.isFinite(min)?'<p class="forecast7">Projected CP at Lv '+plan.to+' <strong>'+min+(min===max?'':'–'+max)+'</strong></p>':''
}
async function find7(){
 const out=$('#match7');matched7=null;quote();
 if(loading){out.textContent='Loading stats. Try again shortly.';return}if(!stats.length){out.textContent='Loading GO stats…';await loadStats();if(!out.isConnected)return}
 if(!stats.length){out.textContent='GO data unavailable. Retry online or enter a level manually.';return}
 const p=species7(),v=$('#seenCP').valueAsNumber;
 if(!p||p.pokemon_id===890){
 const name=norm7($('#planName').value),forms=stats.filter(q=>norm7(q.pokemon_name)===name||String(q.pokemon_id)===name);
 out.textContent=!name?'Enter the Pokémon’s species above. If it has a nickname, use its species name.':p?.pokemon_id===890?'Eternatus uses a separate cost schedule.':forms.length?'Choose the form you have.':'No species match. Check the spelling or try the Pokédex number.';
 if(forms.length&&!p)out.insertAdjacentHTML('beforeend','<div class="chips">'+forms.map(q=>'<button class="chip" type="button" data-form7="'+esc(display(q))+'">'+esc(display(q))+'</button>').join('')+'</div>');
 return
 }
 if(!v){out.textContent='Enter current CP from the top of the appraisal screen.';return}
 if(!v||![...$('#finder7').querySelectorAll('input')].every(i=>i.reportValidity())){out.textContent='Enter the current CP and check the highlighted fields.';return}
 if(Array.from({length:99},(_,i)=>1+i/2).some(l=>!(levels[l]||moreCPM[l]))){out.textContent='Incomplete level data. Try refreshing GO data.';return}
 if($('#nextDust').value&&!$('#costType').value){out.textContent='Choose a cost type before filtering by Stardust.';return}
 matched7=solve7(p,v,$('#seenHP').valueAsNumber,$('#nextDust').valueAsNumber,$('#costType').value,iv7());
 const ls=[...matched7.keys()];
 out.innerHTML=ls.length?'<p><b>'+esc(display(p))+' · '+(ls.length===1?'One matching level':'Possible levels')+'</b></p><div class="chips">'+ls.map(l=>l===50?'Lv 50 · Maximum':'<button type="button" class="chip" data-uselevel="'+l+'">Use Lv '+l+'</button>').join('')+'</div><p>'+(ls.length>1?'Add more stats to narrow the results. ':'')+'Choose a level to update the plan.</p>':'No match. Check form, maximum HP, IVs and cost type.';
 quote()
}
document.addEventListener('input',e=>{
 if(e.target.closest('#upgrade')&&!['toLevel','fromLevel'].includes(e.target.id)){
  matched7=null;$('#match7').textContent='';quote()
 }
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.form7){$('#planName').value=b.dataset.form7;$('#planName').dispatchEvent(new Event('input',{bubbles:true}));find7()}
 if(b.id==='find7')find7();
 if(b.dataset.uselevel){
 const l=Number(b.dataset.uselevel);$('#fromLevel').value=l;
 if(+$('#toLevel').value<=l)$('#toLevel').value=Math.min(50,l+1);
 if(!$('#costType').value){$('#costType').focus();quote();return}
 $('#finder7').open=false;quote();$('#fromLevel').focus()
 }
 if(b.id==='toDust7'){
 const p=stats.find(x=>formKey(x)===selected);if(!p)return;
 navigate('dust');$('#planName').value=display(p);$('#finder7').open=true;quote();$('#seenCP').focus()
 }
 if(b.dataset.drop7){if(targets.delete(b.dataset.drop7)&&!set('targets',[...targets]))targets.add(b.dataset.drop7);render()}
});
document.addEventListener('toggle',e=>{
 if(e.target.id==='finder7'&&e.target.open&&!stats.length&&!loading)loadStats()
},true);
function targets7(){
 return targets.size?'<details class="tile section"><summary>Manage targets · '+targets.size+'</summary>'+[...targets].map(k=>'<div class="pref">'+esc(stats.filter(x=>formKey(x)===k).map(display)[0]||k)+'<button class="btn" data-drop7="'+esc(k)+'">Remove</button></div>').join('')+'</details>':''
}

function presets7(){
 return `<div class="targets7" role="group" aria-label="Target Pokémon level">
 <button type="button" class="chip" data-target7="40">Lv 40<small>Standard</small></button>
 <button type="button" class="chip" data-target7="50">Lv 50<small>Maximum</small></button>
 <button type="button" class="chip" data-target7="custom">Custom<small>Half steps</small></button>
 </div><p class="muted" id="targetHelp7">Pokémon can reach level 50. Power-ups above level 40 need Candy XL.</p>`
}
function syncTargets7(){
 const from=+$('#fromLevel').value,target=$('#toLevel').valueAsNumber;
 const choice=[40,50].includes(target)?String(target):'custom';
 for(const b of document.querySelectorAll('[data-target7]')){
  b.disabled=b.dataset.target7==='40'&&from>=40;
  b.setAttribute('aria-pressed',String(b.dataset.target7===choice&&!b.disabled))
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-target7]');if(!b)return;
 const t=$('#toLevel');
 if(b.dataset.target7==='custom'){t.focus();t.select();return}
 t.value=b.dataset.target7;t.dispatchEvent(new Event('input',{bubbles:true}))
});
// Treat visual matches as suggestions. A purple Pokémon alone is insufficient.
function shadowAura7(ctx){
 const {width:w,height:h}=ctx.canvas;
 if(h/w<1.45)return false;
 const pixels=ctx.getImageData(0,0,w,Math.ceil(h*.44)).data;
 function fraction(left,top,right,bottom,accept){
  let hits=0,n=0;
  for(let y=Math.floor(top*h);y<bottom*h;y+=3)
   for(let x=Math.floor(left*w);x<right*w;x+=3){
    const i=(y*w+x)*4;
    if(accept(pixels[i],pixels[i+1],pixels[i+2]))hits++;
    n++;
   }
  return hits/n
 }
 const navy=(r,g,b)=>b>42&&b<165&&b-r>36&&b-g>36&&g<48&&r<58;
 const violet=(r,g,b)=>r>48&&r-g>21&&b-r>26&&b>102&&g<112;
 const night=fraction(.025,.063,.255,.162,navy);
 const sides=(fraction(.005,.19,.024,.43,navy)+fraction(.976,.19,.995,.43,navy))/2;
 const haze=fraction(.22,.08,.78,.31,violet);
 return night>.65&&sides>.55&&haze>.018
}
// Look for a narrow vertical white flare with a soft halo, away from the arc,
// interface and CP. A single frame is never proof of purification.
function purifiedGlow7(ctx){
 const {width:w,height:h}=ctx.canvas;
 if(h/w<1.45)return false;
 const data=ctx.getImageData(0,0,w,Math.ceil(h*.34)).data;
 function light(x,y){
  const i=(y*w+x)*4;
  return Math.min(data[i],data[i+1],data[i+2])
 }
 for(let y=Math.round(h*.15);y<h*.315;y+=3){
  for(let x=Math.round(w*.21);x<w*.79;x+=3){
   if(light(x,y)<245||light(x-18,y)>220||light(x+18,y)>220)continue;
   let vertical=0,horizontal=0;
   for(let k=-18;k<=18;k++){
    if(light(x,y+k)>240)vertical++;
    if(light(x+k,y)>240)horizontal++
   }
   if(vertical>=34&&horizontal>=9&&horizontal<=23&&
      light(x-8,y)>light(x-22,y)+15&&light(x+8,y)>light(x+22,y)+15)return true
  }
 }
 // A diffuse glow can appear together with a smaller, detached white glint.
 // The scan canvas is 900px wide. Stay inside the CP arc, above the card.
 const halos=[],glints=[];
 const rays=Array.from({length:12},(_,k)=>[Math.cos(k*Math.PI/6),Math.sin(k*Math.PI/6)]);
 for(let y=Math.round(h*.13);y<h*.303;y+=3){
  for(let x=Math.floor(w*.14);x<w*.86;x+=3){
   if(light(x,y)<248||Math.hypot(x-w*.5,Math.min(0,y-h*.286))>w*.378)continue;
   const ring=r=>rays.map(([a,b])=>light(Math.round(x+r*a),Math.round(y+r*b)));
   const inner=ring(14);
   if(inner.every(v=>v>241)){
    const mid=ring(42),outer=ring(74);
    const fade=mid.filter((v,i)=>v>180&&v<244&&v-outer[i]>20&&outer[i]>70);
    if(fade.length>=4&&outer.some(v=>v<105))halos.push([x,y])
   }else if(inner.every(v=>v<238)&&inner.filter(v=>v>=145).length>=7){
    const near=ring(5),far=ring(29);
    if(near.filter((v,i)=>v>198&&v>inner[i]+18&&inner[i]>far[i]+6).length>=5)
     glints.push([x,y])
   }
  }
 }
 return halos.some(([x,y])=>glints.some(([a,b])=>Math.hypot(x-a,y-b)>w*.115))
}
function renderCost7(){
 const box=$('#scanCosts');if(!box||box.hidden)return;
 const selected=$('#costType').value;
 box.querySelectorAll('button').forEach(b=>{
 const on=b.dataset.cost7===selected;
 b.setAttribute('aria-pressed',String(on));b.classList.toggle('active',on)
 });
 box.querySelector('strong').textContent=selected?(box.dataset.suggested===selected?'Check cost type · ':'Selected cost · ')+selected:'Choose a cost type to see costs'
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-cost7]');if(!b)return;
 $('#costType').value=b.dataset.cost7;
 $('#costType').dispatchEvent(new Event('change',{bubbles:true}))
});
document.addEventListener('change',e=>{
 if(e.target.id!=='costType')return;
 renderCost7();
 if($('#finder7').open&&$('#seenCP').value&&$('#planName').value)find7()
});
let warm10,idle10;
function review10(values,cost,estimate,failed,note,retried){
 const d=document.createElement('dialog');d.id='review10';d.setAttribute('aria-labelledby','heading10');
 const pairs=['planName','seenCP','seenHP','iv0','iv1','iv2'];
 d.innerHTML=`<div class="eyebrow">PokéPulse · Appraisal · Beta</div><h2 id="heading10">Review scan</h2><p class="muted" style="padding-bottom:10px">Scans can misread stats and cost type. Check against your screenshot.</p>
 <div id="summary10" role="status"></div>
 <form><label>Pokémon & form<input id="rplanName" list="species" maxlength="60" placeholder="Choose a species" required></label>
 <div class="pair7">${input7('rseenCP','Current CP',10,99999)}${input7('rseenHP','Max HP',10,9999)}</div>
 <div id="estimate10"></div>
 <div class="three7">${['Attack','Defence','HP IV'].map((s,i)=>input7('riv'+i,s,0,15)).join('')}</div>
 <label>Cost type<select id="rCost">${options(Object.keys(rates),cost||'Normal')}</select></label>
 <p class="muted" id="costHint10"></p>
 <div class="actions10"><button type="button" class="btn" id="cancel10">Cancel</button><button class="btn primary" id="apply10">Apply to planner</button></div></form>`;
 document.body.append(d);
 const get=id=>d.querySelector('#r'+id);
 for(const id of pairs)get(id).value=values[id];
 if(!values.seenCP&&estimate){
  const b=document.createElement('button');b.type='button';b.className='chip';b.textContent='Try estimated CP '+estimate;
  b.onclick=()=>{get('seenCP').value=estimate;b.remove();refresh()};$('#estimate10').append(b)
 }
 const form=d.querySelector('form');
 function refresh(){
  const name=norm7(get('planName').value),cp=+get('seenCP').value,hp=+get('seenHP').value;
  const iv=[0,1,2].map(i=>get('iv'+i).value===''?null:get('iv'+i).valueAsNumber);
  const valid=iv.every(v=>Number.isInteger(v)&&v>=0&&v<=15);
  const sum=iv.reduce((a,b)=>a+b,0);
  const pct=valid?(+(sum/45*100).toFixed(1))+'% IV'+(sum===45?' · Hundo':sum===0?' · Nundo':''):'Incomplete IVs';
  const mons=stats.filter(p=>norm7(p.pokemon_name)===name||String(p.pokemon_id)===name);
  const p=stats.find(p=>norm7(display(p))===name)||(mons.length===1?mons[0]:valid&&cp?compatible7(mons,cp,hp,iv).form:null);
  const ls=p&&valid&&cp&&p.pokemon_id!==890?[...solve7(p,cp,hp,0,'Normal',iv).keys()]:[];
  const l=ls.length===1?ls[0]:null;
  const msg=!cp?'CP unclear. Enter the number at the top of the screenshot.':!p?'Choose a species and form.':p.pokemon_id===890?'Eternatus uses a separate cost schedule.':!valid||!cp?'Enter CP and all three IVs to check the level.':!ls.length?'Stats disagree. Check CP, HP, IVs and form.':!l?'Multiple levels fit. Check max HP.':l===50?'Maximum level reached.':retried&&String(cp)===values.seenCP?'CP read on retry. Confirm the digits and cost type.':hp?'CP, HP and IVs agree. Check cost type.':'Check max HP and cost type.';
  $('#summary10').innerHTML='<b>'+pct+(l?' · Lv '+l:'')+'</b><span>'+msg+'</span>';
  $('#costHint10').textContent=get('Cost').value!==(cost||'Normal')?'Manual selection. Check before applying.':cost==='Lucky'?'Lucky label detected. Confirm before applying.':cost==='Purified'?'A white glow suggests Purified. Check the cost type before applying.':cost?cost+' suggested by visual cues. Please confirm.':'Normal assumed. No special cost detected. Change it here if needed.';
  $('#apply10').disabled=!l||!form.checkValidity();
  $('#apply10').textContent=l===50?'Done':l?'Apply level '+l:'Apply to planner';
  return {p,l}
 }
 form.oninput=refresh;
 d.onclose=()=>{if(d.returnValue!=='apply')note.textContent='Scan closed. Your plan is unchanged.';d.remove()};
 $('#cancel10').onclick=()=>d.close();
 form.onsubmit=async e=>{
  e.preventDefault();const {p,l}=refresh();if(!l||!note.isConnected)return;
  if(l===50){d.close();return}
  for(const id of pairs)$('#'+id).value=get(id).value;
  $('#planName').value=display(p);$('#nextDust').value='';
  $('#costType').value=get('Cost').value;
  $('#scanCosts').dataset.suggested=cost;$('#scanCosts').hidden=false;renderCost7();
  $('#fromLevel').value=l;if(+$('#toLevel').value<=l)$('#toLevel').value=50;
  note.textContent=display(p)+' · Lv '+l+' · '+get('Cost').value+' applied. Scan again to replace these values.';
  d.close('apply');await find7();quote();$('#quote').scrollIntoView({block:'center'})
 };
 note.textContent='Review the scan before applying it.';
 refresh();if(failed)$('#summary10 span').textContent='Text reader unavailable. Fill the gaps manually.';
 d.showModal();$('#cancel10').focus({preventScroll:true});d.scrollTop=0
}

let reader7;
async function engine7(){
 if(window.Tesseract)return;
 if(!reader7)reader7=new Promise((ok,fail)=>{
 const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/tesseract.min.js';s.onload=ok;s.onerror=()=>{reader7=null;fail(Error())};document.head.append(s)
 });
 await reader7
}
// Detect three equal-width appraisal tracks, then measure orange/red fill.
function bars7(ctx){
 const w=ctx.canvas.width,h=ctx.canvas.height,pix=ctx.getImageData(0,0,w,h).data,rows=[];
 for(let y=Math.floor(h*.35);y<h*.95;y+=2){
 let start=0,last=0,fill=0;
 for(let x=0;x<w*.76;x++){
 const i=4*(y*w+x),r=pix[i],g=pix[i+1],b=pix[i+2];
 const on=r>205&&g>65&&g<211&&r-b>66&&r-g>22;
 const grey=r>174&&r<248&&Math.max(r,g,b)-Math.min(r,g,b)<19;
 if(on||grey){if(!start)start=x;last=x;if(on)fill=x}
 else if(start&&x-last>w*.013){
 if(last-start>w*.225&&last-start<w*.55&&start<w*.18)rows.push({y,start,width:last-start,iv:Math.max(0,Math.round(15*(fill-start)/(last-start)))});
 start=last=fill=0
 }
 }
 }
 const tracks=[];
 for(const r of rows){
 const a=tracks.at(-1);
 if(a&&r.y-a.at(-1).y<5)a.push(r);else tracks.push([r])
 }
 const list=tracks.filter(a=>a.length>=3&&a.length<w*.035).map(a=>a[Math.floor(a.length/2)]);
 for(let i=0;i+2<list.length;i++){
 const [a,b,c]=list.slice(i,i+3);
 if(b.y-a.y>w*.045&&b.y-a.y<w*.15&&Math.abs(c.y-2*b.y+a.y)<w*.015&&[b,c].every(t=>Math.abs(t.width-a.width)<w*.02&&Math.abs(t.start-a.start)<w*.02))return [a.iv,b.iv,c.iv]
 }
 return []
}
// Resolve only within the species read from the screenshot. Never infer a species from CP alone.
function compatible7(rows,cp,hp,iv){
 if(!cp&&(!hp||iv.some(v=>v==null)))return {};
 const possible=[],cps=new Set();
 for(const p of rows){
  let ok=false;
  if(cp)ok=solve7(p,cp,hp,0,'Normal',iv).size>0;
  else for(let l=1;l<=50;l+=.5){
   const [guess,max]=stat7(p,l,...iv);
   if(max===hp){ok=true;cps.add(guess)}
  }
  if(ok)possible.push(p)
 }
 // Cosmetic variants can share the exact same power-up calculation.
 const base=possible.find(p=>p.form==='Normal');
 const shared=base&&possible.every(p=>['base_attack','base_defense','base_stamina'].every(k=>p[k]===base[k]));
 return {form:possible.length===1?possible[0]:shared?base:null,estimate:cps.size===1?[...cps][0]:null}
}
function parse7(text){
 const lines=text.split('\n').map(norm7);
 const label=lines.find(line=>stats.some(p=>norm7(p.pokemon_name)===line||norm7(display(p))===line));
 const caught=text.match(/\bthis\s+(.{2,36}?)\s+was caught\b/i)?.[1];
 const cost=/\bluck[yv]\s*pok[eé]mon\b/i.test(text)?'Lucky':'';
 const actual=norm7(caught||'');
 return {species:actual&&stats.some(p=>norm7(p.pokemon_name)===actual)?actual:label||actual,cost,seenCP:text.match(/\bCP\s*([0-9]{2,5})/i)?.[1]||'',seenHP:text.match(/\d+\s*\/\s*(\d+)\s*HP/i)?.[1]||''}
}
async function readTop7(c,worker,threshold=216,spread=32){
 // Restrict recognition to white lettering above the CP arc on tall phones.
 const band=document.createElement('canvas');band.width=480;band.height=Math.round(c.height*.046);
 const ctx=band.getContext('2d');ctx.drawImage(c,-210,-Math.round(c.height*.046));
 const im=ctx.getImageData(0,0,band.width,band.height),d=im.data;
 for(let i=0;i<d.length;i+=4){
  const min=Math.min(d[i],d[i+1],d[i+2]),max=Math.max(d[i],d[i+1],d[i+2]);
  const v=min>threshold&&max-min<spread?0:255;d[i]=d[i+1]=d[i+2]=v
 }
 // Drop small glyphs (the CP label) and glare before reading the larger digits.
 let start=-1,lo=Infinity,hi=-1;
 for(let x=0;x<=band.width;x++){
  let ink=false;
  for(let y=0;x<band.width&&y<band.height;y++)if(d[(y*band.width+x)*4]===0){
   if(start<0)start=x;ink=true;lo=Math.min(lo,y);hi=Math.max(hi,y)
  }
  if(!ink&&start>=0){
   if(hi-lo<band.height*.48||x-start<4||lo===0||hi===band.height-1)
    for(let y=0;y<band.height;y++)d.fill(255,4*(y*band.width+start),4*(y*band.width+x));
   start=-1;lo=Infinity;hi=-1
  }
 }
 ctx.putImageData(im,0,0);
 await worker.setParameters({tessedit_pageseg_mode:'7',tessedit_char_whitelist:'0123456789'});
 const t=(await worker.recognize(band)).data.text.trim();
 return t.match(/^(?:CP)?\s*(\d{2,5})$/)?.[1]||''
}
document.addEventListener('change',async e=>{
 const el=e.target;if(el.id!=='screen7'||!el.files.length)return;
 const note=$('#scanNote'),file=el.files[0];el.disabled=true;let worker,url;
 try{
 if(file.size>16000000)throw Error();
 note.textContent='Reading your screenshot on this device…';
 const img=new Image();url=URL.createObjectURL(file);img.src=url;await img.decode();
 const c=document.createElement('canvas');c.width=900;c.height=Math.min(2400,Math.round(900*img.height/img.width));
 const ctx=c.getContext('2d');ctx.drawImage(img,0,0,c.width,c.height);
 const iv=bars7(ctx),aura=shadowAura7(ctx);
 let raw='',top='',failed=false;
 try{
 await engine7();clearTimeout(idle10);worker=warm10||await Tesseract.createWorker('eng',1,{workerPath:'https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/worker.min.js'});
 warm10=worker;await worker.setParameters({tessedit_char_whitelist:'',tessedit_pageseg_mode:'11'});
 const result=await worker.recognize(c);raw=result.data.text;
 if(!parse7(raw).seenCP){
 const crop=document.createElement('canvas');crop.width=520;crop.height=Math.floor(c.height*.24);
 const mask=crop.getContext('2d');mask.drawImage(c,-190,0);
 const imgData=mask.getImageData(0,0,crop.width,crop.height),pixels=imgData.data;
 for(let i=0;i<pixels.length;i+=4){const v=Math.min(pixels[i],pixels[i+1],pixels[i+2])>222?0:255;pixels[i]=pixels[i+1]=pixels[i+2]=v}
 mask.putImageData(imgData,0,0);top=parse7((await worker.recognize(crop)).data.text).seenCP||await readTop7(c,worker)
 }
 }catch(err){console.warn(String(err));worker?.terminate();warm10=null;failed=true}
 if(!note.isConnected)return;
 const parsed=parse7(raw),key=parsed.species;
 const forms=key?stats.filter(p=>norm7(p.pokemon_name)===key||norm7(display(p))===key):[];
 let seenCP=parsed.seenCP||top;
 const seenHP=parsed.seenHP,known=iv.length?iv:[null,null,null];
 let {form,estimate}=compatible7(forms,+seenCP,+seenHP,known);
 let retried=false;
 if(forms.length&&!form&&seenHP&&iv.length===3&&known.every(Number.isInteger)){
  // Only accept digits actually read from the image and consistent with the stats.
  const candidates=new Map();
  for(const p of forms)for(let level=1;level<=50;level+=.5){
   const [cp,hp]=stat7(p,level,...known);
   if(hp===+seenHP&&Number.isFinite(cp)){
    if(!candidates.has(cp))candidates.set(cp,[]);
    candidates.get(cp).push(p)
   }
  }
  if(!candidates.has(+seenCP)&&candidates.size){
   const reads=new Set();
   if(worker&&!failed){
    note.textContent='Checking faint CP digits against HP and IVs…';
    try{
     for(const threshold of [160,135,190]){
      const attempt=await readTop7(c,worker,threshold,100);
      if(candidates.has(+attempt))reads.add(+attempt)
     }
    }catch{worker.terminate();warm10=null}
   }
   if(!note.isConnected)return;
   if(reads.size===1){
    seenCP=String([...reads][0]);form=compatible7(forms,+seenCP,+seenHP,known).form;retried=true
   }else{
    seenCP='';const byHP=compatible7(forms,0,+seenHP,known);
    form=byHP.form;estimate=byHP.estimate
   }
  }
 }
 const planName=form?display(form):forms.length===1?display(forms[0]):forms[0]?.pokemon_name||'';
 const values={planName,seenCP,seenHP};
 const cost=parsed.cost||(/\bshadow\s+pok[eé]mon\b/i.test(raw)||aura?'Shadow':purifiedGlow7(ctx)?'Purified':'');
 Object.assign(values,{iv0:iv[0]??'',iv1:iv[1]??'',iv2:iv[2]??'',nextDust:''});
 if(Object.values(values).some(v=>v!=='')){
 review10(values,cost,estimate,failed,note,retried)
 }else note.textContent='No readable values. Previous fields are unchanged. Try another screenshot.'
 }catch{note.textContent='Try a smaller PNG or JPEG, or enter the values manually.'}
 finally{if(warm10)idle10=setTimeout(()=>{warm10?.terminate();warm10=null},45000);if(url)URL.revokeObjectURL(url);el.disabled=false;el.value=''}
});

function dust(){matched7=null;
 return intro('Trainer tools','Stardust Planner','Your balance is entered manually and saved on this device.')+`
 <div id="plannerStatus" role="status"></div><div id="wallet">${wallet()}</div>
 <form id="budget" class="tile section"><h3>My balance</h3><div class="grid">${numeric('balance','Current Stardust',budget.balance)}${numeric('goal','Savings goal',budget.goal)}</div><button class="btn primary">Save balance & goal</button></form>
 <form class="tile section" id="upgrade"><h3>Power-up costs</h3><p class="muted">Enter the Pokémon’s level in half steps. Standard costs only. Eternatus uses a separate schedule.</p>
 <div class="grid">${field('Pokémon','<input list="species" id="planName" maxlength="60" placeholder="Choose or type a name" required><datalist id="species"></datalist>')}
 ${field('Cost type','<select id="costType" required><option value="" disabled>Choose type</option>'+options(Object.keys(rates),'Normal')+'</select>')}
 ${numeric('fromLevel','Current level',20,1,49.5,0.5)}${numeric('toLevel','Target level',50,1.5,50,0.5)}</div>
 ${presets7()}${finder7()}<div id="quote" aria-live="polite"></div><button class="btn primary">Save upgrade plan</button></form>
 <div id="plans" class="section tile"></div>
 <form class="tile section" id="farm"><h3>Catch earnings</h3><p class="muted">Estimate a session with the same catch rewards throughout.</p>
 <div class="grid">${numeric('baseDust','Base Stardust per catch',100,1,100000)}${numeric('speed','Catches per hour',60,1,10000)}
 ${numeric('minutes','Session minutes',30,1,1440)}${field('Catch bonus','<select id="mult">'+['Automatic','1×','2×','3×','4×','Custom'].map(v=>'<option>'+v+'</option>').join('')+'</select>')}
 <div hidden id="manualRate">${numeric('customRate','Custom multiplier',1,1,100,0.01)}</div></div>
 <p id="bonusNote" class="muted"></p>
 <label class="pref">Matching weather ×1.25<input type="checkbox" id="boost"></label>
 <label class="pref">Star Piece ×1.5<input type="checkbox" id="piece"></label>
 <div id="yield" aria-live="polite"></div><p class="muted">Assumes the same bonuses stay active, including renewed Star Pieces. Excludes streaks and other rewards. Adjust base dust for special species.</p></form>
 <p class="source">Standard half-level costs · <a href="https://pogoapi.net/api/v1/pokemon_powerup_requirements.json" target="_blank" rel="noopener">PoGoAPI ↗</a> · ${zoneLabel()}</p>`
}
function quote(){syncTargets7();
 const plan={name:$('#planName').value.trim(),from:$('#fromLevel').valueAsNumber,to:$('#toLevel').valueAsNumber,type:$('#costType').value};
 if(!plan.type){$('#quote').textContent='Choose the cost type before calculating or saving.';return null}
 if(!validPlan(plan)||/^eternatus\b/i.test(plan.name)){
 $('#quote').textContent=/^eternatus\b/i.test(plan.name)?'Eternatus uses special costs and is unsupported.':'Select a higher target, with levels between 1 and 50.';return null}
 const [d,c,x]=costFor(plan),delta=budget.balance-d;
 $('#quote').innerHTML=`<div class="metrics">${[[d,'Stardust'],[c,'Candy'],[x,'Candy XL']].map(([n,l])=>'<div class="tile"><b>'+num(n)+'</b>'+l+'</div>').join('')}</div><p>${num(Math.abs(delta))} Stardust ${delta<0?'needed':'left'} for this upgrade.</p>`+prediction7(plan);
 return plan
}
function drawBudget(){
 $('#wallet').innerHTML=wallet();quote();earnings();
 const diff=budget.balance-totalCost();
 $('#plans').innerHTML='<h3>Saved upgrades</h3>'+budget.plans.map((p,i)=>`<div class="pref"><div><b>${esc(p.name)} · ${p.from} → ${p.to}</b><p>${p.type} · ${costFor(p).map((v,j)=>num(v)+' '+['Stardust','Candy','XL'][j]).join(' · ')}</p></div>${btn('removePlan'+i,'Remove')}</div>`).join('')+'<p>'+(budget.plans.length?num(Math.abs(diff))+' Stardust '+(diff<0?'short for':'left after')+' all plans.':'Saving a plan leaves your balance unchanged.')+'</p>'
}
function activeBonus(){
 const found=[];
 if(navigator.onLine&&!eventError&&richState==='ready')for(const e of eventsFor('live')){
 const lines=bonuses(e);
 for(const s of lines){
 const m=s.trim().match(/^(\d+(?:\.\d+)?)\s*[x×]\s*(?:catch stardust|stardust (?:for|from) catching pokémon|stardust (?:on|per) catch)[.!]?$/i);
 if(m&&+m[1]>=1&&+m[1]<=100)found.push({rate:+m[1],event:e})
 }
 }
 return found
}
function earnings(){
 if(!$('#farm'))return;
 const hits=activeBonus(),index=$('#mult').selectedIndex,custom=index===5;
 $('#manualRate').hidden=!custom;$('#customRate').disabled=!custom;
 const conflict=new Set(hits.map(x=>x.rate)).size>1;
 const factor=custom?$('#customRate').valueAsNumber:index||(!conflict&&hits[0]?.rate)||1;
 const note=!navigator.onLine||eventError||richState!=='ready'?'Live bonuses unavailable or loading.':conflict?'Different bonuses overlap. Select the applicable rate manually.':hits.length?hits.map(x=>eventName(x.event)+' · '+x.rate+'× until '+fmt(x.event.end)).join(' / '):'No confirmed general catch bonus in the active feed.';
 $('#bonusNote').textContent=note+' Using '+factor+'×'+(index?' manually.':'.');
 const out=$('#yield');
 if(!$('#farm').checkValidity()){out.textContent='Enter valid catch and session amounts.';return}
 const per=Math.floor($('#baseDust').valueAsNumber*factor*($('#boost').checked?1.25:1)*($('#piece').checked?1.5:1)+1e-7);
 const speed=$('#speed').valueAsNumber,n=Math.floor(speed*$('#minutes').valueAsNumber/60);
 const needed=Math.ceil(Math.max(0,budget.goal-budget.balance)/per),mins=Math.ceil(needed*60/speed);
 out.innerHTML=`<div class="estimate"><small>Estimated session · ${num(n)} catches</small><h2>+${num(n*per)} Stardust</h2><p>${num(per)} per catch · ${num(per*speed)} per hour</p>
 <p>${!budget.goal?'Set a goal to see the time needed.':needed?num(needed)+' catches to goal · '+num(Math.floor(mins/60))+'h '+mins%60+'m':'Savings goal reached'}</p></div>`
}
function saveDust(next){
 if(!validBudget(next)){notice9('Check the balance, goal and plan limits.',true);return}if(write('pp.dust',next)){budget=next;drawBudget();const el=$('#plannerStatus');el.textContent='✓ Saved on this device';clearTimeout(el.timer);el.timer=setTimeout(()=>el.textContent='',2300)}
}
document.addEventListener('submit',e=>{
 if(page!=='dust')return;e.preventDefault();
 if(e.target.id==='budget')saveDust({...budget,balance:$('#balance').valueAsNumber,goal:$('#goal').valueAsNumber});
 if(e.target.id==='upgrade'){
 const plan=quote();if(!plan)return;
 if(!plan.name||budget.plans.length>=500){toast('Enter a Pokémon name or remove an old plan.');return}
 saveDust({...budget,plans:[...budget.plans,plan]})
 }
});
for(const kind of ['input','change'])document.addEventListener(kind,e=>{
 if(e.target.closest('#farm'))earnings();if(e.target.closest('#upgrade'))quote()
});
function speciesList(){
 if($('#species'))$('#species').innerHTML=stats.length?stats.map(p=>'<option value="'+esc(display(p))+'"></option>').join(''):(dexData||[]).map(p=>'<option value="'+esc(title(p.name))+'"></option>').join('')
}
let pinned=false,chosenEvent='',lastLive='';
function liveOptions(){
 const choices=[];
 for(const e of eventsFor('live')){
 const g=guide(e),groups=mons(e),seen=new Set();
 const entries=g?.name?[['spawns',[{name:g.name,shiny_available:true}]]]:groups.filter(([k])=>['spawns','raids','research','eggs'].includes(k));
 for(const [k,arr] of entries)for(const m of arr){
 const key=m.name.replace(/^Mega |^Shadow /,'').replace('Armored Mewtwo','Mewtwo (Armored)');
 if(seen.has(key))continue;seen.add(key);
 const p=stats.find(x=>display(x)===key);
 const shiny=!g?.raid&&(m.shiny_available===true||groups.some(([l,a])=>l==='shiny'&&a.some(a=>a.name===m.name)));
 choices.push({e,p,k,m,shiny,priority:e.tag==='CD'?0:/spotlight hour|raid hour/i.test(eventName(e))?1:e.tag==='RD'?2:shiny?3:4})
 }
 }
 return choices.sort((a,b)=>a.priority-b.priority||a.e.end-b.e.end)
}
function activeHunts(list){
 const live=[...new Set(list.map(a=>a.e))];
 if(!live.some(e=>e.key===chosenEvent))chosenEvent='';
 const shown=list.filter(a=>!chosenEvent||a.e.key===chosenEvent);
 return `<div class="tile liveHunt"><div class="sectionhead"><h3>Live hunts</h3>${btn('follow',pinned?'Follow live':'Auto ✓',!pinned)}</div>
 ${live.length?`<select id="liveChoice" aria-label="Active event"><option value="">All active hunts</option>${live.map(e=>'<option value="'+esc(e.key)+'" '+(chosenEvent===e.key?'selected':'')+'>'+esc(eventName(e))+'</option>').join('')}</select>
 <div class="huntStrip">${shown.map(a=>`<button class="tile" data-livepick="${esc(a.p?formKey(a.p):'')}" data-sourcekey="${esc(a.e.key)}" aria-pressed="${!!a.p&&formKey(a.p)===selected}">
 <small>${esc(eventName(a.e))}</small><b>${esc(a.m.name)}</b><small>${a.shiny?'✦ Shiny possible':guide(a.e)?.raid?'Shiny unavailable':'Shiny unconfirmed'}</small>
 <small data-count="${a.e.end}">Ends in ${countdown(a.e.end)}</small><small>${a.p?esc(labels[a.k]||a.k):'Guide only · CP pending'}</small></button>`).join('')}</div>
 <p class="muted">${pinned?'Your choice stays selected.':'Auto follows the first supported target.'} ${eventError||richState==='cached'?'Cached schedule. ':''}Event listings can vary by location.</p>`:'<p class="muted">No matched live targets yet. Search below or use a saved target.</p>'}</div>`
}
function updateLive(){
 if(page==='dust')earnings();
 if(page!=='hunt')return;
 const items=liveOptions(),stamp=JSON.stringify(items.map(a=>[a.e.key,a.e.end,a.m.name,a.shiny]));
 if(stamp===lastLive)return;
 if(!pinned&&!term&&!$('#checkcp')?.value&&document.activeElement!==$('#hunter'))render();
 else if($('.liveHunt')){$('.liveHunt').outerHTML=activeHunts(items);lastLive=stamp;desktopLayout()}
}
document.addEventListener('change',e=>{
 if(e.target.id==='liveChoice'){chosenEvent=e.target.value;pinned=false;selected='';term='';render()}
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.livepick!==undefined){
 if(!b.dataset.livepick){showEvent(b.dataset.sourcekey);return}
 pinned=true;term='';selected=b.dataset.livepick;render()
 }
 if(b.dataset.do==='follow'){pinned=false;selected='';term='';render()}
 if(b.dataset.do?.startsWith('removePlan'))saveDust({...budget,plans:budget.plans.filter((p,i)=>i!==Number(b.dataset.do.slice(10)))})
});
const contact11=subject=>'<a style="overflow-wrap:anywhere" href="mailto:support@pokepulse.org?subject='+encodeURIComponent(subject)+'">support@pokepulse.org</a>';
const project11='https://github.com/pulverised/pokepulse';
const link11=(url,text)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+text+' ↗</a>';
const items11=[
 ['privacy','Privacy policy','Screenshots, saved data and your choices','M12 3 4 6v6q0 6 8 10 8-4 8-10V6Z M8 12l3 3 5-6'],
 ['terms','Terms of use','Using the tools and checking estimates','M6 3h9l4 4v14H6Z M14 3v5h5 M9 12h7 M9 16h5'],
 ['copyright','Copyright & reports','Ownership, corrections and removal requests','M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M15 9a4 4 0 1 0 0 6'],
 ['sources','Data sources & credits','Event feeds, Pokémon data and software','M3 7l9-4 9 4-9 4Z M3 12l9 4 9-4 M3 17l9 4 9-4']
];
const disclaimer11='PokéPulse is an independent, unofficial fan project. It has no affiliation with or endorsement from The Pokémon Company, Nintendo, Creatures, GAME FREAK, Niantic or Scopely.';
const report11=(name,fields)=>link11(project11+'/issues/new?title='+encodeURIComponent(name)+'&body='+encodeURIComponent(fields.join('\n\n')),name);
function info(){
 return intro('Project information','Privacy & legal','How PokéPulse works, where its data comes from and how to report a concern.')+`
 <div class="hub11"><section class="tile note11"><strong>Independent trainer companion</strong><p>${disclaimer11}</p></section>
 <div class="menu11">${items11.map(([key,label,desc,path])=>`<button class="tile choice11" data-go="${key}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg><span><b>${label}</b><small>${desc}</small></span><span aria-hidden="true">›</span></button>`).join('')}</div>
 <section class="tile note11"><h2>Contact support</h2><p>Email ${contact11('PokéPulse support')} for help, feedback or bug reports. If you attach a screenshot, hide catch locations and personal details first.</p></section>
 <p class="muted">Updated · 18 December 2026</p><div class="chips"><button class="btn" data-go="about">Settings</button><button class="btn" data-go="home">Trainer dashboard</button></div></div>`
}
function doc11(key,html){
 const title11=items11.find(i=>i[0]===key)[1];
 return `<div class="hub11 legal"><button class="back11" data-go="info">← Privacy &amp; legal</button><div><div class="eyebrow">Updated · 18 December 2026</div><h1>${title11}</h1></div>${html}<button class="btn" data-go="info">All policies &amp; credits</button></div>`
}
const privacy=()=>doc11('privacy',`
<section class="tile note11"><h2>What happens when I scan?</h2>
<p>Choose an English appraisal screenshot and the Beta scanner reads it in this browser. PokéPulse does not upload the picture or save it in your collection or backup. The original stays on your device. The reader can stay active for 45 seconds between scans.</p>
<p>The screen may include a catch location. Keep screenshots private. Only choose images you have permission to use.</p>
<p>Applying a result fills the planner. Saving a plan records the Pokémon name, levels and cost type. Check these before you save.</p></section>
<section class="tile"><h2>What stays in this browser?</h2>
<p>PokéPulse uses browser storage to remember your trainer profile, collection, hunting targets, watched events, reminder settings, theme, time zone, Stardust balance, plans and backup activity. No game login is needed. There is no account sync.</p>
<p>Use a nickname. Someone sharing this browser profile may see your entries. Automatic time uses your device’s time zone. PokéPulse does not request GPS.</p>
<h3>Storage and deletion</h3><p>Entries stay until you change or clear them or the browser removes them. Data feeds are cached for reuse and may remain after their refresh time. On the live site, the offline worker keeps up to 50 eligible artwork requests. Settings lets you clear that artwork separately.</p>
<p>To remove local records, clear this site's data in your browser. This also clears progress. Export a backup first if you want to keep it. Backups are readable JSON files. Keep them private and delete unwanted downloads and calendar imports separately.</p>
<p>Alerts run while the app is active. Device notifications need permission and may appear on your lock screen. You can switch them off in Settings or revoke browser permission.</p>
<button class="btn" data-go="about">Manage saved data</button></section>
<section class="tile"><h2>What goes online?</h2>
<p>GitHub Pages hosts the live site and logs IP addresses for security. Data and image providers receive requests to show events, artwork, news and stats. The scanner downloads code and English recognition data from jsDelivr. Requests can reveal your IP address, browser details and requested resources, such as a Pokémon ID.</p>
<p>PokéPulse includes no advertising or analytics trackers. Other services may process requests outside the UK and set their own log retention periods.</p>
<p>${link11('https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement','GitHub privacy statement')} · ${link11('https://www.jsdelivr.com/terms/privacy-policy','jsDelivr privacy policy')}</p><button class="btn" data-go="sources">See data providers</button></section>
<section class="tile"><h2>Questions and rights</h2>
<p>${link11(project11,'pulverised on GitHub')} maintains PokéPulse. Depending on your circumstances, you may have rights to access, correct, erase or restrict personal data, object to processing, or request a portable copy. The maintainer cannot remotely access your local saves.</p>
<p>For a general question you can use the public project link below. GitHub publishes issues under your account and they may remain visible after closure. Never post personal data, photos or private requests there.</p>
<p>For privacy questions and requests, email ${contact11('Privacy request')}. IONOS forwards messages to the project’s Gmail inbox. Your email address, message and any attachments reach that inbox. Replies may come from the project’s Gmail address. Only include details needed to handle your request.</p><p> You can raise a concern with the ${link11('https://ico.org.uk/make-a-complaint/','UK Information Commissioner’s Office')}.</p>
<p>${link11(project11+'/issues/new','Ask a public project question')}</p></section>`);
const terms=()=>doc11('terms',`
<section class="tile note11"><h2>About the service</h2><p>${disclaimer11}</p><p>Use these tools to plan your own play. Follow the rules of Pokémon GO and the services you visit. PokéPulse never needs your game password or access to your game account.</p></section>
<section class="tile"><h2>Check before spending resources</h2><p>Appraisal scanning is in Beta. It can misread digits, IV bars, forms and special costs. Review each result in the game before spending Stardust or Candy. Levels and projected CP depend on the inputs and available game data.</p>
<p>Events, rewards and raid schedules can change. Cached information may be old. Check the in-game announcement and local start time before travelling or buying a pass.</p></section>
<section class="tile"><h2>Your choices</h2><p>Only scan images you may use. Keep your backup private. Respect other people’s content and privacy when reporting errors. External links lead to services with their own terms.</p>
<p>Features may change or be unavailable when a provider is offline. Keep a current backup before changing devices. Nothing here limits your statutory rights.</p><button class="btn" data-go="copyright">Report a concern</button></section>`);
const copyright=()=>doc11('copyright',`
<section class="tile note11"><h2>Ownership and independence</h2><p>${disclaimer11}</p><p>Pokémon names, characters, designs, logos and artwork belong to their respective rights holders. PokéPulse claims no ownership of them. Third-party images, articles and software remain subject to their owners’ rights and applicable licences.</p><p>Credits identify sources. They do not give permission to redistribute material.</p><button class="btn" data-go="sources">View credits</button></section>
<section class="tile"><h2>Request a review or removal</h2><p>If you own rights or represent a rights holder, identify the page, describe the material, link to a public reference where available and tell us what you want changed or removed.</p>
<p><strong>GitHub reports are public.</strong> You need a GitHub account. The link opens a draft for you to review. Nothing is sent until you submit it. Do not post confidential documents, addresses, game screenshots or contact details.</p>
<p>For a private review or removal request, email ${contact11('Copyright review or removal')}.</p>
<p>${report11('Request a copyright review',['Public page or asset URL','Material in question','Public rights reference, if available','Requested correction or removal'])}</p></section>
<section class="tile"><h2>Bug or incorrect data?</h2><p>Include the tool or event, what you expected and what you saw. Use example numbers and leave out personal information.</p><p>Email ${contact11('Bug or data error')} or use the public link below.</p><p>${report11('Report a data error',['Page or tool','Expected result','Observed result','Public source, if available'])}</p></section>`);
const sources=()=>doc11('sources',`
<section class="tile"><h2>Events and news</h2>
<p>${link11('https://mknepprath.github.io/lily-dex-api/events.json','lily dex / GO Calendar')} supplies the schedule and event links.</p>
<p>${link11('https://github.com/pokelitee/leak-duck','Leak Duck API')} and ${link11('https://leekduck.com/','Leek Duck')} provide event details, bonuses, imagery and raid information.</p>
<p>${link11('https://pokemongo.com/en/news','Pokémon GO news')} is the source of linked announcements. The project refreshes its headline list separately. Check the original for changes.</p></section>
<section class="tile"><h2>Pokémon and calculations</h2><p>${link11('https://pokeapi.co/','PokéAPI')} supplies species information, descriptions and main-series stats. The ${link11('https://github.com/PokeAPI/sprites','PokéAPI sprites repository')} hosts regular and shiny artwork.</p>
<p>${link11('https://pogoapi.net/','PoGoAPI')} provides GO stats, CP multipliers, type and move data, and reference data for power-up costs. PokéPulse calculates estimates locally.</p></section>
<section class="tile"><h2>Software and hosting</h2><p>${link11('https://github.com/naptha/tesseract.js','Tesseract.js')} reads appraisal text in your browser. ${link11('https://www.jsdelivr.com/','jsDelivr')} serves the reader and language files. ${link11('https://pages.github.com/','GitHub Pages')} hosts the live site.</p>
<p>Listing a source does not imply endorsement or establish permission to reuse its content.</p><button class="btn" data-go="copyright">Copyright &amp; reports</button></section>`);
const extraPages={updates:()=>intro('Release history','What’s new','PokéPulse · Updates and improvements')+`
 <article class="tile"><div class="eyebrow">v0.12</div><h2>Your dashboard</h2><p>Edit your four shortcuts on Home. Try Lagoon or Dusk in Settings. Shortcut order stays in this browser and is excluded from exported backups.</p></article><article class="tile"><div class="eyebrow">v0.11b</div><h2>Privacy &amp; legal</h2><p>See what stays on your device, check data sources and report a concern.</p><button class="btn" data-go="info">Explore policies</button></article>
 <article class="tile"><div class="eyebrow">v0.10</div><h2>Review your appraisal</h2><p>The Beta scanner now lets you review IVs, level and cost type before updating your plan. Check for misreads before applying.</p><button class="btn" data-go="dust">Open planner</button></article><article class="tile"><div class="eyebrow">v0.09</div><h2>Manage your saved data</h2><p>Check your last save, review backups and remove cached images in Settings.</p><button class="btn" data-go="about">Open Settings</button></article>
 <article class="tile"><div class="eyebrow">v0.08</div><h2>Finding PokéPulse</h2><p>Updated the site icon for search engines and clarified how PokéPulse helps Trainers check IVs and plan upgrades.</p></article>
 <article class="tile"><div class="eyebrow">v0.07 · 17 December 2026</div><h2>Find a level from CP</h2><p>Use CP, maximum HP and appraisal values to narrow down a Pokémon’s level. Review suggested values after scanning an English screenshot.</p><button class="btn" data-go="dust">Open Stardust Planner →</button></article>
 <article class="tile"><h3>Live events & hunts</h3><p>Events ending first appear at the front. Open a card for details and calendar reminders. Send a hunting target straight to the planner.</p><button class="btn" data-go="hunt">Explore hunts →</button></article>
 <article class="tile"><div class="eyebrow">v0.6 · 16 December 2026</div><h3>Desktop layouts and offline access</h3><p>Side-by-side tools, carousel controls, artwork caching and expanded information about your data.</p></article>
 <article class="tile"><h3>Explore PokéPulse</h3><div class="chips">${Object.entries(pages7).map(([k,v])=>'<a class="chip" href="'+route7(k)+'">'+esc(v[1])+'</a>').join('')}</div></article>`,info,privacy,terms,copyright,sources,dust,hunt,trainer,month,raids,more:()=>intro('PokéPulse','More','Tools, collection and preferences')+links(['month','trainer','dust'])+['updates','news','dex','saved','about','info'].map((k,i)=>`<button class="tile headline section" data-go="${k}">${['What’s new · v0.12','Official news','Pokédex','Collection','Settings','Privacy & legal'][i]} →</button>`).join('')};
for(const [k,[icon,label]] of Object.entries(routes)){
 const b=document.createElement('button');b.dataset.page=k;b.innerHTML='<span>'+icon+'</span> '+label;$('nav').insertBefore(b,$('nav [data-page="news"]'))
}
const shapes12={
home:'M3 10 12 3 21 10V21H15V14H9V21H3Z',
events:'M3 5H21V21H3Z M7 3V7M17 3V7M3 10H21M8 15H11',
month:'M3 5H21V21H3Z M7 3V7M17 3V7M3 10H21M8 14H9M14 14H15M8 17H9',
hunt:'M10 3Q11 12 19 13Q11 14 10 22Q9 14 2 13Q9 12 10 3ZM19 2V8M16 5H22',
raids:'M3 7 12 3 21 7V12Q21 18 12 22Q3 18 3 12Z M8 12L11 15L16 9',
dust:'M9 3H15V8L19 13V20Q19 22 17 22H7Q5 22 5 20V13L9 8ZM8 3H16M6 15Q10 12 13 15T18 15M20 5V9M18 7H22',
trainer:'M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7 M4 21Q4 14 12 14T20 21Z',
more:'M4 12H4.5M12 12H12.5M20 12H20.5',
about:'M3 7H7M11 7H21M3 17H13M17 17H21M11 7A2 2 0 1 1 7 7A2 2 0 1 1 11 7M17 17A2 2 0 1 1 13 17A2 2 0 1 1 17 17',
saved:'M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z',
dex:'M5 3H20V21H5Q3 21 3 19V5Q3 3 5 3ZM4 17H20M9 8H15M9 11H13',
news:'M5 3H21V21H5ZM9 8H17M9 12H17M9 16H13'};
const icon12=k=>'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(k==='more'?4:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+shapes12[k]+'"/></svg>';
for(const b of document.querySelectorAll('nav button'))b.querySelector('span').innerHTML=icon12(b.dataset.page);
const tools12={hunt:'Shundo Hunter',raids:'Raid Hub',dust:'Stardust',month:'Calendar',trainer:'Trainer',dex:'Pokédex',saved:'Collection',news:'News'};
const initial12=Object.keys(tools12).slice(0,4);
let pins12=read('pp.dashboard12',initial12);
if(!Array.isArray(pins12)||pins12.length!==4||new Set(pins12).size!==4||!pins12.every(k=>Object.hasOwn(tools12,k)))pins12=initial12;
const bug12='<a class="bug12" href="mailto:support@pokepulse.org?subject=Pok%C3%A9Pulse%20bug%20report&amp;body=Page%20or%20tool%3A%20%0ADevice%20and%20browser%3A%20%0ASteps%20to%20reproduce%3A%20%0AExpected%20result%3A%20%0AWhat%20happened%3A%20">Report a bug ↗</a>';
function dashboard12(){
 const date=new Date().toLocaleDateString('en-GB',{timeZone:zone,weekday:'long',day:'numeric',month:'short'});
 return '<section class="vista12"><div class="scene12" aria-hidden="true"><svg viewBox="0 0 720 235" preserveAspectRatio="xMaxYMid slice"><defs><linearGradient id="sky12" x2="0" y2="1"><stop stop-color="#292c6b"/><stop offset=".35" stop-color="#915fa3"/><stop offset=".62" stop-color="#ff9a73"/><stop offset="1" stop-color="#ffd488"/></linearGradient><radialGradient id="halo12"><stop stop-color="#ffcf89"/><stop offset="1" stop-color="#ff9366" stop-opacity="0"/></radialGradient><path id="pine12" d="M0 0L-5 15H-2L-8 23H-4L-11 32H11L4 23H8L2 15H5Z"/></defs><rect width="720" height="235" fill="url(#sky12)"/><circle cx="57" cy="11" r="0.45" fill="#fff9"/><circle cx="369" cy="21" r="1" fill="#fff9"/><circle cx="685" cy="39" r="0.8" fill="#fff9"/><circle cx="620" cy="27" r="1" fill="#fff9"/><circle cx="36" cy="74" r="1" fill="#fff9"/><circle cx="162" cy="55" r="1" fill="#fff9"/><circle cx="402" cy="65" r="0.8" fill="#fff9"/><circle cx="557" cy="56" r="1" fill="#fff9"/><circle cx="274" cy="4" r="0.45" fill="#fff9"/><circle cx="372" cy="59" r="0.8" fill="#fff9"/><circle cx="389" cy="54" r="1" fill="#fff9"/><circle cx="168" cy="71" r="0.45" fill="#fff9"/><circle cx="241" cy="29" r="0.45" fill="#fff9"/><circle cx="180" cy="41" r="0.45" fill="#fff9"/><circle cx="139" cy="65" r="1" fill="#fff9"/><circle cx="368" cy="65" r="1" fill="#fff9"/><circle cx="573" cy="23" r="0.8" fill="#fff9"/><circle cx="424" cy="67" r="0.8" fill="#fff9"/><circle cx="607" cy="45" r="0.8" fill="#fff9"/><circle cx="456" cy="20" r="0.8" fill="#fff9"/><circle cx="472" cy="67" r="0.45" fill="#fff9"/><circle cx="501" cy="35" r="0.8" fill="#fff9"/><circle cx="512" cy="65" r="0.8" fill="#fff9"/><circle cx="677" cy="58" r="0.8" fill="#fff9"/><circle cx="359" cy="72" r="1" fill="#fff9"/><circle cx="570" cy="58" r="0.8" fill="#fff9"/><circle cx="674" cy="28" r="0.8" fill="#fff9"/><circle cx="716" cy="21" r="1" fill="#fff9"/><circle cx="274" cy="61" r="0.8" fill="#fff9"/><circle cx="310" cy="64" r="1" fill="#fff9"/><circle cx="530" cy="64" r="1" fill="#fff9"/><circle cx="630" cy="75" r="0.8" fill="#fff9"/><circle cx="319" cy="26" r="0.8" fill="#fff9"/><circle cx="524" cy="46" r="1" fill="#fff9"/><circle cx="638" cy="9" r="0.8" fill="#fff9"/><circle cx="8" cy="24" r="1" fill="#fff9"/><circle cx="108" cy="7" r="1" fill="#fff9"/><circle cx="668" cy="6" r="0.8" fill="#fff9"/><circle cx="605" cy="29" r="1" fill="#fff9"/><circle cx="108" cy="66" r="0.45" fill="#fff9"/><circle cx="272" cy="31" r="0.45" fill="#fff9"/><circle cx="61" cy="54" r="1" fill="#fff9"/><circle cx="32" cy="7" r="0.8" fill="#fff9"/><circle cx="368" cy="22" r="0.45" fill="#fff9"/><circle cx="688" cy="3" r="0.45" fill="#fff9"/><circle cx="117" cy="8" r="0.45" fill="#fff9"/><circle cx="41" cy="2" r="0.8" fill="#fff9"/><circle cx="261" cy="16" r="0.45" fill="#fff9"/><circle cx="188" cy="66" r="1" fill="#fff9"/><circle cx="1" cy="49" r="1" fill="#fff9"/><circle cx="44" cy="31" r="0.45" fill="#fff9"/><circle cx="37" cy="0" r="0.8" fill="#fff9"/><circle cx="630" cy="80" r="1" fill="#fff9"/><circle cx="115" cy="36" r="0.8" fill="#fff9"/><circle cx="500" cy="3" r="0.8" fill="#fff9"/><circle cx="459" cy="70" r="1" fill="#fff9"/><circle cx="46" cy="33" r="0.8" fill="#fff9"/><circle cx="636" cy="19" r="0.8" fill="#fff9"/><circle cx="230" cy="11" r="1" fill="#fff9"/><circle cx="703" cy="40" r="0.45" fill="#fff9"/><circle cx="24" cy="57" r="0.45" fill="#fff9"/><circle cx="530" cy="74" r="0.8" fill="#fff9"/><circle cx="498" cy="65" r="0.8" fill="#fff9"/><circle cx="147" cy="43" r="0.8" fill="#fff9"/><circle cx="268" cy="77" r="0.8" fill="#fff9"/><circle cx="668" cy="2" r="1" fill="#fff9"/><circle cx="571" cy="17" r="1" fill="#fff9"/><circle cx="58" cy="32" r="0.45" fill="#fff9"/><circle cx="134" cy="20" r="0.45" fill="#fff9"/><circle cx="98" cy="58" r="1" fill="#fff9"/><circle cx="237" cy="65" r="1" fill="#fff9"/><circle cx="32" cy="31" r="0.45" fill="#fff9"/><circle cx="455" cy="9" r="0.8" fill="#fff9"/><circle cx="82" cy="75" r="0.45" fill="#fff9"/><circle cx="639" cy="79" r="1" fill="#fff9"/><circle cx="368" cy="32" r="1" fill="#fff9"/><circle cx="433" cy="35" r="1" fill="#fff9"/><circle cx="4" cy="19" r="0.45" fill="#fff9"/><circle cx="393" cy="52" r="0.45" fill="#fff9"/><circle cx="113" cy="65" r="1" fill="#fff9"/><circle cx="617" cy="86" r="103" fill="url(#halo12)"/><circle cx="617" cy="86" r="32" fill="#ffebbe"/><path fill="#ffdcc4" opacity=".65" d="M494 66h94l-22-3-10-5-12 2-10-2-14 5ZM617 88h97l-22-3-9-5-17 1-11 4Z"/><path fill="#995580" d="M0 120L400 99 464 80 520 111 568 81 620 124 669 103 720 79V235H0Z"/><path fill="#544477" d="M0 144L300 76 422 120 503 55 580 115 608 130 695 92 720 99V235H0Z"/><path fill="#d59ebf" d="M451 97L503 55 544 87 515 76 522 88 498 70 480 88 487 75Z"/><path fill="#36386a" d="M0 100L341 135 453 95 540 127 606 143 655 110 684 99 720 58V235H0Z"/><path fill="#172b4c" d="M0 110L333 66 471 142 571 168 720 112V235H0Z"/><use href="#pine12" transform="translate(380 105.1) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(386 106.7) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(392 110.7) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(398 93.6) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(404 112.3) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(410 116.4) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(416 101.5) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(422 109.0) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(428 108.8) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(434 114.8) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(440 108.8) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(446 108.7) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(452 125.0) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(458 111.4) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(464 123.2) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(470 135.6) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(476 122.7) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(482 117.1) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(488 117.8) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(494 128.8) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(500 121.9) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(506 130.5) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(512 137.2) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(518 151.1) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(524 128.5) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(530 152.3) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(536 147.8) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(542 141.3) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(548 136.9) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(554 155.1) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(560 142.3) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(566 152.4) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(572 158.4) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(578 154.1) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(584 137.2) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(590 133.9) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(596 132.4) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(602 150.0) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(608 133.1) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(614 135.7) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(620 122.7) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(626 127.9) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(632 141.8) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(638 139.4) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(644 130.2) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(650 117.4) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(656 128.6) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(662 119.6) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(668 127.4) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(674 118.8) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(680 108.0) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(686 121.0) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(692 113.8) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(698 97.8) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(704 112.3) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(710 113.8) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(716 99.0) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(722 104.5) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(728 101.1) scale(1.3 2)" fill="#142341"/><use href="#pine12" transform="translate(734 103.8) scale(1.3 2)" fill="#142341"/><path fill="#0f203a" d="M0 110L435 150 580 175 720 115V235H0Z"/><g fill="#0b1b37"><use href="#pine12" transform="translate(695 48) scale(2.2 3.5)"/><use href="#pine12" transform="translate(664 92) scale(1.6 2.6)"/></g><path d="M550 39q6 0 9 5 3-5 9-5m-30 10q4 0 6 3 2-3 6-3" fill="none" stroke="#282446" stroke-width="2"/></svg></div><div class="stamp12">'+date+'</div><h1>'+esc(profile.name||'Trainer')+'</h1><button class="profile12" data-go="trainer">'+(profile.level?'Level '+esc(profile.level)+' · ':'')+(profile.favourite?'Favourite · '+esc(profile.favourite):'Trainer profile')+' ›</button><div class="stats12">'+[['dust',budget.balance.toLocaleString('en-GB'),'Stardust'],['saved',saved.size,'Collected'],['hunt',targets.size,'Hunts']].map(([k,n,l])=>'<button data-go="'+k+'">'+icon12(k)+'<b>'+n+'</b><small>'+l+'</small></button>').join('')+'</div></section><div class="row12"><h2>Quick tools</h2><button id="edit12">'+icon12('about')+' Edit</button></div><div class="tools12">'+pins12.map(k=>'<button data-go="'+k+'">'+icon12(k)+tools12[k]+'</button>').join('')+'</div>'+reminder9();
}
const edit12=document.createElement('dialog');
edit12.setAttribute('aria-label','Customise dashboard');edit12.id='custom12';document.body.append(edit12);
document.addEventListener('click',e=>{
 if(!e.target.closest('#edit12'))return;
 let picks=pins12.slice();
 edit12.innerHTML='<h2>Quick tools</h2><p>Choose four shortcuts in the order you want them.</p><div class="pick12">'+Object.keys(tools12).map(k=>'<button data-pin="'+k+'">'+tools12[k]+' <b></b></button>').join('')+'</div><p role="status"></p><div class="chips"><button class="btn" data-cancel>Cancel</button><button class="btn primary" data-apply>Save layout</button></div>';
 const apply=edit12.querySelector('[data-apply]'),msg=edit12.querySelector('p[role]');
 function sync(){
 edit12.querySelectorAll('[data-pin]').forEach(b=>{let i=picks.indexOf(b.dataset.pin);b.setAttribute('aria-pressed',String(i>=0));b.querySelector('b').textContent=i<0?'':i+1;b.disabled=i<0&&picks.length===4});
 msg.textContent=picks.length===4?'Deselect a tool to replace it.':picks.length+' of 4 selected';apply.disabled=picks.length!==4
 }
 edit12.onclick=ev=>{let b=ev.target.closest('button');if(!b)return;
 if(b.dataset.pin){let k=b.dataset.pin;picks=picks.includes(k)?picks.filter(x=>x!==k):[...picks,k];sync()}
 if(b.hasAttribute('data-cancel'))edit12.close();
 if(b===apply&&picks.length===4){if(!set('dashboard12',picks)){msg.textContent='Unable to save this layout.';return}pins12=picks;edit12.close();render();$('#edit12')?.focus()}
 };
 sync();edit12.showModal()
});

const prevRender=render;
render=function(){
 if(extraPages[page]){main.innerHTML=extraPages[page]();status();if(page==='dust'){drawBudget();speciesList();if(!stats.length&&!loading)loadStats();if(!dexData&&!dexBusy)loadDex().then(speciesList)}}
 else{prevRender();
 if(page==='home'){
 main.querySelector('.intro').outerHTML=dashboard12()

 }
 if(page==='about')main.querySelector('.intro + .tile').insertAdjacentHTML('afterend',storage9(btn)+controls());
 if(page==='events')main.querySelector('.toolbar').insertAdjacentHTML('beforeend','<button class="btn" data-go="month">Month view</button>');
 }
};
const oldGo=go;
go=function(p){if(page!==p){main.classList.remove('arrive12');void main.offsetWidth;main.classList.add('arrive12')}oldGo(p);if((page==='hunt'&&!stats.length)||(page==='raids'&&!raidReady))loadStats()};
document.addEventListener('input',e=>{
 if(e.target.id==='hunter'){term=e.target.value;$('#matches').innerHTML=searchResults()}
 if(e.target.id==='checkcp')checkCP()
});
document.addEventListener('change',async e=>{
 const t=e.target,k=t.dataset.pref;
 if(t.id==='method')checkCP();
 if(t.id==='restore'){restore(t.files[0]);t.value=''}
 if(t.id==='styleChoice'){if(set('style',t.value)){theme=t.value;paint()}else t.value=theme}
 if(t.id==='christmas-theme')paint();
 if(t.id==='lead'){if(set('alerts',{...prefs,lead:Number(t.value)}))prefs.lead=Number(t.value);else t.value=prefs.lead}
 if(k){
 if(k==='system'&&t.checked){
 try{if(await Notification.requestPermission()!=='granted')throw Error()}catch{t.checked=false;toast('Device alerts unavailable. Try the installed app or use calendar reminders.')}
 }
 if(set('alerts',{...prefs,[k]:t.checked}))prefs[k]=t.checked;else t.checked=prefs[k]
 }
});
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b)return;
 const {do:k,day:d,watch,hunt:h}=b.dataset;
 if(d){day=d;render()}
 if(watch){
 const e=eventData.find(x=>x.key===watch),key=identity(e);
 const watched=alerts.some(a=>a.key===key)?alerts.filter(a=>a.key!==key):alerts.concat({key,name:eventName(e)});
 if(!set('watch',watched))return;alerts=watched;showEvent(watch);tick()
 }
 if(h){pinned=true;dialog.close();term=h.replace(/^Mega |^Shadow /,'').replace('Armored Mewtwo','Mewtwo (Armored)');selected=formKey(stats.find(p=>display(p)===term)||{});navigate('hunt')}
 if(!k)return;
 if(k.startsWith('unwatch')){const left=alerts.filter((_,i)=>i!==Number(k.slice(7)));if(set('watch',left)){alerts=left;render()};return}
 if(k.startsWith('pick')){pinned=true;selected=k.slice(4);term='';render();return}
 if(k.startsWith('dex')){showMon(Number(k.slice(3)));return}
 switch(k){
 case 'stats':loadStats(true);break;
 case 'target':const copy=new Set(targets);copy.has(selected)?copy.delete(selected):copy.add(selected);if(!set('targets',[...copy]))return;targets=copy;render();break;
 case 'live':case 'upcoming':raidFilter=k;render();break;
 case 'raidLink':dialog.close();raidFilter=phase(eventData.find(e=>e.key===openEventKey))==='upcoming'?'upcoming':'live';navigate('raids');break;
 case 'configure':dialog.close();navigate('about');break;
 case 'export':exportData();break;
 case 'import':$('#restore').click();break;
 case 'prevMonth':moveMonth(-1);break;
 case 'nextMonth':moveMonth(1);break;
 case 'savedOnly':onlySaved=!onlySaved;render();break;
 case 'today':day=dayKey(Date.now());render();break;
 case 'list':filter=onlySaved?'bookmarks':'all';category='all';navigate('events');break;
 }
});
const desktop=matchMedia('(min-width:1200px) and (hover:hover) and (pointer:fine)');
function desktopLayout(){
 const enabled=desktop.matches;
 document.documentElement.classList.toggle('wide',enabled);
 main.dataset.screen=page;
 const section=main.querySelector('.hunt'),wrap=main.querySelector('.huntColumns');
 if(!enabled){
  if(wrap)wrap.replaceWith(...wrap.children)
  main.querySelectorAll('.pan').forEach(b=>b.remove())
  return
 }
 if(section&&!wrap){
  const box=document.createElement('div'),cp=section.nextElementSibling,checker=cp.nextElementSibling;
  box.className='huntColumns';section.before(box);box.append(section,cp,checker)
 }
 main.querySelectorAll('.liveList,.huntStrip').forEach(list=>{
  const head=list.parentElement.querySelector('.sectionhead');
  if(!head)return;
  let pan=head.querySelector('.pan');
  if(!pan){
   pan=document.createElement('div');pan.className='pan';
   pan.innerHTML='<button aria-label="Previous cards">←</button><button aria-label="Next cards">→</button>';head.append(pan);
   const buttons=[...pan.children];
   buttons.forEach((b,i)=>b.onclick=()=>list.scrollBy({left:(i?1:-1)*(list.firstElementChild.offsetWidth+14),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'}));
   pan.refresh=()=>{let max=list.scrollWidth-list.clientWidth;pan.hidden=max<2;pan.style.display=pan.hidden?'none':'';buttons[0].disabled=list.scrollLeft<2;buttons[1].disabled=list.scrollLeft>=max-2};
   list.addEventListener('scroll',pan.refresh)
  }
  pan.refresh()
 })
}
const renderContent=render;
render=function(){renderContent();if(['more','about'].includes(page))main.insertAdjacentHTML('beforeend',bug12);desktopLayout()};
window.addEventListener('resize',desktopLayout);desktop.addEventListener('change',desktopLayout);
function syncModal(){
 if(!dialog.open||!openEventKey)return;
 const e=eventData?.find(x=>x.key===openEventKey);
 if(e){body.innerHTML=detailedBody(e);fillCP(e)}
}
function recover(force){
 if(page==='hunt'||page==='raids'||page==='dust'){
 if(statError||stale||!stats.length||Date.now()-statTime>=86400000)loadStats(force)
 }
}
window.trainerApp={paint,newsAlert,tick,speciesList,updateLive,syncModal,recover};
setInterval(()=>{if(!document.hidden)tick()},15000);
})();
let phaseStamp='',lastRefresh=Date.now();
function updateClocks(){
 if(document.hidden)return;
 document.querySelectorAll('[data-count]').forEach(el=>{
 const card=el.closest('.event7');
 if(card){
 const end=+el.dataset.count,soon=end-Date.now()<=3600000;
 if(soon!==card.classList.contains('ending')){card.classList.toggle('ending',soon);card.querySelector('.soon7').textContent=soon?' · Ending soon':''}
 const value=progress7(+card.dataset.start,end)+'%';
 if(card.style.getPropertyValue('--done')!==value)card.style.setProperty('--done',value)
 }
 const prefix=el.textContent.startsWith('Ends in')?'Ends in ':'Starts in ';
 const text=prefix+countdown(Number(el.dataset.count));if(el.textContent!==text)el.textContent=text
 });
 const stamp=(eventData||[]).map(phase).join();
 if(stamp!==phaseStamp){
  const changed=!!phaseStamp;phaseStamp=stamp;
  if(changed){trainerApp.updateLive();paintFeeds();trainerApp.syncModal()}
 }
}
function resume(force=false){
 if(document.hidden)return;
 status();updateClocks();trainerApp.tick();
 if(!navigator.onLine)return;
 if(force||Date.now()-lastRefresh>=1800000){
  lastRefresh=Date.now();loadEvents(force);
  if(['saved','dex'].includes(page)&&(dexError||!dexData))loadDex(true);
  trainerApp.recover(force)
 }
}
setInterval(updateClocks,1000);
setInterval(()=>resume(),60000);
document.addEventListener('visibilitychange',()=>resume(failures.size>0));
window.addEventListener('online',()=>resume(true));
window.addEventListener('offline',()=>{status();trainerApp.updateLive()});
setTimeout(()=>$('#splash')?.remove(),700);applyChristmasTheme(christmasTheme);trainerApp.paint();go(current7());loadEvents();if(!inline7&&(location.protocol==='https:'||location.hostname==='localhost')){if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})}
