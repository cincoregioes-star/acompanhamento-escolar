/* Ligação com o banco (Supabase).
   Esta chave é pública por natureza: sozinha, ela não abre nenhum dado. */
window.NUVEM={
url:'https://sromitxjpqfujjfsnfvo.supabase.co',
chave:'sb_publishable_qNUp0m6sAJshmOFVsB334Q_S6J9jcE8',
// recusa do banco vira erro com .recusa=true e o texto para mostrar; sem internet, erro comum
async chamar(funcao,dados={}){
  const corte=new AbortController(),espera=setTimeout(()=>corte.abort(),20000);
  try{
    const r=await fetch(`${this.url}/rest/v1/rpc/${funcao}`,{method:'POST',headers:{apikey:this.chave,'Content-Type':'application/json'},body:JSON.stringify(dados),signal:corte.signal});
    const t=await r.text(),v=t?JSON.parse(t):null;
    if(!r.ok)throw Object.assign(new Error(v?.message||'Erro no banco.'),{recusa:v?.code==='P0001',semFuncao:v?.code==='PGRST202'});
    return v;
  }finally{clearTimeout(espera);}
}
};
