(async()=>{
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const fp=o=>o.score+'|'+o.len+'|'+JSON.stringify(o.dims);
  const BASE=window.__BASE;
  const title='Building Cross-cultural Communication Abilities';
  const variants=[
    {n:'P2@Recently',     t:BASE.replace('Last term, when','Recently, when')},
    {n:'P2@Previously',   t:BASE.replace('Last term, when','Previously, when')},
    {n:'P2@NotLongAgo',   t:BASE.replace('Last term, when','Not long ago, when')},
    {n:'P2@Earlier',      t:BASE.replace('Last term, when','Earlier, when')}
  ];
  const out=[];
  for(const v of variants){
    const before=await window.__PG.readScore();
    const s=await window.__PG.submit(v.t,title);
    if(!s.ok){ out.push({n:v.n,fail:s.resp}); continue; }
    let sc=null,hit=false;
    for(let i=0;i<7;i++){
      await wait(1000);
      sc=await window.__PG.readScore();
      if(fp(sc)!==fp(before)){hit=true;break;}
    }
    out.push({n:v.n,hit:hit,words:(v.t.split(/\s+/).filter(Boolean)).length,score:sc.score,dims:sc.dims});
  }
  return JSON.stringify(out);
})()
