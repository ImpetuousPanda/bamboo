/* Site languages. The page is written in English; this swaps the text on screen for the visitor's language.
   A pack (i18n/<lang>.js) sets window.I18NP = {n: names, p: phrases, d: long texts}. In p, "#" stands for a number and "{}" for a name;
   the translation takes them in the same order, or by position with {1} {2}. Text without a translation stays in English.
   Names and texts stay English in the data and in data-* attributes, because the page uses them as keys. */
(()=>{
const L=window.BLANG||'en',P=window.I18NP||{n:{},p:{},d:{}},LANGS={en:'English',ja:'日本語',ko:'한국어',vi:'Tiếng Việt',es:'Español',fr:'Français',pt:'Português',de:'Deutsch',tr:'Türkçe'};
const I=window.I18N={lang:L,on:L!=='en',data:D=>D,t:s=>s,alias:s=>s,wd:()=>[...'MTWTFSS'],raw:e=>e?e.textContent.trim():undefined,q:L==='en'?'':'&lang='+L,eo:'',miss:new Set()};
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);return localStorage.getItem(k)===v}catch(e){return null}};
const set=l=>{const u=new URL(location.href);u.searchParams.delete('lang');try{sessionStorage.removeItem('bamboo.lang')}catch(e){}
  if(!LS('bamboo.lang',l))u.searchParams.set('lang',l);history.replaceState(null,'',u.href);location.reload()};
/* the bar that offers the visitor's language: on a first visit when the browser prefers one of ours, and when Chrome starts translating the page
   (it puts the class translated-ltr or translated-rtl on <html>, and its target language in lang) */
const BAR={ja:['Bambooは日本語で利用できます。','日本語に切り替える','閉じる'],ko:['Bamboo를 한국어로 볼 수 있습니다.','한국어로 보기','닫기'],vi:['Bamboo có bản tiếng Việt.','Chuyển sang tiếng Việt','Đóng'],
  es:['Bamboo está disponible en español.','Cambiar a español','Cerrar'],fr:['Bamboo est disponible en français.','Passer en français','Fermer'],pt:['O Bamboo está disponível em português.','Mudar para português','Fechar'],de:['Bamboo gibt es auch auf Deutsch.','Auf Deutsch umstellen','Schließen'],
  tr:['Bamboo Türkçe olarak da kullanılabilir.','Türkçeye geç','Kapat']};
const base=l=>String(l||'').toLowerCase().split('-')[0];
const bar=(l,why)=>{if(!BAR[l]||l===L||LS('bamboo.langbar.'+why))return;const o=document.getElementById('lgbar');if(o)o.remove();const [t,go,x]=BAR[l],b=document.createElement('div');b.id='lgbar';b.className='notranslate';b.lang=l;b.translate=false;b.dataset.noi18n='';
  b.setAttribute('role','region');b.setAttribute('aria-label',LANGS[l]);b.innerHTML=`<span>${t}</span><button type="button" class="lgb-go">${go}</button><button type="button" class="lgb-x" aria-label="${x}" title="${x}">×</button>`;
  b.querySelector('.lgb-go').onclick=()=>set(l);b.querySelector('.lgb-x').onclick=()=>{LS('bamboo.langbar.'+why,'1');b.remove()};document.body.appendChild(b)};
const menu=()=>{const h=document.getElementById('lgs');if(!h)return;h.innerHTML=`<button type="button" class="lgs-b notranslate" translate="no" aria-haspopup="true" aria-expanded="false" aria-label="Language: ${LANGS[L]}" title="Language"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z"/></svg><b>${L.toUpperCase()}</b></button><div class="lgs-m notranslate" translate="no" hidden>${Object.keys(LANGS).map(l=>`<button type="button" lang="${l}" data-l="${l}"${l===L?' aria-current="true"':''}>${LANGS[l]}</button>`).join('')}</div>`;
  const b=h.querySelector('.lgs-b'),m=h.querySelector('.lgs-m'),op=o=>{m.hidden=!o;b.setAttribute('aria-expanded',o);if(o){const r=b.getBoundingClientRect();m.style.top=(r.bottom+m.offsetHeight+14>innerHeight?r.top-m.offsetHeight-8:r.bottom+6)+'px';m.style.left=Math.max(8,Math.min(r.right-m.offsetWidth,innerWidth-m.offsetWidth-8))+'px'}};
  b.onclick=e=>{e.stopPropagation();op(m.hidden)};m.onclick=e=>{const l=e.target.dataset.l;if(l&&l!==L)set(l);else op(false)};
  document.addEventListener('click',e=>{if(!h.contains(e.target))op(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden){op(false);b.focus()}});addEventListener('scroll',()=>op(false),{passive:true});
  /* desktop: beside the Feedback pill (i18n.css, .lgfl); phones: in the header */
  const w=matchMedia('(min-width:760px) and (min-height:521px),(min-width:1001px)'),home=document.createComment('lgs');h.before(home);
  const place=()=>{op(false);h.classList.toggle('lgfl',w.matches);if(w.matches)document.body.append(h);else home.after(h)};place();w.addEventListener('change',place)};
/* header tabs that don't fit get tighter (classes lgf1 to lgf5) */
const fit=()=>{const b=document.querySelector('.brand'),h=b&&b.querySelector('header.top');if(!h||!document.getElementById('lgs'))return;for(let i=1;i<6;i++)b.classList.remove('lgf'+i);if(innerWidth<961)return;
  const bad=()=>{const r=[...b.querySelectorAll('header.top a,.lgs,.mwn')].map(e=>e.getBoundingClientRect()).filter(x=>x.width).sort((x,y)=>x.left-y.left);const c=b.querySelector('.calb'),q=c&&c.getBoundingClientRect(),l=q&&r[r.findIndex(x=>x.left===q.left)-1];return l&&q.width&&l.right>q.left-16||r.some((x,i)=>i&&(r[i-1].right>x.left+.5))||r.some(x=>x.top>r[0].bottom+8)};
  for(let i=1;i<6&&bad();i++)b.classList.add('lgf'+i)};
const start=()=>{menu();fit();addEventListener('resize',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);addEventListener('load',()=>setTimeout(fit,60));if(/[?&]embed=1/.test(location.search))return;
  const chk=()=>{if(/\btranslated-(ltr|rtl)\b/.test(document.documentElement.className)){const t=base(document.documentElement.lang);bar(BAR[t]&&t!==L?t:base((navigator.languages||[])[0]),'tr');return true}};
  new MutationObserver(chk).observe(document.documentElement,{attributes:true,attributeFilter:['class','lang']});
  if(!chk()&&!I.on&&!LS('bamboo.lang'))bar(base((navigator.languages||[navigator.language])[0]),'pref')};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',start):start();
if(!I.on)return;
document.documentElement.lang=L;
/* parts that stay as they are: the top menu tabs (NAV: desktop tabs, phone icon bar and its page title; David, 23 Dec 2026), his own writing (When to play, tips), comp names, credits, Riot's legal line */
const NAV='.brand .ban,.brand .side4>a,.brand .uib,.brand .calb,.ladm,.calm,.prl,.prt',SKIP=NAV+',.cll dt,script,style,noscript,[data-noi18n],.xgp,.qvw,.xnote,.nmw>.nm,.lp-tx>b,.dyk .t,.tpx,.dx-tip span+span,.wm,.sf-legal';
const low=s=>s.toLowerCase().replace(/[’]/g,"'"),NL={},PL={},RX=[],cache=new Map();
for(const k in P.n)NL[low(k)]=P.n[k];
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
for(const k in P.p){if(/#|\{\}/.test(k)&&/\{\}/.test(k))RX.push([new RegExp('^'+esc(k).replace(/\\\{\\\}/g,'(.+?)').replace(/##?/g,m=>(m[1]||'')+'(\\d[\\d,.]*)')+'$','i'),P.p[k],k.replace(/[^A-Za-z]/g,'').length<10]);else PL[low(k)]=P.p[k]}
const NUM=/\d[\d,.]*\d|\d/g;
const fill=(t,a)=>{let i=0;return t.replace(/\{(\d)\}|\{\}|##?(?!\{)/g,(m,d)=>d?a[d-1]:(m==='##'?'#':'')+a[i++])};
/* a name put into a phrase: short phrases ("{} on {}") only take names and labels the script knows */
const COMP=new Set("EUW|NA|VN|KR|EMEA|AMER|APAC|CN|Vegas Open|Tactician's Crown|4v4 Superbrawl|Trials|Trials #1|Trials #2|Trials #3".split('|')),known=x=>COMP.has(x)||one(x)!=null;
const one=s=>{const k=low(s);if(PL[k]!=null)return PL[k];if(NL[k]!=null)return NL[k];if(P.d[s]!=null)return P.d[s];if(CC[k])return CC[k];
  const dt=dates(s);if(dt!==s&&!WORD.test(s.replace(RRX,'').replace(DRX,'').replace(/ (Week|Day) \d+/g,'')))return dt;
  const a=s.match(NUM);if(a){const g=k.replace(NUM,'#');if(PL[g]!=null)return fill(PL[g],a)}
  for(const [r,t,strict] of RX){const m=s.match(r);if(m&&m.slice(1).every(x=>/^\d[\d,.]*$/.test(x)||x.split(', ').every(known)||!strict&&x.split(' ').length<6))return fill(t,m.slice(1).map(x=>/^\d[\d,.]*$/.test(x)?x:(one(x)||x.split(', ').map(y=>one(y)||y).join(', '))))}
  return null};
const WORD=/[A-Za-z]{2}/;
/* dates and countries come from the browser */
const MO='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),WD='Sun Mon Tue Wed Thu Fri Sat'.split(' '),LC=L==='pt'?'pt-BR':L,fmt=(o,...d)=>new Intl.DateTimeFormat(LC,o).format(new Date(...d));
const DRX=new RegExp(`(?:\\b(${WD.join('|')}),? )?\\b(?:(\\d{1,2}) (${MO.join('|')})|(${MO.join('|')}) (\\d{1,2}))\\b(?: (20\\d\\d))?`,'g');
const RRX=new RegExp(`\\b(\\d{1,2})[–-](\\d{1,2}) (${MO.join('|')})\\b`,'g');
const dates=s=>s.replace(RRX,(_,a,b,m)=>new Intl.DateTimeFormat(LC,{day:'numeric',month:'short'}).formatRange(new Date(2027,MO.indexOf(m),+a),new Date(2027,MO.indexOf(m),+b))).replace(DRX,(_,w,d,m,m2,d2,y)=>{const i=MO.indexOf(m||m2),t=y?fmt({day:'numeric',month:'short',year:'numeric'},+y,i,+(d||d2)):fmt({day:'numeric',month:'short'},2027,i,+(d||d2)),k=w&&fmt({weekday:'short'},2026,1,1+WD.indexOf(w));return !w?t:L==='ja'||L==='ko'?`${t}(${k})`:`${k} ${t}`});
I.wd=()=>[1,2,3,4,5,6,7].map(d=>fmt({weekday:'narrow'},2026,1,1+d));
const CC={};try{const e=new Intl.DisplayNames('en',{type:'region'}),l=new Intl.DisplayNames(LC,{type:'region'});for(let a=65;a<91;a++)for(let b=65;b<91;b++){const c=String.fromCharCode(a,b),n=e.of(c);if(n&&n!==c)CC[n.toLowerCase()]=l.of(c)}CC.turkey=l.of('TR');CC['hong kong']=l.of('HK').replace(/[（(].*/,'').trim()}catch(e){}
const tr=s=>{if(cache.has(s))return cache.get(s);let r=one(s);
  if(r==null&&s.includes('|'))r=s.split('|').map(x=>tr(x)||x).join('|');
  if(r==null)for(const sep of [' · ',' + ',', ',': '])if(s.includes(sep)){const q=s.split(sep).map(x=>WORD.test(x)?one(x.trim())??(sep===' · '?tr(x.trim()):null):x);if(q.some(x=>x!=null)&&(sep===' · '||q.every(x=>x!=null))){r=q.map((x,i)=>x==null?s.split(sep)[i]:x).join(sep);break}}
  if(r==null){const m=s.match(/^([^A-Za-z{#]*)(.*?)([^A-Za-z]*)$/);if(m&&(m[1]||m[3])&&m[2]){const x=one(m[2]);if(x!=null)r=m[1]+x+m[3]}}
  if(r==null){const m=s.match(/^([^:]{2,60}:) (.+)$/),x=m&&one(m[1]);if(x!=null){const y=tr(m[2]);if(y!=null||!WORD.test(m[2].replace(/\b(AP|AD|XP)\b/g,'')))r=x+(L==='ja'?'':' ')+(y||m[2])}}
  if(r==null&&window.I18NLOG)I.miss.add(s);cache.set(s,r);return r};
I.t=s=>tr(s)||s;I.eo=`<span class="eo" data-noi18n>${I.t('English only')}</span>`;
/* search boxes: a local name typed by the visitor finds the English one. alias(english) = "english local" */
const bare=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').replace(/ı/g,'i').replace(/ß/g,'ss').normalize('NFC');   // typed without accents works too
I.alias=s=>P.n[s]?[s,P.n[s],bare(P.n[s]),...(L==='tr'?[P.n[s].toLocaleLowerCase('tr')]:[])].join(' '):s;
const doneT=new WeakMap(),src=new WeakMap();
/* the English text of an element, for code that looks something up by the text on screen */
I.raw=e=>{if(!e)return;let o='';const g=x=>{o+=src.has(x)&&doneT.get(x)===x.data?src.get(x):x.data};if(e.nodeType===3)g(e);else{const w=document.createTreeWalker(e,4);while(w.nextNode())g(w.currentNode)}return o.trim()};
const node=x=>{const s=x.data;if(doneT.get(x)===s||!WORD.test(s))return;const p=x.parentElement;if(!p||p.closest(SKIP))return;
  const t=s.replace(/\s+/g,' ').trim(),r=p.closest('.lp-fl')&&PL['play:'+low(t)]||(t==="Tactician's Crown"&&p.closest('#v-cal')?t:tr(t));   // Flex on the tier list filter is a play style, elsewhere a swap-in unit
  if(L==='tr'&&p.childNodes.length===1&&(!p.lang||p.dataset.en)){if(r==null||r===t){p.lang='en';p.dataset.en=1}else if(p.dataset.en){p.removeAttribute('lang');delete p.dataset.en}}   // Turkish capitals (i → İ) only for Turkish words
  if(r!=null&&r!==t){src.set(x,s);x.data=s.match(/^\s*/)[0]+r+s.match(/\s*$/)[0]}doneT.set(x,x.data)};
const AT=['placeholder','title','aria-label'],doneA=new WeakMap();
const attrs=e=>{for(const a of AT){const v=e.getAttribute(a);if(!v||!WORD.test(v))continue;const d=doneA.get(e)||{};if(d[a]===v)continue;if(!e.closest(SKIP)){const r=tr(v.replace(/\s+/g,' ').trim());if(r!=null)e.setAttribute(a,r)}d[a]=e.getAttribute(a);doneA.set(e,d)}};
const walk=r=>{if(r.nodeType===3)return node(r);if(r.nodeType!==1)return;const w=document.createTreeWalker(r,5);let n=r;const a=[];do a.push(n);while(n=w.nextNode());for(const x of a)x.nodeType===3?node(x):attrs(x)};
new MutationObserver(l=>{for(const m of l){if(m.type==='characterData')node(m.target);else if(m.type==='attributes')attrs(m.target);else m.addedNodes.forEach(walk)}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});
walk(document.documentElement);
/* words that the style sheets put on the page (content: "NEW") */
const css=rs=>{for(const r of rs){if(r.cssRules&&r.cssRules.length)css(r.cssRules);const m=r.style&&/^"(\W*)([A-Za-z][^"]*?)(\s*)"$/.exec(r.style.content);if(m){const t=PL[low(m[2])];if(t)r.style.setProperty('content',JSON.stringify(m[1]+t+m[3]),r.style.getPropertyPriority('content'))}}};
document.addEventListener('DOMContentLoaded',()=>{for(const s of document.styleSheets)try{css(s.cssRules)}catch(e){}});
/* long texts are swapped in the page data before anything is drawn */
I.data=D=>{const go=o=>{if(Array.isArray(o)||o&&typeof o==='object')for(const k in o){const v=o[k];if(typeof v==='string'){if(v.length>11&&P.d[v]!=null)o[k]=P.d[v]}else go(v)}};
  for(const c of D.comps||[])COMP.add(c.n);
  for(const k of ['dex','ii','ti','artp','augDesc','patch','patches','loot','cl'])if(D[k])go(D[k]);return D};
/* dates in the visitor's language */
const dl=Date.prototype.toLocaleDateString;Date.prototype.toLocaleDateString=function(a,o){return dl.call(this,LC,o)};
const ds=Date.prototype.toLocaleString;Date.prototype.toLocaleString=function(a,o){return ds.call(this,LC,o)};
})();
