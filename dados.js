// Dados da loja: troque pelos reais. WhatsApp no formato 5545999999999
const LOJA={nome:'Consalter Materiais de Construção',whatsapp:'',telefone:'A informar',endereco:'Av. Felipe Wandscheer, 3475, Panorama, Foz do Iguaçu - PR, 85856-470',horario:'A informar'};
// Preços médios de referência pesquisados em lojas online brasileiras (dez/2026). Confirme na loja antes de comprar.
// chave: [material, unidade, preço]
const PRECOS={cimento:['Cimento 50 kg','sacos',38.9],cal:['Cal hidratada 20 kg','sacos',29.9],areia:['Areia média','m³',145],brita:['Brita 1','m³',185],bloco:['Blocos/tijolos','un',2.9],industrial:['Argamassa de assentamento 20 kg','sacos',34.9],colante:['Argamassa colante 20 kg','sacos',39.9],rejunte:['Rejunte','kg',14.9],piso:['Piso','m²',59.9],revest:['Revestimento','m²',49.9],tinta:['Tinta, lata 18 L','latas',249.9],selador:['Selador','L',11.9],aco:['Aço CA-50/60','kg',8.5],forma:['Fôrma de madeira','m²',44.9],imper:['Impermeabilizante polimérico','kg',21.9]};
// Coeficientes editáveis (referências usuais; confirmar com TCPO/SINAPI e fabricante)
const C={seco:1.3,secoConc:1.52,dCim:1400,dCal:600,colante:5,colanteGrande:8,densRejunte:1.6,acoLaje:80,acoFund:60,imper:3,porta:1.68,janela:1.2,industrial:1700};
// cat, emoji, nome, descrição, unidade, chave de preço, preço antigo (oferta, opcional)
const PRODUTOS=[['Cimentos','🧱','Cimento CP II','Votoran, Itambé, CSN e outras marcas. Uso geral em obras.','Saco 50 kg','cimento',44.9],['Cimentos','🧱','Cal hidratada Itaú 20 kg','Cal Itaú (Votorantim) para assentamento e reboco.','Saco 20 kg','cal'],['Areias e britas','⛰️','Areia média','Para concreto e argamassa.','Por m³','areia'],['Areias e britas','🪨','Brita 1','Para concreto estrutural.','Por m³','brita'],['Tijolos e blocos','🧱','Blocos e tijolos','Cerâmicos e de concreto.','Vários tamanhos','bloco'],['Pisos e porcelanatos','◻️','Porcelanato','Áreas internas.','Por m²','piso'],['Argamassas e rejuntes','🪣','Argamassa colante','Quartzolit e outras. Para pisos e revestimentos.','Saco 20 kg','colante'],['Tintas','🎨','Tinta acrílica','Suvinil, Coral e outras. Paredes internas e externas.','Lata 18 L','tinta',299.9],['Materiais hidráulicos','🚰','Tubos e conexões','Tigre e outras marcas. Água fria e esgoto.','Várias bitolas'],['Materiais elétricos','💡','Fios e disjuntores','Instalações residenciais.','Várias seções'],['Materiais para acabamento','🖌️','Massa corrida','Preparo de paredes internas.','Balde'],['Ferramentas','🔨','Espátula de aço 10 cm','Para massa corrida, gesso e reparos. Cabo emborrachado.','Unidade','espatula'],['Ferramentas','🧰','Kit ferramentas do pedreiro','Colher, desempenadeira dentada, espátula e martelo de borracha.','Kit 4 peças','kitferr',149.9],['Ferramentas','🛒','Carrinho de mão 55 L','Caçamba em aço galvanizado reforçado, pneu com câmara.','Unidade','carrinho'],['Ferramentas','🔨','Ferramentas manuais','Para obra e reforma.','Diversas']];

// Preços das ferramentas (mesmo formato de PRECOS)
PRECOS.espatula=['Espátula de aço 10 cm','un',14.9];PRECOS.kitferr=['Kit ferramentas do pedreiro','kit',119.9];PRECOS.carrinho=['Carrinho de mão 55 L','un',189.9];
// Order bumps: complementos sugeridos por tipo de obra (chave -> [nome, unidade, preço])
const BUMPS={'parede':[['Argamassa de assentamento','saco 20 kg',34.9],['Linha de pedreiro','unidade',9.9],['Prumo de centro','unidade',24.9]],'reboco':[['Argamassa de assentamento','saco 20 kg',34.9],['Taliscas para reboco','pacote',12.9]],'piso':[['Rejunte','kg',14.9],['Espaçadores de piso','pacote',8.9],['Desempenadeira dentada','unidade',19.9]],'pintura':[['Selador acrílico','L',11.9],['Lixa para parede','unidade',3.5],['Fita crepe','rolo',9.9]],'laje':[['Escoras metálicas','unidade',89.9],['Desmoldante','L',18.9]],'fund':[['Arame recozido','kg',12.9],['Fita métrica 5 m','unidade',19.9]],'muro':[['Argamassa de assentamento','saco 20 kg',34.9],['Arame recozido','kg',12.9]],'comodo':[['Rejunte','kg',14.9],['Selador acrílico','L',11.9],['Linha de pedreiro','unidade',9.9]]};
// Fotos reais de produtos em assets/produtos/ (troque o caminho quando tiver foto própria)
const FOTOS={abaixo:'',fund:'',parede:'',laje:'',reboco:'',piso:'',pintura:'',
'Cimento CP II':'assets/produtos/cimento-votoran.jpg',
'Cal hidratada Itaú 20 kg':'assets/produtos/cal-itau.jpg',
'Areia média':'assets/produtos/areia.jpg',
'Brita 1':'assets/produtos/brita.jpg',
'Blocos e tijolos':'assets/produtos/blocos.jpg',
'Porcelanato':'assets/produtos/porcelanato.jpg',
'Argamassa colante':'assets/produtos/argamassa.jpg',
'Tinta acrílica':'assets/produtos/tinta.jpg',
'Tubos e conexões':'assets/produtos/tubos.jpg',
'Fios e disjuntores':'assets/produtos/fios.jpg',
'Ferramentas manuais':'assets/produtos/ferramentas.jpg',
'Massa corrida':'assets/produtos/massa-corrida.jpg',
'Espátula de aço 10 cm':'assets/produtos/espatula.jpg',
'Kit ferramentas do pedreiro':'assets/produtos/kit-ferramentas.webp',
'Carrinho de mão 55 L':'assets/produtos/carrinho.webp'};
