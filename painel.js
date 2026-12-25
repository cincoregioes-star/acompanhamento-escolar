/* Painel do professor e da coordenação. Os dados vêm só das funções bb_* do banco (banco.sql).
   Textos das questões e atividades vêm do arquivo de conteúdo publicado no site do jogo;
   a cópia desta pasta é a reserva para quando não há internet. */
(()=>{
'use strict';
// ao criar o conteúdo de outro ano, inclua aqui: código do ano: [nome, arquivo]
const ANOS={a6:['6º ano','ano6.js']};
const DISC={por:'Português',mat:'Matemática',cie:'Ciências',his:'História',geo:'Geografia'};
const SITE='https://cincoregioes-star.github.io/beberibe-em-blocos/';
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
async function tentar(fn){try{return await fn();}catch(e){console.error(e);recado(textoErro(e));}}

/* ---------- entrada ---------- */
const guardada=()=>{try{return sessionStorage.bbChave||localStorage.bbChave||'';}catch{return '';}};
function guardar(chave,lembrar){try{sessionStorage.bbChave=chave;if(lembrar)localStorage.bbChave=chave;}catch{}}
function esquecer(){try{delete sessionStorage.bbChave;delete localStorage.bbChave;}catch{}}
function telaEntrada(erro=''){
  app.innerHTML=`<div class="entrada cartao"><p class="jogo">Beberibe em Blocos</p><h1>Painel do professor e da coordenação</h1><p class="sub">Acompanhamento do jogo Beberibe em Blocos · 6º ano</p>
  <form data-f="entrar"><label>Chave de acesso<input type="password" name="chave" autocomplete="current-password" required></label>
  <label class="marcar"><input type="checkbox" name="lembrar"> Lembrar neste aparelho (só se ele for seu)</label>
  ${erro?`<p class="aviso">${esc(erro)}</p>`:''}<div class="acoes"><button class="forte">Entrar</button><button type="button" data-a="demo">Ver demonstração</button></div></form>
  <p class="sub" style="margin-top:14px">A coordenação entrega a chave de cada professor. A demonstração usa uma escola e alunos inventados.</p></div>`;
}
async function entrar(chave,lembrar){
  E.chave=chave;
  try{E.eu=await chamar('bb_entrar');}
  catch(e){if(e.recusa)esquecer();return telaEntrada(textoErro(e));}
  if(!E.demo)guardar(chave,lembrar);
  const ts=E.eu.turmas;
  if(!ts.some(t=>t.id===E.turma))E.turma=ts[0]?.id||0;
  E.aba=E.eu.papel==='admin'?'admin':ts.length?'geral':E.eu.papel==='coordenador'?'escola':'turma';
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
const LEG=`<div class="legenda"><span><i style="background:var(--de1)"></i>Acertou de primeira</span><span><i style="background:var(--dep)"></i>Errou e acertou depois</span><span><i style="background:var(--nao)"></i>Ainda não acertou</span></div>`;
const dica=(nome,g)=>`${nome}\nDe primeira: ${g.de1} (${g.pct}%)\nDepois: ${g.dep} (${pct(g.dep,g.n)}%)\nAinda não: ${g.nao} (${pct(g.nao,g.n)}%)\n${g.n} respostas de ${g.alunos.size} aluno(s)`;
const barra=g=>`<span class="barra">${[['de1',g.de1],['dep',g.dep],['nao',g.nao]].filter(x=>x[1]).map(([c,v])=>`<i style="flex:${v} 0 0;background:var(--${c})"></i>`).join('')}</span>`;
function grafico(gs,nome,comNivel){
  if(!gs.length)return '<p class="vazio">Ainda não há respostas aqui.</p>';
  return LEG+gs.map(g=>`<div class="linha${comNivel?'':' curta'}" tabindex="0" data-dica="${esc(dica(nome(g),g))}"><span>${esc(nome(g))}</span>${barra(g)}<span class="pct">${g.pct}%</span>${comNivel?`<span class="nivel">${NIVEIS[nivel(g)]}</span>`:''}</div>`).join('')
  +`<details class="tab"><summary>Ver em tabela</summary><div class="rolar"><table><tr><th>Item</th><th class="n">Alunos</th><th class="n">Respostas</th><th class="n">De primeira</th><th class="n">Depois</th><th class="n">Ainda não</th></tr>${gs.map(g=>`<tr><td>${esc(nome(g))}</td><td class="n">${g.alunos.size}</td><td class="n">${g.n}</td><td class="n">${g.de1}</td><td class="n">${g.dep}</td><td class="n">${g.nao}</td></tr>`).join('')}</table></div></details>`;
}
const turmaAtual=()=>E.eu.turmas.find(t=>t.id===E.turma);
function desenhar(){
  const eu=E.eu,abas=eu.papel==='admin'?[['admin','Escolas']]:[...(eu.turmas.length?[['geral','Visão geral'],['questoes','Questões'],['alunos','Alunos']]:[]),['turma','Turma e códigos'],...(eu.papel==='coordenador'?[['escola','Escola e professores']]:[])];
  const filtro=eu.turmas.length&&E.aba!=='escola'&&E.aba!=='admin';
  app.innerHTML=`${E.demo?'<p class="aviso"><b>Demonstração.</b> Escola, alunos e respostas inventados. Nada do que você mudar aqui fica gravado.</p>':''}
  <header><div><p class="jogo">Beberibe em Blocos</p><h1>${esc(eu.escola||'Administração do painel')}</h1><small>${esc(eu.nome)} · ${{admin:'administração',coordenador:'coordenação',professor:'professor(a)'}[eu.papel]}</small></div>
  <div class="acoes" style="margin:0">${E.demo?'':'<button data-a="minhaChave">Trocar minha chave</button>'}<button data-a="sair">Sair</button></div></header>
  <nav>${abas.map(([k,n])=>`<button data-a="aba" data-v="${k}" class="${E.aba===k?'sel':''}"${E.aba===k?' aria-current="page"':''}>${n}</button>`).join('')}</nav>
  ${filtro?`<div class="filtros"><select data-m="turma" aria-label="Turma">${eu.turmas.map(t=>`<option value="${t.id}"${t.id===E.turma?' selected':''}>${esc(t.nome)} · ${esc(ANOS[t.ano]?.[0]||t.ano)}</option>`).join('')}${eu.turmas.length>1?`<option value="0"${E.turma?'':' selected'}>Todas as turmas</option>`:''}</select>
  ${E.aba==='turma'?'':`<select data-m="dias" aria-label="Período">${[[0,'Todo o período'],[30,'Últimos 30 dias'],[7,'Últimos 7 dias']].map(([v,n])=>`<option value="${v}"${v===E.dias?' selected':''}>${n}</option>`).join('')}</select>
  ${E.aba==='geral'?'':`<select data-m="disc" aria-label="Disciplina"><option value="">Todas as disciplinas</option>${Object.entries(DISC).map(([k,n])=>`<option value="${k}"${k===E.disc?' selected':''}>${n}</option>`).join('')}</select>`}<button data-a="atualizar">Atualizar</button><button data-a="csv">Baixar planilha</button>`}</div>`:''}
  <main>${({geral,questoes,alunos,turma,escola,admin}[E.aba])()}</main>`;
}
function geral(){
  const L=E.linhas;
  if(!L.length)return `<div class="cartao vazio">Ainda não chegaram respostas neste período. Entregue os códigos aos alunos em <b>Turma e códigos</b>.</div>`;
  const tudo=juntar(L,()=>1)[0],temas=juntar(L,temaDe).sort((a,b)=>a.pct-b.pct||b.n-a.n),pedem=temas.filter(g=>[1,2].includes(nivel(g)));
  const foco=turmaAtual()?.foco||[];
  const passo=g=>{
    const nv=nivel(g),c=confusao(g),dif=comDificuldade(g),ex=Q[g.linhas[0][2]],em=foco.includes(g.k);
    return `<div class="passo n${nv}"><div class="alto"><h3>${esc(nomeTema(g.k))} <small>· ${DISC[ex.d]}</small></h3><span class="nivel">${NIVEIS[nv]} · ${g.pct}% de primeira</span></div>
    <p>${nv===1?`<b>Retome o tema com a turma toda.</b> Mais da metade das respostas foi errada na primeira tentativa.`:`<b>Monte um grupo de reforço.</b> Parte da turma já domina; ${E.turma?`${dif.length} aluno(s) precisam de ajuda.`:'escolha uma turma para ver quem precisa de ajuda.'}`}</p>
    ${ex.atividade?`<p><b>Atividade sugerida:</b> ${esc(ex.atividade)}</p>`:''}
    ${c?`<p><b>Erro que se repete:</b> em "${esc(c.q.p)}", ${c.n} de ${c.t} marcaram "${esc(c.q.op[c.o])}". A resposta é "${esc(c.q.op[0])}".</p>`:''}
    ${E.turma&&dif.length?`<p><b>Atenção a:</b> ${dif.map(nomeAluno).sort().map(esc).join(', ')}</p>`:''}
    ${E.turma?`<div class="acoes"><button data-a="foco" data-v="${esc(g.k)}" class="${em?'':'forte'}">${em?'Tirar da tarefa do jogo':'Pedir como tarefa no jogo'}</button></div>`:''}</div>`;};
  const ds=juntar(L,l=>Q[l[2]].d).sort((a,b)=>Object.keys(DISC).indexOf(a.k)-Object.keys(DISC).indexOf(b.k));
  return `<div class="numeros"><div class="cartao">Alunos que responderam<b>${tudo.alunos.size} de ${totalAlunos()}</b></div><div class="cartao">Acertos de primeira<b>${tudo.pct}%</b></div><div class="cartao">Questões respondidas<b>${tudo.n.toLocaleString('pt-BR')}</b></div><div class="cartao">Temas que pedem atenção<b>${pedem.length} de ${temas.length}</b></div></div>
  <section class="cartao"><h2>O que fazer agora</h2><p class="sub">Os temas com mais dificuldade, do mais urgente para o menos.</p>${pedem.length?`<div class="passos">${pedem.slice(0,3).map(passo).join('')}</div>${pedem.length>3?`<details class="tab"><summary>Ver mais ${pedem.length-3} tema(s)</summary><div class="passos" style="margin-top:10px">${pedem.slice(3).map(passo).join('')}</div></details>`:''}`:'<p>Nenhum tema com respostas suficientes está abaixo de 70%.</p>'}</section>
  ${E.turma?'':`<section class="cartao"><h2>Turmas</h2><p class="sub">Porcentagem de acertos na primeira tentativa.</p>${grafico(juntar(L,l=>l[0]).sort((a,b)=>a.pct-b.pct),g=>E.eu.turmas.find(t=>t.id===g.k)?.nome||'')}</section>`}
  <section class="cartao"><h2>Disciplinas</h2><p class="sub">Porcentagem de acertos na primeira tentativa.</p>${grafico(ds,g=>DISC[g.k])}</section>
  <section class="cartao"><h2>Temas e medida indicada</h2><p class="sub">Abaixo de ${RETOMAR}%: retomar com todos. De ${RETOMAR}% a ${REFORCO-1}%: reforço em grupo. A partir de ${REFORCO}%: pode avançar. Com menos de ${MINIMO} alunos, ainda é cedo para decidir.</p>${grafico(temas,g=>`${nomeTema(g.k)} (${DISC[g.k.slice(0,3)]})`,true)}</section>`;
}
const filtradas=()=>E.linhas.filter(l=>!E.disc||Q[l[2]].d===E.disc);
function questoes(){
  const gs=juntar(filtradas(),l=>l[2]).sort((a,b)=>a.pct-b.pct||b.n-a.n);
  if(!gs.length)return '<div class="cartao vazio">Ainda não há respostas para mostrar.</div>';
  return `<section class="cartao"><h2>Questões, da mais errada para a mais acertada</h2><p class="sub">A porcentagem é de acertos na primeira tentativa. Toque em uma questão para ver o que os alunos marcaram.</p>${LEG}${gs.map(g=>{const q=Q[g.k];
    const m=[0,0,0,0];let sem=0;for(const l of g.linhas)l[5]==null||!q.op?sem++:m[l[5]]++;
    return `<details class="q"><summary><div class="linha curta" data-dica="${esc(dica(q.missao?'Pergunta de missão':'Pergunta da trilha',g))}"><span>${esc(q.p)}<br><small>${DISC[q.d]} · ${esc(q.tema)}</small></span>${barra(g)}<span class="pct">${g.pct}%</span></div></summary>
    <div class="dentro">${q.op?`<b>Primeira resposta dos alunos</b><ul>${q.op.map((o,i)=>`<li>${i?'✗':'✓'} ${esc(o)}: <b>${m[i]}</b>${i?'':' <small>(certa)</small>'}</li>`).join('')}</ul>`:''}<p>De primeira: ${g.de1}. Depois: ${g.dep}. Ainda não: ${g.nao}.</p>${q.exp?`<p><b>Explicação:</b> ${esc(q.exp)}</p>`:''}<small>BNCC ${esc(q.bncc)} · código ${esc(g.k)}</small></div></details>`;}).join('')}</section>`;
}
function alunos(){
  if(!E.turma)return '<div class="cartao vazio">Escolha uma turma para ver os alunos.</div>';
  const por=new Map(juntar(filtradas(),l=>l[1]).map(g=>[g.k,g])),ds=Object.keys(DISC).filter(d=>!E.disc||d===E.disc);
  const cel=(id,d)=>{const g=juntar((por.get(id)?.linhas||[]).filter(l=>Q[l[2]].d===d),()=>1)[0];
    if(!g)return '<td class="calor"><small>–</small></td>';
    const s=g.pct<RETOMAR?'▲ ':g.pct<REFORCO?'◆ ':'● ';return `<td class="calor" tabindex="0" data-dica="${esc(dica(DISC[d],g))}">${s}${g.pct}%</td>`;};
  const lista=[...E.alunos].sort((a,b)=>(por.get(a.id)?.pct??101)-(por.get(b.id)?.pct??101)||a.nome.localeCompare(b.nome,'pt-BR'));
  return `<section class="cartao"><h2>Alunos</h2><p class="sub">Acertos na primeira tentativa. ▲ abaixo de ${RETOMAR}% · ◆ de ${RETOMAR}% a ${REFORCO-1}% · ● a partir de ${REFORCO}%.</p><div class="rolar"><table><tr><th>Aluno</th><th class="n">Respostas</th><th class="n">Total</th>${ds.map(d=>`<th style="text-align:center">${DISC[d]}</th>`).join('')}<th>Temas mais difíceis</th></tr>${lista.map(a=>{const g=por.get(a.id);
    const t=g?juntar(g.linhas,temaDe).filter(x=>x.n>=2&&x.pct<RETOMAR).sort((x,y)=>x.pct-y.pct).slice(0,3).map(x=>nomeTema(x.k)).join(', '):'';
    return `<tr><td>${esc(a.nome)}</td><td class="n">${g?.n||0}</td><td class="n">${g?g.pct+'%':'–'}</td>${ds.map(d=>cel(a.id,d)).join('')}<td><small>${g?esc(t)||'nenhum por enquanto':'ainda não respondeu'}</small></td></tr>`;}).join('')}</table></div></section>`;
}
function turma(){
  const t=turmaAtual(),nova=`<section class="cartao"><h2>Criar turma</h2><form data-f="turma"><label>Nome da turma<input type="text" name="nome" maxlength="40" placeholder="Ex.: 6º A - manhã" required></label><label>Ano<br><select name="ano">${Object.entries(ANOS).map(([k,[n]])=>`<option value="${k}">${n}</option>`).join('')}</select></label><button class="forte">Criar turma</button></form></section>`;
  if(!t)return (E.eu.turmas.length?'<div class="cartao vazio">Escolha uma turma para ver os códigos.</div>':'')+nova;
  const temas=[...new Set(Object.values(Q).filter(q=>q.ano===t.ano&&!q.missao).map(q=>q.d+':'+q.tema))];
  return `<section class="cartao"><h2>Alunos e códigos de ${esc(t.nome)}</h2><p class="sub">Só quem entra neste painel sabe de quem é cada código. Você pode usar o número da chamada no lugar do nome.</p>
  ${E.alunos.length?`<div class="rolar"><table><tr><th>Aluno</th><th>Código</th><th>Última resposta</th><th></th></tr>${E.alunos.map(a=>`<tr><td>${esc(a.nome)}</td><td><code>${cod(a.codigo)}</code></td><td><small>${a.ultima?new Date(a.ultima).toLocaleDateString('pt-BR'):'nenhuma'}</small></td><td><div class="acoes"><button data-a="novoCodigo" data-v="${a.id}">Novo código</button><button class="risco" data-a="tirarAluno" data-v="${a.id}">Remover</button></div></td></tr>`).join('')}</table></div><div class="acoes"><button class="forte" data-a="imprimir">Imprimir códigos para recortar</button></div>`:'<p class="vazio">Nenhum aluno ainda.</p>'}
  <form data-f="alunos"><label>Adicionar alunos, um por linha<textarea name="nomes" rows="5" placeholder="Ana S.&#10;Bruno L.&#10;Nº 3" required></textarea></label><button class="forte">Adicionar e gerar códigos</button></form></section>
  <section class="cartao"><h2>Tarefa no jogo</h2><p class="sub">Os temas marcados aparecem no botão "Tarefa do professor", na tela Estudar. Escolha até 10.</p><form data-f="foco">${Object.entries(DISC).map(([d,n])=>`<h3 style="margin-top:10px">${n}</h3>${temas.filter(k=>k.startsWith(d)).map(k=>`<label class="marcar"><input type="checkbox" name="foco" value="${esc(k)}"${t.foco.includes(k)?' checked':''}> ${esc(nomeTema(k))}</label>`).join('')}`).join('')}<button class="forte">Salvar tarefa</button></form></section>${nova}
  ${E.eu.papel==='coordenador'?`<div class="acoes"><button class="risco" data-a="tirarTurma">Apagar a turma ${esc(t.nome)}</button></div>`:''}`;
}
const pessoas=l=>l.map(p=>`<tr><td>${esc(p.nome)}</td><td><div class="acoes"><button data-a="novaChave" data-v="${p.id}">Nova chave</button><button class="risco" data-a="tirarAcesso" data-v="${p.id}">Remover</button></div></td></tr>`).join('');
function escola(){
  const ps=E.eu.professores;
  return `<section class="cartao"><h2>Professores</h2><p class="sub">Cada professor entra com a própria chave e vê só as turmas marcadas para ele.</p>${ps.length?`<table>${pessoas(ps)}</table>`:'<p class="vazio">Nenhum professor ainda.</p>'}
  <form data-f="acesso"><label>Nome do professor<input type="text" name="nome" maxlength="60" required></label><button class="forte">Criar chave do professor</button></form></section>
  <section class="cartao"><h2>Quem acompanha cada turma</h2>${E.eu.turmas.length&&ps.length?E.eu.turmas.map(t=>`<form data-f="profs" data-v="${t.id}"><h3 style="margin-top:12px">${esc(t.nome)}</h3>${ps.map(p=>`<label class="marcar"><input type="checkbox" name="p" value="${p.id}"${t.professores.includes(p.id)?' checked':''}> ${esc(p.nome)}</label>`).join('')}<button>Salvar</button></form>`).join(''):'<p class="sub">Crie pelo menos uma turma e um professor.</p>'}</section>`;
}
function admin(){
  return `${E.eu.escolas.map(e=>`<section class="cartao"><h2>${esc(e.nome)}</h2>${e.coordenadores.length?`<table>${pessoas(e.coordenadores)}</table>`:'<p class="sub">Sem coordenação ainda.</p>'}<form data-f="acesso" data-v="${e.id}"><label>Nome do coordenador<input type="text" name="nome" maxlength="60" required></label><button class="forte">Criar chave da coordenação</button></form></section>`).join('')}
  <section class="cartao"><h2>Criar escola</h2><p class="sub">Este acesso cria escolas e coordenações. Ele não mostra alunos nem respostas.</p><form data-f="escola"><label>Nome da escola<input type="text" name="nome" maxlength="80" required></label><button class="forte">Criar escola</button></form></section>`;
}

/* ---------- janelas ---------- */
function confirmar(texto,rot){return new Promise(ok=>{
  janela.innerHTML=`<p>${esc(texto)}</p><form method="dialog" class="acoes"><button value="">Cancelar</button><button value="sim" class="forte">${esc(rot)}</button></form>`;
  janela.returnValue='';janela.onclose=()=>ok(janela.returnValue==='sim');janela.showModal();});}
function mostrarChave(dono,c){
  janela.innerHTML=`<h2>Chave de ${esc(dono)}</h2><div class="chave">${c.match(/.{4}/g).join('-')}</div><p>Guarde agora: por segurança, ela não aparece de novo. Se for perdida, gere outra.</p><form method="dialog" class="acoes"><button type="button" data-a="copiar" data-v="${c.match(/.{4}/g).join('-')}">Copiar</button><button class="forte">Já guardei</button></form>`;
  janela.onclose=null;janela.showModal();
}

/* ---------- ações ---------- */
async function salvarFoco(foco){await chamar('bb_foco',{turma:E.turma,foco});turmaAtual().foco=foco;desenhar();recado(foco.length?'Tarefa salva. Ela aparece no jogo quando o aluno abrir com internet.':'Nenhuma tarefa no momento.');}
const A={
  demo:()=>{E.demo=true;E.turma=1;entrar('');},
  sair:()=>{if(!E.demo)esquecer();Object.assign(E,{demo:false,chave:'',eu:null,turma:0,linhas:[],alunos:[]});telaEntrada();},
  aba:v=>{E.aba=v;desenhar();},
  atualizar:async()=>{await recarregarEu();await carregar();},
  copiar:v=>navigator.clipboard?.writeText(v).then(()=>recado('Copiada.'),()=>recado('Selecione a chave e copie.')),
  minhaChave:async()=>{if(await confirmar('Gerar uma chave nova para você? A atual para de funcionar na hora.','Gerar chave')){const l=!!(()=>{try{return localStorage.bbChave;}catch{}})(),c=await chamar('bb_nova_chave');E.chave=c;guardar(c,l);mostrarChave(E.eu.nome,c);}},
  novaChave:async v=>{const p=[...(E.eu.professores||[]),...(E.eu.escolas||[]).flatMap(e=>e.coordenadores)].find(x=>x.id===+v);if(await confirmar(`Gerar uma chave nova para ${p.nome}? A antiga para de funcionar na hora.`,'Gerar chave'))mostrarChave(p.nome,await chamar('bb_nova_chave',{acesso:p.id}));},
  tirarAcesso:async v=>{if(await confirmar('Remover este acesso? A chave para de funcionar na hora. As turmas e as respostas continuam.','Remover')){await chamar('bb_remover_acesso',{acesso:+v});await recarregarEu();desenhar();}},
  foco:v=>{const f=turmaAtual().foco;return salvarFoco(f.includes(v)?f.filter(x=>x!==v):[...f,v]);},
  novoCodigo:async v=>{if(await confirmar(`Trocar o código de ${nomeAluno(+v)}? O antigo para de funcionar e o aluno precisa digitar o novo. As respostas já enviadas continuam.`,'Trocar código')){await chamar('bb_novo_codigo',{aluno:+v});await carregar();}},
  tirarAluno:async v=>{if(await confirmar(`Remover ${nomeAluno(+v)} e apagar todas as respostas dele? Isso não pode ser desfeito.`,'Remover')){await chamar('bb_remover_aluno',{aluno:+v});await recarregarEu();await carregar();}},
  tirarTurma:async()=>{if(await confirmar(`Apagar a turma ${turmaAtual().nome}, os alunos e todas as respostas? Isso não pode ser desfeito.`,'Apagar tudo')){await chamar('bb_remover_turma',{turma:E.turma});await recarregarEu();await carregar();}},
  imprimir:()=>{$('#folha').innerHTML=E.alunos.map(a=>`<div><b>${esc(a.nome)}</b>Seu código no Beberibe em Blocos:<code>${cod(a.codigo)}</code>${SITE}<br>Digite o código ao criar o seu nome ou em Ajustes, Código da escola. Não mostre a ninguém.</div>`).join('');print();},
  csv:()=>{
    // texto que começa com = + - @ viraria fórmula na planilha
    const c=v=>{v=String(v??'');if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"';};
    const l=[['Turma','Aluno','Disciplina','Tema','Questão','Acertou de primeira','Acertou depois','Código da questão'],...E.linhas.map(x=>{const q=Q[x[2]];return [E.eu.turmas.find(t=>t.id===x[0])?.nome,E.turma?nomeAluno(x[1]):'Aluno '+x[1],DISC[q.d],q.tema,q.p,x[3]?'sim':'não',!x[3]&&x[4]?'sim':'não',x[2]];})];
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+l.map(r=>r.map(c).join(';')).join('\r\n')],{type:'text/csv'}));a.download='beberibe-em-blocos-respostas.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);}
};
const F={
  entrar:d=>{E.demo=false;return entrar(d.get('chave'),!!d.get('lembrar'));},
  turma:async d=>{const id=await chamar('bb_criar_turma',{nome:d.get('nome'),ano:d.get('ano')});await recarregarEu();E.turma=id;E.aba='turma';await carregar();},
  alunos:async d=>{const n=await chamar('bb_criar_alunos',{turma:E.turma,nomes:d.get('nomes').split('\n').map(x=>x.trim()).filter(Boolean)});await recarregarEu();await carregar();recado(`${n} aluno(s) com código criado.`);},
  foco:d=>salvarFoco(d.getAll('foco')),
  acesso:async(d,v)=>{const nome=d.get('nome'),c=await chamar('bb_criar_acesso',v?{nome,escola:+v}:{nome});await recarregarEu();desenhar();mostrarChave(nome,c);},
  profs:async(d,v)=>{await chamar('bb_professores_da_turma',{turma:+v,professores:d.getAll('p').map(Number)});await recarregarEu();desenhar();recado('Salvo.');},
  escola:async d=>{await chamar('bb_criar_escola',{nome:d.get('nome')});await recarregarEu();desenhar();}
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
