// enquanto não houver loja.jpg, mostra a composição de produtos
const foto=document.querySelector('.reel img'),teste=new Image();teste.onerror=()=>{foto.src='hero-obra.webp';foto.alt='Materiais de construção'};teste.src='loja.jpg';
// mapa na mesma grade do contato
const mapa=document.querySelector('#mapa');if(mapa)document.querySelector('.contato-grid').append(mapa);
// sem o arquivo de vídeo, esconde o player
const vid=document.querySelector('#video-como'),semVideo=()=>vid.closest('section').classList.add('sem-video');
if(vid){vid.querySelector('source').addEventListener('error',semVideo);if(vid.networkState===3)semVideo()}
// lista de cotação
let cot={};try{cot=JSON.parse(localStorage.getItem('cotacao'))||{}}catch{}
document.body.insertAdjacentHTML('beforeend','<button id="lista-btn" type="button"></button><dialog id="cot" aria-label="Lista de cotação"><h3>Sua lista de cotação</h3><ul></ul><p><a class="btn btn-lima" target="_blank" rel="noopener">Enviar pelo WhatsApp</a> <button type="button" class="btn" data-fechar>Fechar</button></p></dialog>');
const bt=document.querySelector('#lista-btn'),dl=document.querySelector('#cot'),env=dl.querySelector('a');
function pintar(){const it=Object.entries(cot);bt.textContent='🧾 Minha lista ('+it.reduce((a,[,q])=>a+q,0)+')';
dl.querySelector('ul').replaceChildren(...(it.length?it:[['Lista vazia. Adicione produtos do catálogo.',0]]).map(([n,q])=>{const li=document.createElement('li'),s=document.createElement('span');s.textContent=q?q+'× '+n:n;li.append(s);if(q)for(const[r,d]of[['−',-1],['+',1]]){const b=document.createElement('button');b.type='button';b.textContent=r;b.ariaLabel=(d>0?'Mais ':'Menos ')+n;b.onclick=()=>mudar(n,d);li.append(b)}return li}));
env.hidden=!it.length;env.href='https://wa.me/'+LOJA.whatsapp+'?text='+encodeURIComponent('Olá! Quero cotar:\n'+it.map(([n,q])=>q+'× '+n).join('\n'))}
function mudar(n,d){cot[n]=(cot[n]||0)+d;if(cot[n]<1)delete cot[n];try{localStorage.setItem('cotacao',JSON.stringify(cot))}catch{}pintar()}
bt.onclick=()=>dl.showModal();dl.querySelector('[data-fechar]').onclick=()=>dl.close();
function botoes(){document.querySelectorAll('#lista .card').forEach(c=>{if(c.querySelector('.add'))return;const n=c.querySelector('h3').textContent,b=document.createElement('button');b.type='button';b.className='btn add';b.textContent='+ Adicionar à lista';b.onclick=()=>{mudar(n,1);bt.classList.remove('pula');void bt.offsetWidth;bt.classList.add('pula')};c.append(b)})}
new MutationObserver(botoes).observe(document.querySelector('#lista'),{childList:true});botoes();pintar();
// cartões inclinam com o mouse
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)document.addEventListener('pointermove',e=>{const c=e.target.closest('.card,.casos button,.serv li');document.querySelectorAll('[data-t]').forEach(x=>{if(x!==c){x.style.transform='';delete x.dataset.t}});if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.dataset.t=1;c.style.transform=`perspective(700px) rotateX(${-y*7}deg) rotateY(${x*7}deg) translateY(-4px)`});
// vitrine de fotos, títulos revelados, foto voando para a lista e parallax no topo
const parado=matchMedia('(prefers-reduced-motion:reduce)').matches;
const tiras=Object.entries(FOTOS).filter(([,f])=>f).map(([n,f])=>`<button type="button" data-n="${n}" aria-label="Ver ${n}"><img src="${f}" alt=""></button>`).join('');
document.querySelector('.marcas').insertAdjacentHTML('afterend',`<div class="vitrine"><div>${tiras+tiras}</div></div>`);
document.querySelector('.vitrine').onclick=e=>{const b=e.target.closest('button');if(!b)return;const q=document.querySelector('#busca');document.querySelector('#cat').value='';q.value=b.dataset.n;q.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#produtos').scrollIntoView()};
if(!parado){const rev=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('oculto');rev.unobserve(e.target)}}));
// observa o pai, porque o título recortado não conta como visível
const pais=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll('h2').forEach(h=>h.classList.remove('oculto'));pais.unobserve(e.target)}}),{rootMargin:'0px 0px -15% 0px'});
document.querySelectorAll('main h2').forEach(h=>{h.classList.add('oculto');pais.observe(h.parentElement)});
document.addEventListener('click',e=>{const img=e.target.closest('.add')?.closest('.card').querySelector('img');if(!img)return;const a=img.getBoundingClientRect(),b=bt.getBoundingClientRect(),v=img.cloneNode();v.className='voo';Object.assign(v.style,{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px'});document.body.append(v);v.animate([{},{left:b.left+20+'px',top:b.top+'px',width:'40px',height:'40px',rotate:'360deg'}],{duration:750,easing:'cubic-bezier(.5,-.3,.6,1)'}).onfinish=()=>v.remove()},true);
const arco=document.querySelector('.hero .reel');addEventListener('scroll',()=>{if(scrollY<innerHeight)arco.style.translate=`0 ${scrollY*0}px`},{passive:true})}
// hero: reel de fotos, título por palavras, muro subindo e números contando
(()=>{const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,hero=document.querySelector('.hero'),reel=hero.querySelector('.reel');
[['porcelanato.jpg','Porcelanato'],['etapa-pintura.webp','Tintas'],['etapa-parede.webp','Cimento e areia']].forEach(([s,a])=>reel.insertAdjacentHTML('beforeend',`<i><img src="${s}" alt="${a}"></i>`));
const fotos=[...reel.children];let n=0,timer;
reel.insertAdjacentHTML('afterend','<div class="pontos">'+fotos.map((_,k)=>`<button type="button" aria-label="Foto ${k+1}"></button>`).join('')+'</div>');
const pontos=[...reel.nextElementSibling.children];
const ver=k=>{fotos.forEach((f,j)=>f.classList.toggle('sai',j===n&&k!==n));n=k;fotos.forEach((f,j)=>f.classList.toggle('v',j===k));pontos.forEach((p,j)=>p.classList.toggle('v',j===k))};
const roda=()=>{clearInterval(timer);if(!calmo)timer=setInterval(()=>ver((n+1)%fotos.length),3500)};
pontos.forEach((p,k)=>p.onclick=()=>{ver(k);roda()});ver(0);roda();
let i=0;const h1=hero.querySelector('h1');
[h1,...h1.querySelectorAll('*')].flatMap(e=>[...e.childNodes]).filter(t=>t.nodeType===3&&t.textContent.trim()).forEach(t=>t.replaceWith(...t.textContent.split(/(\s+)/).map(w=>{if(!w.trim())return w;const s=document.createElement('span');s.className='p';s.style.setProperty('--i',i++);s.textContent=w;return s})));
hero.insertAdjacentHTML('beforeend','<div class="muro" aria-hidden="true">'+Array.from({length:24},(_,k)=>`<span style="animation-delay:${.5+k*.05}s"></span>`).join('')+'</div>');
if(!calmo)hero.querySelectorAll('.hero-provas b').forEach(b=>{const fim=parseInt(b.textContent);if(!fim)return;let t0;const passo=t=>{t0??=t;const k=Math.min((t-t0)/1400,1);b.textContent=Math.round(fim*k);if(k<1)requestAnimationFrame(passo)};requestAnimationFrame(passo)})})();
