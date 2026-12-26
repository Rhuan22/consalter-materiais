const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,$$=s=>[...document.querySelectorAll(s)];
const abrir=id=>{st.id=id;medidas();$('#calc').scrollIntoView()};
$$('[data-go]').forEach(b=>b.onclick=()=>abrir(b.dataset.go));
// reel do topo
let q=0;const fotos=$$('.reel i');if(!calmo)setInterval(()=>{fotos[q].classList.remove('on');q=(q+1)%fotos.length;fotos[q].classList.add('on')},2800);
$('h1').innerHTML=$('h1').textContent.split(' ').map((p,i)=>`<span style="--i:${i}">${p}</span>`).join(' ');
// números e traços ao entrar na tela
const ver=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;ver.unobserve(el);el.classList.add('ver');const n=+el.dataset.n;if(!n)return;let t0;const passo=t=>{t0??=t;const k=calmo?1:Math.min((t-t0)/1400,1);el.textContent=Math.round(n*k);if(k<1)requestAnimationFrame(passo)};requestAnimationFrame(passo)}),{threshold:.4});
$$('[data-n],.casos button').forEach(e=>ver.observe(e));
// linha do tempo
const etapas=['Você conta o que vai construir e tira as medidas.','A calculadora transforma as medidas em quantidades.','Você recebe a lista e pede o orçamento pelo WhatsApp.','A equipe ajuda a escolher os materiais.','Combinamos a entrega na sua obra.'];
function agulha(v){const i=Math.min(4,Math.floor(v/20));$('#agulha').style.left=v+'%';$$('.clips button').forEach((b,j)=>b.classList.toggle('on',i===j));$('#etapa').textContent=etapas[i]}
$('#linha').oninput=e=>agulha(+e.target.value);$$('.clips button').forEach((b,i)=>b.onclick=()=>{$('#linha').value=i*20+10;agulha(i*20+10)});agulha(10);
// rolagem: horizontal e parallax
function rolar(){if(calmo)return;const s=$('#hz'),r=s.getBoundingClientRect(),f=$('.fita'),k=Math.max(0,Math.min(1,-r.top/(r.height-innerHeight)));f.style.transform=`translateX(${-k*Math.max(0,f.scrollWidth-innerWidth)}px)`;
$$('.casos button').forEach((b,i)=>{const d=b.parentElement.getBoundingClientRect().top-innerHeight/2;b.style.transform=`translateY(${Math.max(-40,Math.min(40,d*.06*(i-1)))}px)`})}
addEventListener('scroll',rolar,{passive:true});addEventListener('resize',rolar);rolar();
// fotos reais, quando cadastradas em dados.js
const usar=(el,k)=>{if(el&&FOTOS[k]){el.style.setProperty('--f',`url("${FOTOS[k]}")`);el.classList.add('foto')}};
$$('.fita button').forEach(b=>usar(b,b.dataset.go));usar($('.nums'),'abaixo');
function fotosProdutos(){$$('#lista .card').forEach(c=>{const k=c.querySelector('h3').textContent,i=c.querySelector('.ico');if(FOTOS[k]){i.style.backgroundImage=`url("${FOTOS[k]}")`;i.classList.add('foto')}})}
new MutationObserver(fotosProdutos).observe($('#lista'),{childList:true});fotosProdutos();
// movimento: faixa correndo, entradas em sequência e barra de rolagem
const itens='Cimento ● Areia ● Brita ● Blocos ● Porcelanato ● Argamassa ● Tintas ● Ferramentas ● '.split(' ● ').filter(Boolean).map(t=>`<span>${t}</span><span>●</span>`).join('');
$('.nums').parentElement.insertAdjacentHTML('afterend',`<div class="faixa" aria-hidden="true"><div>${itens.repeat(4)}</div></div>`);
const entra=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');entra.unobserve(e.target)}}),{threshold:.1});
function surgir(){$$('main h2,.nums p,.tl .pista,.casos button,.card,.serv li,#perguntas details,#info,#contato label').forEach(el=>{if(el.classList.contains('surge'))return;el.style.setProperty('--d',([...el.parentElement.children].indexOf(el)%4)*.12+'s');el.classList.add('surge');entra.observe(el)})}
surgir();new MutationObserver(surgir).observe($('#lista'),{childList:true});
document.body.insertAdjacentHTML('afterbegin','<div id="rolo"></div>');
addEventListener('scroll',()=>{$('#rolo').style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight)||0})`},{passive:true});
// faixas cinza e link ativo na navbar
$('.serv').parentElement.id='servicos';$('nav a[href="#faq"]').insertAdjacentHTML('beforebegin','<a href="#servicos">Serviços</a>');
[$('.nums').parentElement,$('.casos').parentElement,$('#produtos'),$('#faq')].forEach(s=>s.classList.add('cinza'));
const marca=()=>{let atual;$$('nav a').forEach(a=>{if($(a.hash).getBoundingClientRect().top<innerHeight/2)atual=a});$$('nav a').forEach(a=>a.classList.toggle('ativo',a===atual))};
addEventListener('scroll',marca,{passive:true});
// mapa da Consalter em Contato
const GEO='-25.549936,-54.539211',MAPA='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(LOJA.endereco);
$$('#info p').slice(1).forEach(e=>e.remove());$$('#info a').forEach(e=>e.remove());
$('#contato').insertAdjacentHTML('beforeend','<div id="mapa"></div>');
$('#mapa').innerHTML=(window.claude?`<div class="pino"><span aria-hidden="true">📍</span><b>Consalter Materiais de Construção</b>${LOJA.endereco}</div>`:`<iframe title="Mapa da Consalter Materiais de Construção" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3599.666560084853!2d-54.54179762481218!3d-25.549481577485967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94f6913ec7289be7%3A0xefc3e43b3c682553!2sAv.%20Felipe%20Wandscheer%2C%203475%20-%20Panorama%2C%20Foz%20do%20Igua%C3%A7u%20-%20PR%2C%2085856-470!5e0!3m2!1spt-BR!2sbr!4v1798152722442!5m2!1spt-BR!2sbr"></iframe>`)+`<p><a class="btn" target="_blank" rel="noopener" href="${MAPA}">Ver no mapa</a> <a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(LOJA.endereco)}">Como chegar</a></p>`;
