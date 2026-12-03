(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const cur=window.__PG.body();
  window.__PR=cur;
  const tEl=document.getElementById('title');
  const title=tEl?tEl.value:'';
  const variants=[
    {n:'R-semi-forinstance', t:cur.replace('competence. For instance,','competence; for instance,')},
    {n:'R-semi-moreover',    t:cur.replace('professional challenges. Moreover,','professional challenges; moreover,')},
    {n:'R-semi-therefore',   t:cur.replace('ecological benefits. Therefore,','ecological benefits; therefore,')},
    {n:'R-semi-inshort',     t:cur.replace('the things we own. In short,','the things we own; in short,')}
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
    out.push({n:v.n,hit:hit,score:sc.score,dims:sc.dims});
  }
  return JSON.stringify(out);
})()
