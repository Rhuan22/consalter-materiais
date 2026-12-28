const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,$$=s=>[...document.querySelectorAll(s)];
const paginaAtual=location.pathname.split('/').pop()||'index.html';
const abrir=id=>{const destino=$('#calc')&&$('#app');
  if(typeof st!=='undefined'&&destino){st.id=id;medidas();$('#calc').scrollIntoView({behavior:calmo?'auto':'smooth'});return}
  location.href='calculadora.html#'+encodeURIComponent(id)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)abrir(b.dataset.go)});
/* Link atual da navbar conforme a página aberta */
$$('.nav-link[data-nav]').forEach(a=>{const m={'home':'index.html','calc':'calculadora.html','cat':'catalogo.html','sobre':'sobre.html','faq':'faq.html'}[a.dataset.nav];if(m===paginaAtual)a.classList.add('ativo')});
/* Deep link da calculadora: calculadora.html#parede já abre o tipo de obra */
if(paginaAtual==='calculadora.html'&&location.hash&&typeof st!=='undefined'){const id=decodeURIComponent(location.hash.slice(1));if(S&&S[id]&&id!=='custom'){st.id=id;medidas()}}

// Topbar com mensagens rotativas
const msgsTop=['Calcule os materiais da sua obra em minutos','Quanto cimento sua laje precisa? Veja agora','Orçamento pelo WhatsApp, sem compromisso','Materiais das melhores marcas, com preço médio'];
let mi=0;const topTxt=$('#topbar-txt');
if(topTxt&&!calmo)setInterval(()=>{topTxt.classList.add('troca');setTimeout(()=>{mi=(mi+1)%msgsTop.length;topTxt.textContent=msgsTop[mi];topTxt.classList.remove('troca')},360)},4200);

// Navbar: sombra ao rolar + link ativo + menu mobile
const headerEl=$('#site-header');
addEventListener('scroll',()=>{headerEl.classList.toggle('rolou',scrollY>10)},{passive:true});
/* Menu: esconde ao descer e reaparece assim que o scroll sobe um pouco (desktop e mobile) */
let ultimoY=scrollY, tickMenu=false;
const controlarMenu=()=>{
  const y=scrollY, menuAberto=!!($('#mobile-menu')&&!$('#mobile-menu').hidden);
  if(y<80||y<ultimoY-4||menuAberto) headerEl.classList.remove('escondido');
  else if(y>ultimoY+4) headerEl.classList.add('escondido');
  ultimoY=y; tickMenu=false;
};
addEventListener('scroll',()=>{if(!tickMenu){tickMenu=true;requestAnimationFrame(controlarMenu)}},{passive:true});
addEventListener('resize',()=>{headerEl.classList.remove('escondido');ultimoY=scrollY});
const marcaNav=()=>{let atual;$$('.nav-link').forEach(a=>{if(a.hash&&document.querySelector(a.hash)&&document.querySelector(a.hash).getBoundingClientRect().top<innerHeight/2)atual=a});if(atual)$$('.nav-link').forEach(a=>a.classList.toggle('ativo',a===atual))};
addEventListener('scroll',marcaNav,{passive:true});marcaNav();
const menuBtn=$('#menu-btn'),mobileMenu=$('#mobile-menu');
const fecharMenu=()=>{if(!mobileMenu)return;mobileMenu.hidden=true;menuBtn?.classList.remove('aberto');menuBtn?.setAttribute('aria-expanded','false');menuBtn?.setAttribute('aria-label','Abrir menu')};
if(menuBtn)menuBtn.onclick=e=>{e.stopPropagation();const open=mobileMenu.hidden;mobileMenu.hidden=!open;menuBtn.classList.toggle('aberto',open);menuBtn.setAttribute('aria-expanded',open);menuBtn.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')};
if(mobileMenu)mobileMenu.querySelectorAll('a').forEach(a=>a.onclick=fecharMenu);
document.addEventListener('click',e=>{if(mobileMenu&&!mobileMenu.hidden&&!mobileMenu.contains(e.target)&&e.target!==menuBtn)fecharMenu()});
addEventListener('keydown',e=>{if(e.key==='Escape')fecharMenu()});
addEventListener('resize',()=>{if(innerWidth>1020)fecharMenu()});
addEventListener('scroll',()=>{if(scrollY>24&&mobileMenu&&!mobileMenu.hidden)fecharMenu()},{passive:true});

// Dropdown de Produtos: filtra o catálogo e rola até ele
$$('[data-cat]').forEach(b=>b.onclick=()=>{const c=$('#cat');
  if(c){c.value=b.dataset.cat;c.dispatchEvent(new Event('change'));$('#produtos')?.scrollIntoView({behavior:calmo?'auto':'smooth'})}
  else location.href='catalogo.html#cat='+encodeURIComponent(b.dataset.cat)});
/* Deep link do catálogo: catalogo.html#cat=Tintas já filtra */
if(paginaAtual==='catalogo.html'&&location.hash.startsWith('#cat=')){const c=$('#cat');if(c){c.value=decodeURIComponent(location.hash.slice(5));c.dispatchEvent(new Event('change'))}}

// Reel do topo
let q=0;const fotos=$$('.reel i');if(!calmo&&fotos.length)setInterval(()=>{fotos[q].classList.remove('on');q=(q+1)%fotos.length;fotos[q].classList.add('on')},3200);

// Números e traços ao entrar na tela
const ver=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;ver.unobserve(el);el.classList.add('ver');const n=+el.dataset.n;if(!n)return;let t0;const passo=t=>{t0??=t;const k=calmo?1:Math.min((t-t0)/1400,1);el.textContent=Math.round(n*k);if(k<1)requestAnimationFrame(passo)};requestAnimationFrame(passo)}),{threshold:.4});
$$('[data-n],.casos button').forEach(e=>ver.observe(e));

// Rolagem horizontal das etapas
/* Etapas: vitrine rolável normal (sem prender o scroll). Setas, pontos, arrasto e teclado. */
(()=>{const fita=$('#fita-etapas');if(!fita)return;const cards=[...fita.querySelectorAll('button[data-go]')];const prev=$('#etapa-prev'),next=$('#etapa-next'),dots=$('#etapas-dots');
const passo=()=>Math.max(280,cards[0]?.getBoundingClientRect().width+22||300);
const ir=(i)=>fita.scrollTo({left:Math.max(0,cards[i].offsetLeft-fita.offsetLeft-6),behavior:calmo?'auto':'smooth'});
cards.forEach((c,i)=>{const d=document.createElement('button');d.type='button';d.textContent=i+1;d.setAttribute('aria-label','Etapa '+(i+1)+': '+c.querySelector('span')?.textContent);d.onclick=()=>ir(i);dots?.appendChild(d)});
const marcar=()=>{let atual=0;cards.forEach((c,i)=>{if(Math.abs(c.offsetLeft-fita.offsetLeft-fita.scrollLeft)<passo()/2)atual=i});[...(dots?.children||[])].forEach((d,i)=>{d.classList.toggle('ativo',i===atual);d.setAttribute('aria-selected',i===atual)});if(prev)prev.disabled=fita.scrollLeft<=4;if(next)next.disabled=fita.scrollLeft+fita.clientWidth>=fita.scrollWidth-4};
prev.onclick=()=>fita.scrollBy({left:-passo(),behavior:calmo?'auto':'smooth'});
next.onclick=()=>fita.scrollBy({left:passo(),behavior:calmo?'auto':'smooth'});
fita.addEventListener('scroll',()=>requestAnimationFrame(marcar),{passive:true});
fita.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();next.click()}if(e.key==='ArrowLeft'){e.preventDefault();prev.click()}});
let x0=null,sl0=0;fita.addEventListener('pointerdown',e=>{x0=e.clientX;sl0=fita.scrollLeft});fita.addEventListener('pointermove',e=>{if(x0!==null)fita.scrollLeft=sl0-(e.clientX-x0)});addEventListener('pointerup',()=>x0=null);
requestAnimationFrame(marcar);addEventListener('resize',marcar)})();

// Fotos reais de produtos, quando cadastradas em dados.js
function fotosProdutos(){$$('#lista .card').forEach(c=>{const k=c.querySelector('h3').textContent,i=c.querySelector('.ico');if(FOTOS[k]){i.style.backgroundImage=`url("${FOTOS[k]}")`;i.classList.add('foto')}})}
const listaEl=$('#lista');if(listaEl){new MutationObserver(fotosProdutos).observe(listaEl,{childList:true});fotosProdutos()}

// Entradas suaves ao rolar
const entra=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');entra.unobserve(e.target)}}),{threshold:.1});
function surgir(){$$('main h2,.secao-sub,.nums p,.casos button,.card,.serv li,#perguntas details,#info,.contato-form,.calc-card,.eyebrow,.showcase-card,.escura .tabs').forEach(el=>{if(el.classList.contains('surge')||el.classList.contains('revela'))return;el.style.setProperty('--d',([...el.parentElement.children].indexOf(el)%4)*.1+'s');el.classList.add('surge');entra.observe(el)})}
surgir();if(listaEl)new MutationObserver(surgir).observe(listaEl,{childList:true});
/* Barra de progresso decorativa removida para simplificar a interface */

// Showcase: pílulas + play abre o diálogo "como funciona"
const textosShow={calcular:'Escolha o tipo de obra e informe as medidas — a calculadora monta a lista de materiais.',orcar:'Veja quantidades, preços médios e o total estimado. Baixe o PDF ou envie pelo WhatsApp.',receber:'A equipe separa seus materiais e combina a entrega na sua obra, com região e prazo.'};
$$('.s-pill').forEach(p=>p.onclick=()=>{$$('.s-pill').forEach(x=>{x.classList.toggle('ativo',x===p);x.setAttribute('aria-selected',x===p)});const t=$('#showcase-texto');if(t)t.textContent=textosShow[p.dataset.s]||''});
const playBtn=$('#play-btn'),videoComo=$('#video-como');
if(playBtn)playBtn.onclick=()=>{if(videoComo){videoComo.scrollIntoView({behavior:calmo?'auto':'smooth',block:'center'});videoComo.play().catch(()=>{})}else $('#como-dlg')?.showModal()};
videoComo?.addEventListener('play',()=>{if(playBtn)playBtn.textContent='▶ Vídeo tocando — pause nos controles'});
videoComo?.addEventListener('pause',()=>{if(playBtn)playBtn.textContent='▶ Assistir ao vídeo'});

// Seção escura: abas com indicador deslizante + chips clicáveis
const CHIPS={
 estrutura:[['Fundação','fund','⌂'],['Alvenaria','parede','▦'],['Laje','laje','▤'],['Muro','muro','▥'],['Cimento Votoran','prod:cimento','◉'],['Cal Itaú','prod:cal','◉'],['Areia e brita','prod:areia','▲'],['Aço CA-50','prod:aco','—']],
 acabamento:[['Reboco','reboco','▧'],['Pisos','piso','▩'],['Porcelanato','prod:piso','▩'],['Pintura','pintura','✎'],['Tinta Suvinil','prod:tinta','●'],['Massa corrida','prod:massa','●'],['Argamassa','prod:colante','●']],
 entrega:[['Calcular a obra','calc:','✎'],['Orçamento no WhatsApp','calc:','✆'],['Entrega de materiais','contato:','☺'],['Falar com a loja','contato:','☺']]
};
const chipsEl=$('#chips'),ind=$('.tab-ind');
function moverInd(tab){if(!tab||!ind)return;ind.style.left=tab.offsetLeft+'px';ind.style.width=tab.offsetWidth+'px'}
function renderChips(aba){if(!chipsEl)return;chipsEl.innerHTML=CHIPS[aba].map(([nome,acao,ico],i)=>`<button class="chip" style="--i:${i}" data-acao="${acao}"><span class="chip-ico" aria-hidden="true">${ico}</span>${nome}</button>`).join('');
 chipsEl.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{const[a,arg]=c.dataset.acao.split(':');
  if(a==='prod'){const p=PRODUTOS.find(x=>x[5]===arg);if(p){const buscaEl=$('#busca');if(buscaEl){buscaEl.value=p[2];buscaEl.dispatchEvent(new Event('input'));$('#produtos')?.scrollIntoView({behavior:calmo?'auto':'smooth'})}else location.href='catalogo.html#cat='+encodeURIComponent(p[0])}}
  else if(a==='calc'){const c=$('#calc');if(c)c.scrollIntoView({behavior:calmo?'auto':'smooth'});else location.href='calculadora.html'}
  else if(a==='contato'){const c=$('#contato');if(c)c.scrollIntoView({behavior:calmo?'auto':'smooth'});else location.href='sobre.html#contato'}
  else abrir(a)})}
$$('.tab').forEach(t=>t.onclick=()=>{$$('.tab').forEach(x=>{x.classList.toggle('ativo',x===t);x.setAttribute('aria-selected',x===t)});moverInd(t);renderChips(t.dataset.tab)});
renderChips('estrutura');requestAnimationFrame(()=>moverInd($('.tab.ativo')));addEventListener('resize',()=>moverInd($('.tab.ativo')));

// Mapa da Consalter em Contato — carregado só quando aparece na tela (site mais leve)
const MAPA='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(LOJA.endereco);
const contatoEl=$('#contato');
if(contatoEl){contatoEl.insertAdjacentHTML('beforeend','<div id="mapa"></div>');
const mapaEl=$('#mapa');
const SRC_MAPA='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3599.666560084853!2d-54.54179762481218!3d-25.549481577485967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94f6913ec7289be7%3A0xefc3e43b3c682553!2sAv.%20Felipe%20Wandscheer%2C%203475%20-%20Panorama%2C%20Foz%20do%20Igua%C3%A7u%20-%20PR%2C%2085856-470!5e0!3m2!1spt-BR!2sbr!4v1798152722442!5m2!1spt-BR!2sbr';
const carregarMapa=()=>{if(mapaEl.dataset.ok)return;mapaEl.dataset.ok='1';mapaEl.innerHTML=`<iframe title="Mapa da Consalter Materiais de Construção" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="${SRC_MAPA}"></iframe><p><a class="btn btn-laranja" target="_blank" rel="noopener" href="${MAPA}">Ver no mapa</a> <a class="btn alt" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(LOJA.endereco)}">Como chegar</a></p>`};
if('IntersectionObserver' in window){new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){carregarMapa();o.disconnect()}}),{rootMargin:'300px'}).observe(mapaEl)}else{carregarMapa()}}

// ===== Animações de entrada + parallax (scroll-driven, respeita reduced-motion) =====
if(!calmo){
  const entrada=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');entrada.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -8% 0px'});
  const alvos=$$('main section, .hero-txt, .hero-midia, .marcas, .card, .serv li, .casos button, .showcase-card, .calc-card, #perguntas details, .contato-form, #info, #mapa, footer .foot-grid > *');
  alvos.forEach((el,i)=>{if(el.classList.contains('surge')||el.classList.contains('in'))return;el.style.setProperty('--d',(i%4)*.08+'s');el.classList.add('surge');entrada.observe(el)});
  /* Elementos das novas páginas que surgem ao rolar */
  const entrada2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');entrada2.unobserve(e.target)}}),{threshold:.12});
  $$('.teaser-card,.sobre-cards>div,.faq-lista details,.page-hero h1,.page-top h1').forEach((el,i)=>{if(el.classList.contains('surge'))return;el.style.setProperty('--d',(i%4)*.08+'s');el.classList.add('surge');entrada2.observe(el)});
  // Parallax leve: imagem do hero e cartões flutuantes se movem em velocidades diferentes
  const pxEls=[...$$('[data-px]')];
  if(!pxEls.length){const m=$('.hero-midia .reel');if(m){m.dataset.px='-0.06';pxEls.push(m)} $$('.float-card').forEach((c,i)=>{c.dataset.px=['0.12','-0.1','0.08'][i%3];pxEls.push(c)})}
  let ticking=false;
  const aplicarPx=()=>{const vh=innerHeight;pxEls.forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const centro=(r.top+r.height/2-vh/2)/vh;const f=parseFloat(el.dataset.px||0);el.style.transform=`translate3d(0,${(centro*f*160).toFixed(1)}px,0)`});ticking=false};
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(aplicarPx)}},{passive:true});
  addEventListener('resize',aplicarPx);aplicarPx();
  // Zoom suave na imagem ao rolar o hero
  const hero=$('.hero');
  if(hero){const io2=new IntersectionObserver(()=>{}, {threshold:0});io2.observe(hero)}
}
function fotosProdutos(){$$('#lista .card').forEach(c=>{const h=c.querySelector('h3'),i=c.querySelector('.ico');if(!h||!i)return;const k=h.textContent;if(FOTOS[k]){i.style.backgroundImage=`url("${FOTOS[k]}")`;i.classList.add('foto')}})}

// ===== WhatsApp flutuante: leve seguida elástica atrás do mouse (só com mouse, sem reduced-motion) =====
(function(){
  const zap=$('#zap');
  if(!zap||calmo)return;
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  let raf=null,tx=0,ty=0;
  const aplicar=()=>{
    zap.style.translate=tx+'px '+ty+'px';
    raf=null;
  };
  const agendar=()=>{if(!raf)raf=requestAnimationFrame(aplicar)};
  zap.addEventListener('mousemove',e=>{
    const r=zap.getBoundingClientRect();
    const dx=e.clientX-(r.left+r.width/2);
    const dy=e.clientY-(r.top+r.height/2);
    // Segue só uma fração do caminho do mouse, com limite suave
    tx=Math.max(-10,Math.min(10,dx*.16));
    ty=Math.max(-8,Math.min(8,dy*.14));
    agendar();
  });
  zap.addEventListener('mouseleave',()=>{
    tx=0;ty=0;agendar();
  });
})();
