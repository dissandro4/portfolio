/* Textos, idioma, trilho, lista, galeria e a sala de demonstração. */
{const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],OB=window.OBRAS,film=$('#inicio');
let lang='pt';try{lang=localStorage.getItem('ds-lingua')||'pt'}catch(_){}
const L=()=>lang==='en'?1:0,nome=o=>L()&&o.nomeEn||o.nome,suave=matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
/* cor clara o bastante para texto sobre preto */
const clara=h=>`color-mix(in srgb,${h} 62%,#fff)`;
const cap=$('#capitulos'),tri=$('#trilho'),lis=$('#lista'),sala=$('#sala');let atual=-1,ultimo=-2,aberta=null;
cap.innerHTML=OB.map((o,i)=>`<article class="cap" data-cap="${i+1}" data-id="${o.id}" style="--c2:${clara(o.cor)}"><p class="tipo"></p><h2></h2><p class="frase"></p><div class="acoes"><button class="bt ouro" type="button" data-ab="${i}"></button>${o.link?`<a class="bt" target="_blank" rel="noopener" href="${o.link[0]}"></a>`:''}</div></article>`).join('');
tri.innerHTML=OB.map((o,i)=>`<button type="button" data-ir="${i}"><span></span></button>`).join('');
lis.innerHTML=OB.map((o,i)=>`<li data-g="${o.grupo}"><button type="button" data-ab="${i}"><b></b><span></span><i></i></button></li>`).join('');
/* número da foto, proporção, legenda pt, legenda en */
const RT=['Retrato','Portrait'],PB=['Fotografia em preto e branco','Black and white photograph'],RP=['Retrato em preto e branco','Black and white portrait'],p1=[1800,1232],p2=[1333,2000],p3=[1500,2000];
const FT=[[18,p2,RT],[1,p1,PB],[15,p2,RT],[9,[2000,1414],['Cena dirigida','Staged scene']],[12,p3,RT],[8,p1,PB],[11,p3,RP],[19,p2,RT],[3,p1,PB],[13,p3,RT],[16,[2000,1333],RT],[20,p2,RT],[5,p1,PB],[14,p3,RT],[17,p2,RP],[7,p1,PB],[10,[1479,2000],RT],[21,p2,RT],[2,p1,PB],[4,p1,PB],[6,p1,PB]];
$('#tira').innerHTML=FT.map(([f,[w,h]],i)=>`<button type="button" data-f="${i}" style="--r:${w}/${h}"><img src="img/foto-${f}.webp" loading="lazy" width="${w}" height="${h}" alt=""></button>`).join('');
const gr=$('#grande'),mostra=i=>{gr.i=(i+FT.length)%FT.length;const m=gr.querySelector('img'),[f,[w,h],t]=FT[gr.i];m.width=w;m.height=h;m.src=`img/foto-${f}.webp`;m.alt=t[L()];gr.querySelector('p').textContent=`${t[L()]}, ${gr.i+1} / ${FT.length}`};
$('#tira').onclick=e=>{const b=e.target.closest('button');if(b){mostra(+b.dataset.f);gr.showModal()}};
gr.onclick=e=>{const b=e.target.closest('button');if(b?.dataset.d)mostra(gr.i+ +b.dataset.d);else if(e.target.tagName!=='IMG')gr.close()};
gr.onkeydown=e=>{if(/Arrow(Left|Right)/.test(e.key)){e.preventDefault();mostra(gr.i+(e.key==='ArrowLeft'?-1:1))}};gr.onclose=()=>$(`#tira [data-f="${gr.i}"]`).focus({preventScroll:true});
/* texto da abertura: três versões, uma a cada 8 horas (meia-noite, 8h e 16h no relógio do visitante); a cada dia a fila anda uma casa, para que o mesmo horário não veja sempre a mesma */
const TX=[[['Da ideia ao produto. <em>Uma assinatura.</em>','From idea to product. <em>One signature.</em>'],['Dissandro Santos concebe, desenha e dirige produtos digitais, livros e séries fotográficas. Vinte e duas criações, da estratégia ao último detalhe.','Dissandro Santos conceives, designs and directs digital products, books and photographic series. Twenty-two works, from strategy to the last detail.']],
[['Produto, imagem e palavra. <em>Uma só direção.</em>','Product, image and word. <em>One direction.</em>'],['Dissandro Santos, fundador e arquiteto de produto. Vinte e duas criações em software, inteligência artificial, livros e fotografia.','Dissandro Santos, founder and product architect. Twenty-two works in software, artificial intelligence, books and photography.']],
[['Dissandro Santos. <em>Arquiteto de produto.</em>','Dissandro Santos. <em>Product architect.</em>'],['Software, inteligência artificial, livros e fotografia. Trabalhos selecionados.','Software, artificial intelligence, books and photography. Selected work.']]];
const vez=(d=new Date())=>(Math.floor(d.getHours()/8)+Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5))%3,abertura=(k=vez())=>['h1','p'].forEach((s,j)=>{const x=$('.abre '+s);x.dataset.pt=TX[k][j][0];x.dataset.en=TX[k][j][1];x.innerHTML=TX[k][j][L()?1:0]});let vezAtual=vez();setInterval(()=>{if(vez()!==vezAtual)abertura(vezAtual=vez())},6e4);
$$('[data-en]').forEach(e=>e.dataset.pt=e.innerHTML);abertura();window.ABERTURA=abertura;
function idioma(){const e=L();document.documentElement.lang=e?'en':'pt-BR';$$('[data-en]').forEach(x=>x.innerHTML=e?x.dataset.en:x.dataset.pt);const b=$('#lingua');b.textContent=e?'PT':'EN';b.setAttribute('aria-label',e?'Mudar para português':'Switch to English');
 $$('.cap[data-cap]').slice(1).forEach((c,i)=>{const o=OB[i];c.querySelector('.tipo').textContent=o.tipo[e];c.querySelector('h2').textContent=nome(o);c.querySelector('.frase').textContent=o.frase[e];c.querySelector('button').textContent=e?'Try the demo':'Ver demonstração';const a=c.querySelector('a');if(a)a.textContent=o.link[1+e]});
 $$('#trilho button').forEach((b,i)=>{b.firstChild.textContent=nome(OB[i]);b.setAttribute('aria-label',nome(OB[i]))});
 $$('#lista button').forEach((b,i)=>{b.children[0].textContent=nome(OB[i]);b.children[1].textContent=OB[i].tipo[e];b.children[2].textContent=e?'Open':'Abrir'});
 $$('#tira img').forEach((m,i)=>m.alt=`${FT[i][2][e]} ${i+1}`);const[ga,gd,gf]=gr.querySelectorAll('button');ga.ariaLabel=e?'Previous photo':'Foto anterior';gd.ariaLabel=e?'Next photo':'Próxima foto';gf.ariaLabel=e?'Close':'Fechar';
 $('#fa').ariaLabel=e?'Previous photo':'Foto anterior';$('#fd').ariaLabel=e?'Next photo':'Próxima foto';$$('.fecha').forEach(x=>x.ariaLabel=e?'Close':'Fechar');if(aberta!==null)monta(aberta)}
$('#lingua').onclick=()=>{lang=L()?'pt':'en';try{localStorage.setItem('ds-lingua',lang)}catch(_){}idioma()};

window.PAGINA={get L(){return L()},
 capitulo(s,i,H0,Lc,FIM){const q=s<.5?0:s<H0-.3||s>FIM-.98||i<0?-1:i+1;if(q!==ultimo){$$('.cap').forEach(c=>{const k=+c.dataset.cap;c.classList.toggle('on',k===q);c.classList.toggle('foi',q>k||q<0)});ultimo=q;atual=q-1;$$('#trilho button').forEach((b,j)=>b.setAttribute('aria-current',String(j===atual)))}
  tri.childNodes.forEach((b,j)=>{const p=Math.min(1,Math.max(0,(s-H0-j*Lc+.3)/Lc)).toFixed(3);if(b.p!==p){b.p=p;b.style.setProperty('--p',p)}})},
 toque(){if(atual>=0)abre(atual)},
 plano(){$$('.cap').slice(1).forEach((c,i)=>{if(!c.querySelector('img')){const m=new Image();m.loading='lazy';m.src='img/'+OB[i].img[0]+'.webp';m.alt=nome(OB[i]);c.append(m)}})}};
const ir=i=>window.FIO&&!film.classList.contains('plano')?scrollTo({top:FIO.ir(i),behavior:suave}):$(`.cap[data-cap="${i+1}"]`).scrollIntoView({behavior:suave});
$('#comecar').onclick=()=>ir(0);tri.onclick=e=>{const b=e.target.closest('button');if(b)ir(+b.dataset.ir)};
$('#pausa').onclick=e=>{const b=e.currentTarget,v=b.classList.toggle('on');b.ariaLabel=v?(L()?'Resume animation':'Continuar animação'):(L()?'Pause animation':'Pausar animação');window.FIO?.pausa(v)};

/* sala */
function monta(i){const o=OB[i],e=L();window.DEMOS.para?.();$('#sala').style.setProperty('--c2',clara(o.cor));$('#ficha').innerHTML='<p class="tipo"></p><h2 id="salaNome"></h2><p></p><p class="est"></p><div class="demo"></div><div class="acoes"></div>';const f=$('#ficha').children;f[0].textContent=o.tipo[e];f[1].textContent=nome(o);f[2].textContent=o.mais[e];f[3].textContent=o.estado[e];
 f[5].innerHTML=(o.link?`<a class="bt ouro" target="_blank" rel="noopener" href="${o.link[0]}">${o.link[1+e]}</a>`:'')+(o.link2?`<a class="bt" target="_blank" rel="noopener" href="${o.link2[0]}">${o.link2[1+e]}</a>`:'')+(o.par?`<button class="bt par" type="button">${e?'See':'Ver'} ${nome(OB.find(z=>z.id===o.par))}</button>`:'')+`<button class="bt" type="button">${e?'Next work':'Próxima criação'}</button>`;const vaiA=k=>{aberta=k;monta(aberta);$('.salaC').scrollTop=sala.scrollTop=$('#ficha').scrollTop=0;f[5].isConnected||$('#ficha button')?.focus({preventScroll:true})};f[5].lastChild.onclick=()=>vaiA((i+1)%OB.length);if(o.par)f[5].querySelector('.par').onclick=()=>vaiA(OB.findIndex(z=>z.id===o.par));
 $('#midia').innerHTML=o.img.map((m,j)=>`<img ${/^(eco-|saiph-|sauva[pd]-(?!tela)|tear-|skillastrum-|noun-tela|oneplug-tela)/.test(m)?`srcset="img/${m}.webp 2000w,img/${m}-4k.webp 3840w" sizes="(max-width:900px) 100vw,60vw" `:''}src="img/${m}.webp" class="${/looping|tecelagem-(3|en|branca)/.test(m)?'fina':''}" alt="${e?'Screen':'Imagem'} ${j+1}: ${nome(o)}">`).join('');$('#midia').scrollTop=0;window.DEMOS[o.id](f[4],e)}
function abre(i){aberta=i;monta(i);sala.showModal()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ab]');if(b)abre(+b.dataset.ab)});
$('#sala .fecha').onclick=()=>sala.close();sala.addEventListener('close',()=>{if(sala.open)return;window.DEMOS.para?.();const i=aberta;aberta=null;window.FIO?.acorda();if(i!==null&&i!==atual&&atual>=0&&ultimo>0&&scrollY<film.offsetTop+film.offsetHeight-innerHeight)scrollTo({top:FIO.ir(i),behavior:'auto'})});

/* lista */
$$('.filtros button').forEach(b=>b.onclick=()=>{$$('.filtros button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$$('#lista li').forEach(l=>l.hidden=!!b.dataset.g&&l.dataset.g!==b.dataset.g)});
if(matchMedia('(hover:hover)').matches){const o=$('#olho');lis.addEventListener('pointermove',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.ab;if(o.i!==i){o.i=i;o.src='img/'+OB[i].img[0]+'.webp'}o.hidden=false;const w=o.offsetWidth,h=o.offsetHeight||240;o.style.transform=`translate(${Math.min(innerWidth-w-20,e.clientX+34)}px,${Math.min(innerHeight-h-20,Math.max(20,e.clientY-h/2))}px)`});lis.addEventListener('pointerleave',()=>o.hidden=true);addEventListener('scroll',()=>o.hidden=true,{passive:true})}
const ti=$('#tira'),anda=d=>ti.scrollBy({left:d*ti.clientWidth*.7,behavior:suave});$('#fa').onclick=()=>anda(-1);$('#fd').onclick=()=>anda(1);ti.onkeydown=e=>{if(/Arrow(Left|Right)/.test(e.key)){e.preventDefault();anda(e.key==='ArrowLeft'?-1:1)}};
$('#copiar').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('dissandro@icloud.com');b.textContent=L()?'Copied':'Copiado'}catch(_){b.textContent=L()?'Select the address beside':'Selecione o endereço ao lado'}};
new IntersectionObserver(x=>$('.topo').classList.toggle('cheio',!x[0].isIntersecting)).observe(film);
addEventListener('DOMContentLoaded',idioma)}
