/* Painel do professor e da coordenação. Os dados vêm só das funções bb_* do banco (banco.sql).
   Textos das questões e atividades vêm do arquivo de conteúdo publicado no site do jogo;
   a cópia desta pasta é a reserva para quando não há internet. */
(()=>{
'use strict';
// ao criar o conteúdo de outro ano, inclua aqui: código do ano: [nome, arquivo]
const ANOS={a6:['6º ano','ano6.js']};
const DISC={por:'Português',mat:'Matemática',cie:'Ciências',his:'História',geo:'Geografia'};
const PAINEL='https://cincoregioes-star.github.io/acompanhamento-escolar/';
const SITE='https://cincoregioes-star.github.io/beberibe-em-blocos/';
// chave de uma escola de teste, para mostrar um botão de entrada com um toque; vazio esconde o botão
const TESTE='';
const MINIMO=5;               // com menos alunos que isso no tema, o painel não sugere medida
const RETOMAR=50,REFORCO=70;  // % de acerto na primeira tentativa que separa as medidas

const $=s=>document.querySelector(s),app=$('#app'),janela=$('#janela');
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pct=(a,b)=>b?Math.round(100*a/b):0;
const cod=c=>c.slice(0,4)+'-'+c.slice(4);
const E={chave:'',demo:false,eu:null,turma:0,dias:0,aba:'geral',disc:'',linhas:[],alunos:[]};
const Q={};                   // questões por código: {d,tema,p,op,exp,bncc,atividade}

/* ---------- conteúdo ---------- */
const anosProntos={};
const carregarAno=a=>anosProntos[a]??=new Promise((ok,erro)=>{
  if(!ANOS[a])return ok();
  const abrir=(src,falha)=>{const s=document.createElement('script');s.src=src;s.onerror=falha;s.onload=pronto;document.head.appendChild(s);};
  const pronto=()=>{const c=window.CONTEUDO,at={};
    for(const [d,ts] of Object.entries(c.trilha))for(const t of ts){at[d+':'+t.tema]=t;
      for(const [id,,p,o0,o1,o2,o3,exp] of t.questoes)Q[id]={ano:c.codigo,d,tema:t.tema,p,op:[o0,o1,o2,o3],exp,bncc:t.bncc,atividade:t.atividade};}
    for(const [k,m] of Object.entries(c.missoes))Q[`${c.codigo}-m-${k}`]={ano:c.codigo,d:m.d,tema:m.tema,p:m.p||'Conta feita pelo jogo na feira',op:m.op,exp:m.dica,bncc:m.bncc,atividade:at[m.d+':'+m.tema]?.atividade,missao:true};
    ok();};
  abrir(SITE+'conteudo/'+ANOS[a][1],()=>abrir(ANOS[a][1],()=>{delete anosProntos[a];erro(new Error('O arquivo de questões não abriu.'));}));
});

/* ---------- chamadas ---------- */
const chamar=(f,d={})=>E.demo?demo(f,d):NUVEM.chamar(f,{chave:E.chave,...d});
const textoErro=e=>e.recusa?e.message:e.semFuncao?'O banco de dados do painel ainda não foi criado. Rode o arquivo banco.sql no Supabase e tente de novo.':'Não consegui falar com o banco. Verifique a internet e tente de novo.';
function recado(t){const r=$('#recado');r.textContent=t;r.style.display='block';clearTimeout(recado.t);recado.t=setTimeout(()=>r.style.display='none',4500);}
// com janela aberta, o erro aparece dentro dela
async function tentar(fn){try{return await fn();}catch(e){console.error(e);const lugar=janela.open&&janela.querySelector('.erro');lugar?lugar.textContent=textoErro(e):recado(textoErro(e));}}

/* ---------- entrada ---------- */
const guardada=()=>{try{return sessionStorage.bbChave||localStorage.bbChave||'';}catch{return '';}};
function guardar(chave,lembrar){try{sessionStorage.bbChave=chave;if(lembrar)localStorage.bbChave=chave;}catch{}}
function esquecer(){try{delete sessionStorage.bbChave;delete localStorage.bbChave;}catch{}}
function telaEntrada(erro=''){
  if(janela.open)janela.close();
  app.innerHTML=`<div class="porta"><div class="cartao"><img class="logo" src="arte/logo.webp" alt="Beberibe em Blocos"><h1>Painel do professor e da coordenação</h1>
  <form data-f="entrar"><label>Chave de acesso<input type="password" name="chave" autocomplete="current-password" placeholder="16 letras e números" required></label>
  <label class="marcar"><input type="checkbox" name="lembrar">Lembrar neste aparelho, só se ele for seu</label>
  <p class="erro" role="alert">${esc(erro)}</p><button class="forte">Entrar</button>${TESTE?'<button type="button" data-a="teste">Entrar na escola de teste</button>':''}<button type="button" data-a="demo">Ver demonstração</button></form>
  <p class="sub">A coordenação entrega a chave de cada professor.</p></div></div>`;
}
async function entrar(chave,lembrar){
  E.chave=chave;
  try{E.eu=await chamar('bb_entrar');}
  catch(e){if(e.recusa)esquecer();return telaEntrada(textoErro(e));}
  if(!E.demo)guardar(chave,lembrar);
  const ts=E.eu.turmas;
  if(!ts.some(t=>t.id===E.turma))E.turma=ts[0]?.id||0;
  E.aba=E.eu.papel==='admin'?'admin':'geral';
  await carregar();
}
async function recarregarEu(){E.eu=await chamar('bb_entrar');if(E.turma&&!E.eu.turmas.some(t=>t.id===E.turma))E.turma=E.eu.turmas[0]?.id||0;}
async function carregar(){
  if(E.eu.papel==='admin')return desenhar();
  try{
    const desde=E.dias?new Date(Date.now()-E.dias*864e5).toISOString():null;
    await Promise.all([...new Set(E.eu.turmas.map(t=>t.ano))].map(carregarAno));
    [E.linhas,E.alunos]=E.eu.turmas.length?await Promise.all([chamar('bb_resultados',{turma:E.turma||null,desde}),E.turma?chamar('bb_alunos',{turma:E.turma}):[]]):[[],[]];
    E.linhas=E.linhas.filter(l=>Q[l[2]]);
    desenhar();
  }catch(e){console.error(e);desenhar();recado(e.recusa===undefined?e.message:textoErro(e));}
}

/* ---------- contas ---------- */
// l = [turma, aluno, questão, acertou na 1ª, acertou depois, opção]
function juntar(linhas,chaveDe){
  const m=new Map();
  for(const l of linhas){const k=chaveDe(l);if(k==null)continue;
    let g=m.get(k);if(!g)m.set(k,g={k,n:0,de1:0,dep:0,nao:0,alunos:new Set(),linhas:[]});
    g.n++;if(l[3])g.de1++;else if(l[4])g.dep++;else g.nao++;g.alunos.add(l[1]);g.linhas.push(l);}
  return [...m.values()].map(g=>({...g,pct:pct(g.de1,g.n)}));
}
const temaDe=l=>Q[l[2]].d+':'+Q[l[2]].tema;
const nomeTema=k=>k.slice(4);
const totalAlunos=()=>E.eu.turmas.filter(t=>!E.turma||t.id===E.turma).reduce((s,t)=>s+t.alunos,0);
// 0 poucas respostas, 1 retomar com todos, 2 reforço em grupo, 3 avançar
const nivel=g=>g.alunos.size<Math.min(MINIMO,Math.max(1,totalAlunos()))?0:g.pct<RETOMAR?1:g.pct<REFORCO?2:3;
const NIVEIS=['◌ Poucas respostas','▲ Retomar com todos','◆ Reforço em grupo','● Pode avançar'];
const comDificuldade=g=>juntar(g.linhas,l=>l[1]).filter(a=>a.n>=2&&a.pct<RETOMAR).map(a=>a.k);
const nomeAluno=id=>E.alunos.find(a=>a.id===id)?.nome||'Aluno';
// erro que se repete: a mesma opção errada marcada por boa parte da turma
function confusao(g){
  let pior=null;
  for(const q of juntar(g.linhas,l=>l[2])){
    const cont={};for(const l of q.linhas)if(!l[3]&&l[5]>0)cont[l[5]]=(cont[l[5]]||0)+1;
    for(const [o,n] of Object.entries(cont))if(n>=3&&n/q.n>=.3&&Q[q.k].op?.[o]&&(!pior||n/q.n>pior.f))pior={q:Q[q.k],o:+o,n,f:n/q.n,t:q.n};
  }
  return pior;
}

/* ---------- desenho ---------- */
const IC={geral:'<path d="M3 13h6V4H3zM15 20h6V11h-6zM3 20h6v-3H3zM15 7h6V4h-6z"/>',questoes:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 17h.01"/>',alunos:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3.200 2.700 3.500 5.500"/>',turma:'<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="M7 10h5M7 14h3M16 10v4"/>',escola:'<path d="M12 3 2 8.500l10 5.500 10-5.500zM6 11v5c2 2.300 10 2.300 12 0v-5"/>',admin:'<path d="M4 21V9l8-6 8 6v12M9.500 21v-6h5v6"/>',chave:'<circle cx="8" cy="15" r="4.500"/><path d="m11.500 11.500 8-8M16 7l3 3"/>',sair:'<path d="M14 4h5v16h-5M3 12h11M10 8l4 4-4 4"/>',mais:'<path d="M12 5v14M5 12h14"/>',copiar:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 4H6a2 2 0 0 0-2 2v10"/>',folha:'<path d="M6 9V3h12v6M6 17H3v-8h18v8h-3M7 14h10v7H7z"/>',baixar:'<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',girar:'<path d="M20 11a8 8 0 1 0-2 6M20 4v7h-7"/>'};
const ic=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const LEG=`<div class="legenda"><span><i style="background:var(--de1)"></i>Acertou de primeira</span><span><i style="background:var(--dep)"></i>Errou e acertou depois</span><span><i style="background:var(--nao)"></i>Ainda não acertou</span></div>`;
const dica=(nome,g)=>`${nome}\nDe primeira: ${g.de1} (${g.pct}%)\nDepois: ${g.dep} (${pct(g.dep,g.n)}%)\nAinda não: ${g.nao} (${pct(g.nao,g.n)}%)\n${g.n} respostas de ${g.alunos.size} aluno(s)`;
const partes=g=>[['de1',g.de1],['dep',g.dep],['nao',g.nao]].filter(x=>x[1]);
const barra=g=>`<span class="barra">${partes(g).map(([c,v])=>`<i style="flex:${v} 0 0;background:var(--${c})"></i>`).join('')}</span>`;
function anel(g,texto=''){
  let ja=0;const ps=partes(g),fresta=ps.length>1?1.2:0;
  return `<span class="anel"><svg viewBox="0 0 100 100" aria-hidden="true">${ps.map(([c,v])=>{const t=100*v/g.n,s=`<circle cx="50" cy="50" r="43" pathLength="100" stroke="var(--${c})" stroke-dasharray="${Math.max(.6,t-fresta)} 100" stroke-dashoffset="${-ja}"/>`;ja+=t;return s;}).join('')}</svg><b>${g.pct}%${texto?`<small>${texto}</small>`:''}</b></span>`;
}
const selo=n=>`<span class="selo n${n}">${NIVEIS[n]}</span>`;
const iniciais=n=>{const p=n.replace(/[^\p{L}\p{N} ]/gu,'').trim().split(/\s+/);return esc(((p[0]?.[0]||'?')+(p.length>1?p.at(-1)[0]:'')).toUpperCase());};
const quem=n=>`<span class="quem"><i>${iniciais(n)}</i>${esc(n)}</span>`;
function tabela(gs,nome){return `<details class="tab"><summary>Ver em tabela</summary><div class="rolar"><table><tr><th>Item</th><th class="n">Alunos</th><th class="n">Respostas</th><th class="n">De primeira</th><th class="n">Depois</th><th class="n">Ainda não</th></tr>${gs.map(g=>`<tr><td>${esc(nome(g))}</td><td class="n">${g.alunos.size}</td><td class="n">${g.n}</td><td class="n">${g.de1}</td><td class="n">${g.dep}</td><td class="n">${g.nao}</td></tr>`).join('')}</table></div></details>`;}
function grafico(gs,nome,comNivel){
  return LEG+gs.map(g=>`<div class="linha${comNivel?'':' curta'}" tabindex="0" data-dica="${esc(dica(nome(g),g))}"><span>${esc(nome(g))}</span>${barra(g)}<span class="pct">${g.pct}%</span>${comNivel?selo(nivel(g)):''}</div>`).join('')+tabela(gs,nome);
}
const turmaAtual=()=>E.eu.turmas.find(t=>t.id===E.turma);
const PAPEL={admin:'Administração',coordenador:'Coordenação',professor:'Professor(a)'};
function desenhar(){
  const eu=E.eu,co=eu.papel==='coordenador',tem=eu.turmas.length;
  const abas=eu.papel==='admin'?[['admin','Escolas']]:[['geral','Início'],...(tem?[['questoes','Questões'],['alunos','Alunos'],['turma','Códigos']]:[]),...(co?[['escola','Equipe']]:[])];
  const filtro=tem&&['geral','questoes','alunos','turma'].includes(E.aba);
  app.innerHTML=`${E.chave===TESTE&&TESTE?'<p class="demo"><b>Escola de teste.</b> Alunos inventados. Código livre para usar no jogo: <b>ALUNO222</b> (letra O, números 222)</p>':''}${E.demo?'<p class="demo"><b>Demonstração.</b> Escola, alunos e respostas inventados. Nada fica gravado.</p>':''}<div class="casca">
  <aside><img class="logo" src="arte/logo.webp" alt="Beberibe em Blocos"><nav class="${abas.length<2?'so':''}">${abas.map(([k,n])=>`<button data-a="aba" data-v="${k}" class="${E.aba===k?'sel':''}"${E.aba===k?' aria-current="page"':''}>${ic(k)}${n}</button>`).join('')}</nav>
  <div class="conta"><p><b>${esc(eu.nome)}</b><small>${PAPEL[eu.papel]}${eu.escola?' · '+esc(eu.escola):''}</small></p>${E.demo||E.chave===TESTE?'':`<button data-a="minhaChave" aria-label="Trocar minha chave">${ic('chave')}<span>Trocar minha chave</span></button>`}<button data-a="sair" aria-label="Sair">${ic('sair')}<span>Sair</span></button></div></aside>
  <div class="corpo"><div class="faixa">${filtro?`<select data-m="turma" aria-label="Turma">${eu.turmas.map(t=>`<option value="${t.id}"${t.id===E.turma?' selected':''}>${esc(t.nome)}</option>`).join('')}${tem>1?`<option value="0"${E.turma?'':' selected'}>Todas as turmas</option>`:''}</select>
  ${E.aba==='turma'?`<span class="fim"><button data-a="novaTurma">${ic('mais')}Nova turma</button></span>`:`<span class="pilulas" role="group" aria-label="Período">${[[0,'Tudo'],[30,'30 dias'],[7,'7 dias']].map(([v,n])=>`<button data-a="dias" data-v="${v}" class="${v===E.dias?'sel':''}" aria-pressed="${v===E.dias}">${n}</button>`).join('')}</span>
  ${E.aba==='geral'?'':`<select data-m="disc" aria-label="Disciplina"><option value="">Todas as disciplinas</option>${Object.entries(DISC).map(([k,n])=>`<option value="${k}"${k===E.disc?' selected':''}>${n}</option>`).join('')}</select>`}<span class="fim"><button data-a="atualizar">${ic('girar')}Atualizar</button><button data-a="csv">${ic('baixar')}Planilha</button></span>`}`:''}</div>
  <main>${({geral,questoes,alunos,turma,escola,admin}[E.aba])()}</main></div></div>`;
}
/* começo: mostra o que já foi feito e um só próximo passo */
function comeco(){
  const eu=E.eu,t=turmaAtual()||eu.turmas[0],co=eu.papel==='coordenador',al=eu.turmas.reduce((s,x)=>s+x.alunos,0);
  const ps=[
    [eu.turmas.length,'Crie a primeira turma',eu.turmas.length?`${eu.turmas.length} turma(s): ${eu.turmas.map(x=>x.nome).join(', ')}`:'Por exemplo, 6º A - manhã.','novaTurma','Criar turma'],
    [al,'Adicione os alunos',al?`${al} aluno(s) com código.`:'O painel cria um código para cada aluno.','novosAlunos','Adicionar alunos'],
    ...(co?[[eu.professores.length,'Convide os professores',eu.professores.length?`${eu.professores.length} professor(es) com chave.`:'Cada um recebe a própria chave e vê só as suas turmas.','novoProfessor','Convidar professor']]:[]),
    [0,'Entregue os códigos e espere as respostas','O aluno digita o código no jogo e responde. Os gráficos aparecem aqui sozinhos.','verCodigos','Ver códigos']];
  const atual=ps.findIndex(p=>!p[0]);
  return `<section class="capa"><h1>${atual?'Falta pouco para ver os resultados':`Boas-vindas, ${esc(eu.nome)}`}</h1><p>${esc(eu.escola)}. Siga os passos abaixo. O destacado é o próximo.</p></section>
  <section class="cartao"><ol class="guia">${ps.map(([ok,n,d,a,b],i)=>`<li class="${ok?'feito':i===atual?'agora':''}"><i>${ok?'✓':i+1}</i><div><h3>${n}</h3><small>${esc(d)}</small></div>${i===atual||ok&&i<3&&a!=='verCodigos'?`<button class="${i===atual?'forte':''}" data-a="${a}">${ok?(a==='novosAlunos'?'Adicionar mais':a==='novaTurma'?'Criar outra':'Convidar outro'):b}</button>`:''}</li>`).join('')}</ol></section>`;
}
const semRespostas=()=>`<div class="cartao vazio"><img src="arte/praca.webp" alt=""><h2>Ainda não há respostas neste período</h2><p>Elas aparecem aqui assim que os alunos jogarem com o código.</p><div class="acoes"><button class="forte" data-a="aba" data-v="turma">Ver códigos da turma</button></div></div>`;
function geral(){
  const L=E.linhas;
  if(!L.length)return E.dias?semRespostas():comeco();
  const tudo=juntar(L,()=>1)[0],temas=juntar(L,temaDe).sort((a,b)=>a.pct-b.pct||b.n-a.n),pedem=temas.filter(g=>[1,2].includes(nivel(g)));
  const foco=turmaAtual()?.foco||[];
  const passo=g=>{
    const nv=nivel(g),c=confusao(g),dif=comDificuldade(g),ex=Q[g.linhas[0][2]],em=foco.includes(g.k);
    return `<article class="passo n${nv}"><div class="alto"><div><h3>${esc(nomeTema(g.k))}</h3><small>${DISC[ex.d]}</small></div>${anel(g)}</div><div>${selo(nv)}</div>
    <p>${nv===1?'Mais da metade das respostas foi errada na primeira tentativa. Explique de novo para todos.':`Parte da turma já domina. ${E.turma?`Separe um grupo com ${dif.length||'quem mais erra'}${dif.length?' aluno(s)':''}.`:'Escolha uma turma para ver quem precisa de ajuda.'}`}</p>
    ${ex.atividade?`<div class="nota"><b>Atividade sugerida</b>${esc(ex.atividade)}</div>`:''}
    ${c?`<div class="nota"><b>Erro que se repete</b>Em "${esc(c.q.p)}", ${c.n} de ${c.t} marcaram "${esc(c.q.op[c.o])}". A resposta é "${esc(c.q.op[0])}".</div>`:''}
    ${E.turma&&dif.length?`<div><small>Precisam de ajuda</small><div class="gente">${dif.map(nomeAluno).sort().map(n=>`<span>${esc(n)}</span>`).join('')}</div></div>`:''}
    ${E.turma?`<div class="acoes"><button data-a="foco" data-v="${esc(g.k)}" class="${em?'':'forte'}">${em?'✓ Tarefa no jogo (tirar)':'Pedir como tarefa no jogo'}</button></div>`:''}</article>`;};
  const ds=juntar(L,l=>Q[l[2]].d).sort((a,b)=>Object.keys(DISC).indexOf(a.k)-Object.keys(DISC).indexOf(b.k)),nd=g=>DISC[g.k];
  return `<section class="capa"><div class="resumo"><div><h1>${pedem.length?`${esc(nomeTema(pedem[0].k))}: só ${pedem[0].pct}% de acerto de primeira`:'Nenhum tema com respostas suficientes está abaixo de 70%'}</h1><p>${pedem.length?`É o tema mais urgente ${E.turma?'desta turma':'das turmas'}. ${pedem.length} de ${temas.length} temas pedem atenção.`:'Continue acompanhando: a medida aparece quando pelo menos 5 alunos respondem o tema.'}</p>
  <div class="numeros"><div><b>${tudo.alunos.size}/${totalAlunos()}</b>alunos responderam</div><div><b>${tudo.n.toLocaleString('pt-BR')}</b>questões respondidas</div><div><b>${pedem.length}</b>temas para retomar ou reforçar</div></div></div>${anel(tudo,'de primeira')}</div></section>
  ${pedem.length?`<section class="cartao"><div class="topo"><div><h2>O que fazer agora</h2><p class="sub">Do mais urgente para o menos.</p></div></div><div class="passos">${pedem.slice(0,3).map(passo).join('')}</div>${pedem.length>3?`<details class="tab"><summary>Ver mais ${pedem.length-3} tema(s)</summary><div class="passos">${pedem.slice(3).map(passo).join('')}</div></details>`:''}</section>`:''}
  ${E.turma?'':`<section class="cartao"><h2>Turmas</h2><p class="sub">Acertos na primeira tentativa.</p>${grafico(juntar(L,l=>l[0]).sort((a,b)=>a.pct-b.pct),g=>E.eu.turmas.find(t=>t.id===g.k)?.nome||'')}</section>`}
  <section class="cartao"><h2>Disciplinas</h2><p class="sub">Acertos na primeira tentativa.</p>${LEG}<div class="discs">${ds.map(g=>`<div tabindex="0" data-dica="${esc(dica(nd(g),g))}">${anel(g)}<h3>${nd(g)}</h3>${selo(nivel(g))}</div>`).join('')}</div>${tabela(ds,nd)}</section>
  <section class="cartao"><h2>Temas e medida indicada</h2><p class="sub">Abaixo de ${RETOMAR}%: retomar com todos. De ${RETOMAR}% a ${REFORCO-1}%: reforço em grupo. A partir de ${REFORCO}%: pode avançar. Com menos de ${MINIMO} alunos, ainda é cedo para decidir.</p>${grafico(temas,g=>`${nomeTema(g.k)} (${DISC[g.k.slice(0,3)]})`,true)}</section>`;
}
const filtradas=()=>E.linhas.filter(l=>!E.disc||Q[l[2]].d===E.disc);
function questoes(){
  const gs=juntar(filtradas(),l=>l[2]).sort((a,b)=>a.pct-b.pct||b.n-a.n);
  if(!gs.length)return semRespostas();
  return `<section class="cartao"><h2>Questões, da mais errada para a mais acertada</h2><p class="sub">Toque em uma questão para ver o que os alunos marcaram na primeira vez.</p>${LEG}${gs.map(g=>{const q=Q[g.k];
    const m=[0,0,0,0];let com=0;for(const l of g.linhas)if(l[5]!=null&&q.op){m[l[5]]++;com++;}
    return `<details class="q"><summary><div class="linha curta" data-dica="${esc(dica(q.missao?'Pergunta de missão':'Pergunta da trilha',g))}"><span>${esc(q.p)}<br><small>${DISC[q.d]} · ${esc(q.tema)}</small></span>${barra(g)}<span class="pct">${g.pct}%</span></div></summary>
    <div class="dentro">${q.op?`<div class="opcoes">${q.op.map((o,i)=>`<div class="${i?'':'certa'}" style="--v:${pct(m[i],com)}%"><span>${i?'✗':'✓'} ${esc(o)}</span><b>${m[i]}</b></div>`).join('')}</div>`:''}${q.exp?`<p>${esc(q.exp)}</p>`:''}<small>De primeira: ${g.de1}. Depois: ${g.dep}. Ainda não: ${g.nao}. BNCC ${esc(q.bncc)}. Código ${esc(g.k)}.</small></div></details>`;}).join('')}</section>`;
}
function alunos(){
  if(!E.turma)return '<div class="cartao vazio"><h2>Escolha uma turma</h2><p>Use a lista acima para ver os alunos.</p></div>';
  if(!E.alunos.length)return `<div class="cartao vazio"><img src="arte/praca.webp" alt=""><h2>Esta turma ainda não tem alunos</h2><div class="acoes"><button class="forte" data-a="novosAlunos">Adicionar alunos</button></div></div>`;
  const por=new Map(juntar(filtradas(),l=>l[1]).map(g=>[g.k,g])),ds=Object.keys(DISC).filter(d=>!E.disc||d===E.disc),n=g=>g.pct<RETOMAR?1:g.pct<REFORCO?2:3,S=['','▲','◆','●'];
  const cel=(id,d)=>{const g=juntar((por.get(id)?.linhas||[]).filter(l=>Q[l[2]].d===d),()=>1)[0];
    return g?`<td class="calor" tabindex="0" data-dica="${esc(dica(DISC[d],g))}"><span class="selo n${n(g)}">${S[n(g)]} ${g.pct}%</span></td>`:'<td class="calor"><small>–</small></td>';};
  const lista=[...E.alunos].sort((a,b)=>(por.get(a.id)?.pct??101)-(por.get(b.id)?.pct??101)||a.nome.localeCompare(b.nome,'pt-BR'));
  return `<section class="cartao"><h2>Alunos, de quem mais precisa para quem menos precisa</h2><p class="sub">Acertos na primeira tentativa. ▲ abaixo de ${RETOMAR}% · ◆ de ${RETOMAR}% a ${REFORCO-1}% · ● a partir de ${REFORCO}%.</p><div class="rolar"><table><tr><th>Aluno</th><th class="n">Respostas</th><th class="n">Total</th>${ds.map(d=>`<th class="c">${DISC[d]}</th>`).join('')}<th>Temas mais difíceis</th></tr>${lista.map(a=>{const g=por.get(a.id);
    const t=g?juntar(g.linhas,temaDe).filter(x=>x.n>=2&&x.pct<RETOMAR).sort((x,y)=>x.pct-y.pct).slice(0,3).map(x=>nomeTema(x.k)).join(', '):'';
    return `<tr><td>${quem(a.nome)}</td><td class="n">${g?.n||0}</td><td class="n"><b>${g?g.pct+'%':'–'}</b></td>${ds.map(d=>cel(a.id,d)).join('')}<td><small>${g?esc(t)||'nenhum por enquanto':'ainda não respondeu'}</small></td></tr>`;}).join('')}</table></div></section>`;
}
function turma(){
  const t=turmaAtual();
  if(!t)return '<div class="cartao vazio"><h2>Escolha uma turma</h2><p>Use a lista acima para ver os códigos.</p></div>';
  const temas=[...new Set(Object.values(Q).filter(q=>q.ano===t.ano&&!q.missao).map(q=>q.d+':'+q.tema))];
  return `<section class="cartao"><div class="topo"><div><h2>Códigos de ${esc(t.nome)}</h2><p class="sub">Só quem entra neste painel sabe de quem é cada código.</p></div><div class="acoes" style="margin:0">${E.alunos.length?`<button data-a="imprimir">${ic('folha')}Imprimir para recortar</button>`:''}<button class="forte" data-a="novosAlunos">${ic('mais')}Adicionar alunos</button></div></div>
  ${E.alunos.length?`<table class="codigos"><thead><tr><th>Aluno</th><th>Código</th><th>Última resposta</th><th></th></tr></thead><tbody>${E.alunos.map(a=>`<tr><td>${quem(a.nome)}</td><td><code>${cod(a.codigo)}</code></td><td><small>${a.ultima?'Respondeu em '+new Date(a.ultima).toLocaleDateString('pt-BR'):'Ainda não jogou'}</small></td><td><div class="acoes"><button data-a="novoCodigo" data-v="${a.id}">Novo código</button><button class="risco" data-a="tirarAluno" data-v="${a.id}">Remover</button></div></td></tr>`).join('')}</tbody></table>`:'<div class="vazio"><img src="arte/praca.webp" alt=""><h2>Nenhum aluno ainda</h2><p>Adicione os nomes, e o painel cria os códigos.</p></div>'}</section>
  <section class="cartao"><h2>Tarefa no jogo</h2><p class="sub">Os temas marcados aparecem para o aluno em "Tarefa do professor", na tela Estudar. Escolha até 10.</p><form data-f="foco"><div class="temas">${Object.entries(DISC).map(([d,n])=>`<div><h3 style="margin:14px 0 4px">${n}</h3>${temas.filter(k=>k.startsWith(d)).map(k=>`<label class="marcar"><input type="checkbox" name="foco" value="${esc(k)}"${t.foco.includes(k)?' checked':''}>${esc(nomeTema(k))}</label>`).join('')}</div>`).join('')}</div><div class="acoes"><button class="forte">Salvar tarefa</button></div></form></section>
  ${E.eu.papel==='coordenador'?`<button class="risco" data-a="tirarTurma">Apagar a turma ${esc(t.nome)}</button>`:''}`;
}
const pessoa=p=>`<div class="pessoa">${quem(p.nome)}<span><button class="leve" data-a="novaChave" data-v="${p.id}">Nova chave</button><button class="risco" data-a="tirarAcesso" data-v="${p.id}">Remover</button></span></div>`;
function escola(){
  const ps=E.eu.professores,ts=E.eu.turmas;
  return `<section class="cartao"><div class="topo"><div><h2>Professores</h2><p class="sub">Cada professor entra com a própria chave e vê só as turmas marcadas para ele.</p></div><button class="forte" data-a="novoProfessor">${ic('mais')}Convidar professor</button></div>${ps.map(pessoa).join('')||'<div class="vazio"><img src="arte/praca.webp" alt=""><h2>Nenhum professor ainda</h2><p>Convide o primeiro para dividir o acompanhamento.</p></div>'}</section>
  ${ts.length&&ps.length?`<section class="cartao"><h2>Quem acompanha cada turma</h2><div class="temas">${ts.map(t=>`<form data-f="profs" data-v="${t.id}"><h3 style="margin-top:14px">${esc(t.nome)}</h3>${ps.map(p=>`<label class="marcar"><input type="checkbox" name="p" value="${p.id}"${t.professores.includes(p.id)?' checked':''}>${esc(p.nome)}</label>`).join('')}<button>Salvar</button></form>`).join('')}</div></section>`:''}`;
}
function admin(){
  const es=E.eu.escolas,falta=es.filter(e=>!e.coordenadores.length).length;
  return `<section class="capa"><h1>${es.length?`${es.length} escola${es.length>1?'s':''} no projeto`:'Comece criando a primeira escola'}</h1><p>${!es.length?'Você cria a escola e entrega uma chave à coordenação. Ela cuida das turmas, dos alunos e dos professores.':falta?`${falta} ainda sem coordenação. Crie a chave para a escola começar a usar.`:'Todas já têm coordenação. Agora cada coordenação entra com a própria chave e cria as turmas.'}</p><div class="acoes"><button class="forte" data-a="novaEscola">${ic('mais')}Nova escola</button></div></section>
  <div class="escolas">${es.map(e=>`<section class="cartao${e.id===E.nova?' novo':''}" id="escola-${e.id}"><img src="arte/escola.webp" alt=""><h2>${esc(e.nome)}</h2>${e.coordenadores.length?`<div><span class="selo n3">✓ Pronta para usar</span></div>${e.coordenadores.map(pessoa).join('')}<div class="acoes"><button class="leve" data-a="novaCoord" data-v="${e.id}">${ic('mais')}Outra coordenação</button><button class="risco" data-a="tirarEscola" data-v="${e.id}">Apagar escola</button></div>`:`<div><span class="selo n2">Falta a coordenação</span></div><div class="acoes"><button class="forte" data-a="novaCoord" data-v="${e.id}">Criar chave da coordenação</button><button class="risco" data-a="tirarEscola" data-v="${e.id}">Apagar escola</button></div>`}</section>`).join('')}</div>
  <p class="sub" style="margin-top:20px">Este acesso não mostra alunos nem respostas. Eles aparecem só para a coordenação e os professores de cada escola.</p>`;
}

/* ---------- janelas ---------- */
const trilho=(nomes,i)=>`<div class="trilho" aria-label="Passo ${i+1} de ${nomes.length}">${nomes.map((n,j)=>`<span class="${j<i?'ok':j===i?'agora':''}">${j<i?'✓ ':''}${n}</span>`).join('')}</div>`;
const T_ESCOLA=['Escola','Coordenação','Chave'],T_TURMA=['Turma','Alunos','Códigos'];
function abrir(html,preso){janela.innerHTML=html;janela.onclose=null;janela.oncancel=preso?e=>e.preventDefault():null;if(!janela.open)janela.showModal();janela.scrollTop=0;janela.querySelector('input,textarea')?.focus();}
const formulario=(f,v,campos,rot,volta='Cancelar')=>`<form data-f="${f}"${v?` data-v="${v}"`:''}>${campos}<p class="erro" role="alert"></p><div class="acoes"><button type="button" data-a="fechar">${volta}</button><button class="forte">${rot}</button></div></form>`;
function confirmar(texto,rot){return new Promise(ok=>{
  abrir(`<h2>Tem certeza?</h2><p>${esc(texto)}</p><form method="dialog" class="acoes"><button value="">Cancelar</button><button value="sim" class="forte">${esc(rot)}</button></form>`);
  janela.returnValue='';janela.onclose=()=>ok(janela.returnValue==='sim');});}
// c = chave recém-criada; passos e "entrar" só aparecem no caminho guiado
function mostrarChave(dono,c,papel,titulo){
  const k=c.match(/.{4}/g).join('-');
  mostrarChave.k=k;mostrarChave.msg=`Painel do jogo Beberibe em Blocos\n${dono}, este é o seu acesso (${papel}).\n\nEndereço: ${PAINEL}\nChave: ${k}\n\nA chave é pessoal. Não a passe a alunos.`;
  abrir(`${titulo?trilho(T_ESCOLA,2):''}<h2>${titulo||'Chave nova'}</h2><p>Esta é a chave de <b>${esc(dono)}</b> (${papel}).</p><div class="chave">${k}</div><p class="aviso">Copie agora: por segurança, ela não aparece de novo. Se for perdida, você gera outra.</p>
  <div class="acoes"><button data-a="copiarChave">${ic('copiar')}Só a chave</button><button class="forte" data-a="copiarConvite">${ic('copiar')}Mensagem pronta para enviar</button></div>
  <div class="acoes">${titulo&&E.eu.papel==='admin'?`<button class="leve" data-a="entrarCom" data-v="${c}">Entrar como esta coordenação</button>`:''}<button class="leve" data-a="fechar">Já guardei</button></div>`,true);
}
const pedirCoord=(id,nome,novo)=>abrir(`${trilho(T_ESCOLA,1)}<h2>${novo?`${esc(nome)} foi criada`:esc(nome)}</h2><p>Agora diga quem coordena a escola. Essa pessoa recebe uma chave e cria as turmas.</p>${formulario('acesso',id,'<label>Nome da coordenação<input type="text" name="nome" maxlength="60" placeholder="Ex.: Maria Souza" required></label>','Criar chave',novo?'Fazer depois':'Cancelar')}`);
const pedirAlunos=(t,novo)=>abrir(`${trilho(T_TURMA,1)}<h2>${novo?`${esc(t.nome)} foi criada`:`Alunos de ${esc(t.nome)}`}</h2><p>Escreva um aluno por linha. Você pode usar o número da chamada no lugar do nome.</p>${formulario('alunos',t.id,'<label>Alunos<textarea name="nomes" rows="7" placeholder="Ana S.&#10;Bruno L.&#10;Nº 3" required></textarea></label>','Gerar códigos',novo?'Fazer depois':'Cancelar')}`);

/* ---------- ações ---------- */
async function salvarFoco(foco){await chamar('bb_foco',{turma:E.turma,foco});turmaAtual().foco=foco;desenhar();recado(foco.length?'Tarefa salva. Ela aparece no jogo quando o aluno abrir com internet.':'Nenhuma tarefa no momento.');}
// a janela aberta fica acima do recado, por isso o aviso vai no próprio botão
async function copiar(t){const b=document.activeElement;try{await navigator.clipboard.writeText(t);if(b?.dataset.a){const h=b.innerHTML;b.textContent='✓ Copiado';setTimeout(()=>b.innerHTML=h,1800);}}catch{const e=janela.querySelector('.aviso');if(e)e.textContent='Não consegui copiar sozinho. Selecione a chave e copie.';}}
const A={
  teste:()=>{E.demo=false;return entrar(TESTE,false);},
  demo:()=>{E.chave='';E.demo=true;E.turma=1;entrar('');},
  sair:()=>{if(!E.demo)esquecer();Object.assign(E,{demo:false,chave:'',eu:null,turma:0,linhas:[],alunos:[]});telaEntrada();},
  aba:v=>{E.aba=v;desenhar();scrollTo(0,0);},
  dias:v=>{E.dias=+v;return carregar();},
  fechar:()=>janela.close(),
  novaEscola:()=>abrir(`${trilho(T_ESCOLA,0)}<h2>Nova escola</h2><p>Escreva o nome como a comunidade conhece.</p>${formulario('escola','','<label>Nome da escola<input type="text" name="nome" maxlength="80" required></label>','Criar e continuar')}`),
  novaCoord:v=>pedirCoord(+v,E.eu.escolas.find(e=>e.id===+v).nome),
  tirarEscola:async v=>{const e=E.eu.escolas.find(x=>x.id===+v);if(await confirmar(`Apagar a escola ${e.nome}?${e.coordenadores.length?' As chaves da coordenação e dos professores dela param de funcionar.':''} Isso não pode ser desfeito.`,'Apagar escola')){await chamar('bb_remover_escola',{escola:e.id});await recarregarEu();desenhar();recado(`A escola ${e.nome} foi apagada.`);}},
  novaTurma:()=>abrir(`${trilho(T_TURMA,0)}<h2>Nova turma</h2>${formulario('turma','',`<label>Nome da turma<input type="text" name="nome" maxlength="40" placeholder="Ex.: 6º A - manhã" required></label><label>Ano<br><select name="ano">${Object.entries(ANOS).map(([k,[n]])=>`<option value="${k}">${n}</option>`).join('')}</select></label>`,'Criar e continuar')}`),
  novosAlunos:()=>pedirAlunos(turmaAtual()||E.eu.turmas[0]),
  novoProfessor:()=>abrir(`<h2>Convidar professor</h2><p>O painel cria uma chave só dele.</p>${formulario('acesso','',`<label>Nome do professor<input type="text" name="nome" maxlength="60" required></label>${E.eu.turmas.length?`<b>Turmas que ele acompanha</b>${E.eu.turmas.map(t=>`<label class="marcar"><input type="checkbox" name="t" value="${t.id}">${esc(t.nome)}</label>`).join('')}`:''}`,'Criar chave')}`),
  verCodigos:()=>{if(!E.turma)E.turma=E.eu.turmas[0]?.id||0;E.aba='turma';return carregar();},
  copiarChave:()=>copiar(mostrarChave.k),
  copiarConvite:()=>copiar(mostrarChave.msg),
  entrarCom:v=>{janela.close();return entrar(v,false);},
  atualizar:async()=>{await recarregarEu();await carregar();},
  minhaChave:async()=>{if(await confirmar('Gerar uma chave nova para você? A atual para de funcionar na hora.','Gerar chave')){const l=!!(()=>{try{return localStorage.bbChave;}catch{}})(),c=await chamar('bb_nova_chave');E.chave=c;guardar(c,l);mostrarChave(E.eu.nome,c,PAPEL[E.eu.papel]);}},
  novaChave:async v=>{const p=[...(E.eu.professores||[]),...(E.eu.escolas||[]).flatMap(e=>e.coordenadores)].find(x=>x.id===+v);if(await confirmar(`Gerar uma chave nova para ${p.nome}? A antiga para de funcionar na hora.`,'Gerar chave'))mostrarChave(p.nome,await chamar('bb_nova_chave',{acesso:p.id}),E.eu.papel==='admin'?'Coordenação':'Professor(a)');},
  tirarAcesso:async v=>{if(await confirmar('Remover este acesso? A chave para de funcionar na hora. As turmas e as respostas continuam.','Remover')){await chamar('bb_remover_acesso',{acesso:+v});await recarregarEu();desenhar();}},
  foco:v=>{const f=turmaAtual().foco;return salvarFoco(f.includes(v)?f.filter(x=>x!==v):[...f,v]);},
  novoCodigo:async v=>{if(await confirmar(`Trocar o código de ${nomeAluno(+v)}? O antigo para de funcionar e o aluno precisa digitar o novo. As respostas já enviadas continuam.`,'Trocar código')){await chamar('bb_novo_codigo',{aluno:+v});await carregar();}},
  tirarAluno:async v=>{if(await confirmar(`Remover ${nomeAluno(+v)} e apagar todas as respostas dele? Isso não pode ser desfeito.`,'Remover')){await chamar('bb_remover_aluno',{aluno:+v});await recarregarEu();await carregar();}},
  tirarTurma:async()=>{if(await confirmar(`Apagar a turma ${turmaAtual().nome}, os alunos e todas as respostas? Isso não pode ser desfeito.`,'Apagar tudo')){await chamar('bb_remover_turma',{turma:E.turma});await recarregarEu();await carregar();}},
  imprimir:()=>{$('#folha').innerHTML=E.alunos.map(a=>`<div><img src="arte/logo.webp" alt=""><b>${esc(a.nome)}</b>Seu código no Beberibe em Blocos:<code>${cod(a.codigo)}</code>${SITE}<br>Digite o código ao criar o seu nome ou em Ajustes, Código da escola. Não mostre a ninguém.</div>`).join('');print();},
  csv:()=>{
    // texto que começa com = + - @ viraria fórmula na planilha
    const c=v=>{v=String(v??'');if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"';};
    const l=[['Turma','Aluno','Disciplina','Tema','Questão','Acertou de primeira','Acertou depois','Código da questão'],...E.linhas.map(x=>{const q=Q[x[2]];return [E.eu.turmas.find(t=>t.id===x[0])?.nome,E.turma?nomeAluno(x[1]):'Aluno '+x[1],DISC[q.d],q.tema,q.p,x[3]?'sim':'não',!x[3]&&x[4]?'sim':'não',x[2]];})];
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+l.map(r=>r.map(c).join(';')).join('\r\n')],{type:'text/csv'}));a.download='beberibe-em-blocos-respostas.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);}
};
const F={
  entrar:d=>{E.demo=false;return entrar(d.get('chave'),!!d.get('lembrar'));},
  turma:async d=>{const id=await chamar('bb_criar_turma',{nome:d.get('nome'),ano:d.get('ano')});await recarregarEu();E.turma=id;await carregar();pedirAlunos(turmaAtual(),true);},
  alunos:async(d,v)=>{const n=await chamar('bb_criar_alunos',{turma:+v,nomes:d.get('nomes').split('\n').map(x=>x.trim()).filter(Boolean)});E.turma=+v;await recarregarEu();E.aba='turma';await carregar();
    abrir(`${trilho(T_TURMA,2)}<h2>${n} código${n===1?'':'s'} criado${n===1?'':'s'}</h2><p>Imprima, recorte e entregue um a cada aluno. No jogo, ele digita o código ao escrever o nome.</p><div class="acoes"><button data-a="fechar">Ver a lista</button><button class="forte" data-a="imprimir">${ic('folha')}Imprimir para recortar</button></div>`);},
  foco:d=>salvarFoco(d.getAll('foco')),
  acesso:async(d,v)=>{const nome=d.get('nome').trim(),ts=d.getAll('t').map(Number),c=await chamar('bb_criar_acesso',v?{nome,escola:+v}:{nome});
    // mostra a chave antes de qualquer outra chamada: ela não pode se perder se a internet cair
    if(v)E.nova=+v;mostrarChave(nome,c,v?'Coordenação':'Professor(a)',v?'Tudo pronto':'');
    const antes=new Set((E.eu.professores||[]).map(p=>p.id));await recarregarEu();
    if(ts.length){const novo=E.eu.professores.filter(p=>!antes.has(p.id)&&p.nome===nome).at(-1);
      if(novo){for(const t of E.eu.turmas.filter(t=>ts.includes(t.id)))await chamar('bb_professores_da_turma',{turma:t.id,professores:[...t.professores,novo.id]});await recarregarEu();}}
    desenhar();},
  profs:async(d,v)=>{await chamar('bb_professores_da_turma',{turma:+v,professores:d.getAll('p').map(Number)});await recarregarEu();desenhar();recado('Salvo.');},
  escola:async d=>{const nome=d.get('nome').trim();
    if(E.eu.escolas.some(e=>e.nome.toLowerCase()===nome.toLowerCase())){janela.querySelector('.erro').textContent='Já existe uma escola com esse nome.';return;}
    const id=await chamar('bb_criar_escola',{nome});E.nova=id;await recarregarEu();desenhar();pedirCoord(id,nome,true);}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)tentar(async()=>{b.disabled=true;try{await A[b.dataset.a](b.dataset.v);}finally{b.disabled=false;}});});
document.addEventListener('submit',e=>{const f=e.target;if(!f.dataset.f)return;e.preventDefault();const b=f.querySelector('button:not([type=button])'),d=new FormData(f);
  tentar(async()=>{b.disabled=true;try{await F[f.dataset.f](d,f.dataset.v);}finally{b.disabled=false;}});});
document.addEventListener('change',e=>{const k=e.target.dataset.m;if(!k)return;E[k]=k==='disc'?e.target.value:+e.target.value;k==='disc'?desenhar():tentar(carregar);});
const caixa=$('#dica');
function mostrarDica(el,x,y){caixa.textContent=el.dataset.dica;caixa.style.display='block';caixa.style.left=Math.max(8,Math.min(x+12,innerWidth-caixa.offsetWidth-8))+'px';caixa.style.top=(y+16+caixa.offsetHeight>innerHeight?y-caixa.offsetHeight-10:y+16)+'px';}
document.addEventListener('pointermove',e=>{const el=e.target.closest?.('[data-dica]');el?mostrarDica(el,e.clientX,e.clientY):caixa.style.display='none';});
document.addEventListener('focusin',e=>{const el=e.target.closest?.('[data-dica]');if(el&&el.matches(':focus-visible')){const r=el.getBoundingClientRect();mostrarDica(el,r.left+40,r.bottom-10);}});
document.addEventListener('focusout',()=>caixa.style.display='none');

/* ---------- demonstração: tudo inventado, só na memória ---------- */
let D;
function criarDemo(){
  let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  const nomes='Ana,Bruno,Caio,Davi,Elisa,Fábio,Gabi,Heitor,Iara,João,Kauã,Lara,Miguel,Nina,Otávio,Pedro,Rita,Sofia,Tiago,Vitória,Yuri,Zeca'.split(','),dif={};
  for(const q of Object.values(Q))dif[q.d+':'+q.tema]??=.42+r()*.5;
  Object.assign(dif,{'mat:Frações':.33,'mat:Decimais e porcentagem':.45,'por:Verbos: tempos e modos':.47});
  D={turmas:[],alunos:[],l:[]};
  ['6º A - manhã','6º B - manhã','6º C - tarde'].forEach((n,i)=>{
    const id=i+1,ajuste=[0,.07,-.06][i];
    D.turmas.push({id,nome:n,ano:'a6',foco:i?[]:['mat:Frações'],alunos:nomes.length,professores:[1]});
    nomes.forEach((nome,j)=>{const a={id:id*100+j,turma:id,nome:`${nome} (fictício)`,codigo:'DEMQ'+'ABCDEFGH'[j%8]+'KMNPQRST'[j>>3]+(id+1)+'X',ultima:null},forca=(r()-.5)*.4,faz=j===21?0:.15+r()*.5;
      for(const [q,x] of Object.entries(Q))if(r()<faz){
        const ok=r()<Math.max(.08,Math.min(.97,dif[x.d+':'+x.tema]+ajuste+forca)),dia=r()*45,op=ok?0:r()<.6?1:r()<.5?2:3;
        a.ultima=new Date(Math.max(+new Date(a.ultima||0),Date.now()-dia*864e5)).toISOString();
        D.l.push([id,a.id,q,+ok,+(ok||r()<.55),op,dia]);}
      D.alunos.push(a);});
  });
}
async function demo(f,d){
  await carregarAno('a6');if(!D)criarDemo();
  const t=D.turmas.find(x=>x.id===d.turma);
  switch(f){
    case 'bb_entrar':return {papel:'coordenador',nome:'Coordenação de exemplo',escola:'Escola Fictícia de Beberibe',turmas:structuredClone(D.turmas),professores:[{id:1,nome:'Professor(a) de exemplo'}],escolas:null};
    case 'bb_alunos':return D.alunos.filter(a=>a.turma===d.turma);
    case 'bb_resultados':{const dias=d.desde?(Date.now()-new Date(d.desde))/864e5:1e9;return D.l.filter(l=>(!d.turma||l[0]===d.turma)&&l[6]<=dias).map(l=>l.slice(0,6));}
    case 'bb_foco':t.foco=d.foco;return;
  }
  throw Object.assign(new Error('Isso não funciona na demonstração.'),{recusa:true});
}

/* ---------- início ---------- */
if(new URLSearchParams(location.search).has('demo'))A.demo();
else if(guardada())entrar(guardada());
else telaEntrada();
})();
