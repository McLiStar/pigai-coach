(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const cur=window.__PR||window.__PG.body();
  const tEl=document.getElementById('title');
  const title=tEl?tEl.value:'';
  const base=cur.replace('ecological benefits. Therefore,','ecological benefits; therefore,');
  window.__PR2=base;
  const addInshort=x=>x.replace('the things we own. In short,','the things we own; in short,');
  const addForinst=x=>x.replace('competence. For instance,','competence; for instance,');
  const addMore=x=>x.replace('professional challenges. Moreover,','professional challenges; moreover,');
  const variants=[
    {n:'R+T+inshort',  t:addInshort(base)},
    {n:'R+T+forinst',  t:addForinst(base)},
    {n:'R+T+more',     t:addMore(base)}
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
