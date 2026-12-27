// Páginas (rotas por #), estrutura nova e animações extras
(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,main=$('main');
const nomes={inicio:'Início',catalogo:'Catálogo',calculadora:'Calculadora',visite:'Visite a loja',sobre:'Sobre',contato:'Contato'};
const marca=(s,p)=>s&&(s.dataset.page=p);
const secs=[...main.children];secs.forEach(s=>marca(s,'inicio'));
[['#como-funciona','calculadora'],['#calc','calculadora'],['#produtos','catalogo'],['#servicos','visite'],['#faq','sobre'],['#contato','contato']].forEach(([s,p])=>marca($(s),p));
const bloco=(p,cls,html,antes)=>{const s=document.createElement('section');s.className=cls;s.dataset.page=p;s.innerHTML=html;main.insertBefore(s,antes||null);return s};
bloco('inicio','info','<div><small>Loja</small>Foz do Iguaçu, Panorama</div><div><small>Retirada</small>No balcão da loja</div><div><small>Entrega</small>Orçada por pedido</div><div><small>Preços</small>Confirmados na cotação</div>',main.firstChild);
const fam=[['Cimentos','Cimentos','cimento-votoran'],['Tijolos e blocos','Tijolos e blocos','blocos'],['Argamassas e rejuntes','Argamassas e rejuntes','argamassa'],['Pisos e porcelanatos','Pisos e porcelanatos','porcelanato'],['Tintas','Tintas','tinta'],['Materiais hidráulicos','Materiais hidráulicos','tubos']];
const f=bloco('inicio','familias','<p class="eyebrow">O catálogo</p><h2>Seis famílias de materiais, uma loja só.</h2><div>'+fam.map(([t,c,i])=>`<button type="button" data-cat="${c}"><span><img src="${i}.jpg" alt=""></span>${t} →</button>`).join('')+'</div>',$('#etapas'));
bloco('inicio','duvida','<div><h2>Não sabe qual material serve?</h2><p>Pergunte antes de comprar. Conte o serviço e a gente indica o que usar.</p></div><ul>'+['Qual bloco usar numa parede que sustenta peso?','Quanta areia e cimento para o volume do meu concreto?','Qual argamassa colante para área molhada?'].map(q=>`<li><a href="#contato" data-q="${q}">${q} →</a></li>`).join('')+'</ul>');
bloco('visite','visita','<div><p class="eyebrow">Visite a loja</p><h2>Venha ver o material antes de pedir.</h2><p>Av. Felipe Wandscheer, 3475, Panorama, Foz do Iguaçu - PR.</p><p><b>Horário:</b> a confirmar com a loja.</p><a class="btn btn-lima" href="#contato">Combinar uma visita</a></div><img src="etapa-parede.webp" alt="Cimento, cal e areia">',$('#servicos'));
bloco('sobre','visita','<div><p class="eyebrow">Sobre</p><h2>Material, informação e atendimento.</h2><p>A Consalter atende obras e reformas em Foz do Iguaçu. Aqui você consulta o catálogo, calcula as quantidades e pede sua cotação pelo WhatsApp.</p></div><img src="etapa-fundacao.webp" alt="Cimento, brita e areia">',$('#faq'));
// menus e rodapé
const links=Object.entries(nomes).map(([k,n])=>`<a class="nav-link" href="#p-${k}">${n}</a>`).join('');
$$('.nav-pill,.mobile-menu').forEach(m=>m.innerHTML=links);
$('footer').insertAdjacentHTML('afterbegin',`<div class="rod"><div><strong>Consalter</strong><p>Materiais de construção<br>Foz do Iguaçu - PR</p></div><nav>${links}</nav><a class="btn btn-lima" href="#p-contato">Pedir cotação</a></div>`);
document.body.insertAdjacentHTML('beforeend','<div id="cortina" aria-hidden="true"></div>');
// trio de fotos na hero
const hero=$('.hero'),lista=['porcelanato','cimento-votoran','tubos','tinta','brita','argamassa','areia','ferramentas','fios'];
hero.insertAdjacentHTML('beforeend','<div class="trio">'+[0,1,2].map(i=>`<div><img src="${lista[i]}.jpg" alt=""></div>`).join('')+'</div>');
let n=3;if(!calmo)setInterval(()=>{const q=$$('.trio div')[n%3],novo=new Image();novo.alt='';novo.src=lista[n%lista.length]+'.jpg';n++;
novo.decode().then(()=>{q.append(novo);novo.animate([{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0)'}],{duration:900,easing:'cubic-bezier(.7,0,.2,1)'}).onfinish=()=>{while(q.children.length>1)q.firstChild.remove()}}).catch(()=>{})},1800);
// rotas
let atual;
function mostrar(p){if(p===atual)return;atual=p;document.body.dataset.p=p;$$('main>[data-page]').forEach(s=>s.hidden=s.dataset.page!==p);$$('.nav-link').forEach(a=>a.classList.toggle('ativo',a.hash==='#p-'+p));
if(calmo)return;$('#cortina').animate([{transform:'translateY(0)'},{transform:'translateY(-100%)'}],{duration:650,easing:'cubic-bezier(.8,0,.2,1)'});
$$(`main>[data-page="${p}"] :is(h2,.card,button,.visita img,li)`).slice(0,30).forEach((e,i)=>e.animate([{opacity:0,translate:'0 40px'},{opacity:1,translate:'0 0'}],{duration:600,delay:200+i*45,fill:'backwards',easing:'cubic-bezier(.2,1.4,.4,1)'}))}
function ir(h){const k=h.slice(1);if(!k||k==='topo'){mostrar('inicio');scrollTo(0,0);return}
if(k.startsWith('p-')){mostrar(nomes[k.slice(2)]?k.slice(2):'inicio');scrollTo(0,0);return}
const el=document.getElementById(k);if(!el)return;const s=el.closest('[data-page]');mostrar(s?s.dataset.page:'inicio');requestAnimationFrame(()=>el.scrollIntoView())}
addEventListener('hashchange',()=>ir(location.hash));
document.addEventListener('click',e=>{const t=e.target;
if(t.closest('[data-go]'))mostrar('calculadora');
if(t.closest('.vitrine button'))mostrar('catalogo');
const c=t.closest('[data-cat]');if(c){mostrar('catalogo');scrollTo(0,0);$('#busca').value='';const s=$('#cat');s.value=c.dataset.cat;s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}))}
const q=t.closest('[data-q]');if(q){const m=$('#contato textarea');if(m)m.value=q.dataset.q}
const a=t.closest('a[href^="#"]');if(a){if($('#menu-btn.aberto'))$('#menu-btn').click();if(a.hash===location.hash)ir(a.hash)}},true);
mostrar('inicio');if(location.hash)ir(location.hash)})();
