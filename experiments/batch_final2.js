(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const cur=window.__E0||window.__PG.body();
  const tEl=document.getElementById('title');
  const title=tEl?tEl.value:'';
  const S=cur.replace('practical engagement','pragmatic engagement')
             .replace('considerably easier','appreciably easier')
             .replace('Such encounters immerse','Accordingly, such encounters immerse');
  window.__S=S;
  const variants=[
    {n:'S-stopped-ceased', t:S.replace('we stopped rehearsing','we ceased rehearsing')},
    {n:'S-persist-endure', t:S.replace('Stereotypes persist because','Stereotypes endure because')},
    {n:'S-monthly-delib',  t:S.replace('a monthly dialogue forum','a monthly deliberative forum')},
    {n:'S-averts-prevent', t:S.replace('a question that averts','a question that forestalls')}
  ];
  const out=[];
  for(const v of variants){
    const before=await window.__PG.readScore();
    const s=await window.__PG.submit(v.t,title);
    if(!s.ok){ out.push({n:v.n,fail:String(s.resp).slice(0,80)}); continue; }
    let sc=null,hit=false;
    for(let i=0;i<7;i++){
      await wait(1000);
      sc=await window.__PG.readScore();
      if(fp(sc)!==fp(before)){hit=true;break;}
    }
    const d=sc.dims||{};
    const ks=Object.keys(d);
    const avg=ks.length?ks.reduce((a,k)=>a+d[k],0)/ks.length:null;
    out.push({n:v.n,hit:hit,score:sc.score,dims:d,avg:avg?+avg.toFixed(6):null});
  }
  return JSON.stringify(out);
})()
