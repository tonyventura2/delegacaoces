(() => {
'use strict';
const data={
ces:{title:'CES Las Vegas',location:'Las Vegas · Estados Unidos',image:'ces-ev',desc:'Uma imersão para descobrir lançamentos, novas tecnologias e oportunidades de negócio, com foco na interpretação estratégica do que está acontecendo no mundo.',benefits:['Inteligência artificial, robótica e tecnologias de consumo','Produtos inovadores e tendências emergentes','Agenda curada e networking executivo'],value:'CES Las Vegas'},
sxsw:{title:'SXSW',location:'Austin · Estados Unidos',image:'austin',desc:'Entenda as tendências de tecnologia, criatividade, mídia e comportamento que influenciam negócios e cultura.',benefits:['Tecnologia, futuro do trabalho e cultura','Novos modelos de negócio e criatividade','Troca de perspectivas e conexões com o ecossistema'],value:'SXSW Austin'},
nrf:{title:'NRF',location:'Nova York · Estados Unidos',image:'nyc',desc:'Entenda como as novas tecnologias impactam o varejo, a jornada do consumidor e a produtividade das empresas.',benefits:['Inteligência artificial e comércio digital','Experiência do cliente e novos formatos de loja','Perspectivas estratégicas para o varejo'],value:'NRF Nova York'},
viva:{title:'VivaTech',location:'Paris · França',image:'paris',desc:'Explore o ecossistema europeu de startups e inovação e conheça soluções que estão transformando indústrias.',benefits:['Inteligência artificial e tecnologia aplicada','Startups, inovação corporativa e oportunidades','Conexões com o ecossistema tecnológico europeu'],value:'VivaTech Paris'},
canton:{title:'Canton Fair',location:'Guangzhou · China',image:'chinafair',desc:'Descubra produtos, fornecedores e possibilidades de negócio em uma das grandes feiras internacionais da China.',benefits:['Pesquisa de produtos e novas categorias','Sourcing, fornecedores e oportunidades industriais','Leitura das tendências e visitas selecionadas'],value:'Canton Fair'},
china:{title:'China Tech',location:'China · Roteiro de inovação',image:'shanghai',desc:'Viva a China para além dos eventos: empresas, ecossistemas de inovação e modelos de negócios que ajudam a entender as transformações tecnológicas do país.',benefits:['IA, robótica, comércio digital e inovação','Visitas técnicas conforme agenda confirmada','Perspectivas sobre novas cadeias de valor'],value:'China Tech'}
};
const q=(s)=>document.querySelector(s),qa=(s)=>[...document.querySelectorAll(s)];
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
document.documentElement.classList.add('js');
const observer=new IntersectionObserver((entries)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{rootMargin:'0px 0px 8% 0px',threshold:0.04});
qa('.reveal').forEach(e=>observer.observe(e));
}
const menu=q('.menu-toggle'),nav=q('.nav-links');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
qa('.nav-links a').forEach(a=>a.addEventListener('click',closeMenu));
const filters=qa('.filter');
filters.forEach(f=>f.addEventListener('click',()=>{const region=f.dataset.filter;filters.forEach(g=>{g.classList.toggle('active',g===f);g.setAttribute('aria-pressed',String(g===f))});qa('.event-card').forEach(card=>{card.hidden=region!=='all' && region!==card.dataset.region;if(!card.hidden)card.classList.add('visible')})}));
const eventDialog=q('#event-dialog'),interest=q('#interest');
function prefill(value){if([...interest.options].some(o=>o.value===value))interest.value=value;}
qa('[data-prefill]').forEach(a=>a.addEventListener('click',()=>prefill(a.dataset.prefill)));
qa('[data-event]').forEach(b=>b.addEventListener('click',()=>{const x=data[b.dataset.event];if(!x)return;q('#dialog-image').className='dialog-image '+x.image;q('#dialog-location').textContent=x.location;q('#dialog-title').textContent=x.title;q('#dialog-desc').textContent=x.desc;q('#dialog-benefits').replaceChildren(...x.benefits.map(s=>{const li=document.createElement('li');li.textContent=s;return li}));q('#dialog-cta').dataset.value=x.value;eventDialog.showModal()}));
q('#dialog-cta').addEventListener('click',(e)=>{prefill(e.currentTarget.dataset.value);eventDialog.close()});
const gallery=q('#gallery-dialog');
qa('[data-gallery]').forEach(b=>b.addEventListener('click',()=>{const names={austin:'Austin',shanghai:'Shanghai',singapore:'Singapura'};const files={austin:'imersao-tecnologia-sxsw-austin.webp',shanghai:'imersao-tecnologica-china-shanghai.webp',singapore:'imersao-global-inovacao-singapura.webp'};q('#gallery-full').src='assets/'+files[b.dataset.gallery];q('#gallery-full').alt='Imagem ilustrativa de '+names[b.dataset.gallery];gallery.showModal()}));
qa('dialog').forEach(d=>{d.querySelector('.close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d)d.close()})});
q('#lead-form').addEventListener('submit',e=>{e.preventDefault();const name=q('#name').value.trim(),email=q('#email').value.trim(),event=interest.value,msg=q('#message').value.trim();const message='Olá! Quero receber informações sobre as imersões internacionais Beyond Tomorrow.\n\nNome: '+name+'\nE-mail: '+email+'\nImersão: '+event+(msg?'\nObjetivo: '+msg:'');const url='https://wa.me/5561996699997?text='+encodeURIComponent(message);window.open(url,'_blank','noopener,noreferrer');const status=q('#form-status');status.hidden=false;status.replaceChildren(document.createTextNode('Sua mensagem está pronta. Se o WhatsApp não abriu, '));const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='abra a conversa aqui.';a.style.textDecoration='underline';status.append(a)});
})();
