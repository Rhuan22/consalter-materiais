const $=s=>document.querySelector(s),R=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:2}),brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const salvos=store.get('precos',{});for(const k in salvos)if(PRECOS[k])PRECOS[k][2]=salvos[k];
const BLOCOS={'Bloco cerâmico 9×19×39 cm':[.39,.19,.09],'Bloco cerâmico 14×19×39 cm':[.39,.19,.14],'Tijolo 6 furos 9×14×19 cm':[.19,.14,.09],'Bloco de concreto 14×19×39 cm':[.39,.19,.14],'Tijolo maciço 5×10×20 cm':[.2,.05,.1]};
const TR={'1:2:8':[1,2,8],'1:1:6':[1,1,6],'Industrializada':0};
// campo: [rótulo, padrão ou opções, ajuda, mínimo]
const F={comp:['Comprimento (m)','','Meça a maior dimensão, rente ao chão.'],larg:['Largura (m)','','Meça de uma parede à outra.'],alt:['Altura (m)',2.8,'Do piso ao teto ou topo.'],area:['Área total (m²)','','Some largura × altura de cada face.'],
bloco:['Bloco ou tijolo',Object.keys(BLOCOS),'Define a espessura da parede.'],traco:['Argamassa (cimento:cal:areia)',Object.keys(TR),''],esp:['Espessura do reboco (cm)',2,''],espc:['Espessura do contrapiso (cm)',4,''],espk:['Espessura do concreto (cm)',8,'Calçada: 5 a 8. Laje: conforme projeto.'],
tipo:['Tipo de piso',['Porcelanato','Cerâmica'],''],pc:['Peça: comprimento (cm)',60,''],pl:['Peça: largura (cm)',60,''],ep:['Peça: espessura (mm)',9,'Está na embalagem.'],junta:['Rejunte: junta (mm)',2,''],perda:['Perdas (%)',10,'10% é o usual; 15% em diagonal.',0],
qtd:['Quantidade de paredes iguais',4,''],portas:['Portas (0,8×2,1 m)',1,'',0],janelas:['Janelas (1,2×1,0 m)',1,'',0],demaos:['Demãos',2,''],rend:['Rendimento (m²/L por demão)',10,'Veja na lata.'],
fl:['Largura da fundação (cm)',30,''],fa:['Altura da fundação (cm)',30,'']};
const TIJ='bloco traco perda',PISO='tipo pc pl ep junta perda';
const S={parede:['Construir uma parede','comp alt '+TIJ],reboco:['Rebocar uma parede','area esp traco perda'],pintura:['Pintar um ambiente','comp alt qtd portas janelas demaos rend'],contrapiso:['Construir um contrapiso','comp larg espc perda'],piso:['Assentar pisos','comp larg '+PISO],revest:['Assentar revestimentos','comp alt qtd portas janelas '+PISO],calcada:['Construir uma calçada','comp larg espk perda'],laje:['Construir uma laje','comp larg espk perda'],fund:['Fazer uma fundação simples','comp fl fa perda'],muro:['Construir um muro','comp alt fl fa '+TIJ],banheiro:['Reformar um banheiro','comp larg alt portas janelas '+PISO],cozinha:['Reformar uma cozinha','comp larg alt portas janelas '+PISO],comodo:['Construir um cômodo','comp larg alt portas janelas bloco traco esp espc fl fa demaos rend '+PISO],custom:['Construção personalizada','']};
function calc(id,v,extras){const m={},add=(k,q)=>m[k]=(m[k]||0)+q,p=1+(v.perda??10)/100;let area=0,vol=0;
const vaos=n=>n*((v.portas||0)*C.porta+(v.janelas||0)*C.janela);
const arg=(V,t,cal=true)=>{const s=t.reduce((a,b)=>a+b),u=V*C.seco/s;add('cimento',u*t[0]*C.dCim/50);if(cal){add('cal',u*t[1]*C.dCal/20);add('areia',u*t[2])}else add('areia',u*t[1])};
const conc=V=>{vol+=V;const u=V*p*C.secoConc/6;add('cimento',u*C.dCim/50);add('areia',u*2);add('brita',u*3)};
const parede=A=>{const[l,h,e]=BLOCOS[v.bloco],n=1/((l+.01)*(h+.01)),V=A*e*(1-n*l*h)*p;area+=A;vol+=V;add('bloco',A*n*p);const t=TR[v.traco];t?arg(V,t):add('industrial',V*C.industrial/20)};
const reboco=A=>{const V=A*v.esp/100*p;vol+=V;const t=TR[v.traco];t?arg(V,t):add('industrial',V*C.industrial/20)};
const contra=A=>{const V=A*v.espc/100*p;vol+=V;arg(V,[1,4],false)};
const tile=(A,k)=>{const c=v.pc*10,l=v.pl*10;add(k,A*p);add('colante',A*p*(Math.max(v.pc,v.pl)>45?C.colanteGrande:C.colante)/20);add('rejunte',(c+l)*v.ep*v.junta*C.densRejunte/(c*l)*A*p)};
const tinta=A=>{add('tinta',A*v.demaos/v.rend/18);add('selador',A/10)};
const fund=L=>{const V=L*v.fl*v.fa/10000;conc(V);add('aco',V*C.acoFund)};
const per=2*(v.comp+v.larg),chao=v.comp*v.larg;
const f={parede:()=>parede(v.comp*v.alt),reboco:()=>{area+=v.area;reboco(v.area)},pintura:()=>{const A=v.comp*v.alt*v.qtd-vaos(1);area+=A;tinta(A)},contrapiso:()=>{area+=chao;contra(chao)},piso:()=>{area+=chao;tile(chao,'piso')},revest:()=>{const A=v.comp*v.alt*v.qtd-vaos(1);area+=A;tile(A,'revest')},
calcada:()=>{area+=chao;conc(chao*v.espk/100)},laje:()=>{area+=chao;const V=chao*v.espk/100;conc(V);add('aco',V*C.acoLaje);add('forma',chao)},fund:()=>fund(v.comp),
muro:()=>{parede(v.comp*v.alt);fund(v.comp);const V=(Math.ceil(v.comp/2.5)+1)*.15*.2*v.alt;conc(V);add('aco',V*100)},
cozinha:()=>{const A=per*v.alt-vaos(1);area+=chao+A;tile(chao,'piso');tile(A,'revest')},banheiro:()=>{f.cozinha();add('imper',(chao+per*.3)*C.imper)},
comodo:()=>{const A=per*v.alt-vaos(1);parede(A);reboco(2*A);contra(chao);tile(chao,'piso');tinta(2*A);fund(per)}};
(id==='custom'?extras:[id]).forEach(x=>f[x]());
const itens=Object.entries(m).map(([k,q])=>{const[n,u,pr]=PRECOS[k];const Q=['m³','m²','L'].includes(u)?Math.ceil(q*100)/100:Math.ceil(q-1e-9);return{n,u,q:Q,pr,sub:pr==null?null:pr*Q}});
return{area,vol,itens,total:itens.reduce((a,i)=>a+(i.sub||0),0),falta:itens.some(i=>i.pr==null)}}
let st=store.get('calc',{id:null,v:{},ex:[]}),R0;
const app=$('#app'),campos=()=>[...new Set((st.id==='custom'?st.ex.map(x=>S[x][1]).join(' '):S[st.id][1]).split(' '))];
const passo=n=>{if($('#prog'))$('#prog').value=n;document.querySelectorAll('.passos li').forEach(li=>{const p=+li.dataset.passo;li.classList.toggle('ativo',p===n);li.classList.toggle('feito',p<n)})};
function escolher(){passo(1);app.innerHTML='<h3>O que você quer fazer?</h3><div class="grid">'+Object.entries(S).map(([k,s])=>`<button class="opt" data-s="${k}">${s[0]}</button>`).join('')+'</div>';
app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{st.id=b.dataset.s;st.id==='custom'?custom():medidas()})}
function custom(){app.innerHTML='<h3>Marque as etapas da sua obra</h3><p>Etapas marcadas juntas usam as mesmas medidas. Para medidas diferentes, calcule separadamente.</p><div class="checks">'+Object.entries(S).filter(([k])=>!['custom','comodo','banheiro','cozinha'].includes(k)).map(([k,s])=>`<label><input type="checkbox" value="${k}">${s[0]}</label>`).join('')+'</div><div class="acoes-calc"><button class="btn alt" id="v">Voltar</button> <button class="btn" id="n">Continuar</button></div>';
$('#v').onclick=escolher;$('#n').onclick=()=>{st.ex=[...app.querySelectorAll(':checked')].map(x=>x.value);if(st.ex.length)medidas()}}
function medidas(){passo(2);app.innerHTML=`<h3>${S[st.id][0]}</h3><form novalidate><div class="row">`+campos().map(k=>{const[l,d,h,min]=F[k],val=st.v[k]??d;return`<label>${l}<small>${h}</small>`+(Array.isArray(d)?`<select name="${k}">${d.map(o=>`<option ${o===st.v[k]?'selected':''}>${o}</option>`).join('')}</select>`:`<input name="${k}" type="number" step="any" min="${min??0.01}" max="10000" required value="${val}">`)+'</label>'}).join('')+'</div><p id="erro" role="alert"></p><div class="acoes-calc"><button type="button" class="btn alt" id="v">Voltar</button> <button class="btn">Revisar dados</button></div></form>';
$('#v').onclick=escolher;const f=app.querySelector('form');f.onsubmit=e=>{e.preventDefault();const bad=[...f.elements].find(x=>x.willValidate&&!x.checkValidity());if(bad){$('#erro').textContent='Confira o campo “'+F[bad.name][0]+'”.';bad.focus();return}
campos().forEach(k=>st.v[k]=Array.isArray(F[k][1])?f[k].value:+f[k].value);store.set('calc',st);resumo()}}
const specs=()=>campos().map(k=>[F[k][0],typeof st.v[k]==='number'?R(st.v[k]):st.v[k]]);
const tabelaSpecs=()=>'<div class="scroll"><table><tbody>'+specs().map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')+'</tbody></table></div>';
function resumo(){passo(3);app.innerHTML='<h3>Confira antes de calcular</h3>'+tabelaSpecs()+'<div class="acoes-calc"><button class="btn alt" id="v">Corrigir</button> <button class="btn" id="g">Gerar orçamento</button></div>';$('#v').onclick=medidas;$('#g').onclick=resultado}
const aviso='Valores e quantidades são estimativas. Confirme conforme as condições reais da obra. Estruturas (laje, fundação, muro) exigem projeto de profissional habilitado.';
const zap=t=>'https://wa.me/'+LOJA.whatsapp+'?text='+encodeURIComponent(t);
const bumpsMarcados=()=>typeof R0!=='undefined'&&R0?[...document.querySelectorAll('.bump input:checked')].map(x=>BUMPS[st.id][+x.dataset.i]):[];
const texto=()=>`Orçamento: ${S[st.id][0]}\nÁrea: ${R(R0.area)} m² | Volume: ${R(R0.vol)} m³\n${specs().map(s=>s.join(': ')).join('\n')}\n\nMateriais:\n${R0.itens.map(i=>`- ${i.n}: ${R(i.q)} ${i.u}`).join('\n')}\n\n${R0.total?'Total parcial estimado: '+brl(R0.total):'Preços a consultar'}\n${bumpsMarcados().length?'\n\nComplementos escolhidos:\n'+bumpsMarcados().map(b=>`- ${b[0]}: ${brl(b[2])}`).join('\n'):''}\n${aviso}`;
function resultado(){R0=calc(st.id,st.v,st.ex);if(R0.itens.some(i=>!(i.q>=0))){app.insertAdjacentHTML('beforeend','<p role="alert">Portas e janelas ocupam mais que a área das paredes. Corrija as medidas.</p>');return}passo(4);
app.innerHTML=`<h3>${S[st.id][0]}</h3><p>Área: <b>${R(R0.area)} m²</b> · Volume: <b>${R(R0.vol)} m³</b></p><div class="scroll"><table><thead><tr><th>Material</th><th>Quantidade</th><th>Unidade</th><th>Preço</th><th>Subtotal</th></tr></thead><tbody>${R0.itens.map(i=>`<tr><td>${i.n}</td><td>${R(i.q)}</td><td>${i.u}</td><td>${i.pr==null?'Consultar':brl(i.pr)}</td><td>${i.sub==null?'—':brl(i.sub)}</td></tr>`).join('')}</tbody></table></div><div class="total-linha"><span>Total ${R0.falta?'parcial (há itens a consultar)':'estimado'}</span><b>${brl(R0.total)}</b></div><details><summary>Especificações usadas</summary>${tabelaSpecs()}</details><p>${aviso}</p><div class="acoes-calc"><a class="btn" target="_blank" rel="noopener" href="${zap(texto())}">Pedir pelo WhatsApp</a> <button class="btn alt" id="pdf">Baixar PDF</button> <button class="btn alt" id="sh">Compartilhar</button> <button class="btn alt" id="v">Editar medidas</button> <button class="btn alt" id="n">Novo cálculo</button></div><p id="st" role="status"></p>${(typeof BUMPS!=='undefined'&&BUMPS[st.id])?`<div class="bumps"><h4>Complete sua obra</h4><p class="bumps-sub">Clientes costumam levar junto — marque para somar ao orçamento:</p><div class="bump-lista">${BUMPS[st.id].map((b,i)=>`<label class="bump"><input type="checkbox" data-i="${i}"><span class="bump-info"><b>${b[0]}</b><small>${b[1]}</small></span><span class="bump-preco">${brl(b[2])}</span></label>`).join('')}</div><div class="bumps-total"><span>Total com complementos</span><b id="total-bumps">${brl(R0.total)}</b><button type="button" class="btn btn-laranja bump-add" id="add-bumps">Adicionar ao orçamento</button></div></div>`:''}`;
$('#v').onclick=medidas;$('#n').onclick=()=>{st={id:null,v:{},ex:[]};store.set('calc',st);escolher()};
$('#sh').onclick=async()=>{try{if(navigator.share)await navigator.share({text:texto()});else{await navigator.clipboard.writeText(texto());$('#st').textContent='Resultado copiado.'}}catch{$('#st').textContent='Não foi possível compartilhar. Use o botão do WhatsApp.'}};
$('#pdf').onclick=async()=>{try{if(!window.jspdf){await new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)})}const d=new jspdf.jsPDF();let y=15;d.setFontSize(11);for(const l of d.splitTextToSize(LOJA.nome+'\n\n'+texto()+'\n\n'+R0.itens.map(i=>`${i.n}: ${i.sub==null?'consultar':brl(i.pr)+' un., subtotal '+brl(i.sub)}`).join('\n'),180)){if(y>285){d.addPage();y=15}d.text(l,15,y);y+=6}
const dl=window.claude?await window.claude.use('downloads'):null;if(dl)await dl.save({filename:'orcamento.pdf',data:d.output('blob')});else if(!window.claude)d.save('orcamento.pdf');else $('#st').textContent='Download indisponível nesta visualização.'}catch{$('#st').textContent='O PDF não foi salvo. Tente novamente.'}}}
if(app)escolher();
const cats=[...new Set(PRODUTOS.map(p=>p[0]))];if($('#cat'))$('#cat').innerHTML='<option value="">Todas as categorias</option>'+cats.map(c=>`<option>${c}</option>`).join('');
function produtos(){const q=$('#busca').value.toLowerCase(),c=$('#cat').value,so=$('#so-ofertas')?.checked;
const lista=PRODUTOS.filter(pr=>(!c||pr[0]===c)&&(!so||pr[6]!=null)&&pr.join(' ').toLowerCase().includes(q)&&pr[0]!=='Ferramentas');
const cardDe=([cat,ic,n,d,e,k,old])=>{const pr=PRECOS[k]?.[2];const off=old!=null&&pr!=null&&old>pr;const pct=off?Math.round((1-pr/old)*100):0;
return`<article class="card${off?' em-oferta':''}">${off?`<span class="selo-oferta">-${pct}%</span>`:''}<span class="cat-tag">${cat}</span>${FOTOS[n]?`<div class="prod-foto${['Cimento CP II','Cal hidratada Itaú 20 kg','Argamassa colante','Tinta acrílica','Tubos e conexões','Fios e disjuntores','Massa corrida'].includes(n)?' pacote':''}"><img src="${FOTOS[n]}" alt="${n}" loading="lazy"></div>`:`<div class="ico" aria-hidden="true">${ic}</div>`}<h3>${n}</h3><p>${d}<br><small>${e}</small></p><p class="preco">${off?`<s>${brl(old)}</s> `:''}<b>${pr==null?'Preço sob consulta':brl(pr)}</b></p><div class="card-acoes"><a class="btn alt" target="_blank" rel="noopener" href="${zap('Quero uma cotação de '+n)}">Pedir cotação</a>${off?`<button type="button" class="btn btn-oferta" data-oferta="${n}">Ver oferta</button>`:''}</div></article>`};
$('#lista').innerHTML=lista.map(cardDe).join('')||'<p>Nenhum produto encontrado. Tente outro termo ou limpe o filtro de ofertas.</p>';
montarMarquee();
document.querySelectorAll('[data-oferta]').forEach(b=>b.onclick=()=>abrirOferta(b.dataset.oferta));
const mq=$('#marquee-ferr');if(mq)mq.querySelectorAll('[data-oferta]').forEach(b=>b.onclick=()=>abrirOferta(b.dataset.oferta));}
function montarMarquee(){const mq=$('#marquee-ferr');if(!mq)return;
const ferr=PRODUTOS.filter(pr=>pr[0]==='Ferramentas');
const item=([cat,ic,n,d,e,k,old])=>{const pr=PRECOS[k]?.[2];const off=old!=null&&pr!=null&&old>pr;const pct=off?Math.round((1-pr/old)*100):0;
return`<article class="mq-card${off?' em-oferta':''}">${off?`<span class="selo-oferta">-${pct}%</span>`:''}${FOTOS[n]?`<div class="prod-foto pacote"><img src="${FOTOS[n]}" alt="${n}" loading="lazy"></div>`:`<div class="ico" aria-hidden="true">${ic}</div>`}<h3>${n}</h3><p>${d}</p><p class="preco">${off?`<s>${brl(old)}</s> `:''}<b>${pr==null?'Sob consulta':brl(pr)}</b></p><div class="card-acoes"><a class="btn alt" target="_blank" rel="noopener" href="${zap('Quero uma cotação de '+n)}">Pedir cotação</a>${off?`<button type="button" class="btn btn-oferta" data-oferta="${n}">Ver oferta</button>`:''}</div></article>`};
mq.innerHTML='<div class="mq-track">'+ferr.map(item).join('')+ferr.map(item).join('')+'</div>';}
function abrirOferta(nome){const pr=PRODUTOS.find(x=>x[2]===nome);if(!pr)return;const[, ,n,d,e,k,old]=pr;const preco=PRECOS[k]?.[2];if(preco==null||old==null)return;
const pct=Math.round((1-preco/old)*100);const eco=old-preco;
const dlg=$('#dlg-oferta');if(!dlg)return;
$('#of-img').src=FOTOS[n]||'';$('#of-img').alt=n;$('#of-nome').textContent=n;$('#of-desc').textContent=d+' · '+e;
$('#of-preco').innerHTML=`<s>${brl(old)}</s> <b>${brl(preco)}</b> <span class="of-economia">você economiza ${brl(eco)} (${pct}% off)</span>`;
$('#of-zap').href=zap(`Vi a oferta no site: ${n} por ${brl(preco)} (era ${brl(old)}). Quero aproveitar!`);
dlg.showModal();}
if($('#busca')&&$('#cat')){$('#busca').oninput=$('#cat').onchange=produtos;const soEl=$('#so-ofertas');if(soEl)soEl.onchange=produtos;produtos()}
if($('#precos'))$('#precos').innerHTML=Object.entries(PRECOS).map(([k,[n,u,p]])=>`<label>${n}<small>R$ por unidade (${u})</small><input type="number" min="0" step="0.01" data-k="${k}" value="${p??''}"></label>`).join('');
const precosEl=$('#precos');if(precosEl)precosEl.onchange=e=>{const k=e.target.dataset.k,x=e.target.value;PRECOS[k][2]=x===''||+x<0?null:+x;salvos[k]=PRECOS[k][2];store.set('precos',salvos);produtos();if(($('#prog')&&$('#prog').value==4))resultado()};
document.querySelectorAll('.faq-lista').forEach(el=>el.innerHTML=[['Como funciona a calculadora?','Escolha o serviço, informe as medidas, revise e gere a lista.'],['O orçamento é exato?','Não. É uma estimativa que deve ser confirmada na obra.'],['Como saber a quantidade de cimento?','Pelo volume de concreto ou argamassa e pelo traço, convertidos em sacos de 50 kg.'],['Quantos pisos comprar por m²?','Divida 1 m² pela área da peça e some as perdas. Em 60×60 cm, são cerca de 3,1 peças com 10%.'],['Como calcular a tinta?','Área sem portas e janelas × demãos ÷ rendimento.'],['O cálculo considera perdas?','Sim, nos materiais de alvenaria, concreto e assentamento, pelo percentual informado.'],['Os preços são atualizados?','Vêm do catálogo da loja. Confirme antes de comprar.'],['Posso pedir um orçamento personalizado?','Sim, pela opção personalizada ou pelo WhatsApp.'],['A loja faz entregas?','Sim. Consulte região e prazo.'],['Como falar com um atendente?','Use o botão do WhatsApp.']].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join(''));
/* Busca + abrir/fechar tudo na página exclusiva do FAQ */
const faqBusca=$('#faq-busca');
if(faqBusca){
  const listaFaq=$('#faq-lista'),itensFaq=[...listaFaq.querySelectorAll('details')],cont=$('#faq-count'),vazio=$('#faq-vazio');
  const zv=$('#faq-zap-vazio');if(zv)zv.href=zap('Olá! Tenho uma dúvida sobre a obra.');
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const filtrar=()=>{const q=norm(faqBusca.value.trim());let visiveis=0;
    itensFaq.forEach(d=>{const ok=!q||norm(d.textContent).includes(q);d.hidden=!ok;if(ok)visiveis++});
    if(vazio)vazio.hidden=visiveis>0;
    if(cont)cont.textContent=q?visiveis+' de '+itensFaq.length+' dúvidas encontradas':'';
  };
  faqBusca.addEventListener('input',filtrar);filtrar();
  const ab=$('#faq-abrir'),fe=$('#faq-fechar');
  if(ab)ab.onclick=()=>itensFaq.filter(d=>!d.hidden).forEach(d=>d.open=true);
  if(fe)fe.onclick=()=>itensFaq.forEach(d=>d.open=false);
}
if($('#info'))$('#info').innerHTML=`<h3>${LOJA.nome}</h3><p><b>WhatsApp:</b> ${LOJA.whatsapp||'A informar'}<br><b>Telefone:</b> ${LOJA.telefone}<br><b>Endereço:</b> ${LOJA.endereco}<br><b>Horário:</b> ${LOJA.horario}</p>`+(LOJA.endereco==='A informar'?'<p>Mapa disponível após cadastrar o endereço.</p>':`<a class="btn alt" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOJA.endereco)}">Abrir no mapa</a>`);
const zapEl=$('#zap');if(zapEl)zapEl.href=zap('Olá! Vim pelo site.');
const formC=$('#form-contato');if(formC)formC.onsubmit=e=>{e.preventDefault();open(zap(`Olá, sou ${$('#nome').value}. ${$('#msg').value}`),'_blank')};
const L=[['Política de privacidade','Os cálculos e preços ficam salvos neste navegador. Dados enviados pelo WhatsApp são usados apenas para o atendimento. Você pode pedir acesso ou exclusão (LGPD).'],['Termos de uso','A calculadora fornece estimativas, sem valor de proposta ou projeto técnico.'],['Uso e autorização de imagem','Imagens e marca não podem ser reproduzidas sem autorização. Fotos de clientes e obras só são publicadas com consentimento.']];
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{const[t,x]=L[b.dataset.l];$('#dlg h3').textContent=t;$('#dlg p').textContent=x;$('#dlg').showModal()});

// Order bumps: soma os complementos marcados ao total e inclui na mensagem/PDF
document.addEventListener('change',e=>{if(!e.target.matches('.bump input'))return;const tb=$('#total-bumps');if(!tb)return;const soma=bumpsMarcados().reduce((a,b)=>a+b[2],0);tb.textContent=brl(R0.total+soma)});
document.addEventListener('click',e=>{if(e.target.id!=='add-bumps')return;const sel=bumpsMarcados();const stEl=$('#st');if(!sel.length){if(stEl)stEl.textContent='Marque pelo menos um complemento para adicionar.';return}open(zap(texto()),'_blank')});
