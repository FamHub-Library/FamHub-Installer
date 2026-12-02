import {tools,en} from './content.js';
import {REPOSITORY, RELEASES_URL, publishedReleases, installerFor} from './releases.mjs';
const pt={learn:'Explorar ferramenta',notesOriginal:'Notas fornecidas no idioma original da publicação.',ready:'Instalador disponível',checking:'Consultando a versão mais recente…'};
document.querySelectorAll('[data-i18n]').forEach(el=>{pt[el.dataset.i18n]=el.innerHTML;});
document.querySelectorAll('[data-alt]').forEach(el=>{pt[el.dataset.alt]=el.alt;});
document.querySelectorAll('[data-aria]').forEach(el=>{pt[el.dataset.aria]=el.getAttribute('aria-label');});
let language='pt', filter='all', selected=null, releaseHistory=[], latest=null, downloadReady=false;
const dict=()=>language==='en'?en:pt;
const grid=document.querySelector('#tool-grid');
const dialog=document.querySelector('#tool-dialog');
function node(tag,text,className){const el=document.createElement(tag);if(text)el.textContent=text;if(className)el.className=className;return el;}
function renderTools(){
  grid.replaceChildren();
  tools.filter(t=>filter==='all'||t.category===filter).forEach(tool=>{
    const copy=tool[language],article=node('article',null,'tool-card'),visual=node('div',null,'tool-visual');
    const image=node('img');image.src=`assets/slide-${tool.slide}.jpg`;image.alt='';image.loading='lazy';image.width=900;image.height=1200;
    const iconWrap=node('span',null,'tool-icon'),icon=node('img');icon.src=`assets/${tool.id}.png`;icon.alt='';icon.width=34;icon.height=34;iconWrap.append(icon);visual.append(image,iconWrap);
    const body=node('div',null,'tool-body');body.append(node('span',dict()[tool.category],'eyebrow'),node('h3',tool.id),node('p',copy.description));
    const button=node('button',dict().learn);button.type='button';button.setAttribute('aria-label',`${dict().learn}: ${tool.id}`);button.addEventListener('click',()=>openTool(tool.id));body.append(button);article.append(visual,body);grid.append(article);
  });
}
function updateDialog(){const tool=tools.find(t=>t.id===selected);if(!tool)return;const copy=tool[language];document.querySelector('#dialog-title').textContent=tool.id;document.querySelector('#dialog-category').textContent=dict()[tool.category];document.querySelector('#dialog-description').textContent=copy.description;document.querySelector('#dialog-note').textContent=copy.note;document.querySelector('#dialog-details').replaceChildren(...copy.details.map(x=>node('li',x)));const img=document.querySelector('#dialog-image');img.src=`assets/slide-${tool.slide}.jpg`;img.alt=`FamHub — ${tool.id}`;}
function openTool(id){selected=id;updateDialog();dialog.showModal();document.body.classList.add('modal-open');}
document.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>document.body.classList.remove('modal-open'));
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
document.querySelector('#dialog-download').addEventListener('click',()=>dialog.close());
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));renderTools();}));
function renderReleases(){
  if(!releaseHistory.length)return;
  const list=document.querySelector('#release-list');list.replaceChildren();
  releaseHistory.slice(0,4).forEach(r=>{
    const article=node('article',null,'release'),body=node('div'),link=node('a',dict().releaseNotes);link.href=r.html_url;
    body.append(node('h3',r.name||r.tag_name));
    const date=new Date(r.published_at);if(!Number.isNaN(date.getTime())){const time=node('time',new Intl.DateTimeFormat(language==='en'?'en-US':'pt-BR',{dateStyle:'long'}).format(date));time.dateTime=date.toISOString();body.append(time);}
    body.append(node('p',dict().notesOriginal));article.append(node('span',r.tag_name,'release-tag'),body,link);list.append(article);
  });
}
function renderDownload(){const asset=installerFor(latest);const link=document.querySelector('.download-link');link.href=asset?asset.browser_download_url:`${RELEASES_URL}/latest`;document.querySelector('#download-status').textContent=asset?`${dict().ready}: ${asset.name} · ${(asset.size/1048576).toFixed(1)} MB`:dict().downloadFallback;}
function setLanguage(value){
  language=value==='en'?'en':'pt';document.documentElement.lang=language==='en'?'en':'pt-BR';
  document.querySelectorAll('[data-i18n]').forEach(el=>{const text=dict()[el.dataset.i18n];if(text!==undefined)el.innerHTML=text;});
  document.querySelectorAll('[data-alt]').forEach(el=>el.alt=dict()[el.dataset.alt]);document.querySelectorAll('[data-aria]').forEach(el=>el.setAttribute('aria-label',dict()[el.dataset.aria]));
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===language)));
  document.querySelector('nav').setAttribute('aria-label',language==='en'?'Main navigation':'Principal');
  document.title=language==='en'?'FamHub — Fewer clicks. More architecture.':'FamHub — Menos cliques. Mais arquitetura.';
  document.querySelector('meta[name="description"]').content=language==='en'?'FamHub: fewer clicks, more architecture. Free modeling, documentation and BIM family tools for Revit.':'FamHub: menos cliques, mais arquitetura. Ferramentas gratuitas para modelagem, documentação e famílias BIM no Revit.';
  try{localStorage.setItem('famhub-language',language);}catch{}
  renderTools();renderReleases();if(downloadReady)renderDownload();if(dialog.open)updateDialog();
}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{const url=new URL(location.href);url.searchParams.set('lang',b.dataset.lang);history.replaceState(null,'',url);setLanguage(b.dataset.lang);}));
let preferred=new URL(location.href).searchParams.get('lang');if(!preferred){try{preferred=localStorage.getItem('famhub-language');}catch{}}setLanguage(preferred||'pt');
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){document.body.classList.add('motion-ready');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:0.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));}
async function getJson(path){const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),8000);try{const response=await fetch(`https://api.github.com/repos/${REPOSITORY}/${path}`,{signal:controller.signal,headers:{Accept:'application/vnd.github+json'},credentials:'omit'});if(!response.ok)throw new Error('GitHub unavailable');return await response.json();}finally{clearTimeout(timeout);}}
// No credentials, private repository access or plugin update settings are involved.
const results=await Promise.allSettled([getJson('releases/latest'),getJson('releases?per_page=10')]);
if(results[0].status==='fulfilled')latest=results[0].value;
if(results[1].status==='fulfilled')releaseHistory=publishedReleases(results[1].value);
downloadReady=true;renderDownload();renderReleases();
